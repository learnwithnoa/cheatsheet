// The paper grain must reach the top of every window that covers the top bar (Noa, Dec 23 2026: no pale strip, ever again).
// Opens real windows AND made-up ones (= any future window), and compares the paper's darkness over and under the top bar's edge.
const {chromium, devices} = require('playwright'); const fs = require('fs'); const stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8');
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : JSON.stringify(x)); if (!v) bad++; };
  const b = await chromium.launch();
  for (const [tag, opt] of [['computer', {viewport: {width: 1280, height: 640}}], ['phone', devices['iPhone 13']]]) for (const theme of ['light', 'night']) {
    const ctx = await b.newContext(opt); await ctx.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|ytimg/, r => r.abort()); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'}));
    const p = await ctx.newPage(), errs = [], t = tag + ' ' + theme + ': '; p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(th => { for (const [k, v] of [['ncs-welcomed', '1'], ['ncs-nb-intro', '1'], ['ncs-sync-uid', 'u1'], ['ncs-seen-version', '"x"'], ['cs-snow', '0'], ['cs-rd-theme', th]]) localStorage.setItem(k, v); }, theme);
    await p.goto('http://localhost:8768/index.html'); await p.waitForTimeout(4500);
    await p.evaluate(() => document.querySelectorAll('#wnBackdrop,.wl-backdrop,#whatsnew').forEach(e => e.remove())); await p.waitForTimeout(800);
    const full = () => p.evaluate(() => document.documentElement.classList.contains('gr-full'));
    // average brightness of a 6px wide column of the window's own paper, above and below the edge of the top bar (+ menu pills on phones)
    const strip = async sel => { const g = await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(), h = document.querySelector('header.top').getBoundingClientRect(), n = document.querySelector('nav.side').getBoundingClientRect(); return {x: Math.round(r.left + 5), top: Math.max(0, Math.round(r.top + 5)), edge: Math.round(innerWidth <= 900 ? Math.max(h.bottom, n.bottom) : h.bottom)}; }, sel);
      const lum = async (y, h) => { const u = (await p.screenshot({clip: {x: g.x, y, width: 6, height: h}})).toString('base64'); return p.evaluate(async u => { const i = new Image(); i.src = 'data:image/png;base64,' + u; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const k = c.getContext('2d'); k.drawImage(i, 0, 0); const d = k.getImageData(0, 0, c.width, c.height).data; let s = 0; for (let j = 0; j < d.length; j += 4) s += d[j] + d[j + 1] + d[j + 2]; return s / (d.length / 4) / 3; }, u); };
      const over = g.edge - 4 - g.top; if (over < 14) return {skip: 1, g}; const a = await lum(g.top, over), z = await lum(g.edge + 6, 60); return {a: +a.toFixed(1), z: +z.toFixed(1), diff: Math.abs(a - z)}; };
    ok(t + 'nothing open, the top bar stays plain', !(await full()));
    await p.evaluate(() => { const x = document.createElement('button'); x.dataset.rvgo = 'o'; x.id = 'gT'; document.body.append(x); x.click(); }); await p.waitForTimeout(500);
    let s = await strip('.rvf'); ok(t + 'review form', await full() && !s.skip && s.diff < 4, s); await p.screenshot({path: `/tmp/grain-${tag}-${theme}.png`});
    await p.evaluate(() => { document.querySelector('.rvf-x').click(); document.getElementById('gT').remove(); }); await p.waitForTimeout(900); ok(t + 'closed again', !(await full()));
    // a window nobody wrote rules for: added to the page, hidden first and shown later, or shown with a class only
    for (const how of ['added', 'unhidden', 'class']) { await p.evaluate(h => { const d = document.createElement('div'); d.id = 'gW'; d.style.cssText = 'position:fixed;left:20px;right:20px;top:6px;height:420px;z-index:9999;background:var(--bg);' + (h === 'class' ? 'display:none' : ''); if (h === 'unhidden') { d.hidden = true; d.style.display = ''; } const w = document.createElement('div'); w.id = 'gO'; w.append(d); document.body.append(w); if (h === 'unhidden') setTimeout(() => d.hidden = false, 50); if (h === 'class') setTimeout(() => d.style.display = 'block', 50); }, how);
      await p.waitForTimeout(1000); s = await strip('#gW'); ok(t + 'new window (' + how + ')', await full() && s.diff < 4, s); await p.evaluate(() => document.getElementById('gO').remove()); await p.waitForTimeout(200); }
    await p.evaluate(() => { const d = document.createElement('div'); d.id = 'gC'; d.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.append(d); }); await p.waitForTimeout(800); ok(t + 'a clear layer changes nothing', !(await full())); await p.evaluate(() => document.getElementById('gC').remove());
    ok(t + 'no errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'grain: ' + bad + ' FAILED' : 'grain: all good'); process.exit(bad ? 1 : 0); })();
