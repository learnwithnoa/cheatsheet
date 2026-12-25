// Review form: the two links, drafts, languages, required fields. Run: node build/test/rev_t.js
const {chromium, devices} = require('playwright'); const fs = require('fs'); const stub = fs.readFileSync(__dirname + '/fbstub3.js', 'utf8');
(async () => { let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : JSON.stringify(x)); if (!v) bad++; };
  const b = await chromium.launch();
  for (const [tag, opt] of [['computer', {viewport: {width: 1280, height: 900}}], ['phone', devices['iPhone 13']]]) {
    const ctx = await b.newContext(opt); await ctx.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|ytimg/, r => r.abort()); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'}));
    const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); const t = tag + ': ';
    await p.addInitScript(th => { if (location.protocol === "about:") return; for (const [k, v] of [['ncs-welcomed', '1'], ['ncs-nb-intro', '1'], ['ncs-sync-uid', 'u1'], ['ncs-seen-version', '"x"'], ['cs-snow', '0'], ['cs-rd-theme', th]]) localStorage.setItem(k, v); }, tag === 'phone' ? 'night' : 'light');
    // c = has My coaching, l = in the club; both show up late, like on a slow connection
    const open = async (q, c, l, ms) => { await p.goto('about:blank'); await p.goto('http://localhost:8768/index.html' + q); await p.evaluate(([c, l, ms]) => { setTimeout(() => { if (l) window.__csClub = true; }, 1000); setTimeout(() => { if (c) { const f = () => { const n = document.getElementById('navCoaching'); if (n.hidden) n.hidden = false; }; f(); setInterval(f, 100); } }, ms); }, [c, l, ms]); };
    const head = () => p.locator('.rvf').innerText({timeout: 25000}).catch(() => 'no form');
    await open('?review=1a1', 1, 1, 9000); let h = await head(); ok(t + 'the 1:1 link opens the 1:1 form, even when slow and in the club too', /1:1 sessions/.test(h) && !/English Club/.test(h), h.slice(0, 120));
    ok(t + 'required is marked', (h.match(/required/g) || []).length === 2, h);
    ok(t + 'short boxes', (await p.locator('.rvf textarea').first().boundingBox()).height < 90);
    await p.fill('.rvf [name=q1]', 'I froze.\n1\n2\n3\n4\n5'); ok(t + 'a box grows', (await p.locator('.rvf textarea').first().boundingBox()).height > 120);
    await p.click('.rvf-send'); ok(t + 'question 2 is needed', await p.locator('.rvf-err').isVisible());
    await p.fill('.rvf [name=q2]', 'Now I speak'); await p.click('[data-rvb=seg]'); await p.click('[data-rvl=es]'); h = await head();
    ok(t + 'Spanish keeps the answers', /Tu reseña/.test(h) && !/Pick up/.test(h) && await p.inputValue('.rvf [name=q2]') === 'Now I speak' && await p.getAttribute('[data-rvb=seg]', 'aria-pressed') === 'true', h);
    await p.waitForTimeout(300); await p.screenshot({path: `/tmp/rev-${tag}-es.png`});
    await p.locator('.rvf-ov').click({position: {x: 3, y: 300}}); ok(t + 'closed', !(await p.locator('.rvf').count()));
    await open('?review=1a1&lang=en', 1, 1, 500); h = await head(); ok(t + 'the draft is back, &lang works', /We kept/.test(h) && await p.inputValue('.rvf [name=q2]') === 'Now I speak', h.slice(0, 200)); await p.waitForTimeout(300); await p.screenshot({path: `/tmp/rev-${tag}-en.png`});
    await open('?review=club', 1, 1, 500); h = await head(); ok(t + 'the club link opens the club form, empty', /English Club/.test(h) && await p.inputValue('.rvf [name=q2]') === '', h.slice(0, 120));
    await open('?review=1a1&lang=es', 0, 1, 500); h = await p.waitForSelector('.rvf', {timeout: 40000}).then(() => head()); ok(t + 'not a 1:1 student: a clear note, never the wrong form', /estudiantes 1:1/.test(h), h);
    await open('?review=1a1', 1, 1, 500); await head(); await p.check('.rvf [name=ok]'); await p.click('.rvf-send'); h = await head(); const r = await p.evaluate(() => [JSON.parse(localStorage.getItem('ncs-review')), Object.keys(localStorage).filter(k => /rvdraft-.*-o$/.test(k)).length]);
    ok(t + 'sent and saved, draft gone', /Gracias|Thank you/.test(h) && r[0].k === 'o' && r[0].q2 === 'Now I speak' && r[0].b[0] === 'seg' && r[1] === 0, r);
    await open('?review=club', 1, 1, 500); h = await head(); ok(t + 'already sent: a clear note', /already sent/.test(h), h); ok(t + 'no errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'reviews: ' + bad + ' FAILED' : 'reviews: all good'); process.exit(bad ? 1 : 0); })();
