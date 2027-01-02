// Sin Nervios page: the class's 🧩 Live board opens in the club's board viewer, and a Zoom recording shows "Watch it until …" then goes away.
// Noa, Jan 2 2027. Run: node build/test/snboard_t.js  (needs the test server on :8768)
const {chromium} = require('playwright'), fs = require('fs');
const stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8').replace('tester@example.com', 'student@test.test').replace('displayName:"Noa"', 'displayName:"Sam Student"');
const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); };
const board = {title: 'Small talk without freezing', theme: 'light', label: 'Sin Nervios', cards: [
  {n: 110, section: '🛟 Useful language: rescue phrases', emoji: '⏳', text: 'When you need a few seconds', items: ['Let me think…', 'Give me a second.']},
  {n: 200, section: '🎉 See you next Tuesday', style: 'wrap', text: 'Thanks for coming!'}]};
const view = {id: 'sinnervios-2027-01', name: 'Sin Nervios', time: ['20:00', '21:30'], clubWeeks: 2, me: 'Sam Student', myNotes: [], classes: [
  {n: 1, date: day(-2), title: 'Small talk without freezing', rec: 'https://us06web.zoom.us/rec/share/abc', until: day(5), recap: 'We did **small talk**.', board},
  {n: 2, date: day(-1), title: 'Saying what you think', rec: 'https://us06web.zoom.us/rec/share/old', until: day(-1)},
  {n: 3, date: day(5), title: 'Improvising'}, {n: 4, date: day(12), title: 'Your mini talk'}]};
const fsDoc = o => JSON.stringify({fields: {json: {stringValue: JSON.stringify(o)}, deleted: {booleanValue: false}}});
(async () => { const b = await chromium.launch(); let bad = 0; const ok = (n, v, x) => { if (!v) { bad++; console.log('FAIL ' + n, x === undefined ? '' : x); } };
  for (const [tag, w, h] of [['desk', 1200, 900], ['phone', 390, 844]]) {
    const c = await b.newContext({viewport: {width: w, height: h}}), errs = [];
    await c.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'}));
    await c.route(/\/data\/sn-view/, r => r.fulfill({body: fsDoc(view), contentType: 'application/json'}));
    await c.route(/gstatic|firebaseapp|google\.com|ytimg|workers\.dev|open-meteo|cloudflareinsights/, r => r.abort());
    const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { localStorage.setItem('ncs-welcomed', '1'); localStorage.setItem('ncs-sync-uid', 'u1'); localStorage.setItem('ncs-seen-version', '"x"'); });
    await p.goto('http://localhost:8768/index.html#sinnervios');
    await p.waitForSelector('#snvArea .snv-list', {timeout: 20000}).catch(() => {});
    const txt = await p.locator('#snvArea').innerText().catch(() => '');
    ok(tag + ' page shows', /Small talk without freezing/.test(txt), txt.slice(0, 200));
    ok(tag + ' watch until', /Watch it until/.test(txt), txt.slice(0, 400));
    ok(tag + ' expired recording hidden', (await p.locator('#snvArea a[href*="rec/share/old"]').count()) === 0);
    ok(tag + ' live board button', (await p.locator('#snvArea [data-board="sn|1"]').count()) === 1);
    await p.evaluate(() => document.querySelectorAll('#wnBackdrop,.wl-backdrop,#whatsnew,#welcome').forEach(e => e.remove()));
    await p.locator('#snvArea [data-board="sn|1"]').click();
    await p.waitForSelector('.lb-ov', {timeout: 5000}).catch(() => {});
    const bt = await p.locator('.lb-ov').innerText().catch(() => '');
    ok(tag + ' board opens', /Let me think/.test(bt) && /thanks for coming/i.test(bt), bt.slice(0, 200));
    ok(tag + ' says Sin Nervios', /sin nervios/i.test(bt) && !/english club/i.test(bt), bt.slice(0, 80));
    ok(tag + ' save buttons', (await p.locator('.lb-ov .lb-save').count()) > 0);
    await p.screenshot({path: '/tmp/snboard_' + tag + '.png'});
    ok(tag + ' no page errors', !errs.length, errs);
    await c.close(); }
  console.log(bad ? 'sn board: ' + bad + ' wrong' : 'sn board: all good'); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
