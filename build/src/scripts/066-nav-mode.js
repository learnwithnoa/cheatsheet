/* Left menu: full / icons only / hidden (computers only; Noa, Dec 4 2026).
   The "Menu · « Shrink" strip at the top of the menu cycles the three (in icons mode it's a « square; when hidden, a » tab on the left edge brings it back).
   The choice stays on this device (cs-nav-mode). */
(function(){
  const KEY="cs-nav-mode", MODES=["full","icons","hidden"], root=document.documentElement;
  const get=()=>{ try{ const m=localStorage.getItem(KEY); return MODES.includes(m)?m:"full"; }catch(e){ return "full"; } };
  const LBL={full:"Shrink the menu to icons",icons:"Hide the menu",hidden:"Show the menu"};
  function abbr(t){ t=String(t||"").replace(/[0-9▾▸]/g,"").trim(); if(/^★/.test(t)) return "★"; const w=t.split(/[\s&,]+/).filter(Boolean); return (w.length>1?w[0][0]+w[1][0]:t.slice(0,2)).toUpperCase(); }
  function prep(){ const n=document.querySelector("nav.side"); if(!n) return;
    n.querySelectorAll(".navgroup.mine .navbtn").forEach(b=>{ if(!b.title) b.title=b.textContent.replace(/\s+/g," ").trim(); });
    n.querySelectorAll(".nfg-h").forEach(h=>{ const t=(h.querySelector("span")||h).textContent; h.dataset.ab=abbr(t); if(!h.title) h.title=t.replace(/\s+/g," ").trim(); }); }
  function next(){ const m=MODES[(MODES.indexOf(get())+1)%3]; try{ localStorage.setItem(KEY,m); }catch(e){} apply(m); }
  function apply(m){ root.classList.toggle("nav-icons",m==="icons"); root.classList.toggle("nav-hidden",m==="hidden");
    const s=document.getElementById("navModeBar"); if(s){ s.title=LBL[m]; s.setAttribute("aria-label",LBL[m]); }
    const t=document.getElementById("navModeTab"); if(t){ t.hidden=m!=="hidden"; }
    if(m==="icons") prep(); }
  function mount(){ const n=document.querySelector("nav.side"); if(!n||document.getElementById("navModeBar")) return;
    const s=document.createElement("button"); s.type="button"; s.id="navModeBar"; s.className="nav-mode-bar";
    s.innerHTML='<span class="nmb-l">Menu</span><span class="nmb-r"><b aria-hidden="true">«</b><span>Shrink</span></span>';
    s.addEventListener("click",next); n.insertBefore(s,n.firstChild);
    const t=document.createElement("button"); t.type="button"; t.id="navModeTab"; t.className="nav-mode-tab"; t.title=LBL.hidden; t.setAttribute("aria-label",LBL.hidden); t.innerHTML='<span aria-hidden="true">»</span>'; t.hidden=true;
    t.addEventListener("click",()=>{ try{ localStorage.setItem(KEY,"full"); }catch(e){} apply("full"); }); document.body.appendChild(t);
    apply(get()); }
  apply(get());
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
  setTimeout(()=>{ if(get()==="icons") prep(); },1500);
})();
