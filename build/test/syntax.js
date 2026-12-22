// Syntax check of the hand-written pages and scripts (Dec 17 2026: a typo in private-students.html left Noa's Students tab blank).
// Prints "ok: no syntax errors" or the file + error.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), os = require('os');
const R = path.join(__dirname, '..', '..'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'syn-'));
const pages = ['private-students.html', 'members.html', 'hub.html', 'teacher.html', 'coaching.html', 'cachai/index.html', 'get/index.html',
  'sinnervios/index.html', 'politicas/index.html', 'programas/index.html'];
const files = ['hubview.js', 'buddy.js', 'comfort.js', 'tbar.js', 'sw.js', 'emb.js', 'rd.js', 'lescheck.js'];
let bad = 0;
function check(file, label) {
  try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); }
  catch (e) { bad++; console.log('SYNTAX ERROR in ' + label + ':\n' + String(e.stderr).split('\n').slice(0, 5).join('\n')); }
}
for (const p of pages) {
  const f = path.join(R, p); if (!fs.existsSync(f)) continue;
  const s = fs.readFileSync(f, 'utf8'); let i = 0;
  for (const m of s.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(m[1]) || /application\/(ld\+)?json/.test(m[1])) continue;
    const t = path.join(tmp, p.replace(/\W/g, '_') + '_' + (i++) + (/module/.test(m[1]) ? '.mjs' : '.js'));
    fs.writeFileSync(t, m[2]); check(t, p + ' (inline script ' + i + ')');
  }
}
for (const f of files) { const p = path.join(R, f); if (fs.existsSync(p)) check(p, f); }
console.log(bad ? bad + ' file(s) with syntax errors' : 'ok: no syntax errors');
process.exit(bad ? 1 : 0);
