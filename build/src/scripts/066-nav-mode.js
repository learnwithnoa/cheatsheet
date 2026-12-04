/* Left menu: full / icons only / hidden (computers only; Noa, Dec 4 2026).
   The square button at the far left of the top bar cycles the three; the choice stays on this device (cs-nav-mode). */
(function(){
  const KEY="cs-nav-mode", MODES=["full","icons","hidden"], root=document.documentElement;
  const get=()=>{ try{ const m=localStorage.getItem(KEY); return MODES.includes(m)?m:"full"; }catch(e){ return "full"; } };
  const LBL={full:"Menu: full. Click to shrink it to icons",icons:"Menu: icons only. Click to hide it",hidden:"Menu: hidden. Click to show it again"};
  const ICO=m=>`<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" shape-rendering="crispEdges"><rect x="1.5" y="3.5" width="17" height="13" fill="none" stroke="currentColor" stroke-width="1.6"/>${m==="hidden"?"":`<rect x="2.3" y="4.3" width="${m==="full"?6.5:2.6}" height="11.4" fill="currentColor"/>`}</svg>`;
  function abbr(t){ t=String(t||"").replace(/[0-9▾▸]/g,"").trim(); if(/^★/.test(t)) return "★"; const w=t.split(/[\s&,]+/).filter(Boolean); return (w.length>1?w[0][0]+w[1][0]:t.slice(0,2)).toUpperCase(); }
  function prep(){ const n=document.querySelector("nav.side"); if(!n) return;
    n.querySelectorAll(".navgroup.mine .navbtn").forEach(b=>{ if(!b.title) b.title=b.textContent.replace(/\s+/g," ").trim(); });
    n.querySelectorAll(".nfg-h").forEach(h=>{ const t=(h.querySelector("span")||h).textContent; h.dataset.ab=abbr(t); if(!h.title) h.title=t.replace(/\s+/g," ").trim(); }); }
  function apply(m){ root.classList.toggle("nav-icons",m==="icons"); root.classList.toggle("nav-hidden",m==="hidden");
    const b=document.getElementById("navModeBtn"); if(b){ b.innerHTML=ICO(m); b.title=LBL[m]; b.setAttribute("aria-label",LBL[m]); b.classList.toggle("on",m!=="full"); }
    if(m==="icons") prep(); }
  function mount(){ const top=document.querySelector("header.top .top-in"); if(!top||document.getElementById("navModeBtn")) return;
    const b=document.createElement("button"); b.type="button"; b.id="navModeBtn"; b.className="nav-mode-btn";
    b.addEventListener("click",()=>{ const m=MODES[(MODES.indexOf(get())+1)%3]; try{ localStorage.setItem(KEY,m); }catch(e){} apply(m); });
    top.insertBefore(b,top.firstChild); apply(get()); }
  apply(get());
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount); else mount();
  /* menu items added later (coaching, club, teacher pages) get their tooltips too */
  setTimeout(()=>{ if(get()==="icons") prep(); },1500);
})();
