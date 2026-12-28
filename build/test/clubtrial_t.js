// Club members list also shows people on a free trial (display only, never saved on the club list). Noa, Dec 25 2026.
const {chromium} = require('playwright'); const fs = require('fs');
const page = fs.readFileSync(__dirname+'/../../private-students.html','utf8');
const T = (page.match(/const TEACHER = "([^"]+)"/)||[])[1];
const stub = fs.readFileSync(__dirname+'/fbstub3.js','utf8').replace('tester@example.com', T);
const meta = { ids: ['x'], clubPrices: {}, club: { asOf: '2026-11-09', members: [
  {name:'Ana Yearly',email:'ana@test.test',status:'paying',price:103,per:'year',renew:'2027-10-14',joined:'2025-10-07',note:'also a private student'},
  {name:'Beto Paying',email:'beto@test.test',status:'paying',price:35,joined:'2026-11-03',renew:'2026-12-01'},
  {name:'Caro Free',email:'caro@test.test',status:'free',joined:'2026-06-20'}, {name:'Dani Paused',email:'dani@test.test',status:'paying',price:24,renew:'2026-11-20',joined:'2026-02-01'}, {name:'Eli Leaving',email:'eli@test.test',status:'leaving',price:20,joined:'2025-12-01'}] } };
const cloud = {}; cloud['users/u1/data/t-hubmeta'] = { json: JSON.stringify(meta), deleted: false };
[['ua','Ana Yearly','ana@test.test'],['ub','Beto Paying','beto@test.test'],['uc','Caro Free','caro@test.test'],['ud','Dani Paused','dani@test.test']].forEach(([u,name,email]) => { cloud['users/'+u] = {name,email,displayName:name,lastSeen:Date.now()-864e5}; cloud['roles/'+u] = {club:true}; cloud['access/'+email] = {by:'noa'}; });
cloud['users/ub/data/membership'] = { json: JSON.stringify({status:'active',provider:'mp',amount:35000,currency:'CLP',kind:'m',paidThrough:'2026-12-24'}), deleted:false };
const day = n => new Date(Date.now()+n*864e5).toISOString().slice(0,10), doc2 = o => ({ json: JSON.stringify(o), deleted: false });
meta.club.members.push({name:'Fito Oldtrial',email:'fito@test.test',status:'trial'});
meta.club.members.push({name:'Leo Left',email:'leo@test.test',status:'leaving',price:120,per:'year',end:day(-3)},{name:'Mia Leaving',email:'mia@test.test',status:'leaving',price:120,per:'year',end:day(12)},{name:'Nora Direct',email:'nora@test.test',status:'direct',renew:day(140)});
meta.club.members.find(x => x.name === 'Beto Paying').arch = day(-1);   /* archived, but pays on Hibi: must show */
meta.manualTrials = [{email:'gina@test.test',start:day(-3),until:day(10)},{email:'hugo@test.test',start:day(4),until:day(17)},{email:'ivan@test.test',start:day(-20),until:day(-5)},{email:'beto@test.test',start:day(-3),until:day(10)},{email:'jana@test.test',start:day(-9),until:day(2)}];
cloud['users/u1/data/t-hubmeta'] = doc2(meta);
[['uf','Fito Oldtrial','fito@test.test',{status:'trial-ended',trialUntil:day(-8)}],['ug','Gina Trial','gina@test.test',{status:'trial',trialUntil:day(10)}],['uj','Jana Ended','jana@test.test',{status:'trial-ended',trialUntil:day(-1)}],['uk','Kike Hibi','kike@test.test',null]].forEach(([u,name,email,mem]) => { cloud['users/'+u] = {name,email,displayName:name,lastSeen:Date.now()-864e5}; cloud['roles/'+u] = {club:true}; cloud['access/'+email] = {by:'noa'}; if (mem) cloud['users/'+u+'/data/membership'] = doc2(mem); });
cloud['access/hugo@test.test'] = {by:'noa',name:'Hugo Invited'};
/* joined on Hibi after a trial, never on the Skool list (Dec 28 2026): shows as paying, never saved on the list */
cloud['users/up'] = {name:'Zoe Joined',email:'zoe@test.test',displayName:'Zoe Joined',lastSeen:Date.now()}; cloud['roles/up'] = {club:true}; cloud['access/zoe@test.test'] = {by:'noa'}; cloud['users/up/data/membership'] = doc2({status:'active',provider:'mp',amount:35000,currency:'CLP',kind:'m',paidThrough:day(30),trialUntil:day(-4),trialUsed:true});
(async () => { const b = await chromium.launch(); let bad = 0; const ok = (n, v, x) => { if (!v) { bad++; console.log('trials FAIL ' + n, x); } };
  for (const [tag, w, h, th] of [['d', 1000, 900, 'light'], ['p', 390, 2600, 'night']]) { const errs = []; const ctx = await b.newContext({viewport:{width:w,height:h}});
    await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/googleapis|gstatic|firebaseapp|google\.com|ytimg|workers\.dev/, r => r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(([c, th]) => { if (window === top) sessionStorage.setItem('__cloud', JSON.stringify(c)); localStorage.setItem('cs-rd-theme', th); }, [cloud, th]);
    await p.goto('http://localhost:8768/members.html'); await p.waitForTimeout(2500); await p.evaluate(() => document.querySelector('[data-mtab="club"]').click()); await p.waitForTimeout(600);
    const get = () => p.evaluate(() => [...document.querySelectorAll('.club-t tbody tr')].map(r => r.innerText.replace(/\s+/g, ' ')));
    const a = await get(), f = n => a.find(x => x.includes(n)) || '';
    ok(tag + ' everyone', a.length === 11, a); ok(tag + ' joined after a trial', /✅ Paying.*Joined on Hibi/.test(f('Zoe')), f('Zoe')); ok(tag + ' gina', /Free trial.*until/.test(f('Gina')) && !/Paying|⚠️/.test(f('Gina').replace(/Paying.*Trial/, '')), f('Gina'));
    ok(tag + ' hugo', /starts.*until.*signed in/.test(f('Hugo Invited')), f('Hugo')); ok(tag + ' ended ones out', !f('ivan') && !f('Jana') && !f('Kike'), a); ok(tag + ' old trial', /Trial ended/.test(f('Fito')), f('Fito')); ok(tag + ' paying stays', a.filter(x => /Beto/.test(x)).length === 1 && /✅ Paying/.test(f('Beto')), f('Beto'));
    await p.screenshot({path:`/tmp/clubtrial-${tag}.png`}); await p.locator('[data-clf="ontrial"]').click(); await p.waitForTimeout(200); const t = await get(); ok(tag + ' filter', t.length === 2 && /Gina/.test(t[0]) && /Hugo/.test(t[1]), t);
    await p.locator('[data-clf="all"]').click(); await p.locator('[data-clprice="gina@test.test"]').fill('$25.000'); await p.locator('[data-clprice="gina@test.test"]').dispatchEvent('change'); await p.waitForTimeout(500);
    const m = await p.evaluate(() => JSON.parse(window.__cloudGet()['users/u1/data/t-hubmeta'].json)); ok(tag + ' price saves, trials never saved on the list', m.clubPrices['gina@test.test'].clp === 25000 && m.club.members.length === 9 && !m.club.members.some(x => x._t || /Gina|Hugo|Zoe/.test(x.name)), m.club.members);
    const arch = () => p.evaluate(() => (document.querySelector('.cl-archd') || {}).textContent || ''), mem = () => p.evaluate(() => JSON.parse(window.__cloudGet()['users/u1/data/t-hubmeta'].json).club.members);
    ok(tag + ' ended membership archived by itself', !(await get()).some(x => /Leo/.test(x)) && /Leo Left · membership ended/.test(await arch()) && (await get()).some(x => /Mia/.test(x)), await arch());
    await p.locator('tr', {hasText:'Nora Direct'}).locator('[data-clarch]').click(); await p.waitForTimeout(500); const n1 = (await mem()).find(x => x.name === 'Nora Direct');
    ok(tag + ' archive only hides', n1 && n1.arch && n1.renew && n1.status === 'direct' && !(await get()).some(x => /Nora/.test(x)) && /Nora Direct · paid until/.test(await arch()), [n1, await arch()]);
    await p.evaluate(() => document.querySelector('.cl-archd').open = true); await p.waitForTimeout(150); await p.screenshot({path:`/tmp/clubarch-${tag}.png`, fullPage:true}); await p.locator('[data-clback="Nora Direct"]').click(); await p.waitForTimeout(400); await p.locator('[data-clback="Leo Left"]').click(); await p.waitForTimeout(400); const b2 = await get(), n2 = await mem();
    ok(tag + ' bring back', b2.some(x => /Nora/.test(x)) && b2.some(x => /Leo/.test(x)) && !n2.some(x => x.arch && x.name !== 'Beto Paying') && n2.length === 9, b2);
    ok(tag + ' fits', await p.evaluate(() => (t => t.scrollWidth - t.clientWidth)(document.querySelector('.club-t').parentElement)) <= 1, 'too wide'); ok(tag + ' no errors', !errs.length, errs); await ctx.close(); }
  console.log(bad ? 'trials: ' + bad + ' wrong' : 'trials: all good'); await b.close(); process.exit(bad ? 1 : 0); })();
