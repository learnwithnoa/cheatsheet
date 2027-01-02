/* Welcome tour, the "mix" (Noa, Dec 4 2026): the first pages (welcome, your level, make it yours) stay in the notebook-page window;
   then the tour walks through the real site: the page goes dark except one thing, and a taped note card explains it.
   At the end the window comes back with "You're ready". Steps whose target isn't on screen (e.g. Club for non-members) are skipped. */
(function(){
  const H=document.documentElement, RD=()=>H.classList.contains("rd")&&!H.classList.contains("cs-simple");
  const vis=el=>{ if(!el) return false; const r=el.getBoundingClientRect(); return r.width>4&&r.height>4&&getComputedStyle(el).visibility!=="hidden"; };
  const pick=sels=>{ for(const s of sels){ const el=[...document.querySelectorAll(s)].find(vis); if(el) return el; } return null; };
  const STEPS=[
    {t:["#hdrWord"],k:"My notebook",h:"This is <b>Add a word</b>",p:"Heard a new word in class? Tap here and type it. Just the word is enough: Hibi adds the meaning, how to say it and an example.",tip:"Or double-click any word on Hibi (press and hold on a phone)."},
    {t:['nav.side .navbtn[data-go="words"]','nav.side .navbtn[data-go="notebook"]'],k:"My notebook",h:"Your <b>notebook</b>",p:"Every word you save lives here, with flashcards that bring back the ones you miss. Class notes and weekly summaries too."},
    {t:['nav.side .navbtn[data-go="quiz"]'],k:"Practice",h:"Time to <b>practice</b>",p:"Grammar step by step, word packs, pronunciation, job interviews and short video workshops with Noa. Short rounds count, and your buddy gets treats."},
    {id:"coaching",t:['nav.side .navbtn[data-go="coaching"]'],k:"Your classes",h:"<b>My coaching</b>",p:"Your private classes with Noa: next class, recaps with exercises, guides and progress reports."},
    {id:"sinnervios",t:['nav.side .navbtn[data-go="sinnervios"]'],k:"Your course",h:"<b>Sin Nervios</b>",p:"Your 4-week course: the dates, the Zoom link, the class recordings and recaps, and Noa's notes for you."},
    /* Dec 20 2026: members and non-members get different words (it used to tell members to "try it free") */
    {id:"club",t:['nav.side .navbtn[data-go="club"]'],k:"Your classes",h:"The <b>Club</b>",p:()=>window.__csClub||window.__csTeacher?"This week's live classes, the wall, recordings and the calendar.":"Noa's English Club: live conversation classes on Zoom with other learners. Open it to see this week's classes and how to join."},
    {t:["#clBellWrap","#dmTopBtn"],k:"Messages",h:"Your <b>messages</b>",p:"Notes from Noa and chats with the club show up under the bell."},
    {t:["#rdTama","#buddy"],k:"Study buddy",h:"Your <b>study buddy</b>",p:"It starts as an egg: tap it to hatch it. Feed it treats you earn by studying, dress it up and visit Buddy park, where a map shows where everyone studies from."},
    {t:["#tmBtn","#musicBtn"],k:"Focus",h:"Timer &amp; <b>music</b>",p:"Focus for 25 minutes with lo-fi or rain. Short rounds, real breaks."},
    {t:["#authBtn","#csWrap"],k:"Settings",h:"You &amp; <b>settings</b>",p:"Your photo, theme and pop color, text size, Simple mode and more. Everything follows you to every device."}
  ];
  let on=false, single=false, list=[], i=0, hole=null, card=null, arrow=null, bd=null;
  function clear(){ [hole,card,arrow,bd].forEach(x=>x&&x.remove()); hole=card=arrow=bd=null; }
  function end(toWindow){ on=false; clear(); removeEventListener("resize",place); removeEventListener("scroll",place,true); document.removeEventListener("keydown",keys,true);
    if(single){ single=false; return; }
    markSeen();
    if(toWindow==="last") window.__wl.open(window.__wl.n()-1); else if(toWindow==="first") window.__wl.open(2); else window.__wl.done(); }
  function keys(e){ if(!on) return; if(e.key==="Escape"){ e.preventDefault(); end(); } else if(e.key==="ArrowRight"){ e.preventDefault(); go(1); } else if(e.key==="ArrowLeft"){ e.preventDefault(); go(-1); } }
  function go(d){ if(single) return end(); i+=d; if(i<0) return end("first"); if(i>=list.length) return end("last"); show(); }
  function place(){ if(!on||!card) return; const st=list[i], el=pick(st.t); if(!el){ return; } const r=el.getBoundingClientRect(), pad=6;
    Object.assign(hole.style,{left:(r.left-pad)+"px",top:(r.top-pad)+"px",width:(r.width+pad*2)+"px",height:(r.height+pad*2)+"px"});
    const W=Math.min(340,innerWidth-32), cw=card.offsetWidth||W, ch=card.offsetHeight||220;
    let left=r.left+r.width/2-cw/2, top=r.bottom+34, below=true;
    if(r.left>innerWidth*.55&&r.top>innerHeight*.45){ top=r.top-ch-34; below=false; }        /* the buddy, bottom right: card above it */
    else if(r.right<innerWidth*.3&&innerWidth>900){ left=r.right+34; top=Math.max(80,r.top-30); below=null; } /* left menu: card to the right */
    if(top+ch>innerHeight-12&&below){ top=r.top-ch-34; below=false; }
    left=Math.max(16,Math.min(innerWidth-cw-16,left)); top=Math.max(12,Math.min(innerHeight-ch-12,top));
    card.style.left=left+"px"; card.style.top=top+"px";
    const ax=below===null?r.right+6:r.left+r.width/2, ay=below===null?r.top+r.height/2:(below?r.bottom+6:r.top-34);
    arrow.style.left=(below===null?ax:ax-14)+"px"; arrow.style.top=(below===null?ay-14:ay)+"px"; arrow.dataset.dir=below===null?"left":below?"up":"down"; }
  function show(){ clear(); const st=list[i]; const el=pick(st.t); if(!el){ list.splice(i,1); if(i>=list.length) return end("last"); return show(); }
    try{ el.scrollIntoView({block:"nearest",inline:"nearest"}); }catch(e){}
    bd=document.createElement("div"); bd.className="tw-bd"; bd.addEventListener("click",()=>go(1));
    hole=document.createElement("div"); hole.className="tw-hole";
    arrow=document.createElement("div"); arrow.className="tw-arrow"; arrow.setAttribute("aria-hidden","true");
    const total=list.length, nPages=3;
    card=document.createElement("div"); card.className="tw-card"; card.setAttribute("role","dialog"); card.setAttribute("aria-modal","true"); card.setAttribute("aria-labelledby","twH");
    if(single){ card.innerHTML=`<span class="tw-tape" aria-hidden="true"></span><div class="tw-k"><span>New for you · ${st.k}</span></div>
      <h3 id="twH">${st.h}</h3><p>${typeof st.p==="function"?st.p():st.p}</p>
      <div class="tw-f"><span></span><span class="tw-b"><button type="button" class="go" data-tw="next">Got it</button></span></div>
      <button type="button" class="tw-x" data-tw="skip" aria-label="Close">×</button>`; }
    else card.innerHTML=`<span class="tw-tape" aria-hidden="true"></span><div class="tw-k"><span>Tour · ${st.k}</span><span>${String(nPages+i+1).padStart(2,"0")} / ${String(nPages+total+1).padStart(2,"0")}</span></div>
      <h3 id="twH">${st.h}</h3><p>${typeof st.p==="function"?st.p():st.p}</p>${st.tip?`<p class="tw-tip">✏️ ${st.tip}</p>`:""}
      <div class="tw-f"><span class="tw-dots" aria-hidden="true">${Array.from({length:nPages+total+1},(_,k)=>`<i class="${k<nPages+i?"on":k===nPages+i?"now":""}"></i>`).join("")}</span>
      <span class="tw-b"><button type="button" data-tw="back">← Back</button><button type="button" class="go" data-tw="next">${i===total-1?"Finish →":"Next →"}</button></span></div>
      <button type="button" class="tw-x" data-tw="skip" aria-label="Close the tour">×</button>`;
    card.addEventListener("click",e=>{ const b=e.target.closest("[data-tw]"); if(!b) return; const a=b.dataset.tw; if(a==="next") go(1); else if(a==="back") go(-1); else end(); });
    document.body.append(bd,hole,arrow,card); place(); setTimeout(place,350); setTimeout(()=>{ const n=card&&card.querySelector('[data-tw="next"]'); if(n) n.focus(); },60); }
  function start(at){ if(!window.__wl) return false; if(innerWidth<=900) window.scrollTo(0,0); list=STEPS.filter(st=>pick(st.t)); if(!list.length) return false; i=at<0?list.length-1:(at||0); on=true; window.__wl.hide();
    addEventListener("resize",place); addEventListener("scroll",place,true); document.addEventListener("keydown",keys,true);
    show(); return true; }
  /* hooks from the tour window (016): Next on "Make it yours" starts the walkthrough; Back on "You're ready" goes back into it */
  /* Dec 20 2026 (Noa): when someone gets a NEW section later (My coaching, the Club, Sin Nervios), its menu item lights up once with a short note.
     cs-navseen (this device) = the sections they already know. The first time, everything already there counts as known (except Sin Nervios, which is new for everyone). */
  const SPOT=["coaching","sinnervios","club"], SK="cs-navseen";
  const have=()=>SPOT.filter(id=>{ const st=STEPS.find(x=>x.id===id); return st&&pick(st.t)&&(id!=="club"||window.__csClub); });
  const seen=()=>{ try{ return JSON.parse(localStorage.getItem(SK)||"null"); }catch(e){ return null; } };
  const save=a=>{ try{ localStorage.setItem(SK,JSON.stringify(a)); }catch(e){} };
  function markSeen(){ const s=seen()||[]; have().forEach(id=>{ if(!s.includes(id)) s.push(id); }); save(s); }
  function spot(id){ const st=STEPS.find(x=>x.id===id); if(!st||on||!pick(st.t)) return false; single=true; list=[st]; i=0; on=true;
    addEventListener("resize",place); addEventListener("scroll",place,true); document.addEventListener("keydown",keys,true); show(); return true; }
  window.__csSpot=spot;
  let checks=0; const timer=setInterval(()=>{ if(++checks>40) clearInterval(timer); if(on||!RD()) return;
    let w=null; try{ w=localStorage.getItem("ncs-welcomed"); }catch(e){} if(!w) return;   /* the welcome tour hasn't run yet: it will show them everything */
    if(window.__csViewAsMode||window.__csPreview||document.querySelector("#welcome:not([hidden]),.qa-backdrop,.wn-backdrop,#whatsnew:not([hidden])")) return;
    if(typeof window.__csBusy==="function"&&window.__csBusy()) return;
    let s=seen(); if(!s){ if(checks<3) return; s=have().filter(id=>id!=="sinnervios"); save(s); }
    const id=have().find(x=>!s.includes(x)); if(!id) return; s.push(id); save(s); if(innerWidth<=900) window.scrollTo(0,0); spot(id); },3000);
  window.__csTourCount=()=>STEPS.filter(st=>pick(st.t)).length;
  window.__csTourNext=at=>{ if(!RD()) return false; const step=document.querySelectorAll("#welcome .wl-step")[at]; if(!step||step.dataset.step!=="1b") return false; return start(0); };
  window.__csTourBack=at=>{ if(!RD()) return false; if(at!==window.__wl.n()-1) return false; return start(-1); };
})();
/* while the walkthrough is on: other pop-ups wait, and the window's counter matches the whole tour (pages + walkthrough) */
(function(){
  const prev=window.__csBusy; window.__csBusy=function(){ return !!document.querySelector(".tw-card")||(typeof prev==="function"&&prev()); };
  const H=document.documentElement;
  function fixCount(){ if(!H.classList.contains("rd")||H.classList.contains("cs-simple")) return; const w=document.getElementById("welcome"), c=document.getElementById("wlCount"); if(!w||w.hidden||!c) return;
    const steps=[...w.querySelectorAll(".wl-step")], at=steps.findIndex(s=>!s.hidden), n=window.__csTourCount?window.__csTourCount():7, total=3+n+1;
    const shown=at<=2?at+1:at===steps.length-1?total:null; const txt=shown?String(shown).padStart(2,"0")+" / "+String(total).padStart(2,"0"):c.textContent;
    if(c.textContent!==txt) c.textContent=txt;
    const d=document.getElementById("wlDots"); if(d&&d.children.length!==total) d.innerHTML="<i></i>".repeat(total); if(d&&shown) [...d.children].forEach((x,k)=>{ x.classList.toggle("on",k===shown-1); x.classList.toggle("done",k<shown-1); }); }
  try{ new MutationObserver(fixCount).observe(document.getElementById("welcome")||document.body,{attributes:true,subtree:true,attributeFilter:["hidden"]}); }catch(e){}
})();
