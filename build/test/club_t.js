// Club members table: few columns, date + old plan only for people who haven't switched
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
(async () => { const b = await chromium.launch(); let bad = 0; const ok = (n, v, x) => { console.log((v ? 'ok   ' : 'FAIL ') + n, v ? '' : x); if (!v) bad++; };
  for (const [tag, w, h] of [['d', 1000, 900], ['p', 390, 1500]]) { const errs = []; const ctx = await b.newContext({viewport:{width:w,height:h}});
    await ctx.route(/fb\.js/, r => r.fulfill({body: stub, contentType: 'text/javascript'})); await ctx.route(/googleapis|gstatic|firebaseapp|google\.com|ytimg|workers\.dev/, r => r.abort());
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(c => { sessionStorage.setItem('__cloud', JSON.stringify(c)); localStorage.setItem('cs-rd-theme','sepia'); }, cloud);
    await p.goto('http://localhost:8768/members.html'); await p.waitForTimeout(2500); await p.evaluate(() => document.querySelector('[data-mtab="club"]').click()); await p.waitForTimeout(600);
    const g = await p.evaluate(() => ({ th: [...document.querySelectorAll('.club-t th')].map(x => x.textContent), n: document.querySelectorAll('.club-t tbody tr').length, tds: Math.max(...[...document.querySelectorAll('.club-t tbody tr')].map(r => r.children.length)), rows: [...document.querySelectorAll('.club-t tbody tr')].map(r => r.children[1].textContent), dates: document.querySelectorAll('[data-clend]').length, wrap: (t => t.scrollWidth - t.clientWidth)(document.querySelector('.club-t').parentElement) }));
    ok(tag + ' columns', g.th.length === 5 && g.tds === 5 && !g.th.some(t => /Plan|Joined|Skool/.test(t)), g.th); ok(tag + ' yearly', /Not switched yet.*14 Oct 2027.*was US\$103\/yr/.test(g.rows[0]), g.rows[0]); ok(tag + ' paying', /Paying/.test(g.rows[1]) && !/Skool/.test(g.rows[1]), g.rows[1]); ok(tag + ' paused', /Didn.t switch.*20 Nov/.test(g.rows[3]), g.rows[3]);
    ok(tag + ' fits', g.wrap <= 1, g.wrap); ok(tag + ' date only when needed', g.dates === 2, g.dates); await p.screenshot({path:`/tmp/club-${tag}.png`});
    await p.locator('.cl-ed summary').first().click(); await p.locator('[data-clend]').first().fill('2027-01-15'); await p.locator('[data-clend]').first().dispatchEvent('change'); await p.waitForTimeout(500);
    ok(tag + ' date saves, data kept', await p.evaluate(() => { const m = JSON.parse(window.__cloudGet()['users/u1/data/t-hubmeta'].json).club.members[0]; return m.end === '2027-01-15' && m.renew === '2027-10-14' && m.price === 103 && m.joined === '2025-10-07'; }), 'changed'); ok(tag + ' no errors', !errs.length, errs); await ctx.close(); }
  console.log(bad ? 'ERRORS' : 'no errors'); await b.close(); })();
