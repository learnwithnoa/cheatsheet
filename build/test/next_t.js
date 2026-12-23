// Private students → Overview → Coming up: last time on the left, homework to tick on the right. Run: node build/test/next_t.js
const {chromium, devices} = require('playwright'); const fs = require('fs');
const T = (fs.readFileSync(__dirname + '/../../private-students.html', 'utf8').match(/const TEACHER = "([^"]+)"/) || [])[1], stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8').replace('tester@example.com', T);
const P = (id, name, topics, homework) => ({id, name, status: 'active', schedule: '', classes: topics ? [{id: 'z' + id, date: '2026-12-10', topics, homework, att: 'Present'}] : [], packs: [], payments: [], words: [], other: []});
const S = [P('ana', 'Ana Test', 'weekend (work, sore), I was never a big fan of, podcast: hobbies (tennis, chess), used to, video: get out of your comfort zone, last topic', 'read a story, add <b>words</b>, exercises'), P('beto', 'Beto Test', 'only topics', ''), P('new', 'New Test', '', ''), P('soon', 'Soon Test', 'movies, food: pizza', 'listen')];
const day = new Date(Date.now() + 864e5), at = h => { const d = new Date(day); d.setHours(h, 0, 0, 0); return d.toISOString(); };
const meta = {ids: S.map(s => s.id), upcoming: [{start: at(8), student: 'ana', name: 'Ana', note: 'Talk renewal.'}, {start: at(10), student: 'beto', name: 'Beto'}, {start: at(12), student: 'new', name: 'New'}, {start: new Date(Date.now() + 30 * 6e4).toISOString(), student: 'soon', name: 'Soon'}]};
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : x); if (!v) bad++; };
  const c = {}; S.forEach(s => c['users/u1/data/t-hub-' + s.id] = {json: JSON.stringify(s), deleted: false}); c['users/u1/data/t-hubmeta'] = {json: JSON.stringify(meta), deleted: false};
  const b = await chromium.launch();
  for (const [tag, opt, th] of [['d', {viewport: {width: 1280, height: 1000}}, 'sepia'], ['n', {viewport: {width: 1280, height: 1000}}, 'night'], ['p', devices['iPhone 13'], 'light']]) {
    const ctx = await b.newContext(opt); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/googleapis|gstatic|er-api|mindicador|workers\.dev/, r => r.abort());
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(([c, th]) => { if (!sessionStorage.getItem('__cloud')) sessionStorage.setItem('__cloud', JSON.stringify(c)); localStorage.setItem('cs-rd-theme', th); if (th === 'night') localStorage.setItem('ncs-theme', 'dark'); }, [c, th]);
    await p.goto('http://localhost:8768/private-students.html#overview'); await p.waitForTimeout(2500);
    ok(tag + ' next card has the same layout', await p.locator('#nextBox .nx-live .cu-2').count() === 1); await p.locator('#nextBox').screenshot({path: `/tmp/next-${tag}-top.png`});
    if (!/Tomorrow/.test(await p.innerText('#nextBox'))) await p.click('#nextBox [data-nday="1"]');
    const row = p.locator('.nextc.cu>li').first(); ok(tag + ' 3 students', await p.locator('.nextc.cu>li').count() === 3);
    ok(tag + ' note, topics, homework', /Remember: Talk renewal/.test(await row.innerText()) && await row.locator('.cu-t li').count() === 3 && await row.locator('.cu-h li').count() === 3, await row.innerText());
    ok(tag + ' text is escaped', await row.locator('.cu-h b').count() === 0 && /<b>words/i.test(await row.innerText()), await row.locator('.cu-h').innerHTML());
    await row.locator('.cu-m').click(); ok(tag + ' show all', await row.locator('.cu-t li').count() === 5, await row.innerText()); await row.locator('.cu-h button').first().click();
    ok(tag + ' still on the overview', /overview/.test(p.url()) && await p.locator('#nextBox').isVisible(), p.url());
    ok(tag + ' no sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await p.locator('#nextBox').screenshot({path: `/tmp/next-${tag}.png`});
    await p.reload(); await p.waitForTimeout(2200); if (!/Tomorrow/.test(await p.innerText('#nextBox'))) await p.click('#nextBox [data-nday="1"]'); ok(tag + ' tick kept', await p.locator('.cu-h [aria-checked=true]').count() === 1);
    await p.locator('.cu-n').first().click(); await p.waitForTimeout(400); ok(tag + ' name opens the student', /ana/.test(p.url()), p.url()); ok(tag + ' no errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'ERRORS' : 'no errors'); })();
