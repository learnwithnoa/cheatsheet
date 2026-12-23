// "N on Hibi": alone, with others, and today's number in the pop-up. Run: node build/test/online_t.js
const {chromium, devices} = require('playwright'); const fs = require('fs'); const stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8');
const NOA = 'J8D2tjQmBaaA2QN730tSfSrjfm73';
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : x); if (!v) bad++; };
  const b = await chromium.launch(); const doc = (u, min, w) => ({document: {name: 'x/presence/' + u, fields: {t: {integerValue: String(Date.now() - min * 6e4)}, w: {stringValue: w}}}});
  for (const [tag, opt] of [['d', {viewport: {width: 1280, height: 900}}], ['p', devices['iPhone 13']]]) for (const [cs, now, day, bar, pop] of [
    ['alone', [doc(NOA, 1, 'hibi')], ['a', 'b', 'c', 'd', 'e', NOA].map(u => doc(u, 2, 'practice')), '1', /only one here right now, but 6 people have studied today/],
    ['first', [], [], '1', /first one here today/], ['two', [doc('a', 3, 'practice'), doc('b', 9, 'club')], ['a', 'b', 'c'].map(u => doc(u, 2, 'club')), '3', /2 other people are on Hibi with you\. 4 people have studied today/]]) {
    const ctx = await b.newContext(opt); await ctx.route(/googleapis|gstatic|google\.com|cloudflare/, r => r.abort()); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/workers\.dev/, r => r.abort());
    await ctx.route(/:runQuery/, r => { const t = r.request().postData() || ''; if (!/"presence"/.test(t)) return r.abort(); const min = +(t.match(/"integerValue":"(\d+)"/) || [])[1]; return r.fulfill({json: /"limit":300/.test(t) ? day : now}); });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(() => { localStorage.setItem('ncs-welcomed', '1'); localStorage.setItem('ncs-sync-uid', 'u1'); localStorage.setItem('ncs-seen-version', '"x"'); localStorage.setItem('cs-rd-theme', 'sepia'); localStorage.setItem('cs-snow', 'off'); });
    await p.goto('http://localhost:8768/index.html'); await p.waitForTimeout(6500); await p.evaluate(() => { const x = document.getElementById('wnX'); if (x) x.click(); document.querySelectorAll('.wl-backdrop,.qa-backdrop').forEach(e => e.remove()); });
    if (tag === 'd') { ok(cs + ' bar', (await p.innerText('#onN')).toLowerCase() === bar + ' on hibi', await p.innerText('#onN')); await p.click('#onPill'); await p.waitForTimeout(700); const t = (await p.innerText('#onPop')).replace(/\s+/g, ' '); ok(cs + ' pop-up', pop.test(t), t); await p.screenshot({path: `/tmp/online-${cs}.png`, clip: {x: 480, y: 0, width: 800, height: 330}}); }
    else { const t = await p.locator('.rdh-on').innerText().catch(() => 'missing'); ok(cs + ' phone', t.trim() === bar + ' studying now', t); }
    ok(tag + ' ' + cs + ' no errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'ERRORS' : 'no errors'); })();
