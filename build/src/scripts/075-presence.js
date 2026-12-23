/* Who's studying right now (Noa, Dec 21 2026): a small sign that other people are on Hibi at the same time.
   - While a member has Hibi open, visible and in use (clicked, typed, scrolled or moved the mouse in the last 2 minutes),
     their device writes presence/{uid} = {t: now, w: what they're doing} every 2 minutes. Never Noa, View as, guests or previews.
   - Every open Hibi reads who checked in during the last 15 minutes (Noa, Dec 23 2026; was 5) (one small query every 2 minutes while visible).
   - Computers: a "● 7 on Hibi" pill in the top bar (tap = what people are doing + a link to the Buddy park).
     Phones: "● 5 studying now" in the Home header, next to the city and weather.
     Everywhere: buddies of people online glow in the Buddy park.
   Alone it says "1 on Hibi" (Noa, Dec 23 2026: feels more alive than nothing); the pop-up then adds how many people studied today
   (asked only when it opens, so it costs nothing the rest of the time). Hidden only in View as with nobody else on. */
(function(){
  const NOA="J8D2tjQmBaaA2QN730tSfSrjfm73", BEAT=120000, WIN=900000, IDLE=120000;
  const F=()=>window.__csFire, me=()=>F()&&F().uid&&F().uid();
  const S=v=>({stringValue:String(v)}), I=v=>({integerValue:String(Math.round(v))});
  async function api(method,path,body){ const f=F(); if(!f||!f.token) return null; const tok=await f.token(); if(!tok) return null;
    const r=await fetch(f.base+path,{method,headers:{"Authorization":"Bearer "+tok,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
    if(!r.ok) return null; return r.json(); }
  const quiet=()=>!!(window.__csGuest||window.__csPreview||window.__csViewAsMode||(F()&&F().readOnly&&F().readOnly()));
  let active=Date.now();
  ["pointerdown","keydown","scroll","wheel","touchstart","mousemove"].forEach(ev=>addEventListener(ev,()=>{ active=Date.now(); },{passive:true,capture:true}));
  const area=()=>{ const h=(location.hash||"").replace(/^#/,""); return /^quiz/.test(h)?"practice":/^(words|notebook|notes\/words|classnotes)/.test(h)?"notebook":/^club/.test(h)?"club":/^park/.test(h)?"park":/^coaching/.test(h)?"coaching":"hibi"; };
  const AREA={practice:"practicing",notebook:"in My notebook",club:"in the club",park:"in the Buddy park",coaching:"in My coaching",hibi:"around Hibi"};

  let ON=[], lastBeat=0, lastRead=0;
  window.__csOnline={ list:()=>ON.slice(), others:()=>ON.filter(x=>x.uid!==me()) };
  async function beat(force){ const u=me(); if(!u||u===NOA||quiet()||document.hidden) return; const now=Date.now();
    if(now-active>IDLE) return; if(!force&&now-lastBeat<BEAT-5000) return; lastBeat=now;
    try{ await api("PATCH","/presence/"+u,{fields:{t:I(now),w:S(area())}}); }catch(e){} }
  async function read(force){ if(!me()||document.hidden||window.__csGuest||window.__csPreview) return; const now=Date.now(); if(!force&&now-lastRead<BEAT-5000) return; lastRead=now;
    try{ const r=await api("POST",":runQuery",{structuredQuery:{from:[{collectionId:"presence"}],where:{fieldFilter:{field:{fieldPath:"t"},op:"GREATER_THAN_OR_EQUAL",value:I(now-WIN)}},limit:200}});
      if(!r) return; ON=r.filter(x=>x.document).map(x=>{ const f=x.document.fields||{}; return {uid:x.document.name.split("/").pop(),t:+((f.t||{}).integerValue||0),w:(f.w||{}).stringValue||"hibi"}; }).filter(x=>x.uid!==NOA);
      ready=true; paint(); document.dispatchEvent(new CustomEvent("cs-online")); }catch(e){} }
  /* how many to show: everyone online, you included. Noa counts only on his own screen: members never get him in their number */
  let ready=false; const count=()=>{ if(!ready) return 0; const u=me(), others=ON.filter(x=>x.uid!==u).length; return others+(quiet()?0:1); };
  /* people who studied today (Chile day), from each person's last check-in; Noa never counts */
  let TODAY=null, todayAt=0;
  const dayStart=()=>{ const now=new Date(), f={}; new Intl.DateTimeFormat("en-GB",{timeZone:"America/Santiago",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(now).forEach(x=>{ f[x.type]=+x.value; }); return now.getTime()-((f.hour*60+f.minute)*60+f.second)*1000; };
  async function today(){ if(Date.now()-todayAt<60000) return; todayAt=Date.now();
    try{ const r=await api("POST",":runQuery",{structuredQuery:{from:[{collectionId:"presence"}],where:{fieldFilter:{field:{fieldPath:"t"},op:"GREATER_THAN_OR_EQUAL",value:I(dayStart())}},limit:300}});
      if(!r){ todayAt=0; return; } const ids=new Set(r.filter(x=>x.document).map(x=>x.document.name.split("/").pop())); if(me()&&!quiet()) ids.add(me()); ids.delete(NOA); TODAY=ids.size;
      const box=document.getElementById("onPop"); if(box&&!box.hidden) pop(); }catch(e){ todayAt=0; } }

  /* ---- computers: the pill in the top bar ---- */
  function pill(){ let p=document.getElementById("onPill"); const w=document.getElementById("hdrWord"); if(!w) return null;
    if(!p){ p=document.createElement("div"); p.className="on-wrap"; p.id="onWrap"; p.innerHTML='<button type="button" class="on-pill" id="onPill" aria-haspopup="dialog" aria-expanded="false"><i class="on-dot" aria-hidden="true"></i><span id="onN"></span></button><div class="on-pop" id="onPop" role="dialog" aria-label="Studying right now" hidden></div>'; w.before(p); p=document.getElementById("onPill"); }
    return p; }
  function pop(){ const box=document.getElementById("onPop"); if(!box) return; const u=me(), o=ON.filter(x=>x.uid!==u), by={};
    o.forEach(x=>{ by[x.w]=(by[x.w]||0)+1; });
    const lines=Object.keys(by).sort((a,b)=>by[b]-by[a]).map(k=>`<li><b>${by[k]}</b> ${AREA[k]||AREA.hibi}</li>`).join("");
    const ppl=n=>`<b>${n} ${n===1?"person":"people"}</b> ${n===1?"has":"have"} studied today`, solo=u!==NOA&&TODAY===1;
    const text=o.length?`${o.length===1?"1 other person is":o.length+" other people are"} on Hibi with you.${TODAY>o.length+(u===NOA?0:1)?` ${ppl(TODAY)}.`:""}`
      :solo?"You're the first one here today.":TODAY?`You're the only one here right now, but ${ppl(TODAY)}.`:"You're the only one here right now.";
    box.innerHTML=`<p class="on-k"><i class="on-dot" aria-hidden="true"></i>Studying right now</p><p class="on-t">${text}</p>${lines?`<ul class="on-l">${lines}</ul>`:""}<button type="button" class="on-go" data-go="park">${o.length?"See them in":"Go to"} the Buddy park →</button>`; }
  function paint(){ const n=count(), p=pill();
    if(p){ const wrap=document.getElementById("onWrap"); wrap.hidden=!n; document.getElementById("onN").textContent=n+" on Hibi"; p.setAttribute("aria-label",n+(n===1?" person":" people")+" studying on Hibi right now"); const box=document.getElementById("onPop"); if(box&&!box.hidden) pop(); }
    home(); park(); }
  document.addEventListener("click",e=>{ const p=e.target.closest&&e.target.closest("#onPill"), box=document.getElementById("onPop"); if(!box) return;
    if(p){ const open=box.hidden; box.hidden=!open; p.setAttribute("aria-expanded",String(open)); if(open){ pop(); today(); } return; }
    if(!box.hidden&&(!e.target.closest("#onPop")||e.target.closest(".on-go"))){ box.hidden=true; const b=document.getElementById("onPill"); if(b) b.setAttribute("aria-expanded","false"); } });
  addEventListener("keydown",e=>{ if(e.key==="Escape"){ const box=document.getElementById("onPop"); if(box&&!box.hidden){ box.hidden=true; const b=document.getElementById("onPill"); if(b){ b.setAttribute("aria-expanded","false"); b.focus(); } } } });

  /* ---- phones: a line in the Home header (Home redraws itself, so this is put back whenever it goes missing) ---- */
  function home(){ const meta=document.querySelector("#rdHome .rdh-meta"); if(!meta) return; let s=meta.querySelector(".rdh-on"); const n=count();
    if(!n){ if(s) s.remove(); return; } if(!s){ s=document.createElement("span"); s.className="rdh-on"; meta.appendChild(s); }
    const t=`${n} studying now`; if(s.dataset.t!==t){ s.dataset.t=t; s.innerHTML=`<i class="on-dot" aria-hidden="true"></i>${t}`; } }
  /* ---- Buddy park: buddies of people online glow ---- */
  function park(){ const u=me(), ids=new Set(ON.map(x=>x.uid));
    document.querySelectorAll(".park-b").forEach(b=>{ const id=b.dataset.uid||(b.classList.contains("me")?u:""); const on=!!id&&ids.has(id)&&(id!==u||ON.length>1); if(b.classList.contains("pk-on")!==on) b.classList.toggle("pk-on",on); }); }
  { let t=0; const again=()=>{ clearTimeout(t); t=setTimeout(()=>{ home(); park(); },60); };
    const start=()=>{ const rd=document.getElementById("rdHome"), pa=document.getElementById("parkArea"); [rd,pa].forEach(el=>{ if(el&&!el.dataset.onObs){ el.dataset.onObs="1"; new MutationObserver(again).observe(el,{childList:true,subtree:true}); } }); };
    setInterval(start,3000); start(); }

  const tick=()=>{ beat(); read(); };
  setInterval(tick,30000); setTimeout(()=>{ beat(true); read(true); },4000);
  document.addEventListener("visibilitychange",()=>{ if(!document.hidden){ beat(true); read(true); } });
  window.addEventListener("cs-auth",()=>setTimeout(()=>{ beat(true); read(true); },1500));
  window.addEventListener("hashchange",()=>{ if(Date.now()-lastBeat>30000) beat(true); });
})();
