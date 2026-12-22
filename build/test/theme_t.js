// The theme follows the account (ncs-rdt), and "Different theme on this device" (cs-rdt-own). Run: node build/test/theme_t.js
const {chromium, devices} = require('playwright'); const fs = require('fs'), path = require('path');
const stub = fs.readFileSync(path.join(__dirname, 'fbstub3.js'), 'utf8');
(async () => { const b = await chromium.launch(), errs = []; const ok = (n, v) => { console.log((v ? 'ok   ' : 'FAIL ') + n); if (!v) errs.push(n); };
  for (const [tag, opt] of [['desktop', {viewport: {width: 1280, height: 900}, colorScheme: 'light'}], ['phone', devices['iPhone 13']]]) {
    const ctx = await b.newContext(opt); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/gstatic|googleapis|firebaseapp|google\.com|ytimg|workers\.dev/, r => r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(tag + ': ' + e.message));
    await p.addInitScript(() => { if (!localStorage.getItem('ncs-welcomed')) { localStorage.setItem('ncs-welcomed', '1'); localStorage.setItem('ncs-sync-uid', 'u1'); localStorage.setItem('ncs-seen-version', '"x"'); localStorage.setItem('cs-rd-theme', 'light'); } });
    await p.goto('http://localhost:8768/index.html#notes'); await p.waitForTimeout(3500);
    const st = () => p.evaluate(() => ({t: document.documentElement.getAttribute('data-rdt'), acct: localStorage.getItem('ncs-rdt'), own: localStorage.getItem('cs-rdt-own')}));
    const other = t => p.evaluate(t => { localStorage.setItem('ncs-rdt', JSON.stringify(t)); window.dispatchEvent(new CustomEvent('cs-synced', {detail: {}})); }, t);
    const pick = t => p.evaluate(t => document.querySelector(`#rdLook [data-rdt="${t}"]`).click(), t);
    const sw = () => p.evaluate(() => document.getElementById('rdOwn').click());
    let s = await st(); ok(tag + ' nothing saved before a pick', s.t === 'light' && s.acct === null);
    await pick('sepia'); s = await st(); ok(tag + ' a pick goes to the account', s.t === 'sepia' && s.acct === '"sepia"');
    await other('night'); s = await st(); ok(tag + ' follows another device', s.t === 'night');
    await sw(); await pick('light'); s = await st(); ok(tag + ' own theme stays here', s.t === 'light' && s.acct === '"night"' && s.own === '1');
    await other('unicorn'); s = await st(); ok(tag + ' own theme ignores the account', s.t === 'light');
    await p.waitForTimeout(1800); ok(tag + ' switch shows on', await p.evaluate(() => document.getElementById('rdOwn').checked));
    await sw(); s = await st(); ok(tag + ' switch off = account theme again', s.t === 'unicorn' && s.own === null);
    await pick('sepia');
    await p.evaluate(() => document.querySelectorAll('#wnBackdrop,.wl-backdrop,.qa-backdrop').forEach(e => e.remove()));
    await p.evaluate(() => { const c = document.getElementById('csPanel'); document.getElementById('csBtn') && document.getElementById('csBtn').click(); }); await p.waitForTimeout(700);
    await p.evaluate(() => { document.querySelectorAll('#whatsnew,.wn-pop,#wnBackdrop').forEach(e => e.remove()); const x = document.getElementById('wnX'); if (x) x.click(); document.getElementById('rdLook').scrollIntoView({block: 'center'}); }); await p.waitForTimeout(400);
    await p.locator('#rdLook').screenshot({path: `/tmp/th-${tag}-set.png`});
    for (const t of ['light', 'night', 'sepia', 'unicorn']) { const r = await p.evaluate(t => { document.documentElement.setAttribute('data-rdt', t); document.documentElement.setAttribute('data-theme', t === 'night' ? 'dark' : 'light'); const v = document.getElementById('v-club'); let out = [];
        for (const c of ['cl-next cl-sp', 'cl-cls cl-sp']) { const d = document.createElement('div'); d.className = c; d.innerHTML = '<div class="cl-spbar">Special class</div>'; v.appendChild(d); const g = getComputedStyle(d.firstChild); out.push([g.color, g.backgroundColor]); d.remove(); } return out; }, t);
      const lum = c => { const m = c.match(/[\d.]+/g).slice(0, 3).map(x => { x /= 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }); return .2126 * m[0] + .7152 * m[1] + .0722 * m[2]; };
      r.forEach((x, i) => { const [a, c] = x.map(lum), k = (Math.max(a, c) + .05) / (Math.min(a, c) + .05); ok(`${tag} ${t} strip ${i ? 'list' : 'ticket'} contrast ${k.toFixed(1)}`, k >= 4.5); }); }
    await ctx.close(); }
  console.log(errs.length ? 'ERRORS\n' + errs.join('\n') : 'no errors'); await b.close(); })();
