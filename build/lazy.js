/* Hibi loads the big practice content a moment after the page (Dec 24 2026, so Home opens faster on phones).
   Used by build/assemble.py:  node build/lazy.js <banks-skel|banks|lessons-skel|lessons>
   - banks         every question bank, wrapped as a "lazy piece" (all the text of the questions)
   - banks-skel    what the page needs right away: every stage's title, sentence, explanation and the ids of its questions (no text)
   - lessons(-skel) the same for the "Learn it first" lessons: only the names first, the lessons later
   A new bank: add its file to BANKS. The page fills the skeleton in when the piece arrives (016-main-app.js, "lazy practice content"). */
const fs = require("fs"), path = require("path"), P = path.join(__dirname, "parts");
const read = f => fs.readFileSync(path.join(P, f), "utf8");
const BANKS = "ps pp ed pres ing cou iq fut pcc get sa art cond pspp wo th int prep cw vex vph vtr vwk vpr vpt vmt vhl prc mod cmp qty pf pas rel rep".split(" ");
/* a bank file nobody listed would silently be missing from Practice (vocbank and natbank are loaded on their own) */
const left = fs.readdirSync(P).filter(f => /bank\.js$/.test(f)).map(f => f.replace("bank.js", "")).filter(b => !BANKS.includes(b) && !["voc", "nat"].includes(b));
if (left.length) throw new Error("lazy.js: add to BANKS: " + left.join(", "));
const src = BANKS.map(b => read(b + "bank.js")).join("\n");
const names = [...src.matchAll(/^const ([A-Z]+_(?:STAGES|TEST))\b/gm)].map(m => m[1]);
/* ids in a row become [prefix, first number, how many] */
const pack = ids => { const out = []; ids.forEach(id => { const m = id.match(/^(.*?)(\d+)$/), l = out[out.length - 1]; if (m && String(+m[2]) === m[2]) { if (Array.isArray(l) && l[0] === m[1] && l[1] + l[2] === +m[2]) l[2]++; else out.push([m[1], +m[2], 1]); } else out.push(id); }); return out; };
const what = process.argv[2];
let out = "";
if (what === "banks") out = `window.__lzGot("banks",function(){\n${src}\nreturn {${names.join(",")}};\n});`;
else if (what === "banks-skel") {
  const full = new Function(src + "\nreturn {" + names.join(",") + "}")(), o = {};
  names.forEach(n => {
    if (/_TEST$/.test(n)) { o[n] = pack(full[n].map(q => q.id)); return; }
    o[n] = full[n].map(s => { const c = Object.assign({}, s, { items: pack(s.items.map(q => q.id)) }); delete c.why; delete c.es; /* only the printed module uses these */
      if (s.stories) c.stories = s.stories.map(t => Object.assign({}, t, { items: t.items.map(q => { const i = s.items.indexOf(q); if (i < 0) throw new Error("story question not in its stage: " + q.id); return i; }) }));
      return c; });
  });
  out = JSON.stringify(o);
} else if (what === "lessons") out = `window.__lzGot("lessons",function(){\n${read("lessons_more.js")}\n});`;
else if (what === "lessons-skel") {
  const w = {}; new Function("window", read("lessons_more.js"))(w);
  const o = {}; Object.keys(w.PS_LESSONS).forEach(k => { const L = w.PS_LESSONS[k]; o[k] = Object.assign({ name: L.name, lz: 1 }, L.adv ? { adv: 1 } : {}); });
  out = JSON.stringify(o);
} else throw new Error("lazy.js: what?");
if (/<\/script/i.test(out)) throw new Error("lazy.js: </script inside " + what);
process.stdout.write(out);
