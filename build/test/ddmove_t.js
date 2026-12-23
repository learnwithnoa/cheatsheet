/* Doodles must move together with the page (Noa, Dec 23 2026): open/close cards and check EVERY frame:
   no doodle on top of text or a card, none below the notebook page. Usage: node build/test/ddmove_t.js [port] */
const {chromium}=require("playwright"), fs=require("fs"), PORT=process.argv[2]||8768;
(async()=>{ const b=await chromium.launch(); let bad=0;
  const c=await b.newContext({serviceWorkers:"block",viewport:{width:1400,height:900}});
  await c.addInitScript(()=>{ localStorage.setItem("ncs-welcomed","1"); localStorage.setItem("cs-snow","off"); });
  const p=await c.newPage(); p.on("pageerror",e=>{ bad++; console.log("ERR",e.message); });
  await p.route(/gstatic|googleapis|firebase|workers\.dev|open-meteo|cloudflareinsights/,r=>r.abort());
  /* Home as the sample student, then the Buddy park signed in (the Duels card, where Noa saw it) */
  for(const [go,sel,q] of [["notes","main button[aria-expanded]","?guest=hb7k2q&as=demo"],["park","main .duel-tog",""]]){
    if(!q){ const stub=fs.readFileSync(__dirname+"/fbstub3.js","utf8"); await p.route(/fb\.js/,r=>r.fulfill({body:stub,contentType:"text/javascript"})); await p.addInitScript(()=>{ for(const [k,v] of Object.entries({"ncs-nb-intro":"1","ncs-sync-uid":"u1","ncs-seen-version":'"x"',"ncs-mapask":"1"})) localStorage.setItem(k,v); }); }
    await p.goto(`http://localhost:${PORT}/index.html${q}`); await p.waitForTimeout(6000); await p.evaluate(()=>{ const x=document.getElementById("wnX"); if(x) x.click(); });
    await p.evaluate(g=>{ document.querySelectorAll(".qa-backdrop,.wl-backdrop").forEach(e=>e.remove()); document.querySelector(`[data-go="${g}"]`).click(); },go); await p.waitForTimeout(6500);
    const r=await p.evaluate(async sel=>{ const out=[], m=document.querySelector("main"), sleep=t=>new Promise(r=>setTimeout(r,t)), fr=()=>new Promise(r=>requestAnimationFrame(()=>{ const c=new MessageChannel(); c.port1.onmessage=r; c.port2.postMessage(0); }));
      const check=()=>{ const mb=m.getBoundingClientRect().bottom, dd=[...m.querySelectorAll(":scope>.dd-tail:not([hidden]) .ev-dd")].map(e=>{ const q=e.getBoundingClientRect(), x=(q.left+q.right)/2, y=(q.top+q.bottom)/2, R=Math.min(q.width,q.height)*.3; return {x,y,R}; });
        let on=0, low=0; dd.forEach(d=>{ if(d.y+d.R>mb) low++; });
        const w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT), rg=document.createRange(); let n; while(n=w.nextNode()){ if(!n.data.trim()||!n.parentElement.offsetParent||n.parentElement.closest(".dd-tail,.ev-doodles")) continue; rg.selectNodeContents(n);
          for(const q of rg.getClientRects()) for(const d of dd) if(q.right>d.x-d.R&&q.left<d.x+d.R&&q.bottom>d.y-d.R&&q.top<d.y+d.R) on++; }
        return [on,low,dd.length]; };
      const pos=()=>[...m.querySelectorAll(":scope>.dd-tail:not([hidden]) .ev-dd")].map(e=>{ const q=e.getBoundingClientRect(); return Math.round(q.width)+"@"+Math.round(q.left); }).join();
      out.push(["start",...check()]);
      const bs=[...document.querySelectorAll(sel)].filter(x=>x.offsetParent&&!x.closest("[role=menu],.dd-tail")).slice(0,6);
      for(const x of bs) for(let k=0;k<2;k++){ if(!x.isConnected&&!document.querySelector("main .duel-tog")) break; const h0=m.offsetHeight, t0=performance.now(); (x.isConnected?x:document.querySelector("main .duel-tog")).click(); const js=performance.now()-t0; let on=0,low=0,f=0,mx=0; const p1=[]; const t=performance.now(); while(performance.now()-t<900){ const a=performance.now(); await fr(); const g=check(); on+=g[0]?1:0; low+=g[1]?1:0; f++; p1.push(pos()); } if(m.offsetHeight!==h0) out.push([(x.getAttribute("aria-label")||x.className||x.textContent).slice(0,30),"height "+h0+"→"+m.offsetHeight,"frames "+f,"on text "+on,"below page "+low,"layouts "+new Set(p1).size]); if(on||low) out.bad=1; await sleep(200); }
      return {out,bad:out.bad||0}; },sel);
    if(r.out.length<2){ bad++; console.log("nothing opened or closed on "+go); }
    if(go==="park") await p.screenshot({path:"/tmp/ddpark.png",fullPage:true});
    console.log(go); r.out.forEach(x=>console.log("  ",x.join(" | "))); bad+=r.bad; }
  await b.close(); console.log(bad?"DOODLES LEFT BEHIND":"DOODLES OK"); process.exit(bad?1:0); })();
