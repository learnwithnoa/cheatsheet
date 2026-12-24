// Dec 24 2026: the practice content that loads a moment after the page (000-lazy-pieces.js, build/lazy.js, post_zz_news.py).
//   node build/test/lazy_t.js   -> "lazy: all good"
const {chromium}=require('playwright'),fs=require('fs');const stub=fs.readFileSync(__dirname+'/fbstub3.js','utf8');
(async()=>{const b=await chromium.launch();let bad=0;const ok=(n,v)=>{console.log((v?'ok   ':'FAIL ')+n);if(!v)bad++};
const map=eval('('+fs.readFileSync(__dirname+'/../../index.html','utf8').match(/MAP=(\{[^}]*\})/)[1]+')');
const open=async(url,o={})=>{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});await c.addInitScript(x=>{const o=Object.assign({"ncs-welcomed":"1","ncs-nb-intro":"1","ncs-seen-version":'"x"',"ncs-mapask":"1","ncs-wn30":"1","ncs-wnpref":'"none"',"cs-snow":"off","ncs-sync-uid":"u1"},x);for(const k in o)localStorage.setItem(k,o[k])},o.ls||{});
 await c.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|open-meteo/,r=>r.abort());await c.route(/fb\.js/,r=>r.fulfill({body:stub,contentType:'text/javascript'}));
 let block=o.block;const st={go(){block=false}};await c.route(new RegExp(Object.values(map).map(x=>x.replace(/[/.]/g,'\\$&')).join('|')),async r=>{if(block==='fail')return r.abort();if(o.slow&&r.request().url().includes(o.which||'js/'))await new Promise(z=>setTimeout(z,o.slow));r.continue()});
 const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto('http://localhost:8768/index.html'+url,{waitUntil:'domcontentloaded'});p.st=st;return p};
const q=p=>p.evaluate(()=>{const s=document.querySelector('#psArea .ps-sent');return s?s.textContent:''});
// 1. a stage opened before the questions arrive
let p=await open('#quiz/grammar/past-simple',{slow:4000});await p.waitForTimeout(300);
ok('stages show at once',await p.evaluate(()=>document.querySelectorAll('#psArea .ps-stage').length>=7));
ok('lesson is there: '+await p.evaluate(()=>(document.querySelector('.ps-lesson')||{textContent:''}).textContent.trim().slice(0,70)),await p.evaluate(()=>!!document.querySelector('.ps-lesson')));
await p.evaluate(()=>document.querySelector('[data-psstart="1"]').click());await p.waitForTimeout(100);
ok('waiting message',await p.evaluate(()=>/Getting your questions/.test(document.getElementById('psArea').textContent)));
await p.waitForTimeout(5000);ok('the round starts by itself: '+(await q(p)).slice(0,60),(await q(p)).length>8);ok('no errors',!p.errs.length||console.log(p.errs));await p.context().close();
// 2. offline, then retry
p=await open('#quiz/grammar/modal-verbs',{block:'fail'});await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('[data-psstart="1"]').click());await p.waitForTimeout(800);
ok('says it could not load',await p.evaluate(()=>/couldn't load/.test(document.getElementById('psArea').textContent)));p.st.go();await p.evaluate(()=>document.querySelector('[data-bankretry]').click());await p.waitForTimeout(1500);ok('try again works: '+(await q(p)).slice(0,50),(await q(p)).length>8);await p.context().close();
// 3. My mistakes, lessons, every stage filled, What's new
p=await open('#quiz/grammar/my-mistakes',{ls:{"ncs-mymis":'{"ps1-0":{"n":2,"ok":0,"t":1},"fut1-3":{"n":1,"ok":0,"t":2},"vex2-2":{"n":1,"ok":0,"t":2}}'}});await p.waitForTimeout(4500);
ok('My mistakes shows the questions',await p.evaluate(()=>document.querySelectorAll('#misArea .mis-list li').length===3&&!/undefined/.test(document.getElementById('misArea').textContent)));
const r=await p.evaluate(async()=>{await window.__csBanks();await window.__lz('lessons');const out=[];for(const t of document.querySelectorAll('[data-modtile]')){window.__prShow('ps',true,t.dataset.modtile);const m=window.__prModFull();let n=0;m.stages.forEach(s=>{s.items.forEach(q=>{n++;if(!q.q||!q.a||!q.why)out.push(m.id+' '+q.id)});(s.stories||[]).forEach(x=>x.items.forEach(q=>{if(!q.q)out.push('story '+q.id)}))});m.test.forEach(q=>{if(!q.q||!q.a)out.push(m.id+' '+q.id)});
 const h=window.__printModuleHTML(m.id);if(/undefined/.test(h)||h.length<20000)out.push('print '+m.id+' '+h.length);const l=document.querySelector('#psArea .ps-lesson');if(!l||l.querySelectorAll('.pl-b').length<3)out.push('lesson '+m.id)}return {out,n:document.querySelectorAll('[data-modtile]').length}});
ok('all '+r.n+' modules have every question, lesson and print page '+r.out.slice(0,5),!r.out.length&&r.n>=35);
await p.evaluate(()=>document.querySelector('footer [data-go="changelog"]').click());await p.waitForTimeout(300);const n1=await p.evaluate(()=>document.querySelectorAll('#clList .cl-entry').length);await p.evaluate(()=>document.getElementById('clOlder').click());await p.waitForTimeout(900);const n2=await p.evaluate(()=>document.querySelectorAll('#clList .cl-entry').length);
ok(`What's new ${n1} -> ${n2}`,n1>=8&&n2>n1+50);ok('no errors',!p.errs.length||console.log(p.errs));await p.context().close();
console.log(bad?'lazy: '+bad+' FAILED':'lazy: all good');await b.close();process.exit(bad?1:0)})()
