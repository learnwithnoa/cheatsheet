// Sin Nervios sign-up closes by itself when class 1 starts or the 6 spots are taken (Noa, Dec 29 2026). Run: node build/test/snclose_t.js
const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(); let bad = 0; const ok = (n, v, x) => { if (!v) { bad++; console.log('FAIL ' + n, JSON.stringify(x)); } };
  for (const w of [390, 1100]) for (const [tag, left, when, q] of [['open', 3, '2026-12-30T12:00:00Z', ''], ['one', 1, '2026-12-30T12:00:00Z', ''], ['full', 0, '2026-12-30T12:00:00Z', ''], ['fullpaid', 0, '2026-12-30T12:00:00Z', '?mp=ok&payment_id=12345678&status=approved&external_reference=x%7Cnormal'], ['started', 3, '2027-01-05T23:00:05Z', ''], ['before', 3, '2027-01-05T22:58:00Z', '']]) {
    const c = await b.newContext({viewport: {width: w, height: 800}, serviceWorkers: 'block'}), p = await c.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
    await c.route(/^https:/, r => /course-seats/.test(r.request().url()) ? r.fulfill({contentType: 'application/json', headers: {'access-control-allow-origin': '*'}, body: JSON.stringify({max: 6, left})}) : r.abort());
    await p.clock.install({time: new Date(when)}); await p.goto('http://localhost:8768/sinnervios/' + q); await p.waitForTimeout(500);
    const s = () => p.evaluate(() => { const v = i => { const e = document.getElementById(i); return !!e && e.offsetHeight > 0; }; return {shut: v('shut'), pay: v('s1'), form: v('form'), paidBtn: v('shutPaid'), duo: v('priceDuo'), t: document.getElementById('shutT').textContent, wide: document.documentElement.scrollWidth - innerWidth}; });
    const r = await s(), n = tag + ' ' + w; ok(n + ' errors', !errs.length && r.wide <= 0, [errs, r]);
    if (tag === 'open') ok(n, !r.shut && r.pay && r.form && r.duo, r); if (tag === 'one') ok(n, !r.shut && r.pay && !r.duo, r);
    if (tag === 'full') { ok(n, r.shut && !r.pay && !r.form && r.paidBtn && /lleno/.test(r.t), r); await p.screenshot({path: `/tmp/snc-${w}.png`, fullPage: true}); await p.click('#shutPaid'); ok(n + ' already paid', (await s()).form, 0); }
    if (tag === 'fullpaid') ok(n, r.form && !r.pay, r); if (tag === 'started') ok(n, r.shut && !r.pay && !r.form && !r.paidBtn && /cerradas/.test(r.t), r);
    if (tag === 'before') { ok(n, !r.shut && r.pay, r); await p.clock.fastForward(180000); ok(n + ' closes while open', (await s()).shut, 0); }
    await c.close(); }
  console.log(bad ? 'snclose: ' + bad + ' wrong' : 'snclose: all good'); await b.close(); process.exit(bad ? 1 : 0); })().catch(e => { console.log('FAIL', e.message); process.exit(1); });
