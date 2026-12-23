// Recaps & guides: written answers are scored (never ✗), and Noa's pop-up with the student's answers. Run: node build/test/les_t.js
const {chromium, devices} = require('playwright'); const fs = require('fs'), path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, f), 'utf8'), T = (R('../../private-students.html').match(/const TEACHER = "([^"]+)"/) || [])[1];
const L = {id: 'guide-1', kind: 'guide', title: 'Study guide · December 15, 2026', date: '2026-12-15', topic: 'want to + verb', nutshell: 'Good job today!', sections: [{type: 'text', h: 'want to', body: 'I want **to help**.'}], yourTurn: 'Tell a story.',
  exercises: [{type: 'gap', h: 'Part 1: want to or nothing?', items: [{q: 'I want ___ sushi.', a: [['nothing', '-']]}, {q: 'I want ___ go.', a: [['to']]}]}, {type: 'choice', h: 'Part 2: Choose.', items: [{q: 'I ___ the stairs.', opts: ['do', 'take'], a: 1}]},
    {type: 'fix', h: 'Part 3: Correct the mistake.', items: [{q: 'She wants help.', a: ['She wants to help.']}]}, {type: 'write', h: 'Part 4: Answer in one or two sentences.', items: [{q: 'What social media do you use, and why?', a: ['I use Instagram because I like videos.']}, {q: 'Is it good for you?', a: ['Yes, because I learn.']}]}]};
