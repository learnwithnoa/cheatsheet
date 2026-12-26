// Private students → Earnings: the month report + expected income (made-up data). Run: node build/test/money_t.js
const {chromium, devices} = require('playwright'); const fs = require('fs');
const T = (fs.readFileSync(__dirname + '/../../private-students.html', 'utf8').match(/const TEACHER = "([^"]+)"/) || [])[1], stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8').replace('tester@example.com', T);
const mo = n => { const d = new Date(); d.setDate(15); d.setMonth(d.getMonth() + n); return d.toISOString().slice(0, 7); }, cur = mo(0), prev = mo(-1), next = mo(1);
const rep = (m, c) => ({month: m, coaching: {clp: c, usd: 0, payments: [{name: 'Ana Test', date: m + '-02', what: 'Pack <b>12</b>', amount: '$100.000'}]}, club: {clp: 35000, usd: 21, charges: [{name: 'Beto Test', date: m + '-03', amount: 35000, cur: 'CLP'}, {name: 'Caro Test', date: m + '-04', amount: 21, cur: 'USD'}]},
  sinNervios: m === cur ? [{name: 'Dani Test', amount: 78000, date: m + '-05', cur: 'CLP'}] : [], before: {month: prev, coachingClp: 50000, coachingUsd: 0, clubClp: 10000, clubUsd: 0}, newStudents: ['Ana Test'], renewed: [], stoppedStudents: ['Eli Test'], clubStarted: [], clubCancelled: []});
const ex = m => ({month: m, receivedClp: m === cur ? 213000 : 0, receivedUsd: 0, sure: [{name: 'Ana Test', date: m + '-20', what: '2nd half', clp: 132000}], likely: [{name: 'Beto Test', date: m + '-22', what: 'Renewal', clp: 100000}], notCounted: [{name: 'Caro Test', why: 'pack finished and nothing booked'}],
  sureTotalClp: m === cur ? 345000 : 132000, sureTotalUsd: 0, withRenewalsClp: m === cur ? 445000 : 232000, withRenewalsUsd: 0});
const base = {ids: ['ana'], upcoming: []}, meta = {...base, money: {at: new Date().toISOString(), months: [rep(prev, 60000), rep(cur, 100000)], expected: [ex(cur), ex(next)]}};
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : x); if (!v) bad++; };
  const b = await chromium.launch();
  for (const [tag, opt, th, M] of [['d', {viewport: {width: 1280, height: 1000}}, 'light', meta], ['n', {viewport: {width: 1280, height: 1000}}, 'night', meta], ['p', devices['iPhone 13'], 'light', meta], ['none', devices['iPhone 13'], 'light', base]]) {
    const c = {'users/u1/data/t-hub-ana': {json: JSON.stringify({id: 'ana', name: 'Ana Test', status: 'active', schedule: '', classes: [], packs: [], payments: [], words: [], other: []}), deleted: false}, 'users/u1/data/t-hubmeta': {json: JSON.stringify(M), deleted: false}};
    const ctx = await b.newContext(opt); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/googleapis|gstatic|er-api|mindicador|workers\.dev/, r => r.abort());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(([c, th]) => { if (!sessionStorage.getItem('__cloud')) sessionStorage.setItem('__cloud', JSON.stringify(c)); localStorage.setItem('cs-rd-theme', th); }, [c, th]);
    await p.goto('http://localhost:8768/private-students.html#money'); await p.waitForTimeout(2500);
    if (tag === 'none') { ok('no report yet: hidden, old list stays', !await p.locator('#monthBox').isVisible() && /Coming in/i.test(await p.innerText('#expBox')), [await p.locator('#monthBox').isVisible(), await p.innerText('#expBox')]); await ctx.close(); continue; }
    const t = await p.innerText('#monthBox'); ok(tag + ' total = coaching + club + course', /213\.000 \+ US\$21/.test(t), t); ok(tag + ' new and stopped', /New students Ana Test/.test(t) && /Stopped Eli Test/.test(t), t);
    ok(tag + ' next month first', /232\.000/.test(await p.innerText('#expBox')) && /132\.000/.test(await p.innerText('#expBox')), await p.innerText('#expBox'));
    await p.click(`[data-mx="${cur}"]`); ok(tag + ' this month', /345\.000/.test(await p.innerText('#expBox')));
    await p.click('#monthBox summary'); ok(tag + ' text is escaped', await p.locator('#monthBox .exp b').count() === 4 && /<b>12/.test(await p.innerText('#monthBox .exp')), await p.innerText('#monthBox .exp'));
    await p.locator('#mnView').screenshot({path: `/tmp/money-${tag}.png`});
    await p.click('#monthBox [aria-label="Month before"]'); ok(tag + ' month before', /95\.000/.test(await p.innerText('#monthBox')), await p.innerText('#monthBox'));
    ok(tag + ' no sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); ok(tag + ' no errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'ERRORS' : 'money: all good'); process.exit(bad ? 1 : 0); })();
