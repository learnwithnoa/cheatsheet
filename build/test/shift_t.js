// Switching tabs inside a top-bar window (Profile / Settings, Notifications / Messages) must never move it, not even 1px (Noa, Dec 25 2026).
const {chromium} = require('playwright'); const fs = require('fs'); const stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8');
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, JSON.stringify(x || '')); if (!v) bad++; };
  const b = await chromium.launch();
  for (const width of [1280, 1512]) {
    const ctx = await b.newContext({viewport: {width, height: 800}}); await ctx.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|ytimg/, r => r.abort()); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'}));
    const p = await ctx.newPage(); await p.addInitScript(() => { for (const [k, v] of [['ncs-welcomed', '1'], ['ncs-nb-intro', '1'], ['ncs-sync-uid', 'u1'], ['ncs-seen-version', '"x"'], ['cs-snow', '0']]) localStorage.setItem(k, v); });
    await p.goto('http://localhost:8768/index.html'); await p.waitForTimeout(5000);
    await p.evaluate(() => document.querySelectorAll('#wnBackdrop,.wl-backdrop,#whatsnew').forEach(e => e.remove())); await p.evaluate(() => { const w = document.getElementById('clBellWrap'); if (w) w.hidden = false; const m = document.getElementById('dmTopBtn'); if (m) m.hidden = false; }); await p.waitForTimeout(1500);
    const WIN = '#authPanel,#csPanel,#clBellPanel,#tNotif .tn-box,.cl-dm-ov .cl-dm';
    const box = () => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden'); if (!e) return null; const r = e.getBoundingClientRect(); return {id: e.id || e.className, x: r.left, r: r.right, w: r.width}; }, WIN);
    for (const [name, btn] of [['profile', '#authBtn'], ['bell', '#clBell, #tNotif .tn-bell']]) {
      const target = await p.evaluateHandle(s => [...document.querySelectorAll(s)].find(e => e.getClientRects().length), btn); const el = target.asElement(); if (!el) { ok(width + ' ' + name + ' button', false); continue; }
      const bb = await el.boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2, {steps: 4}); await p.waitForTimeout(400); await p.mouse.down(); await p.waitForTimeout(80); await p.mouse.up(); await p.waitForTimeout(700);
      const first = await box(); const seen = [first];
      for (let i = 0; i < 4; i++) { const t = await p.evaluate(({s, i}) => { const e = [...document.querySelectorAll(s)].find(x => x.getClientRects().length); if (!e) return null;
          const tabs = [...e.querySelectorAll('button,[role=tab]')].filter(x => /^\W*(profile|settings|notifications|messages)\b/i.test(x.textContent.trim()) && x.getClientRects().length); const x = tabs[(i + 1) % 2]; if (!x) return null; const r = x.getBoundingClientRect(); return {n: x.textContent.trim(), x: r.left + r.width / 2, y: r.top + r.height / 2}; }, {s: WIN, i});
        if (!t) break; await p.mouse.move(t.x, t.y, {steps: 5}); await p.waitForTimeout(350); await p.mouse.down(); await p.mouse.up(); await p.waitForTimeout(600); seen.push({tab: t.n, ...(await box())}); }
      ok(`${width} ${name}: switched tabs`, seen.length >= 3 && new Set(seen.map(s => s && s.id)).size > 1, await p.evaluate(() => [document.documentElement.className, !!window.__clubInbox, !!document.getElementById('dmTopBtn')]));
      ok(`${width} ${name}: never moves`, seen.every(s => s && Math.abs(s.x - first.x) < .05 && Math.abs(s.w - first.w) < .05), seen.map(s => s && [s.tab || '', s.id, s.x, s.w]));
      await p.keyboard.press('Escape'); await p.mouse.click(300, 780); await p.waitForTimeout(500); } await ctx.close(); }
  await b.close(); console.log(bad ? 'shift: ' + bad + ' FAILED' : 'shift: all good'); process.exit(bad ? 1 : 0); })();
