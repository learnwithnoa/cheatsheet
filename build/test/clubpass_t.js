// A one-time club payment made for one person (Noa, Dec 29 2026): $50.000 once = their free trial days + 2 months, then it ends by itself.
const fs = require('fs'), os = require('os'), path = require('path'), {chromium} = require('playwright');
let bad = 0; const ok = (n, v, x) => { if (!v) { bad++; console.log('clubpass FAIL ' + n, JSON.stringify(x)); } };
const K = 'testkey_0123456789abcdef', EM = 'someone@example.com';
async function worker() {
  let src = fs.readFileSync(__dirname + '/../../pay/worker.js', 'utf8');
  src = src.replace(/const today = \(\) =>[^\n]*/, 'const today = () => G.day;');
  for (const f of ['mp', 'fs', 'patch', 'getJ', 'setJ', 'getBill', 'saveBill', 'grantClub', 'removeClub', 'trialLog', 'trackerRow', 'noaMail', 'sendMail', 'whoIs', 'rosterFor', 'legacyPrice']) {
    const re = new RegExp('async function ' + f + '\\('); if (!re.test(src)) throw new Error('no ' + f); src = src.replace(re, 'async function ' + f + 'Real('); }
  src = `const G=globalThis.G; const wrap=(n)=>async(...a)=>G[n](...a);\n` + ['mp', 'fs', 'patch', 'getJ', 'setJ', 'getBill', 'saveBill', 'grantClub', 'removeClub', 'trialLog', 'trackerRow', 'noaMail', 'sendMail', 'whoIs', 'rosterFor', 'legacyPrice'].map(n => `const ${n}=wrap("${n}");`).join('') + '\n' + src
    + '\nexport {passGo, passReturn, passSweep, nightly, firstCharge, myPrice, needsCheck};';
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'pass-')), 'w.mjs'); fs.writeFileSync(f, src);
  const pay = (o) => Object.assign({id: 777001, status: 'approved', external_reference: 'clubpass|' + K, currency_id: 'CLP', transaction_amount: 50000, date_approved: '2027-01-05T15:00:00.000-03:00'}, o);
  const G = globalThis.G = {day: '2027-01-05'}; let docs, prefs, mails, gone, club;
  const reset = (o = {}) => { docs = {}; prefs = 0; mails = []; gone = club = false; G.day = '2027-01-05'; G.bill = o.bill || {status: 'trial', trialUntil: '2027-01-12', trialUsed: true}; G.user = o.user !== false; G.pay = o.pay || pay(); };
  const val = v => typeof v === 'string' ? {stringValue: v} : {integerValue: String(v)};
  Object.assign(G, {
    fs: async (e, m, p) => p.includes(':runQuery') ? (G.user ? [{document: {name: 'x/users/u9', fields: {email: {stringValue: EM}, name: {stringValue: 'Someone'}}}}] : [{}]) : docs[p] ? {fields: Object.fromEntries(Object.entries(docs[p]).map(([k, v]) => [k, val(v)]))} : null,
    patch: async (e, p, o) => { if (p.startsWith('billing/')) Object.assign(G.bill, o); else docs[p] = {...docs[p], ...o}; },
    getJ: async (e, u, k) => k === 't-hubmeta' ? {clubPass: {[EM]: {clp: 50000, months: 2, then: 35000, key: K}}, manualTrials: [{email: EM, until: '2027-01-12'}]} : null, setJ: async () => {},
    getBill: async () => ({...G.bill}), saveBill: async (e, u, b) => { Object.assign(G.bill, b); }, grantClub: async () => { club = true; }, removeClub: async () => { gone = true; }, trialLog: async () => {}, trackerRow: async () => {},
    noaMail: async () => 'coach@example.com', sendMail: async (e, to, s, h, t) => { mails.push(to + ' ' + t); }, whoIs: async () => ({uid: 'u9', email: EM, name: 'Someone'}), rosterFor: async () => null, legacyPrice: async () => null,
    mp: async (e, m, p, b) => { if (p === '/checkout/preferences') { prefs++; G.pref = b; return {init_point: 'https://mp.example/pay' + prefs}; } if (p.includes('/search')) return {results: G.pay ? [G.pay] : []}; if (p.startsWith('/v1/payments/')) return G.pay; return {}; }});
  const W = await import(f), env = {MP_ACCESS_TOKEN: 'live-x'}, U = q => new URL('https://pay.example' + q); let r;
  reset(); r = await W.passGo(env, U('/api/club-pass?k=' + K)); ok('the link opens Mercado Pago for $50.000', r.headers.get('location') === 'https://mp.example/pay1' && G.pref.items[0].unit_price === 50000, G.pref);
  r = await W.passGo(env, U('/api/club-pass?k=' + K)); ok('opened again: same payment, not a new one', prefs === 1 && r.headers.get('location').endsWith('pay1'), prefs);
  r = await W.passGo(env, U('/api/club-pass?k=wrong')); ok('a wrong link goes to Hibi', r.headers.get('location') === 'https://hibi.cl/', 0);
  r = await W.myPrice(env, new Request('https://pay.example/api/my-price')).then(x => x.json()); ok('Hibi knows the price for this person', r.pass && r.pass.clp === 50000 && r.pass.url.endsWith(K), r);
  r = await W.passReturn(env, U('/api/club-pass-return?k=' + K + '&payment_id=777001'));
  ok('paid during the free trial: trial days + 2 months', r.headers.get('location').includes('membership=ok') && G.bill.status === 'active' && G.bill.paidThrough === '2027-03-12' && club, G.bill);
  ok('the monthly payment can only start after that', await W.firstCharge(env, {uid: 'u9', email: EM}) === '2027-03-12', 0);
  r = await W.passGo(env, U('/api/club-pass?k=' + K)); ok('already paid: the link never charges twice', r.headers.get('location') === 'https://hibi.cl/#club', r.headers.get('location'));
  r = await W.myPrice(env, new Request('https://pay.example/api/my-price')).then(x => x.json()); ok('already paid: no promo button', !r.pass, r);
  const night = async () => W.nightly(env, [{name: 'x/billing/u9', fields: Object.fromEntries(Object.entries(G.bill).filter(([, v]) => v != null).map(([k, v]) => [k, typeof v === 'boolean' ? {booleanValue: v} : val(v)]))}]);
  ok('it is part of the daily check', W.needsCheck(G.bill), 0);
  G.day = '2027-02-10'; await night(); ok('mid-way: still in, no email', G.bill.status === 'active' && !gone && !mails.length, mails);
  G.day = '2027-03-09'; await night(); await night(); ok('3 days before: one email, only to Noa', mails.length === 1 && mails[0].startsWith('coach@'), mails);
  G.day = '2027-03-12'; await night(); ok('last day: still in', !gone, G.bill);
  G.day = '2027-03-13'; await night(); ok('the day after: club ends', gone && G.bill.status === 'ended', G.bill);
  for (const [n, o] of [['another amount', {transaction_amount: 1000}], ['someone else’s payment', {external_reference: 'sinnervios-2027-01|normal'}], ['rejected', {status: 'rejected'}]]) {
    reset({pay: pay(o)}); r = await W.passReturn(env, U('/api/club-pass-return?k=' + K + '&payment_id=777001')); ok(n + ' never opens the club', r.headers.get('location').includes('membership=fail') && !club, G.bill); }
  reset({pay: pay({status: 'in_process'})}); r = await W.passReturn(env, U('/api/club-pass-return?k=' + K + '&payment_id=777001')); ok('still being checked', r.headers.get('location').includes('membership=wait') && !club, 0);
  reset({user: false, bill: {}}); await W.passGo(env, U('/api/club-pass?k=' + K)); r = await W.passSweep(env); ok('paid before signing in: waits', r[0] === 'waiting' && !club, r);
  G.user = true; r = await W.passSweep(env); ok('then signs in: 2 months after the free trial', r[0] === 'done' && G.bill.paidThrough === '2027-03-12' && club, G.bill);
  reset({bill: {status: 'trial-ended', trialUntil: '2027-01-12', trialUsed: true}, pay: pay({date_approved: '2027-01-20T10:00:00.000-03:00'})}); G.day = '2027-01-20'; await W.passGo(env, U('/api/club-pass?k=' + K)); await W.passSweep(env); ok('paid after the trial: 2 months from that day', G.bill.paidThrough === '2027-03-20', G.bill);
  reset(); await W.passReturn(env, U('/api/club-pass-return?k=' + K + '&payment_id=777001')); G.pay = pay({status: 'refunded'}); await night(); ok('refunded: club ends', gone, G.bill);
}
async function screens() {
  const b = await chromium.launch(), stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8'), iso = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
  const mem = o => JSON.stringify({fields: {json: {stringValue: JSON.stringify(o)}, deleted: {booleanValue: false}}});
  const pass = {clp: 50000, months: 2, then: 35000, url: 'https://pay.example/api/club-pass?k=' + K};
  for (const [n, m, p, want, not] of [['trial', {status: 'trial', trialUntil: iso(9), trialUsed: true}, pass, '$50.000 once', '35.000 a month\n'], ['trialnormal', {status: 'trial', trialUntil: iso(9), trialUsed: true}, null, '$35.000 a month', '50.000'],
    ['paid', {status: 'active', provider: 'pass', kind: 'pass', months: 2, amount: 50000, thenClp: 35000, paidThrough: iso(50)}, null, '2 months are paid', 'Cancel membership'], ['paidsoon', {status: 'active', provider: 'pass', kind: 'pass', months: 2, amount: 50000, thenClp: 35000, paidThrough: iso(10)}, null, 'Keep going', 'Cancel membership']]) {
    const ctx = await b.newContext({viewport: {width: 390, height: 800}}); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/googleapis|gstatic|firebaseapp|google\.com|ytimg/, r => r.abort());
    await ctx.route(/data\/membership/, r => r.fulfill({body: mem(m), contentType: 'application/json'})); await ctx.route(/workers\.dev/, r => r.request().url().includes('my-price') ? r.fulfill({json: Object.assign({clp: 35000, usd: 35}, p ? {pass: p} : {}), headers: {'access-control-allow-origin': '*'}}) : r.request().method() === 'OPTIONS' ? r.fulfill({status: 204, headers: {'access-control-allow-origin': '*', 'access-control-allow-headers': '*'}}) : r.abort());
    const pg = await ctx.newPage(); await pg.addInitScript(() => { localStorage.setItem('ncs-welcomed', '1'); localStorage.setItem('ncs-sync-uid', 'u1'); localStorage.setItem('ncs-seen-version', '"x"'); });
    await pg.goto('http://localhost:8768/index.html#club'); await pg.waitForTimeout(3500);
    await pg.evaluate(() => { document.querySelectorAll('#wnBackdrop,.wl-backdrop,#whatsnew,.qa-backdrop').forEach(e => e.remove()); if (!document.getElementById('clubMain')) return; });
    const t = await pg.evaluate(() => (document.querySelector('#hbMem') || {}).innerText || ''); ok('screen ' + n, t.includes(want) && !t.includes(not), t);
    const el = await pg.$('#hbMem'); if (el) { await el.scrollIntoViewIfNeeded(); await pg.screenshot({path: '/tmp/pass-' + n + '.png'}); } await ctx.close(); }
  await b.close();
}
(async () => { await worker(); await screens(); console.log(bad ? 'clubpass: ' + bad + ' FAILED' : 'clubpass: all good'); process.exit(bad ? 1 : 0); })();
