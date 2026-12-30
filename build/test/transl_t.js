// Translator: a wrong language guess gets a second try, words that are the same in both languages, the "Looks wrong?" tip. Noa, Dec 30 2026. Run: node build/test/transl_t.js
const {chromium,devices}=require('playwright'), fs=require('fs'); const stub=fs.readFileSync(__dirname+'/fbstub3.js','utf8');
(async()=>{ const b=await chromium.launch(); let bad=0; const ok=(n,v,x)=>{ console.log((v?'ok   ':'FAIL ')+n,v?'':JSON.stringify(x)); if(!v) bad++; };
 for(const [tag,o,th] of [['desk',{viewport:{width:1280,height:900}},'sepia'],['phone',{...devices['iPhone 13']},'night']]){ delete o.defaultBrowserType;
  const c=await b.newContext({...o,serviceWorkers:'block'}), errs=[]; await c.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|open-meteo/,r=>r.abort()); await c.route(/mymemory/,r=>r.fulfill({json:{responseData:{translatedText:'parecía'}},headers:{'access-control-allow-origin':'*'}})); await c.route(/fb\.js/,r=>r.fulfill({body:stub,contentType:'text/javascript'}));
  const p=await c.newPage(); p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(t=>{ for(const [k,v] of Object.entries({'ncs-welcomed':'1','ncs-sync-uid':'u1','ncs-seen-version':'"x"','cs-rd-theme':t,'cs-snow':'off'})) localStorage.setItem(k,v);
    /* the fake AI: first try = window.__first, second try (the prompt names the language) = window.__second */
    window.__calls=[]; const ai=async q=>{ window.__calls.push(q); const second=/The text below is in (English|Spanish)\./.test(q), r=second?window.__second:window.__first; if(r==='boom') throw new Error('x'); return {text:JSON.stringify(r)}; };
    Object.defineProperty(window,'__csSample',{get:()=>ai,set(){},configurable:true}); },th);
  await p.goto('http://localhost:8768/index.html#translate'); await p.waitForTimeout(3500); await p.evaluate(()=>{ document.getElementById('wnX')?.click(); document.querySelectorAll('.wl-backdrop,.qa-backdrop,.bd-bubble').forEach(e=>e.remove()); });
  const T=async(text,first,second)=>{ await p.evaluate(([f,s])=>{ window.__first=f; window.__second=s; window.__calls=[]; },[first,second]); await p.fill('#trIn',text); await p.click('#trBtn'); await p.waitForTimeout(400);
    return p.evaluate(()=>{ const g=i=>document.getElementById(i), v=i=>g(i).hidden?'':g(i).textContent; return {out:g('trOut').textContent,tr:g('trOut').dataset.tr,en:g('trOut').dataset.en,note:v('trNote'),tip:v('trTip'),from:g('fromLbl').textContent,calls:window.__calls}; }); };
  const S=(from,t,say)=>({from,translation:t,also:'',say:say||''});
  ok(tag+' no tip before translating',await p.isHidden('#trTip'),0);
  let r=await T('seemed',S('es','seemed','SEEMD'),S('en','parecía','SEEMD')); ok(tag+' seemed, direction Spanish first',r.tr==='parecía'&&r.en==='seemed'&&r.from==='English'&&/looks like English/.test(r.note)&&r.calls.length===2&&/is in English\./.test(r.calls[1]),r); ok(tag+' tip shows',/Looks wrong\?/.test(r.tip),r); await p.locator('#outCard').scrollIntoViewIfNeeded(); await p.screenshot({path:`/tmp/tr-${tag}.png`});
  r=await T('Seemed.',S('es','seemed'),S('en','parecía')); ok(tag+' seemed, direction English first',r.tr==='parecía'&&r.from==='English'&&r.note===''&&r.calls.length===2,r);
  r=await T('hotel',S('en','hotel'),S('es','hotel')); ok(tag+' hotel',r.tr==='hotel'&&/same word in both/.test(r.note)&&r.calls.length===2&&r.from==='English',r);
  r=await T('She seemed tired',S('en','Parecía cansada'),'boom'); ok(tag+' normal translation asks once',r.tr==='Parecía cansada'&&r.calls.length===1&&r.note==='',r);
  r=await T('televisión',S('es','television'),'boom'); ok(tag+' an accent is a real difference',r.tr==='television'&&r.calls.length===1,r);
  r=await T('seemed',S('es','seemed'),'boom'); ok(tag+' second try fails: quick translator',r.tr==='parecía'&&r.en==='seemed'&&r.tip!=='',r);
  ok(tag+' no sideways scroll',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),0); ok(tag+' no errors',!errs.length,errs); await c.close(); }
 console.log(bad?'translator: ERRORS':'translator: all good'); await b.close(); process.exit(bad?1:0); })();
