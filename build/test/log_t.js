// Home's Today.log: hidden when there's nothing new from Noa, there when there is (Noa, Dec 25 2026).
const {chromium, devices} = require('playwright'); const fs = require('fs'); const stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8');
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : JSON.stringify(x)); if (!v) bad++; };
  const b = await chromium.launch();
  for (const [tag, opt] of [['computer', {viewport: {width: 1280, height: 1000}}], ['phone', devices['iPhone 13']]]) {
    const ctx = await b.newContext(opt); await ctx.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|ytimg/, r => r.abort()); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'}));
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { for (const [k, v] of [['ncs-welcomed', '1'], ['ncs-nb-intro', '1'], ['ncs-sync-uid', 'u1'], ['ncs-seen-version', '"x"'], ['cs-snow', '0']]) localStorage.setItem(k, v); });
    await p.goto('http://localhost:8768/index.html'); await p.waitForTimeout(5500); await p.evaluate(() => document.querySelectorAll('#wnBackdrop,.wl-backdrop,#whatsnew').forEach(e => e.remove()));
    const st = () => p.evaluate(() => ({log: !!document.querySelector('#rdHome .rdh-log'), n: document.querySelectorAll('#rdHome .rdh-log button').length, date: [...document.querySelectorAll('#rdHome .rdh-meta>span')].pop().getClientRects().length > 0, title: !!document.querySelector('#rdHome .rdh-title')}));
    let s = await st(); ok(tag + ': nothing new, no log', !s.log && s.title, s); if (tag === 'computer') ok(tag + ': the date still shows', s.date, s); await p.screenshot({path: `/tmp/log-${tag}-off.png`, fullPage: true});
    await p.evaluate(() => { window.__csCoachNews = {list: () => [{d: '2026-12-24', t: 'Your class recap: <b>Test</b>'}], seen() {}}; document.dispatchEvent(new Event('cs-hubview')); }); await p.waitForTimeout(7000);
    s = await st(); ok(tag + ': something new, the log is back', s.log && s.n >= 1, s); await p.screenshot({path: `/tmp/log-${tag}-on.png`, fullPage: true}); ok(tag + ': no errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'log: ' + bad + ' FAILED' : 'log: all good'); process.exit(bad ? 1 : 0); })();
