// Class notes with formatting: buttons, shortcuts, saving, editing, ticking, old notes, unsafe HTML. Noa, Dec 29 2026. Run: node build/test/notefmt_t.js
const {chromium,devices}=require('playwright'), fs=require('fs'); const stub=fs.readFileSync(__dirname+'/fbstub3.js','utf8');
(async()=>{ const b=await chromium.launch(); let bad=0; const ok=(n,v,x)=>{ console.log((v?'ok   ':'FAIL ')+n,v?'':JSON.stringify(x)); if(!v) bad++; };
 for(const [tag,o,th] of [['desk',{viewport:{width:1280,height:900}},'light'],['phone',{...devices['iPhone 13']},'night']]){ delete o.defaultBrowserType;
  const c=await b.newContext({...o,serviceWorkers:'block',permissions:['clipboard-read','clipboard-write']}), errs=[]; await c.route(/googleapis|gstatic|google\.com|cloudflare|workers\.dev|open-meteo/,r=>r.abort()); await c.route(/fb\.js/,r=>r.fulfill({body:stub,contentType:'text/javascript'}));
  const p=await c.newPage(); p.on('pageerror',e=>errs.push(e.message));
  const evil='<b>hi</b><img src=x onerror="window.__bad=1"><script>window.__bad=1</script><a href="javascript:window.__bad=1" onclick="window.__bad=1">link</a>';
  await p.addInitScript(([t,evil])=>{ if(localStorage.getItem('cs-t0')) return; const N=Date.now(); for(const [k,v] of Object.entries({'cs-t0':'1','ncs-welcomed':'1','ncs-nb-intro':'1','ncs-sync-uid':'u1','ncs-seen-version':'"x"','cs-rd-theme':t,'cs-snow':'off',
    'ncs-classnotes':JSON.stringify([{id:'old',text:'give up = stop trying\n<i>not a tag</i>',t:N-9e7},{id:'stale',text:'edited on an old Hibi',h:'<b>older text</b>',t:N-8e7},{id:'evil',text:'hilink',h:evil,t:N-7e7}])})) localStorage.setItem(k,v); },[th,evil]);
  const open=async()=>{ await p.goto('http://localhost:8768/index.html#classnotes'); await p.waitForTimeout(3500); await p.evaluate(()=>{ document.getElementById('wnX')?.click(); document.querySelectorAll('.wl-backdrop,.qa-backdrop,.bd-bubble').forEach(e=>e.remove()); }); };
  await open(); const ED='#cnEditorBlock .rn-ed', html=()=>p.evaluate(q=>document.querySelector(q).innerHTML,ED), txt=()=>p.evaluate(()=>document.getElementById('freeNotes').value);
  const fresh=async()=>{ await p.click(ED); await p.keyboard.press('Control+A'); await p.keyboard.press('Delete'); await p.evaluate(q=>{ const e=document.querySelector(q); e.innerHTML=''; e.focus(); e.dispatchEvent(new Event('input')); },ED); };
  const note=id=>p.evaluate(i=>document.querySelector('[data-cnt="'+i+'"]').innerHTML,id);
  ok(tag+' old note the same',(await note('old'))==='give up = stop trying\n&lt;i&gt;not a tag&lt;/i&gt;',await note('old')); ok(tag+' stale format not used',(await note('stale'))==='edited on an old Hibi',await note('stale'));
  ok(tag+' unsafe HTML cleaned',(await note('evil'))==='<div class="rn"><b>hi</b>link</div>'&&!(await p.evaluate(()=>window.__bad)),await note('evil'));
  if(tag==='desk'){
   for(const [n,k,re] of [['b','Control+b',/<b>hello<\/b>/],['i','Control+i',/<i>/],['u','Control+u',/<u>/],['s','Control+Shift+X',/<(s|strike)>/],['hl','Control+Shift+H',/background-color/],['h','Control+Alt+1',/<h3>/],['ul','Control+Shift+8',/<ul><li>/],['ol','Control+Shift+7',/<ol><li>/],['ck','Control+Shift+9',/<ul class="ck"><li>/]]){
    await fresh(); await p.keyboard.type('hello'); await p.keyboard.press('Control+A'); await p.keyboard.press(k); const h=await html(); ok('shortcut '+n,re.test(h),h); await p.keyboard.press(k); const h2=await html(); ok('shortcut '+n+' off',!re.test(h2)&&/hello/.test(h2),h2); }
   for(const [t,re] of [['- one\ntwo',/<ul.*one<\/li><li>two/],['1. one',/<ol/],['[] one',/<ul class="ck"/],['# Title\nbody',/<h3>Title<\/h3><div>body/]]){ await fresh(); await p.keyboard.type(t); ok('typed '+JSON.stringify(t),re.test(await html()),await html()); }
   await fresh(); await p.keyboard.type('/ a ? 1 2 b'); ok('site shortcuts stay quiet',(await txt())==='/ a ? 1 2 b',await txt());
   await p.keyboard.press('Control+z'); ok('undo',(await txt())!=='/ a ? 1 2 b',await txt());
   await fresh(); await p.evaluate(q=>{ const d=new DataTransfer(); d.setData('text/html','<p style="color:red">A <span style="font-weight:700">bold</span></p><ul><li>x</li></ul><img src=x onerror="window.__bad=1">'); d.setData('text/plain','A bold'); document.querySelector(q).dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true})); },ED);
   { const h=await html(); ok('paste keeps bold and lists only',/<b>bold<\/b>/.test(h)&&/<li>x/.test(h)&&!/red|img/.test(h),h); }
   await p.click('[data-rnkeys]'); ok('shortcut list opens',await p.isVisible('.rn-keys'),0); await p.screenshot({path:'/tmp/nf-keys.png'}); await p.click('[data-rnkeys]');
  }
  /* write a note with the buttons */
  await fresh(); const press=k=>tag==='phone'?p.tap('#cnEditorBlock [data-rn="'+k+'"]'):p.click('#cnEditorBlock [data-rn="'+k+'"]');
  await p.keyboard.type('She go home'); await p.keyboard.press('Control+A'); await press('f'); await p.keyboard.type('She goes home'); await p.keyboard.press('Enter'); await p.keyboard.type('(he, she, it)'); await p.keyboard.press('Enter');
  await press('ck'); await p.keyboard.type('Read a story'); await p.keyboard.press('Enter'); await p.keyboard.type('Write 5 sentences'); await p.keyboard.press('Enter'); await p.keyboard.press('Enter'); await press('p'); await p.keyboard.type('look forward to');
  const T='She go home → She goes home (he, she, it)\n- Read a story\n- Write 5 sentences\nlook forward to'; ok(tag+' plain text',(await txt())===T,[await txt(),await html()]);
  await p.waitForTimeout(900); await p.screenshot({path:`/tmp/nf-${tag}1.png`}); await p.locator('#cnEditorBlock').screenshot({path:`/tmp/nf-${tag}e.png`}); await open(); ok(tag+' draft comes back formatted',/class="no".*class="yes".*class="ck".*background-color/s.test(await html())&&(await txt())===T,await html());
  await p.click('#cnSave'); await p.waitForTimeout(300); const id=await p.evaluate(()=>JSON.parse(localStorage.getItem('ncs-classnotes')).pop()), sh=await note(id.id);
  ok(tag+' saved note',id.text===T&&/^<div class="rn">/.test(sh)&&/rn-p/.test(sh)&&!/style=/.test(sh),[id,sh]); ok(tag+' box is empty again',(await txt())===''&&await p.evaluate(q=>document.querySelector(q).classList.contains('rn-empty'),ED),await html());
  const li=p.locator('[data-cnt="'+id.id+'"] .ck>li').first(); await li.click({position:{x:10,y:12}}); const id2=await p.evaluate(()=>JSON.parse(localStorage.getItem('ncs-classnotes')).pop()); ok(tag+' tick a saved box',/class="on"/.test(id2.h)&&id2.text===T,id2);
  if(tag==='desk'){ await p.click('[data-cncopy="'+id.id+'"]'); await p.waitForTimeout(300); const cp=await p.evaluate(async()=>{ const i=(await navigator.clipboard.read())[0]; return [i.types,await (await i.getType('text/plain')).text()]; }); ok('copy keeps formatting',cp[0].includes('text/html')&&cp[1].endsWith(T),cp); }
  await p.click('[data-cnedit="'+id.id+'"]'); await p.waitForTimeout(200); await p.click('[data-cnform] .rn-ed'); await p.keyboard.press('Control+End'); await p.keyboard.type('!'); await p.click('[data-cnform] [type=submit]'); await p.waitForTimeout(200);
  const id3=await p.evaluate(()=>JSON.parse(localStorage.getItem('ncs-classnotes')).pop()); ok(tag+' edit a saved note',id3.text===T+'!'&&/rn-p/.test(id3.h)&&/class="on"/.test(id3.h),id3);
  await p.evaluate(()=>document.querySelector('#cnList').scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({path:`/tmp/nf-${tag}2.png`});
  ok(tag+' no sideways scroll',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),0); ok(tag+' no errors',!errs.length&&!(await p.evaluate(()=>window.__bad)),errs); await c.close(); }
 console.log(bad?'notes format: ERRORS':'notes format: all good'); await b.close(); process.exit(bad?1:0); })();
