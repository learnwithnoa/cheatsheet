/* Hidden code in a member's saved data must never run on Noa's pages (Dec 24 2026 security check; safe.js + tools/csp.py).
   Everything a member can save is filled with harmless test code; the test fails if any of it runs. */
const B=__dirname+'/../../';const {chromium}=require('playwright');const fs=require('fs');
const page=fs.readFileSync(B+'private-students.html','utf8');const T=(page.match(/const TEACHER = "([^"]+)"/)||[])[1];
const stub=fs.readFileSync(B+'build/test/fbstub3.js','utf8').replace('tester@example.com',T);
const X=t=>`<img src=x onerror="(window.__pwn=window.__pwn||[]).push('${t}')">`;
const j=o=>({json:JSON.stringify(o),deleted:false});const now=Date.now();const cloud={};
const day=new Date().toDateString();
const meta={ids:['ana'],clubPrices:{},club:{asOf:'2026-11-09',members:[{name:'Ana Test',email:'ana@test.test',status:'paying',price:35,joined:'2025-10-07'}]}};
cloud['users/u1/data/t-hubmeta']=j(meta);
cloud['users/u1/data/t-hub-ana']=j({id:'ana',name:'Ana Test',status:'active',kind:'pack',email:'ana@test.test',uid:'ua',packs:[],classes:[{id:'c1',date:'2026-12-20',topics:'x',att:'Present'}],payments:[],words:[],lessons:[{id:'guide-1',kind:'guide',title:'Guide',date:'2026-12-20',sections:[],exercises:[{type:'write',h:'P',items:[{q:'q',a:['a']}]}]}]});
cloud['roles/ua']={club:true,private:true,hub:'ana'};cloud['access/ana@test.test']={by:'noa'};
cloud['users/ua']={name:'Ana '+X('name'),nick:X('nick'),email:'ana@test.test',bday:X('bday'),lastSeen:now-1e6,firstSeen:now-2e6};
const D={'ncs-words':[{w:X('word.w'),tr:X('word.tr'),ex:X('word.ex'),pos:X('word.pos'),t:now-1e6,src:X('word.src'),cat:X('word.cat')}],'ncs-classnotes':[{id:'n1',text:X('note'),title:X('note.title'),t:now-1e6,date:X('note.date')}],'ncs-freenotes':X('freenotes'),'ncs-stars':[X('stars')],'ncs-sheet':X('sheet'),
'ncs-buddy':{on:true,a:'miki',c:0,n:X('buddy.n'),head:X('buddy.head'),fpm:{miki:5}},'ncs-ttlove-log':[{t:now-1e5,tt:X('love')}],'ncs-ttlove':X('love2'),'ncs-level':X('level'),'ncs-simple':{on:true,by:X('simple')},
'membership':{status:X('mem.status'),kind:'m',amount:X('mem.amount'),card:X('mem.card'),provider:X('mem.prov'),paidThrough:X('mem.until')},'ncs-mods':{pcc:{b:{1:X('mods.b')},s:{1:X('mods.s')},t:X('mods.t')}},'ncs-vocab':{travel:{b:X('vocab')}},
'ncs-usage':{[day]:{['p:'+X('usage.key')]:3,'c:stuck':X('usage.val'),['m:'+X('usage.m')]:2}},'ncs-podlog':{ep1:{first:now-1e6,last:now,plays:2,sec:100,pct:X('pod.pct'),skips:X('pod.skips'),speed:X('pod.speed'),notes:1}},
'ncs-mymis':{a:{q:X('mis.q'),n:X('mis.n'),a:X('mis.a')}},'ncs-wk':{w:'2026-12-21',n:X('wk')},'ncs-wkgoal':X('wkgoal'),'ncs-modrec':{pcc:X('modrec')},'ncs-mylevel':{lv:X('mylevel'),at:now},'ncs-review':{k:'c',n:X('rev.n'),t:X('rev.t'),b:[X('rev.b')],img:X('rev.img'),at:now},
'ncs-lesson-prog':{'guide-1':{ans:{'0-0':X('les.ans')},ok:{'0-0':true},fb:{'0-0':{t:4,a:X('les.fb.a'),tip:X('les.tip'),fix:X('les.fix'),at:now,for:X('les.for')}},done:true}}};
for(const k in D) cloud['users/ua/data/'+k]=j(D[k]);
cloud['clubStats/_podcast']={json:JSON.stringify({list:[{id:'ep1',date:'2026-12-14',title:'Ep'}]})};
cloud['clubVotes/pr_ep1_ua']={poll:'pr_ep1',uid:'ua2',name:X('vote.name'),opt:'5'};
cloud['accessRequests/r1']={name:X('req.name'),email:'x@y.zz',who:X('req.who'),msg:X('req.msg'),at:now};
cloud['users/uw']={name:X('waiting.name'),email:X('waiting.email'),lastSeen:now};
let BAD=0;
(async()=>{const b=await chromium.launch();
for(const [pg,url] of [['members','members.html'],['private','private-students.html'],['private-detail','private-students.html#s/ana'],['home','index.html']]){
const ctx=await b.newContext({viewport:{width:1200,height:900}});await ctx.route(/fb\.js/,r=>r.fulfill({body:stub,contentType:'text/javascript'}));await ctx.route(/googleapis|gstatic|firebaseapp|google\.com|ytimg|workers\.dev|cloudflare|open-meteo/,r=>r.abort());
const p=await ctx.newPage();const errs=new Set();p.on('pageerror',e=>errs.add(e.message.slice(0,140)));p.on('dialog',d=>d.dismiss());
await p.addInitScript(c=>{if(!sessionStorage.getItem('__cloud'))sessionStorage.setItem('__cloud',c);for(const [k,v] of [['ncs-welcomed','1'],['ncs-nb-intro','1'],['ncs-sync-uid','u1'],['cs-rd-theme','light'],['cs-snow','off']])localStorage.setItem(k,v)},JSON.stringify(cloud));
await p.goto('http://localhost:8768/'+url);await p.waitForTimeout(6000);
const click=async sel=>{const n=await p.locator(sel).count();for(let i=0;i<Math.min(n,14);i++){try{await p.locator(sel).nth(i).evaluate(e=>e.click());await p.waitForTimeout(250)}catch(e){}}};
if(pg==='members'){for(const s of ['#mTabs button','[data-podep]','.stu[data-uid="ua"]','#detail details>summary','#detail button.seg'])await click(s);}
else if(pg.startsWith('private')){for(const s of ['[data-lesopen],[data-les]','details>summary','[role=tab],.seg,.tab'])await click(s);}
else await click('#bellBtn,[data-bell],#ntBtn');
await p.waitForTimeout(800);const ran=[...new Set(await p.evaluate(()=>window.__pwn||[]))], ok=!ran.length&&!errs.size; if(!ok) BAD++; console.log(ok?'ok  ':'FAIL',pg,ran.join(', '),[...errs].join(' ; '));await ctx.close();}
await b.close();console.log(BAD?'safe: PROBLEMS':'safe: all good')})()