const view = {v: 1, name: 'Test Student', classes: [{date: '2026-12-15', topics: 'x', att: 'Present'}], lessons: [L], guides: []};
const PROG = {'guide-1': {ans: {'0-0': ['to'], '3-0': 'I usually, use that is whatsaap for my job.'}, ok: {'0-0': false, '3-0': false}}};
const AI = q => /Correct the mistake/.test(q) ? '{"ok":true,"tip":""}' : '```json\n{"task":5,"accuracy":3,"fix":"I usually use WhatsApp for my job.","tip":"usually goes before the verb: I usually use…"}\n```';
(async () => { const b = await chromium.launch(), errs = []; const ok = (n, v) => { console.log((v ? 'ok   ' : 'FAIL ') + n); if (!v) errs.push(n); };
  for (const [tag, opt] of [['d', {viewport: {width: 1280, height: 900}}], ['p', devices['iPhone 13']]]) {
    const mk = async (stub, cloud, th) => { const ctx = await b.newContext(opt); await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/gstatic|googleapis|firebaseapp|google\.com|ytimg|workers\.dev|er-api|mindicador/, r => r.abort());
      const p = await ctx.newPage(); p.on('pageerror', e => errs.push(tag + ': ' + e.message)); await p.addInitScript(([c, th]) => { if (!sessionStorage.getItem('__cloud')) sessionStorage.setItem('__cloud', JSON.stringify(c)); localStorage.setItem('ncs-welcomed', '1'); localStorage.setItem('ncs-sync-uid', 'u1'); localStorage.setItem('ncs-seen-version', '"x"'); localStorage.setItem('ncs-wnpref', '"none"'); localStorage.setItem('cs-rd-theme', th); localStorage.setItem('ncs-theme', th === 'night' ? 'dark' : 'light'); }, [cloud, th]); return [ctx, p]; };
    /* the student */
    const J = o => ({json: JSON.stringify(o), deleted: false});
    let [ctx, p] = await mk(R('fbstub3.js'), {'users/u1/data/hub-view': J(view), 'users/u1/data/ncs-lesson-prog': J(PROG)}, tag === 'd' ? 'light' : 'night');
    await p.exposeFunction('__ai', AI);
    await p.addInitScript(() => { window.__q = []; window.__fail = false; const f = async q => { window.__q.push(q); if (window.__fail) throw new Error('down'); await new Promise(r => setTimeout(r, 300)); return {text: await window.__ai(q)}; }; Object.defineProperty(window, '__csSample', {get: () => f, set() {}}); });
    await p.goto('http://localhost:8768/index.html?lesson=guide-1#coaching'); await p.waitForTimeout(1500);
    await p.waitForTimeout(3500);
    if (!await p.$('.lx')) { console.log('no lesson on screen', await p.evaluate(() => [location.hash, !!window.__csHubView, document.querySelector('#v-coaching') && document.querySelector('#v-coaching').innerText.slice(0, 200)])); errs.push('no lesson'); }
    await p.evaluate(() => document.querySelectorAll('.lx') && window.dispatchEvent(new Event('hashchange'))); await p.waitForTimeout(2500);
    await p.evaluate(() => { const x = document.getElementById('wnX'); if (x) x.click(); document.querySelectorAll('#wnBackdrop,.wl-backdrop,#whatsnew').forEach(e => e.remove()); });
    const it = k => p.evaluate(k => { const e = document.querySelector(`.lx [data-k="${k}"]`); return e ? {t: e.innerText, bad: e.classList.contains('lx-bad'), good: e.classList.contains('lx-good'), fb: !!e.querySelector('.lxf-m')} : null; }, k);
    const pr = () => p.evaluate(() => JSON.parse(localStorage.getItem('ncs-lesson-prog'))['guide-1']);
    let x = await it('3-0'); ok(tag + ' old ✗ re-checked by itself, no red', x.fb && !x.bad && x.good); let P = await pr(); ok(tag + ' scores saved', P.fb['3-0'].t === 5 && P.fb['3-0'].a === 3 && P.ok['3-0'] === true);
    await p.click('[data-k="0-0"] [data-lxnil]'); await p.click('[data-lxcheck="0"]'); x = await it('0-0'); ok(tag + ' "No word needed" is right', x.good);
    await p.fill('[data-k="2-0"] textarea', 'She would like to help.'); await p.click('[data-lxcheck="2"]'); await p.waitForTimeout(800); x = await it('2-0'); ok(tag + ' another correct fix is accepted', x.good && !x.bad);
    await p.evaluate(() => { window.__fail = true; }); await p.fill('[data-k="3-1"] textarea', 'yes <b>good</b>'); await p.click('[data-lxcheck="3"]'); await p.waitForTimeout(600); x = await it('3-1'); ok(tag + ' AI away: saved, no red', /Noa will see it/.test(x.t) && !x.bad);
    await p.evaluate(() => { window.__fail = false; }); await p.click('[data-lxcheck="3"]'); await p.waitForTimeout(900); x = await it('3-1'); ok(tag + ' check again works', x.fb && x.good);
    ok(tag + ' unchanged answers are not sent twice', await p.evaluate(() => window.__q.filter(q => q.includes('What social media')).length) === 1);
    await p.locator('.lx [data-part="3"]').scrollIntoViewIfNeeded(); await p.evaluate(() => document.querySelectorAll('.bd-bubble,#wnBackdrop,.wl-backdrop').forEach(e => e.remove())); await p.locator('.lx [data-part="3"]').screenshot({path: `/tmp/les-${tag}-stu.png`});
    await ctx.close();
    /* Noa */
    const S = {id: 'ana', uid: 'u9', name: 'Ana Pérez', status: 'active', cefr: 'A2', classes: [{id: 'c1', date: '2026-12-15', topics: 'story', att: 'Present'}], packs: [], payments: [], words: [], other: [], lessons: [L, Object.assign({}, L, {id: 'recap-0', kind: 'recap', title: 'Class recap · December 10, 2026', date: '2026-12-10'})]};
    const PR = {'guide-1': {ans: {'0-0': ['to'], '0-1': ['to'], '1-0': 1, '3-0': P.ans['3-0'], '3-1': 'yes <img src=x>'}, ok: {'0-0': false, '0-1': true, '1-0': true, '3-0': true, '3-1': false}, fb: P.fb}};
    [ctx, p] = await mk(R('fbstub3.js').replace('tester@example.com', T), {'users/u1/data/t-hub-ana': J(S), 'users/u1/data/t-hubmeta': J({ids: ['ana']}), 'users/u9/data/ncs-lesson-prog': J(PR), 'roles/u9': {hub: 'ana', private: true}}, tag === 'd' ? 'light' : 'night');
    await p.goto('http://localhost:8768/private-students.html#s/ana'); await p.waitForTimeout(2800);
    let r = await p.evaluate(() => [...document.querySelectorAll('.lesr')].map(e => e.innerText.replace(/\s+/g, ' '))); console.log('    ', r); ok(tag + ' both on his page with scores', r.length === 2 && /2 to read/i.test(r[0]) && /3\/6 right/i.test(r[0]) && /Not started/i.test(r[1]));
    await p.screenshot({path: `/tmp/les-${tag}-page.png`});
    await p.click('.lesr'); await p.waitForTimeout(600); ok(tag + ' pop-up opens with answers', await p.evaluate(() => document.querySelectorAll('.lesm .lesa').length) === 5 && !await p.$('.lesm img')); await p.screenshot({path: `/tmp/les-${tag}-pop.png`});
    const cl = () => p.evaluate(() => JSON.parse(window.__cloudGet()['users/u9/data/ncs-lesson-prog'].json)['guide-1']);
    await p.click('[data-lesok="0-0"]'); await p.waitForTimeout(400); let c = await cl(); ok(tag + ' count as right', c.ok['0-0'] === true && c.over['0-0'] === 1);
    await p.click('[data-lesok="0-0"]'); await p.waitForTimeout(400); c = await cl(); ok(tag + ' undo', c.ok['0-0'] === false && c.over['0-0'] === 0);
    await p.click('[data-lesn="3-0"]'); await p.fill('.lesnf textarea', 'Nice one!'); await p.click('.lesnf [type=submit]'); await p.waitForTimeout(500); c = await cl(); ok(tag + ' note saved', c.note['3-0'] === 'Nice one!' && /Nice one/.test(await p.innerText('.lesm')));
    await p.evaluate(() => { document.querySelector('.lesm').scrollTop = 1e5; }); await p.waitForTimeout(150); await p.screenshot({path: `/tmp/les-${tag}-pop2.png`});
    await p.route(/workers\.dev\/api\/ai/, r => r.fulfill({status: 200, headers: {'access-control-allow-origin': '*', 'access-control-allow-headers': '*'}, contentType: 'application/json', body: JSON.stringify({text: AI(JSON.parse(r.request().postData() || '{}').prompt || '')})}));
    await p.click('[data-lesai="3-1"]'); await p.waitForTimeout(900); c = await cl(); ok(tag + ' Check it with AI works on the teacher page', !!(c.fb['3-1'] && c.fb['3-1'].t === 5 && c.ok['3-1'] === true));
    await p.click('[data-lestab="sent"]'); ok(tag + ' what you sent', /Tell a story/.test(await p.innerText('.lesm'))); await p.keyboard.press('Escape'); await p.waitForTimeout(300); ok(tag + ' Esc closes + read', await p.evaluate(() => document.getElementById('modal').hidden) && !/to read/i.test(await p.innerText('.lesb')));
    ok(tag + ' no sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)); await ctx.close(); }
  console.log(errs.length ? 'ERRORS\n' + errs.join('\n') : 'no errors'); await b.close(); })();
