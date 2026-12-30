// Hibi pay helper: a small Cloudflare Worker between Hibi and Flow (Chile).
// It holds the secret keys (as Cloudflare secrets, never in this file), starts club subscriptions,
// gives/removes club access in Hibi's database, and checks payments every night (5-day grace).
// Deployed by .github/workflows/pay-helper.yml.

const PROJECT = "learnwithnoa-cheatsheet";
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const TEACHER = "J8D2tjQmBaaA2QN730tSfSrjfm73";
const GRACE_DAYS = 5;
const SITE = "https://hibi.cl/";
const ORIGINS = ["https://learnwithnoa.github.io", "https://hibi.cl", "https://www.hibi.cl", "http://localhost:8768"];

// Plans: standard prices plus each legacy member's monthly price (in CLP).
const STD_MONTH = 35000, STD_YEAR = 210000;
const TESTERS = [TEACHER, "Bh1mtEtTgxg6DJagqNddDyqKeiH2"];   // Noa + his test account can buy a hidden $1.000/month test plan
const planId = (kind, amount) => `hibi-club-${kind}-${amount}`;

// ---------- small helpers ----------
const json = (obj, status = 200, req) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", ...cors(req) } });
function cors(req) {
  const o = req && req.headers.get("origin");
  return o && ORIGINS.includes(o) ? { "access-control-allow-origin": o, "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS", vary: "origin" } : {};
}
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const b64url = (data) => btoa(typeof data === "string" ? data : String.fromCharCode(...new Uint8Array(data))).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
const today = () => new Date().toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
const normEmail = (e) => String(e || "").trim().toLowerCase();

// Dec 3 2026 (security check): the public "run it now" addresses (used by the deploy) run at most once a minute each,
// so nobody can hammer them and run up database or payment-service calls. Returns {skipped} when it ran less than `secs` ago.
async function once(env, key, secs) {
  const st = plain(await fs(env, "GET", "billingConfig/throttle")) || {};
  if (Date.now() - (+st[key] || 0) < secs * 1000) return { ok: true, skipped: "ran less than a minute ago" };
  await patch(env, "billingConfig/throttle", { [key]: String(Date.now()) }); return null;
}

// ---------- Flow ----------
const curEnv = (env) => (env.FLOW_ENV === "live" ? "live" : "sandbox");   // ids from sandbox Flow mean nothing to live Flow
const sameEnv = (env, b) => (b.flowEnv || "sandbox") === curEnv(env);
function flowBase(env) { return env.FLOW_ENV === "live" ? "https://www.flow.cl/api" : "https://sandbox.flow.cl/api"; }
async function flowSign(env, params) {
  const keys = Object.keys(params).sort();
  const toSign = keys.map((k) => k + params[k]).join("");
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.FLOW_SECRET_KEY), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(toSign)));
}
async function flow(env, method, path, params = {}) {
  const p = { apiKey: env.FLOW_API_KEY, ...params };
  for (const k of Object.keys(p)) if (p[k] === undefined || p[k] === null) delete p[k]; else p[k] = String(p[k]);
  p.s = await flowSign(env, p);
  const body = new URLSearchParams(p).toString();
  const r = method === "GET"
    ? await fetch(`${flowBase(env)}${path}?${body}`)
    : await fetch(`${flowBase(env)}${path}`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
  const t = await r.text(); let d; try { d = JSON.parse(t); } catch { d = { raw: t.slice(0, 300) }; }
  if (!r.ok) { const e = new Error(`Flow ${path}: ${d.message || d.raw || r.status}`); e.flow = d; e.status = r.status; throw e; }
  return d;
}
async function ensurePlan(env, kind, amount, workerUrl) {
  const id = planId(kind, amount);
  try { await flow(env, "GET", "/plans/get", { planId: id }); return id; } catch (e) { if (!/not found/i.test(e.message)) throw e; }
  await flow(env, "POST", "/plans/create", {
    planId: id, name: kind === "y" ? "Noa's English Club (yearly)" : "Noa's English Club (monthly)",
    currency: "CLP", amount, interval: kind === "y" ? 4 : 3, interval_count: 1, trial_period_days: 0,
    days_until_due: GRACE_DAYS, charges_retries_number: 3, urlCallback: workerUrl + "/api/flow-callback",
  });
  return id;
}

// ---------- Firebase (service account) ----------
let tokenCache = null;
async function gToken(env) {
  if (tokenCache && tokenCache.exp > Date.now() + 60000) return tokenCache.tok;
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT);
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/identitytoolkit", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + claim));
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: head + "." + claim + "." + b64url(sig) }) });
  const d = await r.json(); if (!d.access_token) throw new Error("Google sign-in failed: " + (d.error_description || d.error));
  tokenCache = { tok: d.access_token, exp: Date.now() + d.expires_in * 1000 };
  return d.access_token;
}
// ---------- Hibi's AI (translator, word family, checks) without App Check (Dec 1 2026) ----------
// On phones the browser's App Check sometimes gets a 403 and then blocks the paid AI for a whole day, and the free AI runs out fast.
// So Hibi can ask through here instead: signed-in members only, Gemini on Vertex AI with the service account. Nothing is stored.
let aiTokCache = null;
async function gTokenAI(env) {
  if (aiTokCache && aiTokCache.exp > Date.now() + 60000) return aiTokCache.tok;
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT), now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/cloud-platform", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + claim));
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: head + "." + claim + "." + b64url(sig) }) });
  const d = await r.json(); if (!d.access_token) throw new Error("Google sign-in failed: " + (d.error_description || d.error));
  aiTokCache = { tok: d.access_token, exp: Date.now() + d.expires_in * 1000, project: sa.project_id };
  return d.access_token;
}
const AI_MODELS = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash"];
// App Check token for Hibi's web app, made with the service account (what the Admin SDK's appCheck().createToken does)
const HIBI_WEB_APP = "1:619847241160:web:d66edc58b7b143b9ab04fd";
let acCache = null;
async function appCheckToken(env) {
  if (acCache && acCache.exp > Date.now() + 120000) return acCache.tok;
  const sa = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT), now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, sub: sa.client_email, aud: "https://firebaseappcheck.googleapis.com/google.firebase.appcheck.v1.TokenExchangeService", iat: now, exp: now + 300, app_id: HIBI_WEB_APP, ttl: "3600s" }));
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + claim));
  const r = await fetch(`https://firebaseappcheck.googleapis.com/v1/projects/${sa.project_id}/apps/${HIBI_WEB_APP}:exchangeCustomToken`, { method: "POST", headers: { authorization: "Bearer " + (await gTokenAI(env)), "content-type": "application/json" }, body: JSON.stringify({ customToken: head + "." + claim + "." + b64url(sig) }) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.token) throw new Error(r.status + " " + ((d.error && d.error.message) || "no token"));
  acCache = { tok: d.token, exp: Date.now() + (parseInt(d.ttl) || 3600) * 1000 };
  return d.token;
}
let aiNoVertex = 0;   // the service account has no Vertex AI permission: skip that route for 10 minutes
async function aiGenerate(env, prompt) {
  const body = JSON.stringify({ contents: [{ role: "user", parts: [{ text: String(prompt).slice(0, 24000) }] }], generationConfig: { temperature: 0.2 } });
  const proj = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT).project_id, errs = [];
  const routes = [];
  if (Date.now() > aiNoVertex) routes.push(["vertex", async (m) => fetch(`https://aiplatform.googleapis.com/v1/projects/${proj}/locations/global/publishers/google/models/${m}:generateContent`, { method: "POST", headers: { authorization: "Bearer " + (await gTokenAI(env)), "content-type": "application/json" }, body })]);
  // the same Firebase AI service Hibi uses in the browser (paid, then free), with the web key and an App Check token made here
  const ac = await appCheckToken(env).catch((e) => { errs.push("appcheck " + String(e.message).slice(0, 120)); return ""; });
  const fbh = { "x-goog-api-key": env.FIREBASE_API_KEY, "content-type": "application/json" }; if (ac) fbh["X-Firebase-AppCheck"] = ac;
  routes.push(["fb-paid", async (m) => fetch(`https://firebasevertexai.googleapis.com/v1beta/projects/${proj}/locations/global/publishers/google/models/${m}:generateContent`, { method: "POST", headers: fbh, body })]);
  routes.push(["fb-free", async (m) => fetch(`https://firebasevertexai.googleapis.com/v1beta/projects/${proj}/models/${m}:generateContent`, { method: "POST", headers: fbh, body })]);
  for (const [via, call] of routes) {
    for (const m of AI_MODELS) {
      const r = await call(m); const d = await r.json().catch(() => ({}));
      if (r.ok) { const t = ((((d.candidates || [])[0] || {}).content || {}).parts || []).map((p) => p.text || "").join(""); return { text: t.trim(), model: m, via }; }
      errs.push(via + " " + r.status + " " + ((d.error && d.error.message) || "").slice(0, 90));
      if (r.status === 401 || r.status === 403) { if (via === "vertex") aiNoVertex = Date.now() + 600000; break; }   // no permission: the other models won't work either
    }
  }
  throw new Error("AI " + errs.join(" | "));
}
/* Gemini voice (Dec 19 2026, Noa: the Sound natural audio sounded robotic: the browser's own Gemini voice call wasn't working, so the phone voice played).
   Same routes as aiGenerate, with audio out. Clips are cached by Cloudflare for 30 days (same text + style = same file). */
const TTS_MODELS = ["gemini-2.5-flash-preview-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-tts", "gemini-2.5-pro-preview-tts"];
const TTS_STYLE = { natural: "Say this exactly as it is written, the way an American says it in a relaxed, everyday conversation, at normal native speed (not slow, not careful). Pronounce the reduced forms exactly as spelled: ",
  slow: "Say clearly and naturally, in a friendly American English voice, at a slightly slow pace for an English learner: " };
