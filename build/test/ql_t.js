// Quick links on Hibi members: every button opens a page that exists, the copy button copies exactly that link, the box stays folded. Noa, Dec 25 2026.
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
(async () => { const b = await chromium.launch(); let bad = 0; const ok = (n, v, x) => { if (!v) { bad++; console.log('ql FAIL ' + n, JSON.stringify(x)); } };
  for (const [tag, w, h, th] of [['d', 1100, 900, 'light'], ['p', 390, 844, 'night']]) { const errs = [], ctx = await b.newContext({viewport:{width:w,height:h}, permissions:['clipboard-read','clipboard-write']});
    await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/googleapis|gstatic|firebaseapp|google\.com|ytimg|workers\.dev/, r => r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(([c, th]) => { if (window === top) sessionStorage.setItem('__cloud', JSON.stringify(c)); localStorage.setItem('cs-rd-theme', th); }, [cloud, th]);
    await p.goto('http://localhost:8768/members.html'); await p.waitForTimeout(2500); ok(tag + ' starts ' + (tag === 'd' ? 'open' : 'folded'), (await p.evaluate(() => document.getElementById('qLinks').open)) === (tag === 'd')); await p.screenshot({path:`/tmp/ql-${tag}0.png`}); if (tag === 'p') { await p.locator('#qLinks>summary').click(); await p.waitForTimeout(200); }
    const L = await p.evaluate(() => [...document.querySelectorAll('#qLinks .ql-b')].map(x => { const a = x.querySelector('a'), c = x.querySelector('button'), r = x.getBoundingClientRect(); return {n: a.textContent, u: a.href, c: c && c.dataset.qlcopy, right: Math.round(r.right), h: Math.round(r.height)}; }));
    ok(tag + ' 16 links', L.length === 16, L.length); ok(tag + ' fits', L.every(x => x.right <= w - 10), L); ok(tag + ' no sideways scroll', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 0);
    for (const x of L) { const u = new URL(x.u); ok(tag + ' page exists ' + x.n, u.origin === 'https://hibi.cl' && fs.existsSync(__dirname + '/../..' + u.pathname + 'index.html'), x.u); ok(tag + ' same link ' + x.n, !x.c || new URL(x.c).href === x.u, x); }
    ok(tag + ' private ones have no copy', L.filter(x => !x.c).map(x => new URL(x.u).search).join() === '?host=1,?guest=hb7k2q&as=private', L);
    await p.screenshot({path:`/tmp/ql-${tag}.png`});
    await p.locator('#qLinks [data-qlcopy*="as=demo"]').click(); ok(tag + ' copied', await p.evaluate(() => navigator.clipboard.readText()) === 'https://hibi.cl/?guest=hb7k2q&as=demo'); await p.waitForTimeout(200); ok(tag + ' says so', /copied: Hibi demo/.test(await p.locator('#toast').textContent()));
    await p.locator('#qLinks>summary').click(); await p.waitForTimeout(200); await p.reload(); await p.waitForTimeout(2000); ok(tag + ' stays folded', !(await p.evaluate(() => document.getElementById('qLinks').open))); ok(tag + ' errors', !errs.length, errs); await ctx.close(); }
  await b.close(); console.log(bad ? 'ql: ' + bad + ' FAILED' : 'ql: all good'); process.exit(bad ? 1 : 0); })();