const TTS_VOICE = { f: "Kore", m: "Puck" };   // m = male (Noa, Dec 19 2026: Sound natural uses a male voice)
async function ttsGenerate(env, text, style, how, voice) {
  const body = JSON.stringify({ contents: [{ role: "user", parts: [{ text: (how ? "Say it " + how + ". " : "") + (TTS_STYLE[style] || TTS_STYLE.slow) + String(text).slice(0, 400) }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: TTS_VOICE[voice] || TTS_VOICE.f } } } } });
  const proj = JSON.parse(env.FIREBASE_SERVICE_ACCOUNT).project_id, errs = [], routes = [];
  if (Date.now() > aiNoVertex) routes.push(["vertex", async (m) => fetch(`https://aiplatform.googleapis.com/v1/projects/${proj}/locations/global/publishers/google/models/${m}:generateContent`, { method: "POST", headers: { authorization: "Bearer " + (await gTokenAI(env)), "content-type": "application/json" }, body })]);
  const ac = await appCheckToken(env).catch(() => "");
  const fbh = { "x-goog-api-key": env.FIREBASE_API_KEY, "content-type": "application/json" }; if (ac) fbh["X-Firebase-AppCheck"] = ac;
  routes.push(["fb-paid", async (m) => fetch(`https://firebasevertexai.googleapis.com/v1beta/projects/${proj}/locations/global/publishers/google/models/${m}:generateContent`, { method: "POST", headers: fbh, body })]);
  routes.push(["fb-free", async (m) => fetch(`https://firebasevertexai.googleapis.com/v1beta/projects/${proj}/models/${m}:generateContent`, { method: "POST", headers: fbh, body })]);
  for (const [via, call] of routes) {
    for (const m of TTS_MODELS) {
      const r = await call(m); const d = await r.json().catch(() => ({}));
      const p = r.ok && ((((d.candidates || [])[0] || {}).content || {}).parts || []).find((x) => x.inlineData && x.inlineData.data);
      if (p) return { data: p.inlineData.data, mime: p.inlineData.mimeType || "", model: m, via };
      errs.push(via + " " + m + " " + r.status + " " + ((d.error && d.error.message) || (r.ok ? "no audio" : "")).slice(0, 80));
      if (r.status === 401 || r.status === 403) { if (via === "vertex") aiNoVertex = Date.now() + 600000; break; }
    }
  }
  throw new Error("TTS " + errs.join(" | "));
}
const ttsHits = new Map();
/* Dec 24 2026 (security check): Hibi's AI and voice are only for people Noa let in, not for any Google account. An OK is remembered for 10 minutes. */
const okMembers = new Map();
async function memberOK(env, who) {
  if ((okMembers.get(who.uid) || 0) > Date.now()) return true;
  if (!(await hibiMember(env, who))) return false;
  okMembers.set(who.uid, Date.now() + 600000); return true;
}
async function ttsRoute(env, req, ctx) {
  const who = await whoIs(env, req); if (!who) return json({ error: "Sign in first" }, 401, req);
  if (!(await memberOK(env, who))) return json({ error: "members only" }, 403, req);
  const b = await req.json().catch(() => ({})); const text = String(b.text || "").trim().slice(0, 400), style = b.style === "natural" ? "natural" : "slow", how = /^[a-z ,'-]{0,90}$/i.test(String(b.how || "")) ? String(b.how || "").trim() : "", voice = b.voice === "f" ? "f" : "m";   // Puck everywhere since Dec 19 2026 (Noa)
  if (!text) return json({ error: "no text" }, 400, req);
  const key = new Request("https://hibi-tts.cache/" + style + (voice === "m" ? "-m" : "") + "/" + encodeURIComponent(how) + "/" + encodeURIComponent(text.toLowerCase()));
  const hit = await caches.default.match(key); if (hit) { const d = await hit.json(); return json(d, 200, req); }
  const now = Date.now(), h = (ttsHits.get(who.uid) || []).filter((t) => now - t < 60000); if (h.length >= 30) return json({ error: "rate_limited" }, 429, req);
  h.push(now); ttsHits.set(who.uid, h);
  try {
    const r = await ttsGenerate(env, text, style, how, voice), out = { data: r.data, mime: r.mime };
    const put = caches.default.put(key, new Response(JSON.stringify(out), { headers: { "content-type": "application/json", "cache-control": "public, max-age=2592000" } }));
    if (ctx && ctx.waitUntil) ctx.waitUntil(put); else await put;
    return json(out, 200, req);
  } catch (e) { return json({ error: String(e.message).replace(/projects\/[^\s/'"]+/g, "projects/…").slice(0, 300) }, 502, req); }
}
const aiHits = new Map();   // a few calls a minute per member (per Cloudflare copy; enough to stop runaway loops)
async function aiRoute(env, req) {
  const who = await whoIs(env, req); if (!who) return json({ error: "Sign in first" }, 401, req);
  if (!(await memberOK(env, who))) return json({ error: "members only" }, 403, req);
  const now = Date.now(), h = (aiHits.get(who.uid) || []).filter((t) => now - t < 60000); if (h.length >= 20) return json({ error: "rate_limited" }, 429, req);
  h.push(now); aiHits.set(who.uid, h);
  const b = await req.json().catch(() => ({})); if (!b.prompt) return json({ error: "no prompt" }, 400, req);
  try { const r = await aiGenerate(env, b.prompt); return json({ text: r.text }, 200, req); }
  catch (e) { return json({ error: String(e.message).slice(0, 160) }, 502, req); }
}
async function fs(env, method, path, body) {
  const r = await fetch(path.startsWith("http") ? path : `${FS}/${path}`, { method, headers: { authorization: "Bearer " + (await gToken(env)), "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 404) return null;
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Database ${method} ${path.split("?")[0]}: ${(d.error && d.error.message) || r.status}`);
  return d;
}
const val = (v) => v === null || v === undefined ? { nullValue: null } : typeof v === "boolean" ? { booleanValue: v } : typeof v === "number" ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : { stringValue: String(v) };
const unval = (v) => !v ? undefined : "stringValue" in v ? v.stringValue : "booleanValue" in v ? v.booleanValue : "integerValue" in v ? Number(v.integerValue) : "doubleValue" in v ? v.doubleValue : "timestampValue" in v ? v.timestampValue : null;
const fields = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, val(v)]));
const plain = (d) => d && d.fields ? Object.fromEntries(Object.entries(d.fields).map(([k, v]) => [k, unval(v)])) : null;
async function patch(env, path, obj) {
  const mask = Object.keys(obj).map((k) => "updateMask.fieldPaths=" + encodeURIComponent(k)).join("&");
  return fs(env, "PATCH", `${path}?${mask}`, { fields: fields(obj) });
}
// Hibi keeps most data as { json, deleted, at } documents under users/{uid}/data/{key}
async function getJ(env, uid, key) { const d = plain(await fs(env, "GET", `users/${uid}/data/${key}`)); return !d || d.deleted ? null : JSON.parse(d.json || "null"); }
async function setJ(env, uid, key, obj) {
  // Dec 9 2026: never save Noa's t-hubmeta without its student list (a half-loaded copy once wiped every Hibi setting)
  if (key === "t-hubmeta" && !(obj && Array.isArray(obj.ids) && obj.ids.length)) { console.log("t-hubmeta save refused: no ids"); return null; }
  return fs(env, "PATCH", `users/${uid}/data/${key}`, { fields: { json: { stringValue: obj === null ? "null" : JSON.stringify(obj) }, deleted: { booleanValue: obj === null }, at: { timestampValue: new Date().toISOString() } } });
}

// who is calling (Hibi sends the member's sign-in token)
async function whoIs(env, req) {
  const tok = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!tok) return null;
  const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${env.FIREBASE_API_KEY}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ idToken: tok }) });
  const d = await r.json().catch(() => ({}));
  const u = d.users && d.users[0];
  // Dec 24 2026 (security check): the email only counts when Google confirmed it (Hibi's only sign-in), so nobody can use someone else's address
  const google = u && (u.providerUserInfo || []).some((p) => p.providerId === "google.com");
  return u ? { uid: u.localId, email: google ? normEmail(u.email) : "", name: u.displayName || "" } : null;
}

// ---------- page errors from members' phones/computers → Noa's 🔔 (users/{Noa}/data/t-errors) ----------
// Same error again = one line with a count. No words, notes or emails are stored: only where it broke and on what device.
async function pageError(env, req) {
  if (req.method !== "POST") return json({ error: "POST" }, 405, req);
  const me = await whoIs(env, req); if (!me || !(await hibiMember(env, me))) return json({ ok: false }, 200, req);
  const b = await req.json().catch(() => ({}));
  const clean = (v, n) => String(v || "").replace(/[\w.+-]+@[\w.-]+/g, "<email>").slice(0, n);
  const e = { msg: clean(b.msg, 220), src: clean(String(b.src || "").replace(/[?#].*$/, ""), 120), line: +b.line || 0, view: clean(b.view, 40), dev: clean(b.dev, 60), v: clean(b.v, 20) };
  if (!e.msg) return json({ ok: false }, 200, req);
  const key = e.msg + "|" + e.src + "|" + e.line;
  const list = (await getJ(env, TEACHER, "t-errors")) || [];
  const i = list.findIndex((x) => x.key === key), first = (me.name || "").split(" ")[0] || "Someone";
  if (i >= 0) { const x = list.splice(i, 1)[0]; x.n = (x.n || 1) + 1; x.at = Date.now(); x.v = e.v; x.dev = e.dev; x.view = e.view; if (!(x.who || []).includes(first)) x.who = (x.who || []).concat(first).slice(-6); list.unshift(x); }
  else list.unshift(Object.assign({ key, n: 1, at: Date.now(), first: Date.now(), who: [first] }, e));
  await setJ(env, TEACHER, "t-errors", list.slice(0, 40));
  return json({ ok: true }, 200, req);
}

// ---------- 🌍 "Around the world today" on Home: reactions everyone can see (first names only, signed-in Hibi members only) ----------
// worldReacts/{YYYY-MM-DD}: { json: {"0": {uid: {e, n}}, ...}, hidden: "[1]" }
const WRX = ["💛", "🤯", "😂"];
async function hibiMember(env, me) {
  if (!me) return false; if (me.uid === TEACHER) return true;
  const r = plain(await fs(env, "GET", `roles/${me.uid}`)); if (r) return true;
  if (!me.email) return false;
  const a = plain(await fs(env, "GET", `access/${encodeURIComponent(me.email)}`));
  return !!a && a.gone !== true;   // an old "removed invite" marker doesn't count
}
async function worldDoc(env, day) { const d = plain(await fs(env, "GET", `worldReacts/${day}`)) || {}; let rx = {}, hidden = []; try { rx = JSON.parse(d.json || "{}") || {}; } catch (e) {} try { hidden = JSON.parse(d.hidden || "[]") || []; } catch (e) {} return { rx, hidden }; }
const worldOut = (w, me) => ({ hidden: w.hidden, rx: Object.fromEntries(Object.entries(w.rx).map(([i, m]) => [i, Object.entries(m).map(([u, v]) => ({ e: v.e, n: v.n, me: !!me && u === me.uid }))])) });
/* Dec 20 2026 (Noa): reviews written on Hibi and approved by Noa (users/{Noa}/data/t-reviews, only status "ok"), for the public reviews wall
   on hibi.cl and hibi.cl/programas. Public: only first name + initial, the text, badges, month and an optional photo; no uid or email. */
async function publicReviews(env, req) {
  const all = (await getJ(env, TEACHER, "t-reviews")) || [];
  const B = ["seg", "nerv", "flu", "meta", "fun", "rec"];
  const out = (Array.isArray(all) ? all : []).filter((r) => r && r.st === "ok" && r.t && r.n && (r.k === "o" || r.k === "c")).slice(0, 60).map((r) => ({
    k: r.k, n: String(r.n).slice(0, 40), t: String(r.t).slice(0, 700), d: /^\d{4}(-\d\d)?$/.test(r.d || "") ? r.d : "",
    b: (Array.isArray(r.b) ? r.b : []).filter((x) => B.includes(x)).slice(0, 2), img: /^https:\/\/[^"'<>\s]+$/.test(r.img || "") ? r.img : "" }));
  const res = json({ reviews: out }, 200, req); try { res.headers.set("Cache-Control", "public, max-age=300"); } catch (e) {} return res;
}
/* Dec 20 2026 (Noa): seats left in Sin Nervios for the ticket banner on hibi.cl and hibi.cl/programas. Counts the students Noa added to the course
   (t-hubmeta.snCourse.members; a dúo is two members). Public: numbers only. */
async function courseSeats(env, req) {
  const m = (await getJ(env, TEACHER, "t-hubmeta")) || {}, c = m.snCourse || {};
  const max = +c.seats || 6, taken = Math.min(max, (Array.isArray(c.members) ? c.members : []).length);
  const first = ((c.classes || [])[0] || {}).date || "";
  const res = json({ max, taken, left: max - taken, start: first }, 200, req); try { res.headers.set("Cache-Control", "public, max-age=120"); } catch (e) {} return res;
}
async function worldReacts(env, req, url) {
  const day = String(url.searchParams.get("day") || ""); if (!/^\d{4}-\d\d-\d\d$/.test(day)) return json({ error: "day?" }, 400, req);
  const me = await whoIs(env, req); if (!(await hibiMember(env, me))) return json({ error: "Sign in to Hibi first." }, 403, req);
  return json(worldOut(await worldDoc(env, day), me), 200, req);
}
async function worldReact(env, req) {
  const me = await whoIs(env, req); if (!(await hibiMember(env, me))) return json({ error: "Sign in to Hibi first." }, 403, req);
  const b = await req.json().catch(() => ({})); const day = String(b.day || ""), i = String(b.i | 0);
  if (!/^\d{4}-\d\d-\d\d$/.test(day) || +i < 0 || +i > 5) return json({ error: "bad request" }, 400, req);
  const w = await worldDoc(env, day);
  if (b.hide !== undefined) { if (me.uid !== TEACHER) return json({ error: "Only Noa can do this." }, 403, req);
    w.hidden = b.hide ? [...new Set(w.hidden.concat(+i))] : w.hidden.filter((x) => x !== +i); }
  else { const e = WRX.includes(b.e) ? b.e : ""; const m = w.rx[i] || {};
    if (!e || (m[me.uid] && m[me.uid].e === e)) delete m[me.uid];
    else { let n = String(b.name || me.name || "").trim().split(/\s+/)[0] || "Someone"; m[me.uid] = { e, n: n.slice(0, 24) }; }
    w.rx[i] = m; }
  await patch(env, `worldReacts/${day}`, { json: JSON.stringify(w.rx), hidden: JSON.stringify(w.hidden) });
  return json(worldOut(w, me), 200, req);
}

// ---------- what the Buddy park and the members map need to know about people (Dec 24 2026, security check) ----------
// roles/{uid} says who is a private student, who left the club, etc.: only Noa (and each person, their own) can read it now.
// Everyone let in reads clubPublic/parkroles instead: in the park or not, city Noa set, level. Rebuilt every hour here, and by Noa's own Hibi
// (build/cloud.js parkRole) when he opens it. Keep the two parkRole() the same.
const deep = (v) => !v ? null : v.mapValue ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, deep(x)])) : unval(v);
function parkRole(r) {
  const o = {}, shown = r.park === "show" || (r.park !== "hide" && !r.hidden && (r.club === true || (!r.hibiOnly && (r.private === true || !!r.hub))));
  if (shown) { o.park = "show"; if (r.club === false) o.club = false; } else if (r.park === "hide") o.park = "hide"; else if (!r.hidden) o.hibiOnly = true;
  if (r.hidden) o.hidden = true; if (r.loc && r.loc.cc) o.loc = r.loc; if (r.lv) o.lv = r.lv;
  return o;
}
async function parkRoles(env) {
  const all = {}; let page = "";
  do { const d = await fs(env, "GET", "roles?pageSize=300" + (page ? "&pageToken=" + encodeURIComponent(page) : "")); if (!d) break;
    for (const x of d.documents || []) all[x.name.split("/").pop()] = parkRole(Object.fromEntries(Object.entries(x.fields || {}).map(([k, v]) => [k, deep(v)])));
    page = d.nextPageToken || ""; } while (page);
  const uids = Object.keys(all).sort(), js = JSON.stringify(Object.fromEntries(uids.map((u) => [u, all[u]])));
  const cur = plain(await fs(env, "GET", "clubPublic/parkroles")) || {};
  if (uids.length && cur.json !== js) await patch(env, "clubPublic/parkroles", { json: js });
  return { people: uids.length, changed: cur.json !== js };
}

// ---------- club access (same steps as the Members page's "Club" setting) ----------
async function grantClub(env, uid, name) {
  await patch(env, `roles/${uid}`, { club: true });
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  const ids = new Set(meta.clubUids || []);
  if (!ids.has(uid)) { ids.add(uid); meta.clubUids = [...ids].sort(); await setJ(env, TEACHER, "t-hubmeta", meta); }
  await patch(env, `clubAccess/${uid}`, { on: true, name: name || "" });
  const role = plain(await fs(env, "GET", `roles/${uid}`)) || {};
  if (!role.hub && meta.clubFeed) await setJ(env, uid, "hub-view", { v: 1, clubOnly: true, club: meta.clubFeed, updated: new Date().toISOString() });
  else if (role.hub && meta.clubFeed) {   // a private student (My coaching): add the club to the page they already have, right away
    const hv = await getJ(env, uid, "hub-view");
    if (hv && !hv.club) { hv.club = meta.clubFeed; hv.updated = Date.now(); await setJ(env, uid, "hub-view", hv); }
  }
}
async function removeClub(env, uid) {
  if (uid === TEACHER) return;
  await patch(env, `roles/${uid}`, { club: false, clubEnded: String(Date.now()) });   // clubEnded: Noa's 🔔 shows them as "left the club", not "not linked yet"
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  if ((meta.clubUids || []).includes(uid)) { meta.clubUids = meta.clubUids.filter((x) => x !== uid); await setJ(env, TEACHER, "t-hubmeta", meta); }
  await fs(env, "DELETE", `clubAccess/${uid}`).catch(() => {});
  const role = plain(await fs(env, "GET", `roles/${uid}`)) || {};
  if (!role.hub) await setJ(env, uid, "hub-view", null);
  else { const hv = await getJ(env, uid, "hub-view"); if (hv && hv.club) { delete hv.club; hv.updated = Date.now(); await setJ(env, uid, "hub-view", hv); } }   // keep My coaching, remove the club
}

// billing/{uid} is private (only this helper can read it); users/{uid}/data/membership is what the member sees
async function getBill(env, uid) { return plain(await fs(env, "GET", `billing/${uid}`)) || {}; }
async function saveBill(env, uid, b) {
  let prev = {}; try { prev = await getBill(env, uid); } catch (e) {}
  await patch(env, `billing/${uid}`, { ...b, updated: new Date().toISOString() });
  const all = await getBill(env, uid);
  await setJ(env, uid, "membership", {
    status: all.status || "none", kind: all.kind || null, amount: all.amount || null, currency: all.currency || "CLP",
    paidThrough: all.paidThrough || null, graceUntil: all.graceUntil || null, card: all.card || null, provider: all.provider || null, months: all.months || null,
    trialUntil: all.trialUntil || null, trialUsed: !!all.trialUsed, trialLen: all.trialLen || null, updated: new Date().toISOString(),
  });
  try { await payEvent(env, uid, prev, all); } catch (e) { console.log("pay event", e.message); }   // never let a notice break billing
}
// Nov 24 2026: Noa's 🔔 and the nightly email show when a member starts paying on Hibi, when a payment fails and when someone cancels.
// The list is users/{Noa}/data/t-pays (newest first, last 100): {uid, name, email, kind: start|failed|cancel|back, amount, currency, provider, per, at}
const PAYING = ["active", "grace", "canceling"];
async function payEvent(env, uid, prev, all) {
  const was = prev.status || "none", now = all.status || "none";
  const fromPass = prev.provider === "pass" && all.provider !== "pass" && now === "active";   // after a one-time pass they set up the monthly payment
  if ((was === now && !fromPass) || uid === TEACHER) return;
  let kind = fromPass ? "start" : null;
  if (kind) {} else if (now === "active" && was === "grace") kind = "back";                                  // a failed payment went through after all
  else if (now === "active" && !PAYING.includes(was)) kind = "start";                     // first payment set up (also after a trial or a cancellation)
  else if (now === "grace") kind = "failed";
  else if ((now === "canceling" || now === "cancelled") && PAYING.includes(was)) kind = "cancel";
  if (!kind) return;
  const u = plain(await fs(env, "GET", `users/${uid}`)) || {};
  const ev = { uid, name: u.name || all.name || "", email: normEmail(u.email || all.email || ""), kind, amount: all.amount || null, currency: all.currency || "CLP",
    provider: all.provider || null, per: all.kind === "y" ? "year" : all.kind === "pass" ? `${all.months || 2} months` : "month", until: now === "canceling" ? (all.paidThrough || null) : now === "grace" ? (all.graceUntil || null) : null, at: Date.now() };
  const cur = (await getJ(env, TEACHER, "t-pays")) || [];
  await setJ(env, TEACHER, "t-pays", [ev].concat(cur).slice(0, 100));
}

// the member's monthly price: a legacy price Noa set (t-hubmeta.clubPrices, by email) or the standard one
// legacy prices: a price Noa typed on the Members page (t-hubmeta.clubPrices, by email) wins;
// otherwise their Skool price from the club list (US$24 → $24.000, or US$24 on PayPal); otherwise the standard price
const nn = (x) => String(x || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
async function legacyPrice(env, email, name) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  const o = (meta.clubPrices || {})[normEmail(email)];
  if (o) return typeof o === "number" ? { clp: o } : o;
  const ms = (meta.club && meta.club.members) || [];
  const m = ms.find((x) => x.email && normEmail(x.email) === normEmail(email)) || (nn(name) ? ms.find((x) => nn(x.name) === nn(name)) : null);
  if (m && Number(m.price) > 0 && m.per !== "year") return { clp: Number(m.price) * 1000, usd: Number(m.price) };
  return null;
}
// Skool members moving over: their first Hibi payment waits until the day Skool would have charged them (from the club list),
// so nobody pays twice for the same month. Only dates 2–70 days ahead count; otherwise the first payment is today.
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12, ene: 1, abr: 4, ago: 8, dic: 12 };
function parseRenew(s, from) {
  s = String(s || "").trim().toLowerCase(); if (!s) return null;
  let y, mo, d, x;
  if ((x = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, mo, d] = [+x[1], +x[2], +x[3]];
  else if ((x = s.match(/^(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?$/))) [d, mo, y] = [+x[1], +x[2], x[3] ? +x[3] : 0];
  else if ((x = s.match(/([a-zñ]{3})[a-zñ]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?/))) [mo, d, y] = [MONTHS[x[1]], +x[2], x[3] ? +x[3] : 0];
  else if ((x = s.match(/(\d{1,2})\s*(?:de\s+)?([a-zñ]{3})[a-zñ]*\.?(?:\s*(?:de\s+)?(\d{4}))?/))) [d, mo, y] = [+x[1], MONTHS[x[2]], x[3] ? +x[3] : 0];
  if (!mo || !d || mo > 12 || d > 31) return null;
  if (y && y < 100) y += 2000;
  const t = from || today(), ty = +t.slice(0, 4);
  const iso = (yy) => `${yy}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  let r = iso(y || ty); if (!y && r < t) r = iso(ty + 1);
  // a date that already passed means Skool already charged that month: the next charge is a month later (same day)
  for (let i = 0; i < 24 && r < (from ? t : addDays(t, 2)); i++) { let [yy, mm] = r.split("-").map(Number); mm += 1; if (mm > 12) { mm = 1; yy += 1; } const last = new Date(Date.UTC(yy, mm, 0)).getUTCDate(); r = `${yy}-${String(mm).padStart(2, "0")}-${String(Math.min(d, last)).padStart(2, "0")}`; }
  return r;
}
async function rosterFor(env, me) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  const ms = (meta.club && meta.club.members) || [];
  return ms.find((x) => x.email && normEmail(x.email) === normEmail(me.email)) || (nn(me.name) ? ms.find((x) => nn(x.name) === nn(me.name)) : null);
}
// Noa cancelled every Skool renewal on Nov 16, 2026, so each member's Skool access ends on their next Skool date after that day.
// That's when their first Hibi payment happens. The morning after it, club access ends unless they switched (no grace: Noa, Nov 22 2026).
// Yearly Skool members too: their access ends when their paid year does.
const SKOOL_CANCELLED = "2026-11-16";
// Noa can type the exact end date in Hibi members → Club members (m.end, YYYY-MM-DD); otherwise it comes from the Skool export's renewal date
const skoolEnd = (m) => (m && /^\d{4}-\d{2}-\d{2}$/.test(m.end || "") ? m.end : m && m.renew ? parseRenew(m.renew, SKOOL_CANCELLED) : null);
// everyone switches by their end date: no grace days (the payment-failure grace below is separate)
const moveGrace = () => 0;
async function firstCharge(env, me) {
  const b = me.uid ? await getBill(env, me.uid) : {};   // a one-time pass that's still running: the monthly payment starts when it ends
  if (b.provider === "pass" && b.status === "active" && b.paidThrough > today()) return b.paidThrough;
  const r = skoolEnd(await rosterFor(env, me)); if (!r) return null;
  return r >= addDays(today(), 1) && r <= addDays(today(), 70) ? r : null;   // later than that, or already passed: charged today
}
// nightly: Skool members whose Skool membership (month or year) ended and who didn't switch lose club access (not Hibi)
async function skoolMoveCheck(env) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  const ms = (meta.club && meta.club.members) || [], clubUids = new Set(meta.clubUids || []), prices = meta.clubPrices || {};
  if (!ms.length || !clubUids.size) return [];
  const users = await fs(env, "GET", "users?pageSize=300"), byEmail = {};
  for (const d of (users && users.documents) || []) { const u = plain(d) || {}; if (u.email) byEmail[normEmail(u.email)] = d.name.split("/").pop(); }
  const out = [];
  for (const m of ms) {
    const r = skoolEnd(m); if (!r || today() <= addDays(r, moveGrace(m))) continue;
    const pays = (Number(m.price) > 0 || prices[normEmail(m.email)]) && !["free", "direct"].includes(m.status); if (!pays) continue;   // free members (and people who pay Noa directly) stay
    const uid = m.email && byEmail[normEmail(m.email)]; if (!uid || !clubUids.has(uid)) continue;
    let b = await getBill(env, uid);
    if (await pendingSync(env, uid, b)) b = await getBill(env, uid);
    if (["active", "grace", "canceling", "trial"].includes(b.status) || b.moveEnded) continue;
    await removeClub(env, uid);
    await saveBill(env, uid, { status: "ended", moveEnded: true, email: normEmail(m.email), paidThrough: r });
    out.push({ uid, status: "skool month ended, didn't switch" });
  }
  return out;
}
// Reminders for Skool members who haven't switched (Noa, Nov 22 2026): a Hibi message from Noa + the same as an email,
// 3 days before their Skool membership ends, and again on their last day (or right away if their end date already passed
// and the morning check hasn't removed them yet). Each one only once. Sent between 10:00 and 20:59 Chile time (hourly run).
// Noa can change the texts: t-hubmeta.moveNotice3 / t-hubmeta.moveNoticeLast ({name}, {end date}, {deadline}); moveNoticeOff = true stops them.
const MOVE_NOTICE_3 = `Hey {name}! Quick heads-up 💛 Your Skool membership ends on {end date}, and the club now lives here on Hibi.

To keep coming to classes, tap "Switch to Hibi" at the top of the Club page. It's the same price you paid on Skool and takes a minute with Mercado Pago (or PayPal if you're outside Chile). Your first Hibi payment only happens on {end date}, so you never pay twice.

If you haven't switched by then, your club access pauses the next morning at 6 am. Everything else on Hibi stays: your words, notes and buddy.

Any questions, just reply here. See you in class! ✨`;
const MOVE_NOTICE_PAUSED = `Hey {name}! Quick heads-up 💛 Your Skool membership ended on {end date}, and the club now lives here on Hibi, so your club access is paused for now.

To come back, tap "Switch to Hibi" at the top of the Club page. It's the same price you paid on Skool and takes a minute with Mercado Pago (or PayPal if you're outside Chile). You're back in as soon as it's done.

Everything else on Hibi stays: your words, notes and buddy. Any questions, just reply here. Hope to see you in class! ✨`;
// Noa sends this one by hand to someone whose club access already paused: t-hubmeta.movePausedSend = ["email", …]
// (hubsync or Claude adds it); the next run (hourly, or the deploy) sends it once and empties the list.
async function sendPaused(env, meta, byEmail, email) {
  const m = ((meta.club && meta.club.members) || []).find((x) => x.email && normEmail(x.email) === normEmail(email)); if (!m) return "not on the club list";
  const u = byEmail[normEmail(email)]; if (!u) return "not on Hibi";
  const first = String(u.name || m.name || "").split(/\s+/)[0] || "there", end = skoolEnd(m);
  const text = MOVE_NOTICE_PAUSED.replace(/\{name\}/g, first).replace(/\{end ?date\}/gi, longDate(end));
  await noaMessage(env, u.uid, u.name || m.name, text);
  const mm = moveMail(text, true, longDate(end)); if (env.RESEND_API_KEY) await sendMail(env, u.email, mm.subject, mm.html, mm.text); await markMailed(env, u.uid).catch(() => {});
  const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", [{ uid: u.uid, name: u.name || m.name || "", email: normEmail(u.email), from: "Noa", at: Date.now(), why: "Skool ended, club paused: how to come back (message + email)" }].concat(cur).slice(0, 100));
  return "sent";
}
// Dec 16 2026 (Noa): club-list members with gift:true had a free period (e.g. Mafer's free access, passed on to her by Magda); same reminders and pause, their own words (no Skool)
const GIFT_NOTICE_3 = `Hey {name}! Quick heads-up 💛 Your free access to Noa's English Club ends on {end date}.

To keep coming to classes, tap "Subscribe" at the top of the Club page. It takes a minute with Mercado Pago (or PayPal if you're outside Chile), and your first payment only happens on {end date}.

If you haven't subscribed by then, your club access pauses the next morning at 6 am. Everything else on Hibi stays: your words, notes and buddy.

Any questions, just reply here. See you in class! ✨`;
const GIFT_NOTICE_LAST = `Hey {name}! Quick heads-up 💛 Your free access to Noa's English Club {ended}.

To keep coming to classes, tap "Subscribe" at the top of the Club page. It takes a minute with Mercado Pago (or PayPal if you're outside Chile).

If you haven't subscribed by tonight, your club access pauses {deadline} at 6 am. Everything else on Hibi stays: your words, notes and buddy. You can come back anytime from the Club page.

Any questions, just reply here. Hope to see you in class! ✨`;
const MOVE_NOTICE_LAST = `Hey {name}! Quick heads-up 💛 Your Skool membership {ended}, and the club now lives here on Hibi.

To keep coming to classes, tap "Switch to Hibi" at the top of the Club page. It's the same price you paid on Skool and takes a minute with Mercado Pago (or PayPal if you're outside Chile).

If you haven't switched by tonight, your club access pauses {deadline} at 6 am. Everything else on Hibi stays: your words, notes and buddy. You can come back anytime from the Club page.

Any questions, just reply here. Hope to see you in class! ✨`;
const chileNow = () => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santiago", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value])); return { day: `${p.year}-${p.month}-${p.day}`, hour: +p.hour % 24 }; };
// this message was already emailed: the hourly "you have an unread message" email skips it (no second email about the same thing)
async function markMailed(env, uid) {
  const tid = [TEACHER, uid].sort().join("_"), log = await mailLogFor(env); log.done[tid] = Date.now() + 60000;
  await patch(env, "billingConfig/mailnotif", { json: JSON.stringify(log) });
}
async function noaMessage(env, uid, name, text) {   // a Hibi message from Noa (🔔 → 💬 Messages), same as the trial welcome
  const tid = [TEACHER, uid].sort().join("_"), now = Date.now();
  const S = (v) => ({ stringValue: String(v) }), I = (v) => ({ integerValue: String(v) });
  await fs(env, "PATCH", `dms/${tid}?updateMask.fieldPaths=members&updateMask.fieldPaths=json&updateMask.fieldPaths=at&updateMask.fieldPaths=r_${TEACHER}`, { fields: {
    members: { arrayValue: { values: [TEACHER, uid].sort().map(S) } },
    json: S(JSON.stringify({ names: { [TEACHER]: "Noa", [uid]: name || "" }, last: { text: text.slice(0, 120), from: TEACHER, at: now } })),
    at: I(now), ["r_" + TEACHER]: I(now) } });
  await fs(env, "POST", `dms/${tid}/msgs?documentId=${now.toString(36)}w${Math.random().toString(36).slice(2, 7)}`, { fields: { from: S(TEACHER), at: I(now), json: S(JSON.stringify({ text })) } });
}

// ---------- Hibi 3.0 email look (Tech Grunge, Nov 27 2026). Off until the redesign launches: flip MAIL_V3 to true then. ----------
// Light paper look by default; mail apps that follow dark mode (Apple Mail, iOS, some Outlook) get the Night look.
const MAIL_V3 = true;
function mailFrame(innerHtml, cta, foot) {
  const btn = cta ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 6px"><tr><td class="hb-btn" style="background:#1A1A1A;border:2px solid #1A1A1A;box-shadow:4px 4px 0 #F2D21B">
<a href="${cta.href}" style="display:inline-block;padding:12px 20px;font:700 14px/1 'Space Mono',Menlo,Consolas,monospace;letter-spacing:.06em;text-transform:uppercase;color:#F3F1EA;text-decoration:none">${escH(cta.label)} &rarr;</a></td></tr></table>` : "";
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="color-scheme" content="light dark"><meta name="supported-color-schemes" content="light dark">
<style>
@media (prefers-color-scheme: dark){ .hb-bg{background:#0F0F10!important} .hb-card{background:#1A1A1C!important;border-color:#ECECE4!important;border-top-color:#F2D21B!important} .hb-ink,.hb-ink p,.hb-ink b{color:#ECECE4!important}
 .hb-mut{color:#A7A39A!important} .hb-rule{border-color:#3A3A3E!important} .hb-btn{background:#ECECE4!important;border-color:#ECECE4!important} .hb-btn a{color:#0F0F10!important} .hb-logo{color:#1A1A1A!important} }
</style></head>
<body style="margin:0;padding:0" class="hb-bg"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="hb-bg" style="background:#E8E6DF;padding:28px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:540px">
<tr><td style="padding:0 0 14px">
 <span class="hb-logo" style="display:inline-block;background:#F2D21B;color:#1A1A1A;font:400 26px/1 'Saira',Arial,Helvetica,sans-serif;letter-spacing:.02em;padding:5px 9px 4px">HIBI</span>
 <span class="hb-ink" style="font:400 18px/1 'Hiragino Sans','Noto Sans JP',sans-serif;color:#1A1A1A;padding:0 8px">日々</span>
 <span class="hb-mut" style="font:700 10px/1 'Space Mono',Menlo,Consolas,monospace;letter-spacing:.14em;color:#5B574E">DAY BY DAY</span>
</td></tr>
<tr><td class="hb-card hb-ink" style="background:#F3F1EA;border:1.5px solid #1A1A1A;border-top:5px solid #F2D21B;padding:26px 26px 22px;font:400 16px/1.6 'Saira',Arial,Helvetica,sans-serif;color:#1A1A1A">
${innerHtml}
${btn}
</td></tr>
<tr><td class="hb-mut" style="padding:14px 4px 0;font:400 12px/1.55 'Space Mono',Menlo,Consolas,monospace;color:#5B574E">${foot || ""}</td></tr>
<tr><td class="hb-mut hb-rule" style="padding:12px 4px 0;font:700 10px/1 'Space Mono',Menlo,Consolas,monospace;letter-spacing:.12em;color:#8A867C;border-top:1px dashed #B9B5AA">HIBI.CL &middot; NOA'S ENGLISH COMPANION</td></tr>
</table></td></tr></table></body></html>`;
}
function moveMail(text, last, endLong, gift) {
  const paras = text.split(/\n\s*\n/).map((p) => `<p>${escH(p).replace(/"Switch to Hibi"/, "<b>Switch to Hibi</b>").replace(/"Subscribe"/, "<b>Subscribe</b>")}</p>`);
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1f2937;max-width:520px">
${paras.slice(0, -1).join("\n")}
<p><a href="${SITE}#club" style="display:inline-block;background:#3FB37F;color:#fff;text-decoration:none;font-weight:700;padding:10px 18px;border-radius:999px">Go to the Club page</a></p>
${paras.slice(-1).join("")}
<p>Noa</p>
<p style="color:#6b7280;font-size:13px">You're getting this because you're a member of Noa's English Club. This message is also waiting for you on Hibi (🔔 → 💬 Messages).</p>
</div>`;
  const html3 = mailFrame(paras.slice(0, -1).join("\n") + paras.slice(-1).join("") + "<p>Noa</p>", { href: SITE + "#club", label: "Go to the Club page" },
    "You're getting this because you're a member of Noa's English Club. This message is also waiting for you on Hibi (🔔 → 💬 Messages).");
  return { subject: last ? "Keep your spot in Noa's English Club 💛" : gift ? "Your free club access ends on " + endLong + " 💛" : "Your club is moving to Hibi: switch by " + endLong + " 💛", html: MAIL_V3 ? html3 : html, text: text + `\n\nGo to the Club page: ${SITE}#club\n\nNoa` };
}
async function skoolMoveNotify(env, force) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  // Dec 15 2026: one-off Hibi messages from Noa to specific members (the nightly helper can't write in Hibi's private chats):
  // t-hubmeta.noaMsgQueue = [{uid, name, text}] → sent on the next hourly run, listed in Noa's 🔔 (t-mailsent), then the list is emptied
  if ((meta.noaMsgQueue || []).length) {
    const done = [];
    for (const q of meta.noaMsgQueue) { try { if (q && q.uid && q.text) { await noaMessage(env, q.uid, q.name || "", String(q.text)); done.push({ uid: q.uid, name: q.name || "", from: "Noa", at: Date.now(), why: "Message: " + String(q.text).slice(0, 60) }); } } catch (e) { console.log("noaMsgQueue", e.message); } }
    const fresh = (await getJ(env, TEACHER, "t-hubmeta")) || {}; fresh.noaMsgQueue = []; await setJ(env, TEACHER, "t-hubmeta", fresh);
    if (done.length) { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", done.concat(cur).slice(0, 100)); }
  }
  if (meta.moveNoticeOff) return { off: true };
  const ch = chileNow(); if (!force && (ch.hour < 10 || ch.hour > 20)) return { waiting: "outside 10:00–20:59 Chile time" };
  const ms = (meta.club && meta.club.members) || [], clubUids = new Set(meta.clubUids || []), prices = meta.clubPrices || {};
  if (!ms.length || !clubUids.size) return { sent: 0 };
  const st = plain(await fs(env, "GET", "billingConfig/movenotify")) || {}; let log = {}; try { log = JSON.parse(st.json || "{}") || {}; } catch (e) {}
  const users = await fs(env, "GET", "users?pageSize=300"), byEmail = {};
  for (const d of (users && users.documents) || []) { const u = plain(d) || {}; if (u.email) byEmail[normEmail(u.email)] = { uid: d.name.split("/").pop(), email: u.email, name: u.name || "" }; }
  let pausedSent = 0;
  if ((meta.movePausedSend || []).length) {
    for (const em of meta.movePausedSend) { try { if ((await sendPaused(env, meta, byEmail, em)) === "sent") pausedSent++; } catch (e) { console.log("paused notice", e.message); } }
    const fresh = (await getJ(env, TEACHER, "t-hubmeta")) || {}; fresh.movePausedSend = []; await setJ(env, TEACHER, "t-hubmeta", fresh);
  }
  const sentList = [], skipped = {}; let sent = 0, errors = 0; const skip = (k) => (skipped[k] = (skipped[k] || 0) + 1);
  for (const m of ms) {
    const end = skoolEnd(m); if (!end) continue;
    const stage = ch.day >= end ? "last" : ch.day >= addDays(end, -3) ? "3d" : null; if (!stage) continue;
    const pays = (Number(m.price) > 0 || prices[normEmail(m.email)]) && !["free", "direct"].includes(m.status); if (!pays) continue;
    if (m.status === "leaving" || m.noMoveNotice) { skip("leaving the club"); continue; }   // told Noa they won't continue: no reminders (still removed at the end)
    const u = m.email && byEmail[normEmail(m.email)]; if (!u) { skip("not on Hibi"); continue; } if (!clubUids.has(u.uid)) { skip("not in the club on Hibi"); continue; }
    const key = `${u.uid}:${stage}:${end}`; if (log[key]) { skip("already sent"); continue; }
    try {
      let b = await getBill(env, u.uid);
      if ((b.mpPending || b.ppPending) && await pendingSync(env, u.uid, b)) b = await getBill(env, u.uid);   // they paid but never came back to Hibi
      if (["active", "grace", "canceling", "trial"].includes(b.status)) { skip("switched: " + b.status); continue; } if (b.moveEnded) { skip("already removed"); continue; }
      if (b.mpPending || b.ppPending) skip("started paying but didn't finish (reminded)");
      const first = String(u.name || m.name || "").split(/\s+/)[0] || "there";
      const ended = end === ch.day ? "ends today (" + longDate(end) + ")" : "ended on " + longDate(end);
      const deadline = "tomorrow (" + longDate(addDays(ch.day, 1)) + ")";
      const text = String(m.gift ? (stage === "3d" ? GIFT_NOTICE_3 : GIFT_NOTICE_LAST) : stage === "3d" ? meta.moveNotice3 || MOVE_NOTICE_3 : meta.moveNoticeLast || MOVE_NOTICE_LAST)
        .replace(/\{name\}/g, first).replace(/\{end ?date\}/gi, longDate(end)).replace(/\{ended\}/g, ended).replace(/\{deadline\}/g, deadline);
      await noaMessage(env, u.uid, u.name || m.name, text);
      const mm = moveMail(text, stage === "last", longDate(end), !!m.gift);
      if (env.RESEND_API_KEY) await sendMail(env, u.email, mm.subject, mm.html, mm.text);
      await markMailed(env, u.uid).catch(() => {});
      log[key] = Date.now(); sent++;
      sentList.push({ uid: u.uid, name: u.name || m.name || "", email: normEmail(u.email), from: "Noa", at: Date.now(), why: m.gift ? (stage === "3d" ? "Free period ends in 3 days (message + email)" : "Free period ended: last day to subscribe (message + email)") : stage === "3d" ? "Skool ends in 3 days (message + email)" : "Skool ended: last day to switch (message + email)" });
    } catch (e) { errors++; console.log("move notice", e.message); }
  }
  if (sent) {
    await patch(env, "billingConfig/movenotify", { json: JSON.stringify(log) });
    const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", sentList.concat(cur).slice(0, 100));
  }
  return { sent, errors, skipped, pausedSent };   // counts only: the deploy log is public
}
// ---------- special club classes with a minimum number of sign-ups (Noa, Dec 7 2026) ----------
// A class in the weekly post with "min" happens only if at least that many members tap "I'm going" before its cutoff ("cut" hours before, default 6).
// Hourly (:07) after the cutoff this decides ONCE: saves it in clubStats/_specials (members' Hibi shows "It's on" / "Cancelled"),
// sends a Hibi message from Noa to everyone who signed up, and lists those messages in Noa's 🔔 (t-mailsent). Noa's own "I'm going" doesn't count.
function chileMs(iso, hm) {
  const [y, m, d] = iso.split("-").map(Number), [h, mi] = String(hm || "20:00").split(":").map(Number), guess = Date.UTC(y, m - 1, d, h, mi);
  const off = (t) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Santiago", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(t)).map((x) => [x.type, x.value])); return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - t; };
  return guess - off(guess - off(guess));
}
// Dec 9 2026 (Noa): club Secret Santa, English edition. Members sign up on Hibi (clubVotes, poll SANTA.id, field likes) until the sign-up deadline;
// this hourly run then draws the names (one big circle, so nobody gets themselves), writes each person's match to users/{uid}/data/santa
// (only they can read it) and sends them a Hibi message. Gifts (a short poem + a series/book/podcast recommendation) are written by each
// member to their own users/{uid}/data/santa-gift; reminders go out on Thu (10:00) and Sat (12:00) to whoever hasn't sent one;
// after the reveal party each person's santa doc gets the gift they received. Noa's overview: users/{Noa}/data/t-santa.
// Fewer than SANTA.min sign-ups: nothing is drawn until Noa taps "Draw anyway" on Hibi (t-santa.force) or cancels (t-santa.cancel).
const SANTA = { id: "santa26", signup: ["2026-12-15", "20:00"], gift: ["2026-12-21", "14:00"], party: ["2026-12-21", "20:00"], min: 6, zoom: "https://us06web.zoom.us/j/87831226919", rem: [["2026-12-17", "10:00"], ["2026-12-19", "12:00"], ["2026-12-21", "10:00"]] };   // gift deadline moved from Sat 19 23:59 to Mon 21 14:00 (Noa, Dec 20 2026), plus a 3rd reminder that morning
async function santaRun(env) {
  const now = Date.now(), cut = chileMs(...SANTA.signup), party = chileMs(...SANTA.party);
  if (now < cut || now > party + 10 * 86400000) return { santa: "not now" };
  const st = (await getJ(env, TEACHER, "t-santa")) || {};
  if (st.cancel) return { santa: "cancelled" };
  const save = () => setJ(env, TEACHER, "t-santa", st);
  if (!st.drawn) {
    const r = await fs(env, "POST", FS + ":runQuery", { structuredQuery: { from: [{ collectionId: "clubVotes" }], where: { fieldFilter: { field: { fieldPath: "poll" }, op: "EQUAL", value: { stringValue: SANTA.id } } }, limit: 300 } });
    const list = (r || []).filter((x) => x.document).map((x) => plain(x.document)).filter((v) => v.uid && v.opt);   // Noa plays too (Dec 10 2026)
    st.n = list.length;
    if (list.length < 2 || (list.length < SANTA.min && !st.force)) { if (!st.short) { st.short = true; await save(); } return { santa: "waiting for Noa", n: list.length }; }
    for (let i = list.length - 1; i > 0; i--) { const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [list[i], list[j]] = [list[j], list[i]]; }
    st.pairs = list.map((v, i) => { const to = list[(i + 1) % list.length]; return { uid: v.uid, name: v.name || "", to: to.uid, toName: to.name || "", toLikes: String(to.likes || "").slice(0, 160) }; });
    st.drawn = now; st.short = false; await save();
    const sent = [];
    for (const p of st.pairs) {
      await setJ(env, p.uid, "santa", { to: p.to, toName: p.toName, toLikes: p.toLikes, drawn: now });
      const first = p.name.split(/\s+/)[0] || "there";
      if (p.uid === TEACHER) continue;   // Noa sees his person on his own card
      try { await noaMessage(env, p.uid, p.name, `Hi ${first}! 🎅 The Secret Santa names are drawn. Open Hibi to see who you got (it's on Home and on the Club page). Send your gift on Hibi by Saturday, December 19: a short poem + a series, book or podcast you recommend for them. Shh, it's a secret! 🤫`); sent.push({ uid: p.uid, name: p.name, from: "Noa", at: Date.now(), why: "Secret Santa: your match is ready" }); } catch (e) { console.log("santa message", e.message); }
    }
    if (sent.length) { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", sent.concat(cur).slice(0, 100)); }
    return { santa: "drawn", n: st.pairs.length };
  }
  // gifts: who sent one
  const gifts = {};
  for (const p of st.pairs || []) { try { const g = await getJ(env, p.uid, "santa-gift"); if (g && (g.poem || g.title)) gifts[p.uid] = g; } catch (e) {} }
  st.sent = Object.keys(gifts);
  for (let k = 0; k < SANTA.rem.length; k++) {
    const key = "rem" + k; if (st[key] || now < chileMs(...SANTA.rem[k]) || now > chileMs(...SANTA.gift)) continue;
    st[key] = now; const sent = [];
    for (const p of st.pairs || []) {
      if (gifts[p.uid] || p.uid === TEACHER) continue; const first = p.name.split(/\s+/)[0] || "there";
      const who = p.to === TEACHER ? "your person" : p.toName.split(/\s+/)[0];   // messages come from Noa's account: never name him as someone's person
      const text = k === 0 ? `Hi ${first}! 🎁 2 days left to send your Secret Santa gift for ${who}: a short poem + a recommendation. It's on Hibi (Home → Secret Santa). Deadline: Saturday, December 19.` : k === 1 ? `Hi ${first}! ⏰ Last call: your Secret Santa gift is due tonight. Write your short poem and your recommendation on Hibi (Home → Secret Santa) so ${who} gets a gift on Monday! 🎄` : `Hi ${first}! 🎁 Good news: you have a little more time. Send your Secret Santa gift for ${who} (a short poem + a recommendation) on Hibi (Home → Secret Santa) by today at 2 pm, before tonight's party. 🎄`;
      try { await noaMessage(env, p.uid, p.name, text); sent.push({ uid: p.uid, name: p.name, from: "Noa", at: Date.now(), why: "Secret Santa: gift reminder" }); } catch (e) { console.log("santa reminder", e.message); }
    }
    if (sent.length) { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", sent.concat(cur).slice(0, 100)); }
  }
  // after the reveal party: everyone keeps the gift they received on Hibi
  if (!st.delivered && now > party + 90 * 60000) {
    const extra = ((await getJ(env, TEACHER, "t-hubmeta")) || {}).santaExtra || {};   // {recipient uid: {from,poem,kind,title,why}}: gifts that reached Noa outside Hibi (Dec 21 2026)
    for (const p of st.pairs || []) { const g = gifts[p.uid] || extra[p.to] || (st.backup && st.backup[p.to]); if (!g) continue;
      const cur = (await getJ(env, p.to, "santa")) || {}; cur.got = { from: g.from || (g.backup ? "Noa (backup Santa)" : p.name), poem: String(g.poem || "").slice(0, 2000), kind: g.kind || "", title: String(g.title || "").slice(0, 120), why: String(g.why || "").slice(0, 400) };
      await setJ(env, p.to, "santa", cur); }
    st.delivered = now;
  } else if (st.delivered) {   // a gift added to t-hubmeta.santaExtra after the delivery still reaches its person (only if they have none yet)
    const extra = ((await getJ(env, TEACHER, "t-hubmeta")) || {}).santaExtra || {};
    for (const p of st.pairs || []) { const g = extra[p.to]; if (!g) continue; const cur = (await getJ(env, p.to, "santa")) || {}; if (cur.got && (!g.fix || cur.got.fix === g.fix)) continue;   // fix: a new value there corrects a gift already delivered, once
      cur.got = { fix: g.fix || "", from: g.from || "Noa", poem: String(g.poem || "").slice(0, 2000), kind: g.kind || "", title: String(g.title || "").slice(0, 120), why: String(g.why || "").slice(0, 400) }; await setJ(env, p.to, "santa", cur); }
  }
  await save();
  return { santa: "running", sent: st.sent.length, of: (st.pairs || []).length };
}
async function specialsRun(env) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {}, posts = ((meta.clubFeed || {}).posts || []).slice(-2), now = Date.now();
  const todo = [];
  for (const p of posts) for (const c of p.classes || []) {
    if (!(Number(c.min) > 0) || !/^\d{4}-\d\d-\d\d$/.test(c.date || "")) continue;
    const start = chileMs(c.date, c.time || "20:00"), cut = start - (Number(c.cut) || 6) * 3600000;
    if (now >= cut && now < start + 3 * 3600000) todo.push({ p, c, start, wd: new Date(c.date + "T12:00:00Z").getUTCDay() });
  }
  if (!todo.length) return { decided: 0 };
  const doc = plain(await fs(env, "GET", "clubStats/_specials")) || {}; let st = {}; try { st = JSON.parse(doc.json || "{}") || {}; } catch (e) {}
  const sentList = []; let decided = 0;
  for (const { p, c, start, wd } of todo) {
    const key = p.week + "_" + wd; if (st[key]) continue;
    const r = await fs(env, "POST", FS + ":runQuery", { structuredQuery: { from: [{ collectionId: "clubVotes" }], where: { fieldFilter: { field: { fieldPath: "poll" }, op: "EQUAL", value: { stringValue: "r_" + p.week } } }, limit: 300 } });
    const going = (r || []).filter((x) => x.document).map((x) => plain(x.document)).filter((v) => v.uid && v.uid !== TEACHER && String(v.opt || "").split(",").includes(String(wd)));
    const on = going.length >= Number(c.min), title = [c.name, c.title].filter(Boolean).join(": ") || "the special class";
    const hm = new Date(start).toLocaleTimeString("en-US", { timeZone: "America/Santiago", hour: "numeric", minute: "2-digit" });
    st[key] = { on, n: going.length, min: Number(c.min), at: now }; decided++;
    await patch(env, "clubStats/_specials", { json: JSON.stringify(st) });
    for (const v of going) {
      const first = String(v.name || "").split(/\s+/)[0] || "there";
      const text = on
        ? `Hi ${first}! 🎉 ${title} is ON: ${going.length} people signed up. See you ${longDate(c.date)} at ${hm} (Chile time). The Zoom link is on Hibi → Club → This week.`
        : `Hi ${first}! Thanks for signing up for ${title}. 😕 This time fewer than ${c.min} people signed up, so it won't happen on ${longDate(c.date)}. We'll try again soon, and the regular classes are on as usual!`;
      try { await noaMessage(env, v.uid, v.name, text); sentList.push({ uid: v.uid, name: v.name || "", from: "Noa", at: Date.now(), why: (on ? "Special class is on: " : "Special class cancelled: ") + title }); }
      catch (e) { console.log("special message", e.message); }
    }
  }
  if (sentList.length) { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", sentList.concat(cur).slice(0, 100)); }
  return { decided, messages: sentList.length };   // counts only: the deploy log is public
}
// what a club member who still pays on Skool will pay on Hibi (for the "Move your membership to Hibi" card)
async function myPrice(env, req) {
  const me = await whoIs(env, req); if (!me) return json({ error: "Please sign in again." }, 401, req);
  try { const b0 = await getBill(env, me.uid); if (b0.mpPending || b0.ppPending) await pendingSync(env, me.uid, b0); } catch (e) {}   // they paid but never came back to Hibi
  const m = await rosterFor(env, me);
  const p = await legacyPrice(env, me.email, me.name);
  const o = { clp: Number(p && p.clp) || STD_MONTH, usd: Number(p && p.usd) || STD_MONTH_USD, legacy: !!p, onList: !!m, renew: (m && m.renew) || null, start: await firstCharge(env, me) };
  const end = skoolEnd(m); if (end && !o.start && end <= addDays(today(), 1)) { o.ended = end; o.switchBy = addDays(end, moveGrace(m)); }
  if (p && p.usd && !p.clp) o.usdOnly = true;
  if (m && m.per === "year" && !o.start && !o.ended) o.annual = true;   // within 70 days of the end of their Skool year they get the normal switch card
  if (m && !(Number(m.price) > 0) && !p) o.free = true;
  const ps = passFor(await getJ(env, TEACHER, "t-hubmeta"), me.email);
  if (ps && !((await passState(env))[ps.key] || {}).pay) o.pass = { clp: ps.clp, months: ps.months, url: new URL(req.url).origin + "/api/club-pass?k=" + ps.key };
  if (m && m.gift) o.gift = true;   // Dec 16 2026: a free period that ends (not Skool): the Club page says "Subscribe", not "Switch"
  return json(o, 200, req);
}
async function priceFor(env, email, name) { const p = await legacyPrice(env, email, name); return Number(p && p.clp) || STD_MONTH; }

// ---------- PayPal (US dollars, for members outside Chile) ----------
const STD_MONTH_USD = 35, STD_YEAR_USD = 210;
const ppBase = (env) => (env.PAYPAL_ENV === "live" ? "https://api-m.paypal.com" : "https://api-m.sandbox.paypal.com");
const ppEnv = (env) => (env.PAYPAL_ENV === "live" ? "live" : "sandbox");
let ppTok = null;
async function pp(env, method, path, body) {
  if (!ppTok || ppTok.exp < Date.now() + 60000) {
    const r = await fetch(ppBase(env) + "/v1/oauth2/token", { method: "POST", headers: { authorization: "Basic " + btoa(env.PAYPAL_CLIENT_ID + ":" + env.PAYPAL_SECRET), "content-type": "application/x-www-form-urlencoded" }, body: "grant_type=client_credentials" });
    const d = await r.json().catch(() => ({})); if (!d.access_token) throw new Error("PayPal keys: " + (d.error_description || d.error || r.status));
    ppTok = { tok: d.access_token, exp: Date.now() + d.expires_in * 1000 };
  }
  const r = await fetch(ppBase(env) + path, { method, headers: { authorization: "Bearer " + ppTok.tok, "content-type": "application/json", prefer: "return=representation" }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 204) return {};
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error("PayPal " + path.split("?")[0] + ": " + (d.message || d.name || r.status)); e.status = r.status; throw e; }
  return d;
}
async function usdFor(env, email, name) { const p = await legacyPrice(env, email, name); return Number(p && p.usd) || STD_MONTH_USD; }
async function ppPlan(env, kind, usd) {           // PayPal makes its own plan ids: remember them in billingConfig/paypal-<env>
  const cfgPath = `billingConfig/paypal-${ppEnv(env)}`, cfg = plain(await fs(env, "GET", cfgPath)) || {};
  const key = `plan_${kind}_${String(usd).replace(".", "_")}`;
  if (cfg[key]) return cfg[key];
  let product = cfg.product;
  if (!product) { const pr = await pp(env, "POST", "/v1/catalogs/products", { name: "Noa's English Club", type: "SERVICE", category: "EDUCATIONAL_AND_TEXTBOOKS" }); product = pr.id; await patch(env, cfgPath, { product }); }
  const plan = await pp(env, "POST", "/v1/billing/plans", { product_id: product, name: `Noa's English Club (${kind === "y" ? "yearly" : "monthly"}, US$${usd})`, status: "ACTIVE",
    billing_cycles: [{ frequency: { interval_unit: kind === "y" ? "YEAR" : "MONTH", interval_count: 1 }, tenure_type: "REGULAR", sequence: 1, total_cycles: 0, pricing_scheme: { fixed_price: { value: String(usd), currency_code: "USD" } } }],
    payment_preferences: { auto_bill_outstanding: true, payment_failure_threshold: 2, setup_fee_failure_action: "CANCEL" } });
  await patch(env, cfgPath, { [key]: plan.id });
  return plan.id;
}
async function ppSubscribe(env, req, url, me, body) {
  if (!env.PAYPAL_CLIENT_ID) return json({ error: "PayPal isn't set up yet." }, 400, req);
  const kind = body.plan === "yearly" ? "y" : "m";
  const usd = body.plan === "test" && TESTERS.includes(me.uid) ? 1 : kind === "y" ? STD_YEAR_USD : await usdFor(env, me.email, me.name);
  const b = await getBill(env, me.uid);
  const up = !!body.upgrade && kind === "y" && b.status === "active" && b.kind === "m" && b.provider === "paypal" && b.ppEnv === ppEnv(env) && !!b.ppSubId;
  if (!up && ["active", "grace", "canceling"].includes(b.status) && ((b.provider === "paypal" && b.ppEnv === ppEnv(env)) || (b.provider !== "paypal" && b.subscriptionId && sameEnv(env, b)))) return json({ error: "You already have an active membership." }, 400, req);
  const plan = await ppPlan(env, kind, usd);
  const start = up ? (b.paidThrough && b.paidThrough > today() ? b.paidThrough : null) : kind === "m" && usd > 1 ? await firstCharge(env, me) : null;
  const sub = await pp(env, "POST", "/v1/billing/subscriptions", Object.assign(start ? { start_time: start + "T15:00:00Z" } : {}, { plan_id: plan, custom_id: me.uid,
    application_context: { brand_name: "Noa's English Club", user_action: "SUBSCRIBE_NOW", shipping_preference: "NO_SHIPPING", return_url: url.origin + "/api/paypal-return", cancel_url: SITE + "?membership=fail#club" } }));
  const link = (sub.links || []).find((l) => l.rel === "approve");
  await patch(env, `billing/${me.uid}`, { email: me.email, name: me.name, ppPending: sub.id, ppPendingKind: kind, ppPendingUsd: usd, ppUpFrom: up ? b.ppSubId : null });
  return json({ url: link && link.href }, 200, req);
}
async function ppReturn(env, req, url) {
  const id = url.searchParams.get("subscription_id");
  if (!id) return Response.redirect(SITE + "?membership=fail#club", 303);
  let sub = await pp(env, "GET", `/v1/billing/subscriptions/${id}`);
  const uid = sub.custom_id; if (!uid) return Response.redirect(SITE + "?membership=fail#club", 303);
  for (let i = 0; i < 4 && sub.status === "APPROVED"; i++) { await new Promise((r) => setTimeout(r, 1500)); sub = await pp(env, "GET", `/v1/billing/subscriptions/${id}`); }
  if (!["ACTIVE", "APPROVED"].includes(sub.status)) return Response.redirect(SITE + "?membership=fail#club", 303);
  await ppFinalize(env, id, sub);
  const bb = await getBill(env, uid);
  return Response.redirect(SITE + (bb.upgraded === today() && bb.kind === "y" ? "?membership=yearly#club" : "?membership=ok#club"), 303);
}
async function ppFinalize(env, id, sub) {
  const uid = sub.custom_id; if (!uid) return null;
  const b = await getBill(env, uid);
  if (b.provider === "paypal" && b.ppSubId === id && b.status === "active") return uid;
  const kind = b.ppPendingKind || "m", usd = Number(b.ppPendingUsd) || STD_MONTH_USD;
  const next = sub.billing_info && sub.billing_info.next_billing_time;
  const upFrom = b.ppUpFrom && b.ppUpFrom !== id ? b.ppUpFrom : null;   // switched to yearly: stop the monthly one (its paid month stays)
  if (upFrom) await pp(env, "POST", `/v1/billing/subscriptions/${upFrom}/cancel`, { reason: "Switched to yearly on Hibi" }).catch((e) => console.log("cancel old monthly", e.message));
  let paidThrough = next ? next.slice(0, 10) : addDays(today(), kind === "y" ? 365 : 31);
  if (upFrom && b.paidThrough && b.paidThrough > paidThrough) paidThrough = b.paidThrough;
  await saveBill(env, uid, { provider: "paypal", ppSubId: id, ppEnv: ppEnv(env), kind, amount: usd, currency: "USD", card: "PayPal", status: "active",
    paidThrough, graceUntil: null, since: b.since || today(), ppPending: null, ppUpFrom: null, upgraded: upFrom ? today() : (b.upgraded || null) });
  await grantClub(env, uid, b.name || "");
  if (b.trialUsed && !upFrom) { await trialLog(env, uid, { status: "joined", joined: Date.now() }).catch(() => {}); await trackerRow(env, { email: b.email, status: "joined" }); }
  return uid;
}
async function ppNightly(env, uid, b) {
  if (b.ppEnv !== ppEnv(env)) return null;
  const sub = await pp(env, "GET", `/v1/billing/subscriptions/${b.ppSubId}`);
  const bi = sub.billing_info || {}, next = (bi.next_billing_time || "").slice(0, 10);
  const failed = bi.last_failed_payment && bi.last_failed_payment.time ? bi.last_failed_payment.time.slice(0, 10) : null;
  const lastPaid = bi.last_payment && bi.last_payment.time ? bi.last_payment.time.slice(0, 10) : null;
  let status, graceUntil = null, paidThrough = b.paidThrough || null;
  if (sub.status === "ACTIVE" && !(failed && (!lastPaid || failed > lastPaid))) { status = "active"; paidThrough = next || paidThrough; }
  else if (sub.status === "CANCELLED" || sub.status === "EXPIRED" || b.status === "canceling") { status = paidThrough && paidThrough >= today() ? "canceling" : "ended"; }
  else { graceUntil = addDays(failed || today(), GRACE_DAYS); status = today() <= graceUntil ? "grace" : "ended"; }
  await saveBill(env, uid, { status, graceUntil, paidThrough });
  if (status === "ended" && b.status !== "ended") { await removeClub(env, uid); if (!["CANCELLED", "EXPIRED"].includes(sub.status)) await pp(env, "POST", `/v1/billing/subscriptions/${b.ppSubId}/cancel`, { reason: "Payment didn't go through" }).catch(() => {}); }
  return status;
}

// ---------- Mercado Pago (pesos, automatic monthly/yearly card charge; works for a persona natural) ----------
async function mp(env, method, path, body) {
  const r = await fetch("https://api.mercadopago.com" + path, { method, headers: { authorization: "Bearer " + env.MP_ACCESS_TOKEN, "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error("Mercado Pago " + path.split("?")[0].replace(/\/[\w-]{12,}/, "/…") + ": " + (d.message || d.error || r.status)); e.status = r.status; throw e; }
  return d;
}
const mpEnv = (env) => (String(env.MP_ACCESS_TOKEN || "").startsWith("TEST-") ? "test" : "live");
async function mpSubscribe(env, req, url, me, body) {
  if (!env.MP_ACCESS_TOKEN) return json({ error: "Payments aren't set up yet." }, 400, req);
  const test = body.plan === "test" && TESTERS.includes(me.uid);
  const kind = body.plan === "yearly" ? "y" : "m";
  const amount = test ? 1000 : kind === "y" ? STD_YEAR : await priceFor(env, me.email, me.name);
  const b = await getBill(env, me.uid);
  // monthly → yearly: a new yearly subscription that starts when the paid month ends; the monthly one is cancelled once the new one is approved
  const up = !!body.upgrade && kind === "y" && b.status === "active" && b.kind === "m" && b.provider === "mp" && b.mpEnv === mpEnv(env) && !!b.mpId;
  if (!up && ["active", "grace", "canceling"].includes(b.status) && ((b.provider === "mp" && b.mpEnv === mpEnv(env)) || (b.provider === "paypal" && b.ppEnv === ppEnv(env)))) return json({ error: "You already have an active membership." }, 400, req);
  const start = up ? (b.paidThrough && b.paidThrough > today() ? b.paidThrough : null) : !test && kind === "m" ? await firstCharge(env, me) : null;   // moving from Skool: first payment on their Skool date
  const payer = normEmail(body.payerEmail || me.email);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payer)) return json({ error: "Please check the email of your Mercado Pago account." }, 400, req);
  const sub = await mp(env, "POST", "/preapproval", { reason: kind === "y" ? "Noa's English Club (yearly)" : "Noa's English Club (monthly)", external_reference: me.uid, payer_email: payer,
    auto_recurring: Object.assign({ frequency: kind === "y" ? 12 : 1, frequency_type: "months", transaction_amount: amount, currency_id: "CLP" }, start ? { start_date: start + "T12:00:00.000-03:00" } : {}), back_url: url.origin + "/api/mp-return", status: "pending" });
  await patch(env, `billing/${me.uid}`, { email: me.email, name: me.name, mpPending: sub.id, mpPendingKind: kind, mpPendingAmount: amount, mpUpFrom: up ? b.mpId : null });
  return json({ url: sub.init_point }, 200, req);
}
async function mpReturn(env, req, url) {
  const id = url.searchParams.get("preapproval_id");
  if (!id) return Response.redirect(SITE + "?membership=fail#club", 303);
  let sub = await mp(env, "GET", `/preapproval/${id}`);
  for (let i = 0; i < 4 && sub.status === "pending"; i++) { await new Promise((r) => setTimeout(r, 1500)); sub = await mp(env, "GET", `/preapproval/${id}`); }
  const uid = await mpFinalize(env, id, sub);
  const bb = uid ? await getBill(env, uid) : {};
  return Response.redirect(SITE + (uid ? (bb.upgraded === today() && bb.kind === "y" ? "?membership=yearly#club" : "?membership=ok#club") : "?membership=fail#club"), 303);
}
// saves an authorized Mercado Pago subscription (from the return page, or later if the member never came back to Hibi)
async function mpFinalize(env, id, sub) {
  sub = sub || await mp(env, "GET", `/preapproval/${id}`);
  const uid = sub && sub.external_reference;
  if (!uid || sub.status !== "authorized") return null;
  const b = await getBill(env, uid);
  if (b.provider === "mp" && b.mpId === id && b.status === "active") return uid;   // already saved
  const kind = b.mpPendingKind || "m", amount = Number(b.mpPendingAmount) || (sub.auto_recurring && sub.auto_recurring.transaction_amount) || STD_MONTH;
  const upFrom = b.mpUpFrom && b.mpUpFrom !== id ? b.mpUpFrom : null;   // switched to yearly: stop the monthly one (its paid month stays)
  if (upFrom) await mp(env, "PUT", `/preapproval/${upFrom}`, { status: "cancelled" }).catch((e) => console.log("cancel old monthly", e.message));
  let paidThrough = (sub.next_payment_date || "").slice(0, 10) || addDays(today(), kind === "y" ? 365 : 31);
  if (upFrom && b.paidThrough && b.paidThrough > paidThrough) paidThrough = b.paidThrough;
  await saveBill(env, uid, { provider: "mp", mpId: id, mpEnv: mpEnv(env), kind, amount, currency: "CLP", card: "Mercado Pago", status: "active",
    paidThrough, graceUntil: null, since: b.since || today(), mpPending: null, mpUpFrom: null, upgraded: upFrom ? today() : (b.upgraded || null) });
  // a promo price for the first months (t-hubmeta.clubPrices[email].promo {months, then}): the price goes up by itself later (promoRun)
  if (kind === "m" && !upFrom && !b.promoDone) { try { const lp = await legacyPrice(env, b.email, b.name);
    if (lp && lp.promo && Number(lp.promo.then) > amount) { const until = addDays(today(), Math.max(1, Number(lp.promo.months) || 2) * 30 - 3);
      await patch(env, `billing/${uid}`, { promoUntil: until, promoThen: Number(lp.promo.then) });
      const cur = plain(await fs(env, "GET", "billingConfig/promos")) || {}; const list = JSON.parse(cur.list || "[]").filter((x) => x.uid !== uid);
      list.push({ uid, until, then: Number(lp.promo.then) }); await patch(env, "billingConfig/promos", { list: JSON.stringify(list) }); } } catch (e) { console.log("promo", e.message); } }
  await grantClub(env, uid, b.name || "");
  if (b.trialUsed && !upFrom) { await trialLog(env, uid, { status: "joined", joined: Date.now() }).catch(() => {}); await trackerRow(env, { email: b.email, status: "joined" }); }
  return uid;
}
// a sign-up that was approved at Mercado Pago / PayPal but whose return page never reached Hibi (tab closed, phone app…)
// Nov 25 2026: someone who paid on Mercado Pago / PayPal but never came back to Hibi stayed "not switched" until they opened Hibi again
// (Giacomo). Every hour (and on each deploy) finish every pending sign-up the payment service already approved.
async function pendingSweep(env) {
  const r = await fs(env, "GET", "billing?pageSize=300"); let saved = 0, waiting = 0; const states = {};
  for (const d of (r && r.documents) || []) { const b = plain(d) || {}; if (!b.mpPending && !b.ppPending) continue;
    const uid = d.name.split("/").pop(); try { if (await pendingSync(env, uid, b)) saved++; else { waiting++;
      if (b.mpPending) { const sub = await mp(env, "GET", `/preapproval/${b.mpPending}`).catch(() => null); const k = "mp:" + ((sub && sub.status) || "?") + (b.status ? "/" + b.status : ""); states[k] = (states[k] || 0) + 1;
        if (!sub || sub.status !== "authorized") { const alt = await mpFindAuthorized(env, uid).catch(() => null); if (alt && await mpFinalize(env, alt.id, alt)) { saved++; waiting--; states.fixedOther = (states.fixedOther || 0) + 1; } } }
      else { const k = "pp" + (b.status ? "/" + b.status : ""); states[k] = (states[k] || 0) + 1; } } } catch (e) { waiting++; states.err = (states.err || 0) + 1; } }
  return { saved, waiting, states };   // counts only: the deploy log is public
}
// a member can start Mercado Pago twice (e.g. two tabs): the one they actually approved may not be the last one Hibi saved
async function mpFindAuthorized(env, uid) {
  const r = await mp(env, "GET", `/preapproval/search?external_reference=${encodeURIComponent(uid)}&status=authorized`);
  return ((r && r.results) || []).sort((a, b) => String(b.date_created).localeCompare(String(a.date_created)))[0] || null;
}
async function pendingSync(env, uid, b) {
  if (["active", "grace", "canceling"].includes(b.status) && (b.mpId || b.ppSubId || b.subscriptionId)) return null;
  try {
    if (b.mpPending) { const sub = await mp(env, "GET", `/preapproval/${b.mpPending}`); if (sub && sub.status === "authorized" && await mpFinalize(env, b.mpPending, sub)) return "mp sign-up saved"; }
    if (b.ppPending) { const sub = await pp(env, "GET", `/v1/billing/subscriptions/${b.ppPending}`); if (sub && ["ACTIVE", "APPROVED"].includes(sub.status) && await ppFinalize(env, b.ppPending, sub)) return "paypal sign-up saved"; }
  } catch (e) {}
  return null;
}
// Dec 26 2026: someone was charged in the evening and cancelled a few hours later, before the next daily check, so Hibi still had the old end date
// and would have taken away a month they had paid for. When a subscription is cancelled, the paid time = last APPROVED charge + 1 month (or 1 year).
const addMonths = (d, n) => { const [y, m, day] = d.split("-").map(Number), last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate(); return new Date(Date.UTC(y, m - 1 + n, Math.min(day, last))).toISOString().slice(0, 10); };
function mpPaidUntil(b, sub, pays) {   // pays = null when Mercado Pago's list of charges couldn't be read: then its own "last charged" date
  const days = pays && pays.length ? pays.filter((p) => String((p.payment && p.payment.status) || "") === "approved").map((p) => String(p.debit_date || p.date_created || "").slice(0, 10))
    : [String((sub.summarized && sub.summarized.last_charged_date) || "").slice(0, 10)];
  const last = days.filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)).sort().pop(), old = b.paidThrough || null;
  if (!last) return old;
  const until = addMonths(last, b.kind === "y" ? 12 : 1); return old && old > until ? old : until;
}
const mpCharges = async (env, id) => (await mp(env, "GET", `/authorized_payments/search?preapproval_id=${id}&sort=date_created&criteria=desc&limit=5`)).results || [];
async function mpNightly(env, uid, b) {
  if (b.mpEnv !== mpEnv(env)) return null;
  const sub = await mp(env, "GET", `/preapproval/${b.mpId}`);
  const next = (sub.next_payment_date || "").slice(0, 10);
  let pays = [], read = true;
  try { pays = await mpCharges(env, b.mpId); } catch (e) { read = false; }
  const last = pays[0], lastBad = last && /rejected|recycling|cancelled/.test(String((last.payment && last.payment.status) || last.status || "")) ? (last.date_created || last.debit_date || "").slice(0, 10) : null;
  let status, graceUntil = null, paidThrough = b.paidThrough || null;
  if (sub.status === "authorized" && !lastBad) { status = "active"; paidThrough = next || paidThrough; }
  else if (sub.status === "cancelled" || b.status === "canceling") { paidThrough = mpPaidUntil(b, sub, read ? pays : null); status = paidThrough && paidThrough >= today() ? "canceling" : "ended"; }
  else { graceUntil = addDays(lastBad || today(), GRACE_DAYS); status = today() <= graceUntil ? "grace" : "ended"; }
  await saveBill(env, uid, { status, graceUntil, paidThrough });
  if (status === "ended" && b.status !== "ended") { await removeClub(env, uid); if (sub.status !== "cancelled") await mp(env, "PUT", `/preapproval/${b.mpId}`, { status: "cancelled" }).catch(() => {}); }
  return status;
}

// ---------- one-time club passes (Noa, Dec 29 2026: Jabi's summer promo, $50.000 once for the first 2 months) ----------
// t-hubmeta.clubPass = {"<email>": {clp, months, key}} (no later price here: afterwards they pay the club price of that day, because prices change in 2027): a private Mercado Pago link just for that person, /api/club-pass?k=<key>.
// The amount and the person are decided HERE, never by the page. Paid = club until (end of their free trial, or today) + months; nothing renews by itself.
// billingConfig/clubpass remembers {key: {url, at, pay, paidOn, uid}}. Provider "pass", kind "pass" in billing/{uid}.
const passList = (meta) => Object.entries((meta && meta.clubPass) || {}).map(([e, p]) => ({ ...p, email: normEmail(e) })).filter((p) => /^[\w-]{16,}$/.test(p.key || "") && Number(p.clp) > 0 && Number(p.months) > 0);
const passFor = (meta, email) => passList(meta).find((p) => p.email === normEmail(email)) || null;
async function passState(env) { try { return JSON.parse((plain(await fs(env, "GET", "billingConfig/clubpass")) || {}).list || "{}"); } catch (e) { return {}; } }
async function passSave(env, key, o) { const st = await passState(env); st[key] = { ...st[key], ...o }; await patch(env, "billingConfig/clubpass", { list: JSON.stringify(st) }); }
async function passGo(env, url) {   // the link itself: opens their Mercado Pago payment
  const p = passList(await getJ(env, TEACHER, "t-hubmeta")).find((x) => x.key === url.searchParams.get("k"));
  if (!p) return Response.redirect(SITE, 302);
  const st = (await passState(env))[p.key] || {};
  if (st.pay) return Response.redirect(SITE + "#club", 302);   // already paid: never twice
  if (st.url && Date.now() - (st.at || 0) < 20 * 864e5) return Response.redirect(st.url, 302);
  const back = url.origin + "/api/club-pass-return?k=" + p.key;
  const pref = await mp(env, "POST", "/checkout/preferences", { items: [{ id: "club-pass", title: `Noa's English Club · ${p.months} meses`, quantity: 1, unit_price: Number(p.clp), currency_id: "CLP" }],
    external_reference: "clubpass|" + p.key, statement_descriptor: "NOAS CLUB", auto_return: "approved", back_urls: { success: back, pending: back, failure: back } });
  await passSave(env, p.key, { url: pref.init_point, at: Date.now() });
  return Response.redirect(pref.init_point, 302);
}
// turns an approved payment into the paid months. Returns "done", "waiting" (they haven't signed in to Hibi yet) or null (not a valid payment for this pass)
async function passFinalize(env, p, pay) {
  if (!pay || pay.status !== "approved" || pay.external_reference !== "clubpass|" + p.key || pay.currency_id !== "CLP" || Number(pay.transaction_amount) < Number(p.clp)) return null;
  const paidOn = String(pay.date_approved || pay.date_created || today()).slice(0, 10), id = String(pay.id);
  const q = await fs(env, "POST", FS + ":runQuery", { structuredQuery: { from: [{ collectionId: "users" }], where: { fieldFilter: { field: { fieldPath: "email" }, op: "EQUAL", value: { stringValue: p.email } } }, limit: 1 } });
  const doc = ((q || []).find((x) => x.document) || {}).document;
  if (!doc) { await passSave(env, p.key, { pay: id, paidOn }); return "waiting"; }
  const uid = doc.name.split("/").pop(), b = await getBill(env, uid);
  if (b.passId === id) { await passSave(env, p.key, { pay: id, paidOn, uid }); return "done"; }
  const man = (((await getJ(env, TEACHER, "t-hubmeta")) || {}).manualTrials || []).filter((t) => t && normEmail(t.email) === p.email).map((t) => t.until || "").sort().pop() || "";
  const free = b.status === "trial" ? b.trialUntil || man : b.status && b.status !== "none" ? "" : man;   // the free days they still have come first
  const from = free > paidOn ? free : paidOn, name = (plain(doc) || {}).name || b.name || "";
  await saveBill(env, uid, { provider: "pass", passId: id, kind: "pass", months: Number(p.months), amount: Number(p.clp), currency: "CLP", card: null, status: "active",
    paidThrough: addMonths(from, Number(p.months)), graceUntil: null, since: b.since || paidOn, trialUsed: true, email: p.email, name });
  await grantClub(env, uid, name);
  await passSave(env, p.key, { pay: id, paidOn, uid });
  await trialLog(env, uid, { name, email: p.email, status: "joined", joined: Date.now() }).catch(() => {});
  await trackerRow(env, { email: p.email, status: "joined" });
  return "done";
}
async function passReturn(env, url) {
  const p = passList(await getJ(env, TEACHER, "t-hubmeta")).find((x) => x.key === url.searchParams.get("k")), id = url.searchParams.get("payment_id") || url.searchParams.get("collection_id") || "";
  if (!p || !/^\d{5,20}$/.test(id)) return Response.redirect(SITE + "?membership=fail#club", 303);
  const pay = await mp(env, "GET", "/v1/payments/" + id), r = await passFinalize(env, p, pay);
  return Response.redirect(SITE + "?membership=" + (r ? "ok" : ["pending", "in_process", "authorized"].includes(pay.status) ? "wait" : "fail") + "#club", 303);
}
// hourly: someone paid but never came back to Hibi, or paid before signing in for the first time
async function passSweep(env) {
  const st = await passState(env), out = [];
  for (const p of passList(await getJ(env, TEACHER, "t-hubmeta"))) {
    const s = st[p.key]; if (!s || s.uid) continue;   // nobody opened the link yet, or already done
    const r = s.pay ? [await mp(env, "GET", "/v1/payments/" + s.pay)] : ((await mp(env, "GET", "/v1/payments/search?sort=date_created&criteria=desc&external_reference=" + encodeURIComponent("clubpass|" + p.key))) || {}).results || [];
    out.push((await passFinalize(env, p, r.find((x) => x.status === "approved"))) || "not paid yet");
  }
  return out;
}
async function passNightly(env, uid, b) {
  if (b.status !== "active") return null;
  const pay = await mp(env, "GET", "/v1/payments/" + b.passId).catch(() => null);
  if ((pay && ["refunded", "charged_back", "cancelled"].includes(pay.status)) || today() > b.paidThrough) { await saveBill(env, uid, { status: "ended" }); await removeClub(env, uid); return "ended"; }
  if (!b.passNudge && addDays(today(), 3) >= b.paidThrough) {   // only Noa gets this one
    const to = await noaMail(env), t = `${b.name || "A member"}'s ${b.months} prepaid months in the club end on ${longDate(b.paidThrough)}. To stay, they tap "Keep going" on their Club page ($${Number(await priceFor(env, b.email, b.name)).toLocaleString("es-CL")} a month, the club price today). If they don't, their club access ends the next morning.`;
    if (to) await sendMail(env, to, `Club: ${b.name || "someone"}'s prepaid months end soon`, `<p>${escH(t)}</p>`, t);
    await patch(env, `billing/${uid}`, { passNudge: today() });
  }
  return "active";
}

// ---------- routes ----------
async function subscribe(env, req, url) {
  const me = await whoIs(env, req); if (!me) return json({ error: "Please sign in again." }, 401, req);
  if (!(await hibiMember(env, me))) return json({ error: "Noa hasn’t opened Hibi for this email yet." }, 403, req);
  const body = await req.json().catch(() => ({}));
  if (body.provider === "paypal") return await ppSubscribe(env, req, url, me, body);
  if (body.provider === "mp") return await mpSubscribe(env, req, url, me, body);
  const test = body.plan === "test";
  if (test && !TESTERS.includes(me.uid)) return json({ error: "Not available." }, 403, req);
  const kind = body.plan === "yearly" ? "y" : "m";
  const amount = test ? 1000 : kind === "y" ? STD_YEAR : await priceFor(env, me.email, me.name);
  const b = await getBill(env, me.uid);
  if (["active", "grace", "canceling"].includes(b.status) && b.subscriptionId && sameEnv(env, b)) return json({ error: "You already have an active membership." }, 400, req);
  let customerId = sameEnv(env, b) ? b.customerId : null;
  if (!customerId) {
    const c = await flow(env, "POST", "/customer/create", { name: me.name || me.email, email: me.email, externalId: me.uid });
    customerId = c.customerId;
  }
  await saveBill(env, me.uid, { customerId, flowEnv: curEnv(env), email: me.email, name: me.name, pendingKind: kind, pendingAmount: amount, provider: "flow", status: sameEnv(env, b) ? (b.status || "none") : (b.status && b.status.startsWith("trial") ? b.status : "none") });
  const reg = await flow(env, "POST", "/customer/register", { customerId, url_return: url.origin + "/api/card-return" });
  return json({ url: reg.url + "?token=" + reg.token }, 200, req);
}

async function cardReturn(env, req, url) {
  const form = req.method === "POST" ? await req.formData().catch(() => null) : null;
  const token = (form && form.get("token")) || url.searchParams.get("token");
  const back = (ok, why) => Response.redirect(SITE + "?membership=" + (ok ? "ok" : "fail" + (why ? "&why=" + encodeURIComponent(why) : "")) + "#club", 303);
  if (!token) return back(false, "no-token");
  const st = await flow(env, "GET", "/customer/getRegisterStatus", { token });
  if (String(st.status) !== "1") return back(false, "card");
  const cust = await flow(env, "GET", "/customer/get", { customerId: st.customerId });
  const uid = cust.externalId; if (!uid) return back(false, "who");
  const b = await getBill(env, uid);
  const card = st.creditCardType ? `${st.creditCardType} ···${st.last4CardDigits || ""}` : null;
  if (b.pendingKind === "card" && b.subscriptionId) {       // just a new card for an existing membership
    await saveBill(env, uid, { card, pendingKind: null });
    return Response.redirect(SITE + "?membership=card#club", 303);
  }
  const kind = b.pendingKind || "m", amount = Number(b.pendingAmount) || STD_MONTH;
  const plan = await ensurePlan(env, kind, amount, url.origin);
  const sub = await flow(env, "POST", "/subscription/create", { planId: plan, customerId: st.customerId });
  const paidThrough = (sub.period_end || "").slice(0, 10) || addDays(today(), kind === "y" ? 365 : 31);
  await saveBill(env, uid, { subscriptionId: sub.subscriptionId, planId: plan, kind, amount, card, status: "active", paidThrough, graceUntil: null, since: b.since || today(), pendingKind: null, provider: "flow", currency: "CLP" });
  await grantClub(env, uid, b.name || cust.name);
  if (b.trialUsed) { await trialLog(env, uid, { status: "joined", joined: Date.now() }).catch(() => {}); await trackerRow(env, { email: b.email, status: "joined" }); }
  return back(true);
}

async function updateCard(env, req, url) {
  const me = await whoIs(env, req); if (!me) return json({ error: "Please sign in again." }, 401, req);
  const b = await getBill(env, me.uid);
  if (!b.customerId || !b.subscriptionId || !sameEnv(env, b)) return json({ error: "No membership found." }, 400, req);
  await patch(env, `billing/${me.uid}`, { pendingKind: "card" });
  const reg = await flow(env, "POST", "/customer/register", { customerId: b.customerId, url_return: url.origin + "/api/card-return" });
  return json({ url: reg.url + "?token=" + reg.token }, 200, req);
}

// ---------- Notion: Noa's "Free Trial Tracker" (inside "Reto 14 Días — Free Trials") ----------
const TRACKER = "09ba72fbc0844ec09b6b239f0b4d0d1f";
const ESTADO = { trial: "En trial", joined: "Se unió 🎉", "trial-ended": "No se unió" };
async function notion(env, method, path, body) {
  const r = await fetch("https://api.notion.com/v1" + path, { method, headers: { authorization: "Bearer " + env.NOTION_TOKEN, "notion-version": "2022-06-28", "content-type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Notion: " + (d.message || r.status));
  return d;
}
const niceDay = (d) => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }); } catch { return d; } };
async function trackerRow(env, t) {        // t: {name,email,start(date),until,status,note?}; never throws (Notion is a nice-to-have)
  if (!env.NOTION_TOKEN || !t.email) return;
  try {
    const q = await notion(env, "POST", `/databases/${TRACKER}/query`, { filter: { property: "Email", email: { equals: t.email } }, page_size: 1 });
    const row = q.results && q.results[0];
    const props = {};
    if (ESTADO[t.status]) props.Estado = { select: { name: ESTADO[t.status] } };
    if (!row) {
      if (t.status !== "trial") return;      // only Hibi trials start rows; never touch Noa's manual ones otherwise
      props.Nombre = { title: [{ text: { content: t.name || t.email } }] };
      props.Email = { email: t.email };
      props.Inicio = { date: { start: t.start } };
      props.Notas = { rich_text: [{ text: { content: `Started on Hibi (free 2-week trial, no card). Ends ${niceDay(t.until)}.` } }] };
      await notion(env, "POST", "/pages", { parent: { database_id: TRACKER }, properties: props });
    } else {
      const notes = ((row.properties.Notas && row.properties.Notas.rich_text) || []).map((x) => x.plain_text).join("");
      if (!/Started on Hibi/.test(notes)) return;   // a row Noa made by hand: leave it alone
      if (t.note) props.Notas = { rich_text: [{ text: { content: (notes + " " + t.note).trim().slice(0, 1900) } }] };
      if (Object.keys(props).length) await notion(env, "PATCH", `/pages/${row.id}`, { properties: props });
    }
  } catch (e) { console.log("notion", e.message); }
}

// ---------- free 2-week club trial (no card) ----------
// the welcome message from Noa, sent as a Hibi message (🔔 → 💬 Messages) the moment a free trial starts.
// Noa can change the text: t-hubmeta.trialWelcome (placeholders {name} and {end date}); otherwise this one is used.
const TRIAL_WELCOME = `Hiya {name}, welcome to the club! 🫰🏻
So glad to have you here. {trial} 🔥 That's full access to the club here on Hibi: the live speaking classes, the class recordings, the community, all of it. Your trial runs until {end date}.

Your first mission: join one speaking class this week. Just one. No prep needed, and nobody's grading you. The next class and its Zoom link are at the top of the Club page (This week), and the full schedule is in Club → Calendar.
(Fair warning: the first class is the scariest one. After that it's just… talking with friends, in English.)

Week two, come back for more. The more classes you try, the easier it'll be to know if the club is your thing.

A few more things:
📌 Every Monday I post the week's class topics in Club → This week
📚 Want extra practice? The Practice menu has grammar and vocabulary exercises, with new modules every week
💬 Join the Instagram group chat to keep practicing during the week: https://www.instagram.com/j/AbYEKteyhp-zyxxc/
🎁 Your trial ends on its own on {end date}, nothing to cancel. Loving it? Tap "Stay in the club" at the top of the Club page to keep going.

Any questions, just reply here. See you in class! ✨`;
const longDate = (d) => { const x = new Date(d + "T12:00:00Z"); return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][x.getUTCDay()] + ", " + ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][x.getUTCMonth()] + " " + x.getUTCDate(); };
async function trialWelcome(env, me, until, priv) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  if (meta.trialWelcomeOff) return;
  const first = String(me.name || "").split(/\s+/)[0] || "there";
  const text = String(meta.trialWelcome || TRIAL_WELCOME).replace(/\{name\}/g, first).replace(/\{end ?date\}/gi, longDate(until))
    .replace(/\{trial\}/g, priv ? "Your free month in the club starts today (a little thank-you for being one of my private students 💛)" : "Your 2-week free trial starts today");
  const tid = [TEACHER, me.uid].sort().join("_"), now = Date.now();
  const S = (v) => ({ stringValue: String(v) }), I = (v) => ({ integerValue: String(v) });
  await fs(env, "PATCH", `dms/${tid}?updateMask.fieldPaths=members&updateMask.fieldPaths=json&updateMask.fieldPaths=at&updateMask.fieldPaths=r_${TEACHER}`, { fields: {
    members: { arrayValue: { values: [TEACHER, me.uid].sort().map(S) } },
    json: S(JSON.stringify({ names: { [TEACHER]: "Noa", [me.uid]: me.name || "" }, last: { text: text.slice(0, 120), from: TEACHER, at: now } })),
    at: I(now), ["r_" + TEACHER]: I(now) } });
  await fs(env, "POST", `dms/${tid}/msgs?documentId=${now.toString(36)}w${Math.random().toString(36).slice(2, 7)}`, { fields: { from: S(TEACHER), at: I(now), json: S(JSON.stringify({ text })) } });
}
const TRIAL_DAYS = 14, TRIAL_DAYS_PRIVATE = 30;   // 14 days counting the first one: started Monday Nov 16 → last day Sunday Nov 29
async function trialLog(env, uid, entry) {          // Noa's list (users/{Noa}/data/t-trials): his bell + the nightly summary read it
  const list = (await getJ(env, TEACHER, "t-trials")) || [];
  const i = list.findIndex((x) => x.uid === uid);
  if (i >= 0) list[i] = { ...list[i], ...entry }; else list.unshift({ uid, ...entry });
  await setJ(env, TEACHER, "t-trials", list.slice(0, 200));
}
// Nov 30 2026: ended free trials lose the club in their OWN hourly run (cron "7 * * * *"), from the first run after midnight Chile
// time after their last day. Before, the 6:00 payment check did it, but that run does many requests for every member and ran out of
// Cloudflare's per-run request budget before reaching some trials (Julian's ended Nov 29 and he kept access). At most 2 people per run, so it
// always fits; the rest go next hour. t-hubmeta.endTrialsNow = [emails] ends those trials right away (then the list is emptied).
// Kept in the club (never removed): role.keepClub, t-hubmeta.keepTrials [emails], or free / pays-directly on Noa's club list.
async function logErr(env, where, msg) {
  try { const cur = plain(await fs(env, "GET", "billingConfig/errors")) || {}; const list = JSON.parse(cur.list || "[]");
    list.unshift({ at: new Date().toISOString(), where, msg: String(msg).slice(0, 160) }); await patch(env, "billingConfig/errors", { list: JSON.stringify(list.slice(0, 5)) }); } catch (e) {}
}
async function endTrials(env, max = 2) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  const now = (meta.endTrialsNow || []).map(normEmail), keep = (meta.keepTrials || []).map(normEmail);
  const freeList = ((meta.club && meta.club.members) || []).filter((m) => ["free", "direct"].includes(m.status)).map((m) => normEmail(m.email));
  const list = (await getJ(env, TEACHER, "t-trials")) || [], day = chileNow().day, out = [], doneNow = [];
  let n = 0;
  for (const t of list) {
    if (t.status !== "trial" || !t.uid) continue;
    const em = normEmail(t.email || ""), forced = !!em && now.includes(em);
    if (!forced && !(t.until && day > t.until)) continue;
    if (n >= max) { out.push({ status: "next run" }); continue; }
    n++;
    try {
      const b = await getBill(env, t.uid);
      if (b.status !== "trial" || b.subscriptionId || b.mpId || b.ppSubId) {   // they joined (or Noa changed it): just fix Noa's list
        const st = ["active", "grace", "canceling", "pending"].includes(b.status) ? "joined" : (b.status || "trial-ended");
        await trialLog(env, t.uid, { status: st }); out.push({ status: st }); if (forced) doneNow.push(em); continue;
      }
      const role = plain(await fs(env, "GET", `roles/${t.uid}`)) || {};
      const kept = role.keepClub === true || keep.includes(em) || freeList.includes(em);
      if (!kept) await removeClub(env, t.uid);
      const status = kept ? "trial-kept" : "trial-ended";
      await saveBill(env, t.uid, { status });
      await trialLog(env, t.uid, { status, ended: Date.now() });
      await trackerRow(env, { email: b.email || em, status, note: kept ? "Kept in the club by Noa." : "" });
      out.push({ status }); if (forced) doneNow.push(em);
    } catch (e) { out.push({ error: String(e.message).slice(0, 120) }); await logErr(env, "end trials", e.message); }
  }
  if (doneNow.length) { const m2 = (await getJ(env, TEACHER, "t-hubmeta")) || {}; m2.endTrialsNow = (m2.endTrialsNow || []).filter((x) => !doneNow.includes(normEmail(x))); await setJ(env, TEACHER, "t-hubmeta", m2); }
  return { ended: out.filter((x) => x.status === "trial-ended").length, kept: out.filter((x) => x.status === "trial-kept").length, joined: out.filter((x) => x.status === "joined").length,
    waiting: out.filter((x) => x.status === "next run").length, errors: out.filter((x) => x.error).length };
}
// Nov 30 2026: promo prices (e.g. Julian: $25.000 the first 2 months, then $35.000). About 3 days before the first full-price charge,
// the Mercado Pago subscription's amount goes up to the normal price (runs with endTrials, its own hourly run). Noa tells the member beforehand.
async function promoRun(env, max = 2) {
  const cur = plain(await fs(env, "GET", "billingConfig/promos")) || {}, list = JSON.parse(cur.list || "[]"), day = chileNow().day;
  let n = 0, changed = false; const out = [];
  for (const p of list) {
    if (p.done || !p.uid || !p.until || day < p.until) continue;
    if (n++ >= max) break;
    try {
      const b = await getBill(env, p.uid);
      if (b.provider === "mp" && b.mpId && b.mpEnv === mpEnv(env) && ["active", "grace"].includes(b.status) && b.kind === "m") {
        await mp(env, "PUT", `/preapproval/${b.mpId}`, { auto_recurring: { transaction_amount: Number(p.then), currency_id: "CLP" } });
        await saveBill(env, p.uid, { amount: Number(p.then), promoDone: today() }); out.push("raised");
      } else out.push("skipped");
      p.done = today(); changed = true;
    } catch (e) { out.push("error"); await logErr(env, "promo price", e.message); }
  }
  if (changed) await patch(env, "billingConfig/promos", { list: JSON.stringify(list) });
  return out;
}
// Trials Noa gave by hand (before Hibi had its own trial button): t-hubmeta.manualTrials = [{email, until: "YYYY-MM-DD" (last day), start?, len?}].
// Each becomes a real Hibi trial once: the "Your membership" card with "Stay in the club", and the nightly check ends it the day after "until".
async function manualTrials(env) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  const list = (meta.manualTrials || []).filter((t) => t && t.email && /^\d{4}-\d\d-\d\d$/.test(t.until || ""));
  if (!list.length) return { applied: 0 };
  const users = await fs(env, "GET", "users?pageSize=300"), byEmail = {}, names = {};
  for (const d of (users && users.documents) || []) { const u = plain(d) || {}; if (u.email) { const id = d.name.split("/").pop(); byEmail[normEmail(u.email)] = id; names[id] = u.name || ""; } }
  let applied = 0, noAccount = 0, skipped = 0; const wait = [];
  for (const t of list) {
    const uid = byEmail[normEmail(t.email)]; if (!uid) { noAccount++; if (t.until >= today()) wait.push(normEmail(t.email)); continue; }
    const b = await getBill(env, uid);
    if (b.manualTrial === t.until || b.subscriptionId || ["active", "grace", "pending", "joined", "trial-ended", "trial-kept"].includes(b.status)) { skipped++; continue; }
    const name = names[uid] || t.name || "";
    // trialStart = now, so a club change Noa makes from now on still counts as "keep them" in the nightly check
    await saveBill(env, uid, { status: "trial", trialUsed: true, trialStart: new Date().toISOString(), trialUntil: t.until, trialLen: t.len || "2wk", email: normEmail(t.email), name, manualTrial: t.until });
    await trialLog(env, uid, { name, email: normEmail(t.email), start: t.start ? Date.parse(t.start + "T12:00:00Z") : Date.now(), until: t.until, status: "trial" });
    // Dec 13 2026 (Noa): a trial he gives by hand also opens the club by itself (before, he had to tick "club member" himself)
    await grantClub(env, uid, name).catch((e) => console.log("manual trial club", e.message));
    applied++;
  }
  await patch(env, "billingConfig/trialwait", { list: JSON.stringify(wait) }).catch(() => {});
  return { applied, skipped, noAccount };
}
// Dec 24 2026 (Noa: "make sure he can see all club content as soon as he has Hibi access"): someone with a trial by hand who hasn't signed in yet
// waits in billingConfig/trialwait; every 5 minutes this looks for just those emails and, once one has an account, opens the club (before: up to an hour).
async function trialWaitRun(env) {
  const w = JSON.parse((plain(await fs(env, "GET", "billingConfig/trialwait")) || {}).list || "[]").slice(0, 10); if (!w.length) return;
  const r = await fs(env, "POST", FS + ":runQuery", { structuredQuery: { from: [{ collectionId: "users" }], where: { fieldFilter: { field: { fieldPath: "email" }, op: "IN", value: { arrayValue: { values: w.map((e) => ({ stringValue: e })) } } } }, limit: 10 } });
  if ((r || []).some((x) => x.document)) await manualTrials(env);
}
// Dec 9 2026 (Noa): the free trial is only for people who were never in the club. Anyone on the club list (the old Skool members, any status)
// or who left the club on Hibi (roles.clubEnded) can't start it again. markFormer() (hourly) also marks them trialUsed, so Hibi hides the trial button.
function formerMember(meta, role, email) {
  if (role && role.clubEnded) return true;
  const em = normEmail(email || "");
  // Dec 16 2026: people archived off the club list (Hibi members → 📦 Archive) count as former members too
  const C = meta.club || {};
  return !!em && ((C.members || []).concat(C.archived || [])).some((x) => x && x.email && normEmail(x.email) === em);
}
async function markFormer(env) {
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {}, inClub = new Set(meta.clubUids || []);
  const users = await fs(env, "GET", "users?pageSize=300"), roles = await fs(env, "GET", "roles?pageSize=300"), roleOf = {};
  for (const d of (roles && roles.documents) || []) roleOf[d.name.split("/").pop()] = plain(d) || {};
  let marked = 0;
  for (const d of (users && users.documents) || []) {
    const uid = d.name.split("/").pop(), u = plain(d) || {};
    if (uid === TEACHER || inClub.has(uid) || !formerMember(meta, roleOf[uid], u.email)) continue;
    const b = await getBill(env, uid); if (b.trialUsed) continue;
    await saveBill(env, uid, { trialUsed: true, formerMember: true }); marked++;
  }
  return { marked };
}
async function startTrial(env, req) {
  const me = await whoIs(env, req); if (!me) return json({ error: "Please sign in again." }, 401, req);
  if (!(await hibiMember(env, me))) return json({ error: "Noa hasn’t opened Hibi for this email yet." }, 403, req);   // Nov 20 2026: only people Noa let in
  const b = await getBill(env, me.uid);
  if (b.trialUsed) return json({ error: "You’ve already had your free trial. You can join anytime, or message Noa." }, 400, req);
  const role = plain(await fs(env, "GET", `roles/${me.uid}`)) || {};
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {};
  if (role.club === true || (meta.clubUids || []).includes(me.uid)) return json({ error: "You’re already in the club! Refresh the page." }, 400, req);
  if (formerMember(meta, role, me.email)) { await saveBill(env, me.uid, { trialUsed: true, formerMember: true }); return json({ error: "The free trial is for new members. Welcome back! You can rejoin anytime, or message Noa." }, 400, req); }
  // Noa's private students (linked to their 1:1 page): a free month if they're NEW (first class in the last 45 days, or none yet),
  // otherwise 2 weeks like everyone (Noa, Dec 3 2026)
  let priv = false;
  if (role.hub || role.private) { priv = true; try { const s = role.hub ? await getJ(env, TEACHER, "t-hub-" + role.hub) : null;
    const first = ((s && s.classes) || []).filter((c) => c && c.kind !== "note" && c.date).map((c) => c.date).sort()[0];
    if (first && first < addDays(today(), -45)) priv = false; } catch (e) {} }
  const len = priv ? "month" : "2wk";
  const until = addDays(today(), (priv ? TRIAL_DAYS_PRIVATE : TRIAL_DAYS) - 1);
  await saveBill(env, me.uid, { status: "trial", trialUsed: true, trialStart: new Date().toISOString(), trialUntil: until, trialLen: len, email: me.email, name: me.name });
  await grantClub(env, me.uid, me.name);
  await trialLog(env, me.uid, { name: me.name, email: me.email, start: Date.now(), until, status: "trial" });
  await trackerRow(env, { name: me.name, email: me.email, start: today(), until, status: "trial" });
  try { await trialWelcome(env, me, until, priv); } catch (e) { console.log("welcome message", e.message); }
  return json({ ok: true, until, len }, 200, req);
}

async function cancel(env, req) {
  const me = await whoIs(env, req); if (!me) return json({ error: "Please sign in again." }, 401, req);
  const b = await getBill(env, me.uid);
  if (b.provider === "mp" && b.mpId && b.mpEnv === mpEnv(env)) {   // stops future charges; access stays until the paid time ends
    const sub = (await mp(env, "PUT", `/preapproval/${b.mpId}`, { status: "cancelled" })) || {};
    const paidThrough = mpPaidUntil(b, sub, await mpCharges(env, b.mpId).catch(() => null));   // counts a charge from today that the daily check hasn't seen yet
    await saveBill(env, me.uid, { status: "canceling", paidThrough });
    return json({ ok: true, paidThrough }, 200, req);
  }
  if (b.provider === "paypal" && b.ppSubId && b.ppEnv === ppEnv(env)) {   // PayPal stops future payments; access stays until the paid time ends
    await pp(env, "POST", `/v1/billing/subscriptions/${b.ppSubId}/cancel`, { reason: "Cancelled on Hibi" });
    await saveBill(env, me.uid, { status: "canceling" });
    return json({ ok: true, paidThrough: b.paidThrough }, 200, req);
  }
  if (!b.subscriptionId || !sameEnv(env, b)) return json({ error: "No active membership found." }, 400, req);
  await flow(env, "POST", "/subscription/cancel", { subscriptionId: b.subscriptionId, at_period_end: 1 });
  await saveBill(env, me.uid, { status: "canceling" });
  return json({ ok: true, paidThrough: b.paidThrough }, 200, req);
}

// nightly: read every subscription from Flow, keep paid members in, give 5 days after a failed payment, then remove access
// Dec 1 2026: the daily payment check runs in small batches, once an hour from 6:00 Chile time (cron "37 * * * *", its own run), so it never
// runs out of Cloudflare's per-run request budget (before, one big 6:00 run checked everyone and quietly stopped partway). Each member is
// checked once a day (billingConfig/paycheck remembers who's done today); when everyone is done, the Skool-move check runs once that day.
const PAY_BATCH = 3;
const needsCheck = (b) => !!(b && (b.mpId || b.ppSubId || b.subscriptionId || b.mpPending || b.ppPending || (b.provider === "pass" && b.status === "active")));
async function payCheckBatch(env) {
  const now = chileNow(); if (now.hour < 6) return { waiting: "before 6:00" };
  const st = plain(await fs(env, "GET", "billingConfig/paycheck")) || {};
  let done = st.day === now.day ? JSON.parse(st.done || "[]") : [], moveDone = st.day === now.day && !!st.moveDone;
  const list = await fs(env, "GET", "billing?pageSize=300");
  const todo = ((list && list.documents) || []).filter((d) => needsCheck(plain(d)) && !done.includes(d.name.split("/").pop()));
  const out = await nightly(env, todo.slice(0, PAY_BATCH));
  done = done.concat(todo.slice(0, PAY_BATCH).map((d) => d.name.split("/").pop()));
  if (todo.length <= PAY_BATCH && !moveDone) {   // everyone checked today: now the Skool move check, once a day
    try { out.push(...(await skoolMoveCheck(env))); } catch (e) { out.push({ skoolMove: String(e.message).slice(0, 120) }); await logErr(env, "skool move check", e.message); }
    moveDone = true;
  }
  await patch(env, "billingConfig/paycheck", { day: now.day, done: JSON.stringify(done), moveDone, at: new Date().toISOString() });
  for (const o of out) if (o.error) await logErr(env, "payment check", o.error);
  return { checked: Math.min(todo.length, PAY_BATCH), left: Math.max(0, todo.length - PAY_BATCH), skoolMove: moveDone, errors: out.filter((o) => o.error).length };
}
async function nightly(env, docs) {
  if (!docs) { const list = await fs(env, "GET", "billing?pageSize=300"); docs = (list && list.documents) || []; }
  const out = [];
  for (const d of docs) {
    const uid = d.name.split("/").pop(); let b = plain(d);
    try {
      { const done = await pendingSync(env, uid, b); if (done) { out.push({ uid, status: done }); b = await getBill(env, uid); } }
      if (b.status === "trial" && !b.subscriptionId) continue;   // ended trials: endTrials (its own hourly run, see below)
      if (b.provider !== "paypal" && b.subscriptionId && !sameEnv(env, b)) {   // a Flow sandbox test from before going live: clear it so no fake membership shows
        if (b.status !== "none") { await saveBill(env, uid, { status: "none", subscriptionId: null, card: null, paidThrough: null }); out.push({ uid, status: "test cleared" }); }
        continue;
      }
      if (b.provider === "pass" && b.passId) { const st = await passNightly(env, uid, b); if (st) out.push({ uid, status: st }); continue; }
      if (b.provider === "mp" && b.mpId) { const st = await mpNightly(env, uid, b); if (st) out.push({ uid, status: st }); continue; }
      if (b.provider === "paypal" && b.ppSubId) { const st = await ppNightly(env, uid, b); if (st) out.push({ uid, status: st }); continue; }
      if (!b.subscriptionId || !sameEnv(env, b)) continue;
      const sub = await flow(env, "GET", "/subscription/get", { subscriptionId: b.subscriptionId });
      const end = (sub.period_end || b.paidThrough || "").slice(0, 10);
      const unpaid = (sub.invoices || []).filter((i) => String(i.status) !== "1" && i.due_date && i.due_date.slice(0, 10) <= today());
      let status = b.status, graceUntil = b.graceUntil || null;
      if (String(sub.status) === "4" || b.status === "canceling") {        // cancelled: access until the paid period ends
        status = end && end >= today() ? "canceling" : "ended";
      } else if (unpaid.length) {                                       // a payment failed: 5 days of grace
        const firstDue = unpaid.map((i) => i.due_date.slice(0, 10)).sort()[0];
        graceUntil = addDays(firstDue, GRACE_DAYS);
        status = today() <= graceUntil ? "grace" : "ended";
      } else { status = "active"; graceUntil = null; }
      await saveBill(env, uid, { status, graceUntil, paidThrough: end || b.paidThrough || null });
      if (status === "ended" && b.status !== "ended") { await removeClub(env, uid); if (String(sub.status) !== "4") await flow(env, "POST", "/subscription/cancel", { subscriptionId: b.subscriptionId, at_period_end: 0 }).catch(() => {}); }
      out.push({ uid, status });
    } catch (e) { out.push({ uid, error: String(e.message).slice(0, 120) }); }
  }
  return out;
}

// ---------- email notifications (Resend): unread Hibi messages ----------
// If a message stays unread for 12 hours, the person gets ONE short email (no message text, just who wrote),
// at most one a day, and no new email while a message we already emailed about is still unread (no reminders). Not for Noa. Members can turn it off in Settings (users/{uid}/data/ncs-mailnotif = "off").
// Every email sent is listed for Noa in users/{Noa}/data/t-mailsent (his 🔔 shows it).
const MAIL_FROM = "Hibi <hola@hibi.cl>", MAIL_AFTER_H = 12;
// Dec 18 2026 (Noa): emails to members come from "Noa · Hibi" and replies go to his Gmail (looks personal, and replies help them land in the inbox, not spam)
const MAIL_FROM_MEMBERS = "Noa · Hibi <hola@hibi.cl>";
let NOA_MAIL = null;   // Noa's own address, read once from his user doc (users/{TEACHER}.email)
async function noaMail(env) { if (NOA_MAIL === null) { try { NOA_MAIL = (plain(await fs(env, "GET", `users/${TEACHER}`)) || {}).email || ""; } catch (e) { NOA_MAIL = ""; } } return NOA_MAIL; }
const escH = (x) => String(x || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
async function sendMail(env, to, subject, html, text) {
  const rt = await noaMail(env);
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
    body: JSON.stringify(Object.assign({ from: MAIL_FROM_MEMBERS, to: [to], subject, html, text }, rt ? { reply_to: rt } : {})) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("Resend " + r.status + ": " + String(j.message || j.name || "").slice(0, 120));
  return j.id || "";
}
function unreadMailBody(first, froms) {
  const who = froms.length === 1 ? froms[0] : froms.slice(0, -1).join(", ") + " and " + froms[froms.length - 1];
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#1f2937;max-width:520px">
<p>Hi ${escH(first)}! 👋</p>
<p>You have a new message from <b>${escH(who)}</b> on Hibi.</p>
<p><a href="${SITE}#chat" style="display:inline-block;background:#3FB37F;color:#fff;text-decoration:none;font-weight:700;padding:10px 18px;border-radius:999px">Open Hibi</a></p>
<p style="color:#6b7280;font-size:13px">Tap the 🔔 at the top, then 💬 Messages. You get at most one of these emails a day. Don't want them? Turn them off in Hibi: your profile → Settings.</p>
</div>`;
  const text = `Hi ${first}!\n\nYou have a new message from ${who} on Hibi.\nOpen it here: ${SITE} (tap the bell at the top, then Messages).\n\nYou get at most one of these emails a day. You can turn them off in Hibi: your profile → Settings.`;
  const html3 = mailFrame(`<p style="margin:0 0 12px;font-size:22px;line-height:1.2"><b>Hi ${escH(first)}!</b> 👋</p><p style="margin:0">You have a new message from <b>${escH(who)}</b> on Hibi.</p>`,
    { href: SITE + "#chat", label: "Open Hibi" }, "Tap the 🔔 at the top, then 💬 Messages. You get at most one of these emails a day. Don't want them? Turn them off in Hibi: your profile → Settings.");
  return { subject: `💬 New message from ${who} on Hibi`, html: MAIL_V3 ? html3 : html, text };
}
// Dec 12 2026 (Noa): "your access is ready" email. Until now it only went out when Noa sent it himself (the members page opened a Gmail draft,
// and access the helper gave sent nothing), so Raúl and Cristóbal waited a week. Hourly: everyone newly let in (access/{email}, by Noa or the helper)
// (incl. people who tried to sign in before and were waiting) gets ONE email from hola@hibi.cl with the sign-in steps (+ their club trial end date if Noa gave them one).
// Skips: removed invites, private students added from Private students (by "hub": Noa's welcome email covers it),
// and anything approved before ACCESS_MAIL_FROM. Logged in billingConfig/accessmail and in Noa's 🔔 (t-mailsent).
const ACCESS_MAIL_FROM = Date.parse("2026-12-12T19:00:00Z");
const ES_DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], ES_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const esDate = (ymd) => { const d = new Date(ymd + "T12:00:00Z"); return `${ES_DAYS[d.getUTCDay()]} ${d.getUTCDate()} de ${ES_MONTHS[d.getUTCMonth()]}`; };
function accessMailBody(first, email, until, len) {
  const what = len === "month" ? "tu mes gratis en el club" : "tus 2 semanas gratis en el club", What = what[0].toUpperCase() + what.slice(1);
  const trial = until ? `<p style="margin:0 0 12px"><b>${What}</b> ${len === "month" ? "va" : "van"} hasta el <b>${escH(esDate(until))}</b>. En <b>Club → This week</b> están las clases de la semana y los links de Zoom.</p>` : "";
  const html = mailFrame(`<p style="margin:0 0 12px;font-size:22px;line-height:1.2"><b>Hola${first ? " " + escH(first) : ""}!</b> ✨</p>
<p style="margin:0 0 12px">Tu acceso a Hibi ya está listo. Para entrar:</p>
<p style="margin:0 0 12px">1. Abre <b>hibi.cl</b><br>2. Toca <b>Entrar a Hibi</b><br>3. Usa tu cuenta de Google con este mismo correo (<b>${escH(email)}</b>)</p>${trial}
<p style="margin:0">Nos vemos por allá!<br>Noa</p>`, { href: SITE + "?entrar=1", label: "Entrar a Hibi" }, "En el celular puedes agregar Hibi a tu pantalla de inicio y se usa como una app.");
  const text = `Hola${first ? " " + first : ""}!\n\nTu acceso a Hibi ya está listo. Para entrar:\n1. Abre ${SITE}\n2. Toca "Entrar a Hibi"\n3. Usa tu cuenta de Google con este mismo correo (${email})\n` + (until ? `\n${What} ${len === "month" ? "va" : "van"} hasta el ${esDate(until)}. En Club → This week están las clases y los links de Zoom.\n` : "") + `\nNos vemos por allá!\nNoa`;
  return { subject: "Tu acceso a Hibi está listo ✨", html, text };
}
async function accessMail(env) {
  if (!env.RESEND_API_KEY) return { sent: 0 };
  const acc = await fs(env, "GET", "access?pageSize=300"); const docs = (acc && acc.documents) || []; if (!docs.length) return { sent: 0 };
  const st = plain(await fs(env, "GET", "billingConfig/accessmail")) || {}; let log = {}; try { log = JSON.parse(st.json || "{}") || {}; } catch (e) {}
  const todo = docs.map((d) => ({ email: normEmail(decodeURIComponent(d.name.split("/").pop())), a: plain(d) || {} }))
    .filter((x) => x.email && x.email.includes("@") && !log[x.email] && !x.a.gone && Number(x.a.at || 0) >= ACCESS_MAIL_FROM && ["noa", "helper"].includes(x.a.by || "noa"));
  if (!todo.length) return { sent: 0 };
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {}, trials = meta.manualTrials || [];
  let sent = 0; const sentList = [];
  for (const x of todo) {
    try {
      const t = trials.find((m) => m && normEmail(m.email || "") === x.email), until = t && /^\d{4}-\d\d-\d\d$/.test(t.until || "") ? t.until : "";
      const first = String(x.a.name || "").trim().split(/\s+/)[0] || "";
      const m = accessMailBody(first || "", x.email, until, t && t.len);
      await sendMail(env, x.email, m.subject, m.html, m.text);
      log[x.email] = { at: Date.now() }; sent++;
      sentList.push({ uid: "", name: x.a.name || x.email, email: x.email, from: "Hibi", at: Date.now(), why: "access ready: how to sign in" + (until ? " + club trial dates" : "") });
    } catch (e) { console.log("access mail", e.message); }
  }
  await patch(env, "billingConfig/accessmail", { json: JSON.stringify(log) });
  if (sentList.length) { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", sentList.concat(cur).slice(0, 100)); }
  return { sent };   // counts only: the deploy log is public
}
// Dec 21 2026 (Noa: "whenever I get a private message, I personally can receive an email"; he missed Vale's Secret Santa for Julián):
// every 5 minutes, any Hibi private message to Noa he hasn't opened yet is emailed to him WITH its text (only he gets this email).
// Waits 2 minutes so a live chat he's reading sends nothing; several messages from one person go in one email, and the same
// person sends at most one email every 15 minutes. Log: billingConfig/noadm {t:{tid: newest message already emailed}, m:{tid: when we emailed}}.
async function noaDmMail(env) {
  if (!env.RESEND_API_KEY) return { sent: 0 };
  const now = Date.now(), I = (v) => ({ integerValue: String(v) });
  const r = await fs(env, "POST", FS + ":runQuery", { structuredQuery: { from: [{ collectionId: "dms" }], where: { fieldFilter: { field: { fieldPath: "at" }, op: "GREATER_THAN", value: I(now - 864e5) } }, orderBy: [{ field: { fieldPath: "at" }, direction: "DESCENDING" }], limit: 100 } });
  const cand = [];
  for (const x of r || []) {
    if (!x.document) continue;
    const p = plain(x.document) || {}, tid = x.document.name.split("/").pop(); let j = {}; try { j = JSON.parse(p.json || "{}") || {}; } catch (e) {}
    const mem = (((x.document.fields.members || {}).arrayValue || {}).values || []).map((v) => v.stringValue), last = j.last;
    if (!mem.includes(TEACHER) || !last || !last.at || last.from === TEACHER || now - last.at < 120e3 || Number(p["r_" + TEACHER] || 0) >= last.at) continue;
    cand.push({ tid, last, read: Number(p["r_" + TEACHER] || 0), name: (j.names || {})[last.from] || "Someone" });
  }
  if (!cand.length) return { sent: 0, unread: 0, chats: (r || []).filter((x) => x.document).length };
  const st = plain(await fs(env, "GET", "billingConfig/noadm")) || {}; let log = {}; try { log = JSON.parse(st.json || "{}") || {}; } catch (e) {} log.t = log.t || {}; log.m = log.m || {};
  const to = await noaMail(env); if (!to) return { sent: 0 };
  let sent = 0;
  for (const c of cand) {
    if ((log.t[c.tid] || 0) >= c.last.at || now - (log.m[c.tid] || 0) < 15 * 60e3) continue;
    const since = Math.max(c.read, log.t[c.tid] || 0, now - 864e5);
    const ms = await fs(env, "POST", `${FS}/dms/${c.tid}:runQuery`, { structuredQuery: { from: [{ collectionId: "msgs" }], where: { fieldFilter: { field: { fieldPath: "at" }, op: "GREATER_THAN", value: I(since) } }, orderBy: [{ field: { fieldPath: "at" }, direction: "ASCENDING" }], limit: 30 } }).catch(() => []);
    const texts = (ms || []).filter((x) => x.document).map((x) => plain(x.document)).filter((m) => m.from !== TEACHER).map((m) => { let d = {}; try { d = JSON.parse(m.json || "{}") || {}; } catch (e) {} return [d.text, (d.imgs || []).length ? "📷 photo" : "", (d.gifs || []).length ? "GIF" : ""].filter(Boolean).join("\n"); }).filter(Boolean);
    if (!texts.length) texts.push(c.last.text || "New message");
    const first = c.name.split(/\s+/)[0], one = texts[0].replace(/\s+/g, " ").trim(), subject = `💬 ${c.name} on Hibi: ${one.length > 60 ? one.slice(0, 58) + "…" : one}`;
    const html = mailFrame(`<p style="margin:0 0 14px"><b>${escH(c.name)}</b> sent you ${texts.length > 1 ? texts.length + " private messages" : "a private message"} on Hibi:</p>` + texts.map((t) => `<p style="margin:0 0 12px;padding:2px 0 2px 14px;border-left:4px solid #F2D21B">${escH(t).replace(/\n/g, "<br>")}</p>`).join(""),
      { href: SITE + "#chat", label: "Open Hibi" }, `To answer ${escH(first)}, open Hibi: tap the 🔔 at the top, then 💬 Messages. A reply to this email doesn't reach them.`);
    await sendMail(env, to, subject, html, `${c.name} on Hibi:\n\n${texts.join("\n\n")}\n\nTo answer, open ${SITE} (🔔, then Messages). A reply to this email doesn't reach them.`);
    log.t[c.tid] = c.last.at; log.m[c.tid] = now; sent++;
    for (const k of Object.keys(log.m)) if (now - log.m[k] > 3 * 864e5) { delete log.m[k]; delete log.t[k]; }
    await patch(env, "billingConfig/noadm", { json: JSON.stringify(log) });   // saved after each email, so a failure later never repeats one
  }
  return { sent, unread: cand.length };
}
// Dec 22 2026 (Noa): the Secret Santa letters behind the "🎁 My gift" button (069-santa.js). t-hubmeta.santaCards = {uid: [{to,from,poem,ps,title,why,bud,fbud,thanks}]}
// is copied into each person's own users/{uid}/data/santa (key "cards"); runs on every deploy (/api/santa-cards) and only writes what changed.
async function santaCards(env) {
  const all = ((await getJ(env, TEACHER, "t-hubmeta")) || {}).santaCards || {}; let written = 0, same = 0;
  for (const uid of Object.keys(all)) {
    const cur = (await getJ(env, uid, "santa")) || {};
    if (JSON.stringify(cur.cards) === JSON.stringify(all[uid])) { same++; continue; }
    await setJ(env, uid, "santa", Object.assign({}, cur, { cards: all[uid] })); written++;
  }
  return { written, same };
}
async function mailLogFor(env) { const st = plain(await fs(env, "GET", "billingConfig/mailnotif")) || {}; let log = {}; try { log = JSON.parse(st.json || "{}") || {}; } catch (e) {} log.sent = log.sent || {}; log.done = log.done || {}; return log; }
async function unreadMail(env) {
  if (!env.RESEND_API_KEY) return [];
  const now = Date.now(), list = await fs(env, "GET", "dms?pageSize=300"), log = await mailLogFor(env), want = {}, out = [], oldest = {};
  for (const d of (list && list.documents) || []) {
    const tid = d.name.split("/").pop(), f = d.fields || {}, p = plain(d) || {};
    let j = {}; try { j = JSON.parse(p.json || "{}") || {}; } catch (e) {}
    const last = j.last; if (!last || !last.at || !last.from) continue;
    const mem = ((f.members && f.members.arrayValue && f.members.arrayValue.values) || []).map((v) => v.stringValue);
    for (const u of mem) if (u && u !== last.from && Number(p["r_" + u] || 0) < last.at) oldest[u] = Math.min(oldest[u] || Infinity, last.at);   // oldest unread message per person
    if (now - last.at < MAIL_AFTER_H * 3600e3 || now - last.at > 4 * 864e5 || (log.done[tid] || 0) >= last.at) continue;
    const members = ((f.members && f.members.arrayValue && f.members.arrayValue.values) || []).map((v) => v.stringValue);
    for (const u of members) {
      if (!u || u === last.from || u === TEACHER || Number(p["r_" + u] || 0) >= last.at) continue;
      (want[u] = want[u] || []).push({ tid, at: last.at, from: (j.names || {})[last.from] || "someone" });
    }
  }
  const sentList = [];
  for (const [u, items] of Object.entries(want)) {
    try {
      if (now - (log.sent[u] || 0) < 20 * 3600e3) continue;                      // at most one a day: try again later
      if (log.sent[u] && (oldest[u] || Infinity) <= log.sent[u]) continue;      // Nov 19 2026: they haven't read what we already emailed about: don't email again until they do
      const off = await getJ(env, u, "ncs-mailnotif").catch(() => null);
      if (off === "off") { items.forEach((x) => (log.done[x.tid] = x.at)); continue; }
      const ud = plain(await fs(env, "GET", `users/${u}`)) || {}; if (!ud.email) continue;
      const first = String(ud.name || "").split(/\s+/)[0] || "there", froms = [...new Set(items.map((x) => x.from))];
      const m = unreadMailBody(first, froms);
      await sendMail(env, ud.email, m.subject, m.html, m.text);
      log.sent[u] = now; items.forEach((x) => (log.done[x.tid] = x.at));
      sentList.push({ uid: u, name: ud.name || "", email: normEmail(ud.email), from: froms.join(", "), at: now, why: "unread message" });
      out.push({ uid: u, mailed: true });
    } catch (e) { out.push({ uid: u, error: String(e.message).slice(0, 120) }); }
  }
  for (const [k, v] of Object.entries(log.done)) if (now - v > 8 * 864e5) delete log.done[k];
  await patch(env, "billingConfig/mailnotif", { json: JSON.stringify(log) });
  if (sentList.length) { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", sentList.concat(cur).slice(0, 100)); }
  return out;
}

// Club recordings: YouTube blocks Claude's workspace, so the helper reads the club playlist's free public feed
// and keeps the newest videos in users/{Noa}/data/t-ytfeed (hubsync.py club-yt shows them to the nightly task)
const xmlText = (s) => String(s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
async function ytFeed(env) {
  const list = env.YT_PLAYLIST; if (!list) return { ok: false, why: "no playlist set" };
  if (env.YT_API_KEY) try {   // the YouTube API also lists the playlist's unlisted videos (the free feed only shows public ones)
    const r = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,status&maxResults=50&playlistId=${encodeURIComponent(list)}&key=${env.YT_API_KEY}`);
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return { ok: false, why: "YouTube API: " + String((d.error && d.error.message) || r.status).slice(0, 120) };
    const videos = (d.items || []).map((it) => ({ id: it.snippet.resourceId && it.snippet.resourceId.videoId, title: it.snippet.title || "", published: it.snippet.publishedAt || "", description: String(it.snippet.description || "").slice(0, 600), privacy: (it.status && it.status.privacyStatus) || "" }))
      .filter((v) => v.id && v.privacy !== "private").sort((a, b) => (a.published < b.published ? 1 : -1));
    await setJ(env, TEACHER, "t-ytfeed", { playlist: list, checked: new Date().toISOString(), videos });
    return { ok: true, via: "api", videos: videos.length, newest: videos[0] ? videos[0].title.slice(0, 80) : "" };
  } catch (e) { return { ok: false, why: String(e.message || e).slice(0, 120) }; }
  try {
    const r = await fetch("https://www.youtube.com/feeds/videos.xml?playlist_id=" + encodeURIComponent(list), { headers: { "user-agent": "Mozilla/5.0 (hibi-pay)" } });
    if (!r.ok) return { ok: false, why: "YouTube said " + r.status };
    const x = await r.text();
    const videos = [...x.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
      const g = (re) => { const m = e.match(re); return m ? xmlText(m[1]) : ""; };
      return { id: g(/<yt:videoId>([^<]+)</), title: g(/<title>([\s\S]*?)<\/title>/), published: g(/<published>([^<]+)</), description: g(/<media:description>([\s\S]*?)<\/media:description>/).slice(0, 600) };
    }).filter((v) => v.id);
    await setJ(env, TEACHER, "t-ytfeed", { playlist: list, checked: new Date().toISOString(), videos });
    const ft = (x.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    return { ok: true, playlist: xmlText(ft || "").slice(0, 80), videos: videos.length, newest: videos[0] ? videos[0].title.slice(0, 80) : "", bytes: x.length };
  } catch (e) { return { ok: false, why: String(e.message || e).slice(0, 120) }; }
}
// ---------- Noa's calendar → "Coming up" on his Private students page (every hour) ----------
// Reads the calendar's secret iCal address (secret CAL_ICS), finds the private classes of the next 8 days
// (events titled "<First name> · Noa": the student by their email among the guests, else by the first name) and merges them into t-hubmeta.upcoming:
// keeps the nightly's notes, moves a class that moved, drops one that's gone, never re-adds one Noa removed (upHidden).
const CAL_TZ = "America/Santiago";
function tzOff(ms, tz) {   // minutes the zone is ahead of UTC at that moment
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000) / 60000;
}
function localMs(y, mo, d, h, mi, tz) { const g = Date.UTC(y, mo - 1, d, h, mi); let t = g - tzOff(g, tz) * 60000; t = g - tzOff(t, tz) * 60000; return t; }
function icsTime(v, params) {   // -> {ms, y,mo,d,h,mi, tz, allDay}
  const m = String(v).match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?/); if (!m) return null;
  const [y, mo, d] = [+m[1], +m[2], +m[3]]; if (!m[4]) return { allDay: true, y, mo, d, h: 0, mi: 0, ms: Date.UTC(y, mo - 1, d) };
  const h = +m[4], mi = +m[5];
  if (m[7]) { const ms = Date.UTC(y, mo - 1, d, h, mi); const l = new Date(ms + tzOff(ms, CAL_TZ) * 60000); return { ms, y: l.getUTCFullYear(), mo: l.getUTCMonth() + 1, d: l.getUTCDate(), h: l.getUTCHours(), mi: l.getUTCMinutes(), tz: CAL_TZ }; }
  const tz = (params.match(/TZID=([^;:]+)/) || [])[1] || CAL_TZ; let ms; try { ms = localMs(y, mo, d, h, mi, tz); } catch (e) { ms = localMs(y, mo, d, h, mi, CAL_TZ); }
  return { ms, y, mo, d, h, mi, tz };
}
function parseIcs(txt) {
  const lines = String(txt).replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "").split(/\r?\n/); const evs = []; let e = null;
  for (const ln of lines) {
    if (ln === "BEGIN:VEVENT") { e = { ex: [], at: [] }; continue; } if (ln === "END:VEVENT") { if (e) evs.push(e); e = null; continue; } if (!e) continue;
    const i = ln.indexOf(":"); if (i < 0) continue; const head = ln.slice(0, i), val = ln.slice(i + 1), name = head.split(";")[0], params = head.slice(name.length);
    if (name === "DTSTART") e.start = icsTime(val, params); else if (name === "DTEND") e.end = icsTime(val, params);
    else if (name === "RRULE") e.rrule = Object.fromEntries(val.split(";").map((x) => x.split("=")));
    else if (name === "EXDATE") val.split(",").forEach((v) => { const t = icsTime(v, params); if (t) e.ex.push(t.ms); });
    else if (name === "RECURRENCE-ID") e.rid = icsTime(val, params);
    else if (name === "SUMMARY") e.title = val.replace(/\\([,;\\])/g, "$1").replace(/\\n/gi, " ");
    else if (name === "UID") e.uid = val; else if (name === "STATUS") e.status = val;
    else if (name === "LOCATION") e.loc = val.replace(/\\([,;\\])/g, "$1");
    else if (name === "ATTENDEE") { const m = val.match(/mailto:(.+)$/i); if (m && !/DECLINED/.test(params)) e.at.push(m[1].toLowerCase()); }
  }
  return evs;
}
function expandIcs(evs, from, to) {   // single events + weekly/daily series (with exceptions and moved ones) -> [{ms, end, title, at, loc}]
  const out = [], over = {};
  evs.filter((e) => e.rid && e.uid).forEach((e) => { (over[e.uid] = over[e.uid] || {})[e.rid.ms] = e; });
  const push = (e, ms, durMs) => { if (ms >= from && ms <= to && e.status !== "CANCELLED") out.push({ ms, end: ms + durMs, title: e.title || "", at: e.at, loc: e.loc || "" }); };
  for (const e of evs) {
    if (!e.start || e.start.allDay || e.rid) continue; const dur = e.end ? Math.max(0, e.end.ms - e.start.ms) : 45 * 60000;
    if (!e.rrule) { push(e, e.start.ms, dur); continue; }
    const r = e.rrule, freq = r.FREQ, iv = +(r.INTERVAL || 1), until = r.UNTIL ? icsTime(r.UNTIL, "").ms : Infinity, count = r.COUNT ? +r.COUNT : Infinity;
    if (freq !== "WEEKLY" && freq !== "DAILY") { push(e, e.start.ms, dur); continue; }
    const DAYS = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 }, s0 = Date.UTC(e.start.y, e.start.mo - 1, e.start.d), wd0 = new Date(s0).getUTCDay();
    const by = freq === "WEEKLY" ? (r.BYDAY ? r.BYDAY.split(",").map((x) => DAYS[x.slice(-2)]) : [wd0]) : null;
    const wkStart = s0 - wd0 * 864e5; let n = 0;
    const jump = count === Infinity ? Math.max(s0, Math.floor((from - 8 * 864e5) / 864e5) * 864e5) : s0;   // no COUNT: start near the window
    for (let day = jump, k = 0; k < 1200; k++, day += 864e5) {
      const dt = new Date(day), wd = dt.getUTCDay();
      if (freq === "DAILY") { if (Math.round((day - s0) / 864e5) % iv) continue; }
      else { if (!by.includes(wd)) continue; if (Math.floor((day - wkStart) / (7 * 864e5)) % iv) continue; }
      const ms = localMs(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate(), e.start.h, e.start.mi, e.start.tz || CAL_TZ);
      if (ms > until || n >= count) break; n++;
      if (ms > to) break; if (e.ex.includes(ms)) continue;
      const o = over[e.uid] && over[e.uid][ms]; if (o) { if (o.start && o.status !== "CANCELLED") push(o, o.start.ms, o.end ? o.end.ms - o.start.ms : dur); continue; }
      push(e, ms, dur);
    }
  }
  // moved occurrences whose original time is outside the series window still count on their new day
  Object.values(over).forEach((m) => Object.values(m).forEach((o) => { if (o.start && !out.some((x) => x.ms === o.start.ms && x.title === o.title)) { const known = evs.some((e) => e.uid === o.uid && !e.rid); if (!known) push(o, o.start.ms, o.end ? o.end.ms - o.start.ms : 45 * 60000); } }));
  return out;
}
async function calSync(env) {
  if (!env.CAL_ICS) return { ok: false, why: "no calendar address (secret CAL_ICS)" };
  const r = await fetch(env.CAL_ICS, { headers: { "user-agent": "hibi-pay" } }); if (!r.ok) return { ok: false, why: "calendar said " + r.status };
  const txt = await r.text(); if (!/BEGIN:VCALENDAR/.test(txt)) return { ok: false, why: "not a calendar" };
  const now = Date.now(), from = now - 2 * 3600e3, to = now + 8 * 864e5;
  const inst = expandIcs(parseIcs(txt), from, to);
  const meta = (await getJ(env, TEACHER, "t-hubmeta")) || {}; const ids = Array.isArray(meta.ids) ? meta.ids : [];
  const studs = (await Promise.all(ids.map((id) => getJ(env, TEACHER, "t-hub-" + id).catch(() => null)))).filter((s) => s && s.id && s.status !== "inactive");
  const first = (n) => String(n || "").trim().split(/\s+/)[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const byMail = {}; studs.forEach((s) => String(s.email || "").toLowerCase().split(/[\s,;]+/).filter(Boolean).forEach((m) => { byMail[m] = s; }));
  const byFirst = {}; studs.forEach((s) => { const f = first(s.name); byFirst[f] = byFirst[f] ? "dup" : s; });
  const found = [];
  for (const x of inst) {
    if (!/·\s*Noa\s*$/i.test(x.title)) continue;   // only private classes ("<First name> · Noa"), never club events with students as guests
    let s = x.at.map((m) => byMail[m]).find(Boolean); if (!s) { const t = (x.title.match(/^(.+?)\s*·\s*Noa/i) || [])[1]; const c = t && byFirst[first(t)]; if (c && c !== "dup") s = c; }
    if (!s) continue;
    const z = (x.loc.match(/https:\/\/[\w.-]*zoom\.us\/[^\s,]+/) || [])[0] || "";
    found.push({ start: new Date(x.ms).toISOString().replace(".000Z", "Z"), student: s.id, name: s.name, ...(z ? { zoom: z } : {}) });
  }
  const hidden = new Set(Array.isArray(meta.upHidden) ? meta.upHidden : []);
  const key = (u) => Date.parse(u.start) + "|" + u.student, dayOf = (ms) => new Date(ms + tzOff(ms, CAL_TZ) * 60000).toISOString().slice(0, 10);
  const old = Array.isArray(meta.upcoming) ? meta.upcoming : [], inWin = (u) => { const t = Date.parse(u.start); return t >= from && t <= to; };
  const known = new Set(studs.map((s) => s.id)), keep = old.filter((u) => !inWin(u) || !u.student || !known.has(u.student)), mine = old.filter((u) => inWin(u) && u.student && known.has(u.student));
  const used = new Set(), next = [];
  for (const f of found) {
    if (hidden.has(key(f))) continue;
    let o = mine.find((u) => !used.has(u) && u.student === f.student && Date.parse(u.start) === Date.parse(f.start));
    if (!o) o = mine.find((u) => !used.has(u) && u.student === f.student && dayOf(Date.parse(u.start)) === dayOf(Date.parse(f.start)) && !found.some((g) => g !== f && g.student === u.student && Date.parse(g.start) === Date.parse(u.start)));
    if (o) used.add(o); next.push(o ? { ...o, start: f.start, ...(f.zoom && !o.zoom ? { zoom: f.zoom } : {}) } : f);
  }
  const added = next.filter((u) => !mine.includes(u) && !old.some((o) => key(o) === key(u))).length, dropped = mine.filter((u) => !used.has(u)).length;
  const upcoming = keep.concat(next).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const changed = JSON.stringify(upcoming) !== JSON.stringify(old.slice().sort((a, b) => Date.parse(a.start) - Date.parse(b.start)));
  if (changed) { const fresh = (await getJ(env, TEACHER, "t-hubmeta")) || {}; fresh.upcoming = upcoming; fresh.calAt = new Date().toISOString(); if (Array.isArray(fresh.upHidden)) fresh.upHidden = fresh.upHidden.filter((k) => +k.split("|")[0] > now - 864e5); await setJ(env, TEACHER, "t-hubmeta", fresh); }
  return { ok: true, classes: found.length, added, dropped, changed };
}
async function health(env) {
  const r = { ok: true, flow: env.FLOW_ENV === "live" ? "live" : "sandbox", flowKeys: !!(env.FLOW_API_KEY && env.FLOW_SECRET_KEY), firebaseKey: !!env.FIREBASE_SERVICE_ACCOUNT };
  try { await flow(env, "GET", "/plans/get", { planId: "hibi-health-check" }); r.flowApi = "ok"; } catch (e) { if (/not found/i.test(e.message)) r.flowApi = "ok"; else { r.flowApi = "problem"; r.flowSays = String((e.flow && (e.flow.code + " " + e.flow.message)) || e.message).slice(0, 120); r.ok = false; } }
  if (env.MP_ACCESS_TOKEN) { r.mercadopago = mpEnv(env); try { await mp(env, "GET", "/users/me"); r.mercadopagoApi = "ok"; } catch (e) { r.mercadopagoApi = String(e.message).slice(0, 120); r.ok = false; } } else r.mercadopago = "not set up";
  if (env.PAYPAL_CLIENT_ID) { r.paypal = ppEnv(env); try { await pp(env, "GET", "/v1/catalogs/products?page_size=1"); r.paypalApi = "ok"; } catch (e) { r.paypalApi = String(e.message).slice(0, 120); r.ok = false; } } else r.paypal = "not set up";
  if (env.NOTION_TOKEN) { try { await notion(env, "GET", `/databases/${TRACKER}`); r.notion = "ok"; } catch (e) { r.notion = String(e.message).slice(0, 120); } } else r.notion = "not set up";
  try { const er = plain(await fs(env, "GET", "billingConfig/errors")); if (er && er.list) r.recentErrors = JSON.parse(er.list); } catch (e) {}
  r.email = env.RESEND_API_KEY ? "set up" : "not set up";
  try { await fs(env, "GET", "roles?pageSize=1"); r.database = "ok"; } catch (e) { r.database = String(e.message).slice(0, 120); r.ok = false; }
  return r;
}

// ---------- Sin Nervios course sign-ups (hibi.cl/sinnervios/, Noa Dec 15 2026) ----------
// Public form (no sign-in): name, email, Instagram, level, answers + the bank-transfer receipt (photo or PDF, base64).
// Saved in courseSignups/{id} (no file) and emailed to Noa with the receipt attached (reply-to = the person). Max 40 sign-ups an hour.
// Sin Nervios by card (Noa, Dec 20 2026): a Mercado Pago Checkout Pro payment for the course, priced so Noa still gets the full transfer price after MP's ~3,8% fee.
// The page asks for a plan; the amount is decided HERE (never by the page). After paying, MP sends them back to hibi.cl/sinnervios/?mp=ok&payment_id=…, and the form sends that id instead of a receipt.
const COURSE_MP = { pre: { amt: 78000, title: "Curso Sin Nervios · preventa", until: "2026-12-29T02:59:59Z" }, normal: { amt: 88500, title: "Curso Sin Nervios" }, duo: { amt: 156000, title: "Curso Sin Nervios · dúo (2 cupos)" } };
const COURSE_REF = "sinnervios-2027-01";
const COURSE_CLOSE = "2027-01-05T23:00:00Z";   // class 1, Tue Jan 5 2027 20:00 Chile (same time in sinnervios/index.html)
async function courseMpPref(env, plan, origin) {
  const P = COURSE_MP[plan]; if (!P) throw new Error("plan");
  const back = "https://hibi.cl/sinnervios/";
  const pref = await mp(env, "POST", "/checkout/preferences", { items: [{ id: COURSE_REF + "-" + plan, title: P.title, quantity: 1, unit_price: P.amt, currency_id: "CLP" }],
    external_reference: COURSE_REF + "|" + plan, statement_descriptor: "SIN NERVIOS", auto_return: "approved",
    back_urls: { success: back + "?mp=ok", pending: back + "?mp=pending", failure: back + "?mp=fail" } });
  return pref;
}
async function courseMp(env, req) {
  if (req.method !== "POST") return json({ error: "POST only" }, 405, req);
  const o = req.headers.get("origin"); if (!o || !ORIGINS.includes(o)) return json({ error: "origin" }, 403, req);
  if (!env.MP_ACCESS_TOKEN) return json({ error: "off" }, 400, req);
  let b; try { b = JSON.parse(await req.text()); } catch (e) { return json({ error: "bad request" }, 400, req); }
  const plan = String(b.plan || ""); const P = COURSE_MP[plan]; if (!P) return json({ error: "plan" }, 400, req);
  if (P.until && Date.now() > Date.parse(P.until)) return json({ error: "ended" }, 400, req);
  if (Date.now() >= Date.parse(COURSE_CLOSE)) return json({ error: "closed" }, 400, req);   // Noa, Dec 29 2026: no more payments once class 1 starts or it's full
  const left = await courseSeats(env, req).then((r) => r.json()).then((x) => (Number.isFinite(x && x.left) ? x.left : 6)).catch(() => 6);
  if (left < (plan === "duo" ? 2 : 1)) return json({ error: "full" }, 400, req);
  const st = plain(await fs(env, "GET", "billingConfig/coursemp")) || {}, hr = Math.floor(Date.now() / 3600e3);
  const n = +st.hour === hr ? (+st.n || 0) : 0; if (n >= 60) return json({ error: "busy" }, 429, req);
  await patch(env, "billingConfig/coursemp", { hour: String(hr), n: String(n + 1) });
  const pref = await courseMpPref(env, plan, o);
  return json({ url: pref.init_point }, 200, req);
}
// checks a Mercado Pago payment the form says paid for the course; null when it isn't an approved Sin Nervios payment
async function courseMpPaid(env, id) {
  if (!/^\d{5,20}$/.test(String(id || "")) || !env.MP_ACCESS_TOKEN) return null;
  try { const p = await mp(env, "GET", "/v1/payments/" + id);
    const ref = String(p.external_reference || ""); if (p.status !== "approved" || !ref.startsWith(COURSE_REF + "|")) return null;
    return { id: String(p.id), plan: ref.split("|")[1] || "", amount: p.transaction_amount, payer: (p.payer && p.payer.email) || "" };
  } catch (e) { return null; }
}
async function courseSignup(env, req) {
  if (req.method !== "POST") return json({ error: "POST only" }, 405, req);
  const o = req.headers.get("origin"); if (!o || !ORIGINS.includes(o)) return json({ error: "origin" }, 403, req);
  const raw = await req.text(); if (raw.length > 9000000) return json({ error: "too big" }, 413, req);
  let b; try { b = JSON.parse(raw); } catch (e) { return json({ error: "bad request" }, 400, req); }
  if (b.hp) return json({ ok: true }, 200, req);   // hidden field only bots fill in
  if (Date.now() >= Date.parse(COURSE_CLOSE) && !b.mpPay) return json({ error: "closed" }, 400, req);   // (someone who had already paid by card can still finish)
  const s =(v, n) => String(v || "").replace(/\s+/g, " ").trim().slice(0, n);
  const d = { course: s(b.course, 40) || "sinnervios-2027-01", name: s(b.name, 120), email: normEmail(b.email).slice(0, 160), ig: s(b.ig, 60).replace(/^@+/, ""),
    rut: s(b.rut, 20), addr: s(b.addr, 200),   // for Noa's boleta de honorarios (Dec 20 2026); only in Noa's email + courseSignups
    level: s(b.level, 30), src: s(b.src, 40), blocker: String(b.blocker || "").trim().slice(0, 1500), paid: s(b.paid, 40), friend: s(b.friend, 120), friendPays: !!b.friendPays, accepted: !!b.accepted };
  const mpPaid = b.mpPay ? await courseMpPaid(env, b.mpPay) : null;
  if (b.mpPay && !mpPaid) return json({ error: "mp" }, 400, req);
  if (mpPaid) { const L = { pre: "preventa", normal: "valor normal", duo: "dúo" }; d.paid = "$" + Number(mpPaid.amount).toLocaleString("es-CL") + " con tarjeta (Mercado Pago, " + (L[mpPaid.plan] || mpPaid.plan) + ")"; d.mpPay = mpPaid.id; d.friendPays = false; }
  if (!d.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email) || !d.paid || !d.accepted) return json({ error: "missing" }, 400, req);
  const f = b.file || null;
  const fileOk = f && typeof f.data === "string" && f.data.length < 8000000 && /^(image\/(jpeg|png|webp|heic|heif)|application\/pdf)$/.test(String(f.type || ""));
  if (!fileOk && !d.friendPays && !mpPaid) return json({ error: "file" }, 400, req);
  const st = plain(await fs(env, "GET", "billingConfig/coursesignups")) || {}, hr = Math.floor(Date.now() / 3600e3);
  const n = +st.hour === hr ? (+st.n || 0) : 0; if (n >= 40) return json({ error: "busy" }, 429, req);
  await patch(env, "billingConfig/coursesignups", { hour: String(hr), n: String(n + 1) });
  const id = d.course + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  await fs(env, "PATCH", `courseSignups/${id}`, { fields: fields(Object.assign({}, d, { at: new Date().toISOString(), file: fileOk ? String(f.type) : "none" })) });
  let mailed = false;
  if (env.RESEND_API_KEY) {
    const nd = plain(await fs(env, "GET", `users/${TEACHER}`)) || {}, to = nd.email || "learnwithnoa@gmail.com";
    const rows = [["Nombre", d.name], ["Email", d.email], ["RUT (boleta)", d.rut || "—"], ["Dirección (boleta)", d.addr || "—"], ["Instagram", d.ig ? "@" + d.ig : "—"], ["Nivel", d.level || "—"], ["Cómo me conoció", d.src || "—"], ["Pagó", d.paid],
      ["Dúo", d.friend ? d.friend + (d.friendPays ? " (el comprobante lo sube la otra persona)" : "") : "—"], ["Se bloquea cuando…", d.blocker || "—"], ["Políticas", "aceptadas ✓"], ["Comprobante", mpPaid ? "pago Mercado Pago N° " + mpPaid.id + " (aprobado, ya revisado por Hibi)" : fileOk ? "adjunto" : "lo sube la otra persona"]];
    const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1A1A1A;max-width:560px"><p style="font-size:18px"><b>🎟️ Nueva inscripción · Sin Nervios</b></p><table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 10px 6px 0;color:#55524A;vertical-align:top;white-space:nowrap">${escH(k)}</td><td style="padding:6px 0;border-bottom:1px solid #E8E6DF">${escH(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table><p style="color:#55524A;font-size:13px">Responder a este correo le escribe a ${escH(d.name)}. Siguiente paso: revisar la transferencia y darle acceso en Hibi.</p></div>`;
    const text = "Nueva inscripción · Sin Nervios\n\n" + rows.map(([k, v]) => k + ": " + v).join("\n");
    const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heif", "application/pdf": "pdf" };
    const body = { from: MAIL_FROM, to: [to], reply_to: d.email, subject: `🎟️ Sin Nervios · ${d.name} se inscribió`, html, text };
    if (fileOk) body.attachments = [{ filename: "comprobante-" + d.name.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase() + "." + ext[f.type], content: f.data }];
    try { const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" }, body: JSON.stringify(body) }); mailed = r.ok; if (!r.ok) console.log("course mail", r.status, (await r.text()).slice(0, 200)); } catch (e) { console.log("course mail", e.message); }
    try { const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", [{ uid: TEACHER, name: "Noa", from: "Sin Nervios", at: Date.now(), why: "course sign-up: " + d.name + (mailed ? "" : " (email failed)") }].concat(cur).slice(0, 100)); } catch (e) {}
  }
  return json({ ok: true, mailed }, 200, req);
}

// ---------- Coaching policies + boleta details (hibi.cl/politicas/, Noa Dec 16 2026; replaces the "Políticas" Google Form) ----------
// Public form: email, "acepto" + boleta details (name, RUT/ID, address, extra). Kept ONLY in Noa's own data (users/{Noa}/data/t-policies,
// newest first, last 300), shown on that student's page in Private students; emailed to Noa, and a copy to the person (like Google Forms did).
async function policiesAccept(env, req) {
  if (req.method !== "POST") return json({ error: "POST only" }, 405, req);
  const o = req.headers.get("origin"); if (!o || !ORIGINS.includes(o)) return json({ error: "origin" }, 403, req);
  const raw = await req.text(); if (raw.length > 20000) return json({ error: "too big" }, 413, req);
  let b; try { b = JSON.parse(raw); } catch (e) { return json({ error: "bad request" }, 400, req); }
  if (b.hp) return json({ ok: true }, 200, req);
  const s = (v, n) => String(v || "").replace(/\s+/g, " ").trim().slice(0, n);
  const d = { email: normEmail(b.email).slice(0, 160), name: s(b.name, 140), rut: s(b.rut, 40), address: s(b.address, 240), extra: s(b.extra, 400), accepted: !!b.accepted, v: s(b.v, 20) || "2026-12" };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email) || !d.name || !d.rut || !d.address || !d.accepted) return json({ error: "missing" }, 400, req);
  const st = plain(await fs(env, "GET", "billingConfig/policysignups")) || {}, hr = Math.floor(Date.now() / 3600e3);
  const n = +st.hour === hr ? (+st.n || 0) : 0; if (n >= 30) return json({ error: "busy" }, 429, req);
  await patch(env, "billingConfig/policysignups", { hour: String(hr), n: String(n + 1) });
  const at = Date.now();
  const cur = (await getJ(env, TEACHER, "t-policies")) || [];
  await setJ(env, TEACHER, "t-policies", [Object.assign({ at }, d)].concat(cur).slice(0, 300));
  let mailed = false, copy = false;
  if (env.RESEND_API_KEY) {
    const nd = plain(await fs(env, "GET", `users/${TEACHER}`)) || {}, to = nd.email || "learnwithnoa@gmail.com";
    const rows = [["Email", d.email], ["Políticas", "aceptadas ✓"], ["Nombre completo", d.name], ["RUT o documento", d.rut], ["Dirección", d.address], ["Info adicional", d.extra || "—"]];
    const tbl = `<table style="border-collapse:collapse;width:100%">${rows.map(([k, v]) => `<tr><td style="padding:6px 10px 6px 0;color:#55524A;vertical-align:top;white-space:nowrap">${escH(k)}</td><td style="padding:6px 0;border-bottom:1px solid #E8E6DF">${escH(v)}</td></tr>`).join("")}</table>`;
    const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1A1A1A;max-width:560px"><p style="font-size:18px"><b>📝 Políticas aceptadas · ${escH(d.name)}</b></p>${tbl}<p style="color:#55524A;font-size:13px">También quedó guardado en Private students (en la página de ${escH(d.name.split(" ")[0])}, si el email coincide).</p></div>`;
    const text = "Políticas aceptadas\n\n" + rows.map(([k, v]) => k + ": " + v).join("\n");
    try { const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { authorization: "Bearer " + env.RESEND_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ from: MAIL_FROM, to: [to], reply_to: d.email, subject: `📝 ${d.name} aceptó las políticas`, html, text }) }); mailed = r.ok; } catch (e) { console.log("policies mail", e.message); }
    // the person's own copy of their answers (Google Forms used to send this). Dec 24 2026 (security check): only to addresses Noa already let in,
    // so nobody can use this public form to send emails from Hibi to a stranger
    const known = plain(await fs(env, "GET", `access/${encodeURIComponent(d.email)}`)); copy = !!known && known.gone !== true;
    const mine = mailFrame(`<p style="margin:0 0 12px"><b>Hola ${escH(d.name.split(" ")[0])}!</b></p><p style="margin:0 0 14px">Recibí tus datos y tu aceptación de las políticas del Programa de English Coaching. Esta es tu copia:</p>${tbl}<p style="margin:14px 0 0">Puedes volver a leer las políticas cuando quieras en hibi.cl/politicas.</p>`,
      { href: "https://hibi.cl/politicas/", label: "Ver las políticas" }, "Noa · Learn with Noa");
    if (copy) try { await sendMail(env, d.email, "Tu copia · Políticas del Programa de English Coaching", mine, "Recibí tus datos y tu aceptación de las políticas.\n\n" + rows.map(([k, v]) => k + ": " + v).join("\n") + "\n\nhttps://hibi.cl/politicas/"); } catch (e) { copy = false; console.log("policies copy", e.message); }
    try { const ms = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", [{ uid: TEACHER, name: "Noa", from: "Políticas", at, why: "policies accepted: " + d.name + (mailed ? "" : " (email failed)") }].concat(ms).slice(0, 100)); } catch (e) {}
  }
  return json({ ok: true, mailed, copy }, 200, req);
}

// ---------- club escape room (hibi.cl/escape/, Noa Dec 20 2026) ----------
// Each team's progress lives in escapeGames/{game}/teams/{id}: no names of people, only the team name they type.
// POST saves a team's progress; GET ?g=<game> lists the teams of that game (last 5 hours) for the live scoreboard and Noa's host view.
const escHits = new Map();
async function escapeRoute(env, req, url) {
  const g = String((req.method === "POST" ? "" : url.searchParams.get("g")) || "").toLowerCase();
  if (req.method === "GET") {
    if (!/^[a-z0-9-]{1,24}$/.test(g)) return json({ error: "bad game" }, 400, req);
    const d = await fs(env, "GET", `escapeGames/${g}/teams?pageSize=40`), now = Date.now();
    const teams = ((d && d.documents) || []).map((x) => Object.assign({ id: x.name.split("/").pop() }, plain(x))).filter((t) => now - (+t.at || 0) < 5 * 3600e3);
    const res = json({ teams }, 200, req); try { res.headers.set("Cache-Control", "no-store"); } catch (e) {} return res;
  }
  if (req.method !== "POST") return json({ error: "GET or POST" }, 405, req);
  const b = await req.json().catch(() => ({}));
  const game = String(b.g || "").toLowerCase(), id = String(b.id || "");
  if (!/^[a-z0-9-]{1,24}$/.test(game) || !/^[a-z0-9]{6,16}$/.test(id)) return json({ error: "bad ids" }, 400, req);
  const now = Date.now(), h = (escHits.get(id) || []).filter((t) => now - t < 10000); if (h.length >= 12) return json({ error: "rate_limited" }, 429, req);
  h.push(now); escHits.set(id, h);
  const n = (v, max) => Math.max(0, Math.min(max, Math.round(+v || 0)));
  const s = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);
  const t = { name: s(b.name, 24) || "Team", room: n(b.room, 9), pen: n(b.pen, 36000), hints: s(b.hints, 40), wrong: n(b.wrong, 999), last: s(b.last, 40), start: n(b.start, 9e15), since: n(b.since, 9e15), done: n(b.done, 9e15), at: now };
  await fs(env, "PATCH", `escapeGames/${game}/teams/${id}`, { fields: fields(t) });
  return json({ ok: true }, 200, req);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: cors(req) });
    try {
      switch (url.pathname) {
        case "/robots.txt": return new Response("User-agent: *\nAllow: /api/health\nAllow: /api/flow-callback\nDisallow: /\n");
        case "/api/health": return json(await health(env), 200, req);
        case "/api/ytfeed": return json(await once(env, "ytfeed", 60) || await ytFeed(env), 200, req);
        case "/api/move-notify": return json(await once(env, "movenotify", 60) || await skoolMoveNotify(env), 200, req);   // sends due Skool-move reminders now (each only once, 10:00–20:59 Chile; counts only)
        case "/api/santa-cards": return json(await once(env, "santacards", 60) || await santaCards(env), 200, req);   // counts only
        case "/api/park-roles": return json(await once(env, "parkroles", 60) || await parkRoles(env), 200, req);   // counts only
        case "/api/noa-dm": return json(await once(env, "noadmrun", 60) || await noaDmMail(env), 200, req);   // emails Noa his unread private messages now (counts only)
        case "/api/pending-sweep": return json(await once(env, "sweep", 60) || await pendingSweep(env), 200, req);
        case "/api/manual-trials": return json(await once(env, "mtrials", 60) || await manualTrials(env), 200, req);
        case "/api/pay-check": { const st = plain(await fs(env, "GET", "billingConfig/paycheck")) || {}; return json({ day: st.day || null, checked: JSON.parse(st.done || "[]").length, skoolMove: !!st.moveDone, at: st.at || null }, 200, req); }   // counts only
        case "/api/end-trials": return json(await once(env, "endtrials", 60) || await endTrials(env), 200, req);
        case "/api/promos": { const c = plain(await fs(env, "GET", "billingConfig/promos")) || {}; return json(JSON.parse(c.list || "[]").map((p) => ({ until: p.until, then: p.then, done: p.done || null })), 200, req); }   // no names (the deploy log is public)   // only counts, no names (the deploy log is public)   // only counts, no names (the deploy log is public)   // refreshes the club playlist list now (public videos only, no personal data)
        case "/api/ai": return req.method === "POST" ? await aiRoute(env, req) : json({ error: "POST only" }, 405, req);
        case "/api/tts": return req.method === "POST" ? await ttsRoute(env, req, null) : json({ error: "POST only" }, 405, req);
        case "/api/tts-check": { if (Date.now() - (globalThis.__ttsChk || 0) < 60000) return json({ error: "once a minute" }, 429, req); globalThis.__ttsChk = Date.now(); try { const r = await ttsGenerate(env, "What are you gonna do?", "natural", "", "m"); return json({ ok: !!r.data, model: r.model, via: r.via, bytes: r.data.length, mime: r.mime }, 200, req); } catch (e) { return json({ ok: false, error: String(e.message).replace(/projects\/[^\s/'"]+/g, "projects/…").slice(0, 600) }, 200, req); } }   // deploy log: is the voice route working? (fixed text)
        case "/api/ai-check": { try { const w = await once(env, "aicheck", 60); if (w) return json(w, 200, req);   // Dec 30 2026 (Noa): once a minute, so nobody can use up the AI with it
          const r = await aiGenerate(env, "Reply with the single word OK."); return json({ ok: /ok/i.test(r.text), model: r.model, via: r.via }, 200, req); } catch (e) { return json({ ok: false, error: String(e.message).replace(/projects\/[^\s/'"]+/g, "projects/…").slice(0, 400) }, 200, req); } }   // deploy log: is the AI route working? (fixed prompt, no data)
        case "/api/subscribe": return await subscribe(env, req, url);
        case "/api/card-return": return await cardReturn(env, req, url);
        case "/api/cancel": return await cancel(env, req);
        case "/api/update-card": return await updateCard(env, req, url);
        case "/api/trial": return await startTrial(env, req);
        case "/api/course-signup": return await courseSignup(env, req);   // Sin Nervios sign-up form (hibi.cl/sinnervios/)
        case "/api/course-mp": return await courseMp(env, req);   // Sin Nervios: pay by card with Mercado Pago
        case "/api/course-mp-check": { try { const w = await once(env, "mpcheck", 60); if (w) return json(w, 200, req); const p = await courseMpPref(env, "normal", ""); return json({ ok: !!p.init_point, host: p.init_point ? new URL(p.init_point).host : "" }, 200, req); } catch (e) { return json({ ok: false, error: e.message }, 200, req); } }   // deploy check: can we make a payment link?
        case "/api/policies": return await policiesAccept(env, req);   // coaching policies + boleta details (hibi.cl/politicas/)
        case "/api/club-pass": return await passGo(env, url);   // a one-time club payment made for one person
        case "/api/club-pass-return": return await passReturn(env, url);
        case "/api/pass-sweep": return json(await once(env, "passsweep", 60) || await passSweep(env), 200, req);   // statuses only, no names
        case "/api/my-price": return await myPrice(env, req);
        case "/api/reviews": return await publicReviews(env, req);
        case "/api/course-seats": return await courseSeats(env, req);
        case "/api/escape": return await escapeRoute(env, req, url);   // club escape room scoreboard (hibi.cl/escape/)
        case "/api/world-reacts": return await worldReacts(env, req, url);
        case "/api/world-react": return await worldReact(env, req);
        case "/api/mail-test": {   // one test email, only ever to Noa, at most once an hour (the deploy runs it when the email key is new)
          if (!env.RESEND_API_KEY) return json({ ok: false, email: "not set up" }, 200, req);
          const log = await mailLogFor(env); if (Date.now() - (log.test || 0) < 3600e3) return json({ ok: true, skipped: "sent less than an hour ago" }, 200, req);
          const nd = plain(await fs(env, "GET", `users/${TEACHER}`)) || {}; if (!nd.email) return json({ ok: false, error: "no email" }, 200, req);
          const m = unreadMailBody("Noa", ["Hibi (this is a test)"]);
          await sendMail(env, nd.email, "✅ Hibi can send emails now", m.html.replace("You have a new message from", "This is what members get when a message stays unread for 12 hours. Example: a new message from"), m.text);
          log.test = Date.now(); await patch(env, "billingConfig/mailnotif", { json: JSON.stringify(log) });
          const cur = (await getJ(env, TEACHER, "t-mailsent")) || []; await setJ(env, TEACHER, "t-mailsent", [{ uid: TEACHER, name: "Noa (test)", from: "Hibi", at: Date.now(), why: "test email" }].concat(cur).slice(0, 100));
          return json({ ok: true, sent: true }, 200, req);
        }
        case "/api/cal-sync": {   // runs the calendar check (at most once every 5 minutes); answers with counts only
          const st = plain(await fs(env, "GET", "billingConfig/calsync")) || {};
          if (Date.now() - (+st.at || 0) < 300e3) return json({ ok: true, skipped: "ran less than 5 minutes ago", last: st.res ? JSON.parse(st.res) : null }, 200, req);
          const res = await calSync(env); await patch(env, "billingConfig/calsync", { at: String(Date.now()), res: JSON.stringify(res) }); return json(res, 200, req);
        }
        case "/api/err": return await pageError(env, req);
        case "/api/paypal-return": return await ppReturn(env, req, url);
        case "/api/mp-return": return await mpReturn(env, req, url);
        case "/api/flow-callback": {   // public (Flow calls it): runs the payment check at most once every 10 minutes
          const st = plain(await fs(env, "GET", "billingConfig/callback")) || {};
          if (Date.now() - (+st.at || 0) < 600e3) return new Response("ok");
          await patch(env, "billingConfig/callback", { at: String(Date.now()) }); await payCheckBatch(env); return new Response("ok");
        }
        case "/api/nightly": {
          const me = await whoIs(env, req); if (!me || me.uid !== TEACHER) return json({ error: "Only Noa can do this." }, 403, req);
          return json(await payCheckBatch(env), 200, req);
        }
        default: return new Response("Hibi pay helper", { status: 404 });
      }
    } catch (e) {
      console.log("error", url.pathname, e.message);
      // keep the last few errors (no personal data: just where and Flow/PayPal's message) so Claude can read them in /api/health
      try { const cur = plain(await fs(env, "GET", "billingConfig/errors")) || {}; const list = JSON.parse(cur.list || "[]");
        list.unshift({ at: new Date().toISOString(), where: url.pathname, msg: String(e.message).replace(/[\w.+-]+@[\w.-]+/g, "<email>").slice(0, 160) });
        await patch(env, "billingConfig/errors", { list: JSON.stringify(list.slice(0, 5)) }); } catch (er) {}
      if (url.pathname === "/api/card-return") return Response.redirect(SITE + "?membership=fail#club", 303);
      return json({ error: "Something went wrong with the payment helper. Please try again, or message Noa." , detail: String(e.message).slice(0, 200) }, 500, req);
    }
  },
  async scheduled(event, env, ctx) {
    if (event.cron === "*/5 * * * *") { ctx.waitUntil(noaDmMail(env).catch((e) => logErr(env, "email Noa his messages", e.message)).then(() => trialWaitRun(env)).catch((e) => logErr(env, "trials waiting for sign-in", e.message))); return; }   // private messages to Noa, emailed to him
    if (event.cron === "37 * * * *") { ctx.waitUntil(payCheckBatch(env).catch((e) => logErr(env, "payment check", e.message))); return; }   // the daily payment check, a few members per hour
    if (event.cron === "7 * * * *") { ctx.waitUntil(endTrials(env).catch((e) => logErr(env, "end trials", e.message)).then(() => promoRun(env)).catch((e) => logErr(env, "promo price", e.message)).then(() => specialsRun(env)).catch((e) => logErr(env, "special classes", e.message)).then(() => markFormer(env)).catch((e) => logErr(env, "former members", e.message)).then(() => santaRun(env)).catch((e) => logErr(env, "secret santa", e.message)).then(() => parkRoles(env)).catch((e) => logErr(env, "park list", e.message))); return; }   // its own run = its own request budget
    ctx.waitUntil(Promise.all([manualTrials(env).catch((e) => console.log("manual trials", e.message)).then(() => accessMail(env)).catch((e) => console.log("access mail", e.message)).then(() => event.cron === "0 9 * * *" ? null : unreadMail(env).catch((e) => console.log("unread mail", e.message)).then(() => pendingSweep(env)).catch((e) => console.log("pending sweep", e.message)).then(() => passSweep(env)).catch((e) => logErr(env, "one-time club payments", e.message)).then(() => skoolMoveNotify(env)).catch((e) => console.log("move notify", e.message)).then(() => calSync(env)).catch((e) => console.log("calendar", e.message))), ytFeed(env)])); },
};
