/* Nov 26 2026: the Tech Grunge redesign. Since Hibi 3.0 (Dec 3 2026) it's on for everyone (html.rd, set early in 002-theme-early; ?rd=0 = old look for one visit).
   Inside the redesign: themes Light / Night / Sepia / Unicorn (cs-rd-theme on the device; since Dec 22 2026 the pick also goes to the account, ncs-rdt, and every device follows it unless cs-rdt-own=1 there) and a pop color (ncs-pop, synced to the account).
   Styles: build/parts/redesign.css. Home gets the "combo" block (#rdHome) on top of the usual Home cards. */
(function(){
  const root=document.documentElement, RD=root.classList.contains("rd");
  const CARDS=[["dzBox","duels","Duels"],["tStoic","stoic","Stoic"],["homeClub","club","Club"],["todayBox","word","Word"],["awBox","world","World"],["rvBox","review","Review"]];
  const CAT_OF={dzBox:"duels",tStoic:"stoic","club:week":"club",club:"club",homeClub:"club",todayBox:"word",awBox:"world",rvBox:"review",park:"buddy",buddy:"buddy"};
  const POPS=[["yellow","Yellow","#F2D21B","#1A1A1A"],["fuchsia","Fuchsia","#FF3EA5","#1A1A1A"],["lime","Lime","#C6FF00","#1A1A1A"],["blue","Blue","#7D96FF","#1A1A1A"],["orange","Orange","#FF7A2F","#1A1A1A"],["mint","Mint","#5CE0B0","#1A1A1A"]];
  const RDT=[["light","☀","Light"],["night","☾","Night"],["sepia","📖","Sepia"],["unicorn","🦄","Unicorn"]];
  const get=(k,d)=>{ try{ const v=localStorage.getItem(k); if(v==null) return d; try{ const j=JSON.parse(v); return typeof j==="string"?j:v; }catch(e){ return v; } }catch(e){ return d; } };
  const set=(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} };
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const noa=()=>window.__csTeacher===true&&!window.__csPreview&&!window.__csViewAsMode;
  const pop=()=>{ const id=get("ncs-pop","yellow"); return POPS.find(p=>p[0]===id)||POPS[0]; };

  /* Cursors in the redesign (Nov 27 2026): pixel-style, in your pop color; over anything clickable they flip to ink.
     Normal = the computer's own; Big / Paw / Star are redrawn here; Pencil is hidden in the redesign (code kept in comfort.css). */
  function rdCursors(popHex){
    if(!RD) return; const P=popHex||"#F2D21B", K="#1A1A1A";
    const u=(svg,x,y)=>`url("data:image/svg+xml,${encodeURIComponent(svg)}") ${x} ${y}`;
    const arrow=(f,st,w)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${w}" viewBox="0 0 24 24" shape-rendering="crispEdges"><path d="M2 1h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v2h-5v1h1v2h1v2h1v2h-2v1h-2v-2h-1v-2h-1v-2h-1v1h-1v1h-1v1h-2z" fill="${f}" stroke="${st}" stroke-width="1.6" paint-order="stroke"/></svg>`;
    const paw=(f,st)=>`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 17 17" shape-rendering="crispEdges"><g fill="${f}" stroke="${st}" stroke-width=".9" paint-order="stroke"><path d="M5 9h7v1h1v3h-1v1h-2v1h-3v-1h-2v-1h-1v-3h1z"/><rect x="1.5" y="5.5" width="2.5" height="3"/><rect x="5" y="2" width="2.5" height="3.5"/><rect x="9.5" y="2" width="2.5" height="3.5"/><rect x="13" y="5.5" width="2.5" height="3"/></g></svg>`;
    const star=(f,st)=>`<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34"><path d="M17 2C18.6 13 21 15.4 32 17 21 18.6 18.6 21 17 32 15.4 21 13 18.6 2 17 13 15.4 15.4 13 17 2Z" fill="${f}" stroke="${st}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
    const CL=':is(a,button,label,summary,select,[role=button],[data-go],[data-tok],.park-b,.bd-pet,.flashcard,.rdh-art)';
    const rule=(k,n,h,x,y)=>`html.rd.cs-cur-${k},html.rd.cs-cur-${k} *{cursor:${u(n,x,y)},auto!important}html.rd.cs-cur-${k} ${CL},html.rd.cs-cur-${k} ${CL} *{cursor:${u(h,x,y)},pointer!important}`;
    const css=rule("big",arrow(P,K,40),arrow(K,P,40),3,2)+rule("paw",paw(P,K),paw(K,P),8,8)+rule("star",star(P,K),star(K,P),17,17)
      +'html.rd.cs-cur-pencil,html.rd.cs-cur-pencil *{cursor:auto!important}html.rd.cs-cur-pencil '+CL+'{cursor:pointer!important}'
      +'html.rd [class*="cs-cur-"] :is(input[type=text],input[type=search],input:not([type]),textarea,[contenteditable=true]),html.rd[class*="cs-cur-"] :is(input[type=text],input[type=search],input:not([type]),textarea,[contenteditable=true]){cursor:text!important}'
      +'html.rd [data-cscur="pencil"]{display:none!important}';
    let st=document.getElementById("rdCur"); if(!st){ st=document.createElement("style"); st.id="rdCur"; document.head.appendChild(st); } if(st.textContent!==css) st.textContent=css;
  }
  function applyPop(){ const p=pop(); root.style.setProperty("--pop",p[2]); root.style.setProperty("--pop-ink",p[3]); try{ rdCursors(p[2]); }catch(e){}
    /* two extra colors that always go with the pop color (the lime tape, the fuchsia marker, the blue pixels) */
    root.style.setProperty("--hl1",p[0]==="lime"?"#F2D21B":"#C6FF00"); root.style.setProperty("--hl2",p[0]==="fuchsia"?"#7D96FF":"#FF3EA5"); root.style.setProperty("--hl3",p[0]==="blue"?"#5CE0B0":"#4F73FF"); }
  /* no theme picked yet: follow the device (dark mode on the phone/computer → Night), Nov 27 2026 */
  const sysT=()=>window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"night":"light";
  const isGuest=()=>{ if(/[?&]guest=/.test(location.search||"")||window.__csGuest) return true; try{ return !!sessionStorage.getItem("cs-guest"); }catch(e){ return false; } };
  const rdt=()=>{ if(isGuest()){ let g=""; try{ g=sessionStorage.getItem("cs-guest-rdt")||""; }catch(e){} return RDT.some(x=>x[0]===g)?g:"light"; } const t=get("cs-rd-theme",""); return RDT.some(x=>x[0]===t)?t:sysT(); };
  if(RD&&window.matchMedia) try{ matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{ if(get("cs-rd-theme","")) return; root.setAttribute("data-rdt",rdt()); try{ paintBtn(); }catch(e){} }); }catch(e){}
  /* the browser's own top strip (phones) takes the page's paper colour */
  function paintMeta(){ try{ const m=document.querySelector('meta[name="theme-color"]'); if(!m||!RD) return; requestAnimationFrame(()=>{ const c=getComputedStyle(document.body).backgroundColor; if(c&&c!=="rgba(0, 0, 0, 0)") m.setAttribute("content",c); }); }catch(e){} }
  paintMeta(); setTimeout(paintMeta,600);
  /* Dec 22 2026 (Noa): the theme follows the account. setRdt = the person picked a theme; followAcct = another device did.
     Nothing is sent to the account until they pick one, so nobody's devices change by themselves. */
  const ownT=()=>get("cs-rdt-own","")==="1";
  const saveAcct=t=>{ if(!ownT()&&!isGuest()&&!window.__csViewAsMode&&!window.__csPreview) set("ncs-rdt",JSON.stringify(t)); };
  function setRdt(t){ showRdt(t); saveAcct(t); }
  function followAcct(){ if(!RD||ownT()||isGuest()||window.__csViewAsMode||window.__csPreview) return; const t=get("ncs-rdt",""); if(!RDT.some(x=>x[0]===t)||(get("cs-rd-theme","")===t&&root.getAttribute("data-rdt")===t)) return; showRdt(t); try{ if(menu) menu.querySelectorAll("[data-rdt]").forEach(x=>x.setAttribute("aria-checked",String(x.dataset.rdt===t))); lookBox(); }catch(e){} }
  function setOwn(on){ if(on) set("cs-rdt-own","1"); else { try{ localStorage.removeItem("cs-rdt-own"); }catch(e){} if(get("ncs-rdt","")) followAcct(); else saveAcct(rdt()); } }
  window.addEventListener("cs-synced",followAcct);
  function showRdt(t){ if(isGuest()){ try{ sessionStorage.setItem("cs-guest-rdt",t); }catch(e){} } else set("cs-rd-theme",t); root.setAttribute("data-rdt",t); paintMeta(); if(typeof window.csSetTheme==="function") window.csSetTheme(t==="night"?"dark":"light"); paintBtn(); }
  function paintBtn(){ if(!RD) return; const t=RDT.find(x=>x[0]===rdt()); const i=document.getElementById("themeIcon"), x=document.getElementById("themeTxt"); if(i) i.textContent=t[1]; if(x) x.textContent=t[2]; }

  /* ---- the menu: redesign on/off (Noa), theme, pop color ---- */
  let menu=null;
  function closeMenu(){ if(menu){ menu.remove(); menu=null; } }
  function openMenu(anchor){
    closeMenu(); menu=document.createElement("div"); menu.className="rd-menu"; menu.setAttribute("role","dialog"); menu.setAttribute("aria-label","Hibi's look");
    const cur=pop()[0], th=rdt();
    /* Hibi 3.0 (Dec 3 2026): the redesign is on for everyone, so the 🧪 on/off switch is gone */
    menu.innerHTML=(RD?`<h4>Theme</h4><div class="rdm-row" role="radiogroup" aria-label="Theme">${RDT.map(t=>`<button type="button" role="radio" data-rdt="${t[0]}" aria-checked="${t[0]===th}">${t[1]} ${t[2]}</button>`).join("")}</div>
      <h4>Pop color</h4><div class="rdm-row" role="radiogroup" aria-label="Pop color">${POPS.map(p=>`<button type="button" class="sw" role="radio" data-pop="${p[0]}" aria-checked="${p[0]===cur}" aria-label="${p[1]}" title="${p[1]}" style="background:${p[2]}"></button>`).join("")}</div>
      <p>${ownT()?"The theme is only for this device (you can change that in Settings). Your pop color is saved to your account.":"Both are saved to your account, so every device looks the same."}</p>`:`<p>Members don't see this button. Switching only changes this device.</p>`);
    document.body.appendChild(menu);
    const r=anchor.getBoundingClientRect(); menu.style.top=(r.bottom+6)+"px"; menu.style.left=Math.max(8,Math.min(window.innerWidth-268,r.right-260))+"px";
    const f=menu.querySelector('[aria-checked="true"]')||menu.querySelector("button"); if(f) f.focus();
  }
  document.addEventListener("click",e=>{
    const b=e.target.closest&&e.target.closest("[data-rdsw],[data-rdt],[data-pop]");
    if(b&&menu&&menu.contains(b)){
      if(b.dataset.rdsw){ if(RD){ set("cs-rd",""); try{ localStorage.removeItem("cs-rd"); }catch(er){} const prev=get("cs-rd-prev",""); if(prev&&typeof window.csSetTheme==="function") window.csSetTheme(prev); }
        else { set("cs-rd-prev",get("ncs-theme","dark")); set("cs-rd","1"); if(typeof window.csSetTheme==="function") window.csSetTheme(rdt()==="night"?"dark":"light"); }
        location.reload(); return; }
      if(b.dataset.rdt){ setRdt(b.dataset.rdt); menu.querySelectorAll("[data-rdt]").forEach(x=>x.setAttribute("aria-checked",String(x===b))); return; }
      if(b.dataset.pop){ set("ncs-pop",JSON.stringify(b.dataset.pop)); applyPop(); menu.querySelectorAll("[data-pop]").forEach(x=>x.setAttribute("aria-checked",String(x===b))); return; }
    }
    if(menu&&!menu.contains(e.target)&&!e.target.closest("#rdBtn")) closeMenu();
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&menu){ closeMenu(); } });
  window.addEventListener("resize",closeMenu);

  /* the 🧪 button: Noa only */
  const btn=document.getElementById("rdBtn");
  function showBtn(){ if(btn) btn.hidden=true; }   /* Hibi 3.0: no more 🧪 switch */
  if(btn){ btn.addEventListener("click",e=>{ e.stopPropagation(); if(menu){ closeMenu(); return; } openMenu(btn); }); }
  showBtn(); window.addEventListener("cs-auth",()=>setTimeout(showBtn,50)); setTimeout(showBtn,1500); setTimeout(showBtn,4000);

  if(!RD) return;
  applyPop(); root.setAttribute("data-rdt",rdt());
  /* keep Hibi's own theme in step with the redesign theme (night = dark, light/unicorn = light) */
  const want=()=>rdt()==="night"?"dark":"light";
  const sync=()=>{ if(root.getAttribute("data-theme")!==want()&&typeof window.csSetTheme==="function") window.csSetTheme(want()); };
  setTimeout(sync,0); setTimeout(sync,1500);
  /* the normal theme button opens the redesign's look menu instead of the old 5 themes */
  const tb=document.getElementById("themeBtn");
  if(tb){ tb.addEventListener("click",e=>{ e.stopImmediatePropagation(); e.preventDefault(); if(menu){ closeMenu(); return; } openMenu(tb); },true); }
  let fixes=0; new MutationObserver(()=>{ paintBtn(); /* while the redesign is on, its own theme wins (the synced Hibi theme can arrive later and bring back the old navy) */ if(RD&&root.getAttribute("data-theme")!==want()&&fixes<20){ fixes++; setTimeout(sync,0); } }).observe(root,{attributes:true,attributeFilter:["data-theme"]}); paintBtn();
  window.addEventListener("storage",e=>{ if(e.key==="ncs-pop") applyPop(); if(e.key==="ncs-rdt") followAcct(); });
  setInterval(applyPop,5000); /* picks up the synced pop color after sign-in */

  /* ---- Home: the combo ---- */
  const go=id=>{ const b=document.querySelector(`.side [data-go="${id}"]`)||document.querySelector(`[data-go="${id}"]`); if(b) b.click(); };
  const vis=id=>{ const e=document.getElementById(id); return !!e&&!e.hidden; };
  const DOW=["SUN","MON","TUE","WED","THU","FRI","SAT"];
  const dd=d=>DOW[d.getDay()]+" "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0");
  const hm=d=>String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
  function firstName(){
    const v=window.__csHubView; if(v&&v.name) return String(v.name).trim().split(/\s+/)[0];
    const w=document.getElementById("authWho"); const t=w&&w.textContent.trim(); if(t){ const m=t.replace(/^(signed in as|hi,?)\s*/i,"").split(/[\s·,@\n]+/)[0]; if(m&&m.length<20) return m; }
    return "";
  }
  /* Dec 5 2026 (Noa): on his own Home, the ticket shows his real next class: any private class from his calendar
     (t-hubmeta.upcoming, written from Google Calendar by the nightly) or a club class, whichever comes first. */
  let noaUp=null, noaUpAt=0;
  function loadNoaUp(){ const F=window.__csFire; if(!F||!F.uid||!F.uid()||!F.token||Date.now()-noaUpAt<600000) return; noaUpAt=Date.now();
    (async()=>{ try{ const r=await fetch(F.base+"/users/"+F.uid()+"/data/t-hubmeta",{headers:{Authorization:"Bearer "+await F.token()}}); if(!r.ok) return; const j=await r.json();
      const m=JSON.parse((j&&j.fields&&j.fields.json&&j.fields.json.stringValue)||"{}")||{}; noaUp=Array.isArray(m.upcoming)?m.upcoming:[]; }catch(e){} })(); }
  const isNoa=()=>!!window.__csTeacher&&!window.__csPreview&&!window.__csViewAsMode;
  function nextClass(){
    const out=[]; const v=window.__csHubView;
    if(isNoa()){ loadNoaUp(); (noaUp||[]).forEach(u=>{ const d=new Date(u&&u.start); if(isNaN(d)||d.getTime()<Date.now()-45*60000) return; const nm=String(u.name||u.student||"student").trim().split(/\s+/)[0];
      out.push({d,k:"PRIVATE 1:1",what:"CLASS WITH "+nm.toUpperCase(),pre:"CLASS WITH ",who:nm.toUpperCase(),stu:String(u.student||""),zoom:/^https:\/\/[\w.-]*zoom\.us\//.test(u.zoom||"")?u.zoom:"",go:"students"}); }); }
    if(v&&v.next&&!v.past){ const d=new Date(v.next); if(!isNaN(d)&&d.getTime()>Date.now()-60*60000) out.push({d,k:"PRIVATE 1:1 W/ NOA",what:"YOUR CLASS W/ NOA",zoom:v.nextZoom||"",go:"coaching"}); }
    const c=typeof window.__csClubNext==="function"?window.__csClubNext():null;
    if(c&&c.next){ const d=new Date(c.next.start); out.push({d,k:"CLUB · "+(c.next.name||"CLASS"),what:(c.next.title||c.next.name||"Club class"),zoom:c.next.zoom||"",go:"club"}); }
    out.sort((a,b)=>a.d-b.d); return {first:out[0]||null,book:v&&v.book&&!v.next?v.book:""};
  }
  const ICO={
    coaching:'<path d="M2 9l10-5 10 5-10 5z" fill="url(#rdpB)" stroke="currentColor" stroke-width=".6"/><path d="M6 12v5c3 2 9 2 12 0v-5l-6 3z" fill="url(#rdpK)"/>',
    club:'<path d="M2 4h16v10H8l-4 4v-4H2z" fill="url(#rdpG)" stroke="currentColor" stroke-width=".6"/><path d="M12 10h10v8h-2v3l-3-3h-5z" fill="url(#rdpK)"/>',
    words:'<path d="M5 2h13v20H5z" fill="url(#rdpY)" stroke="currentColor" stroke-width=".6"/><path d="M8 6h7v2H8zM8 10h7v2H8z" fill="currentColor"/>',
    quiz:'<circle cx="12" cy="12" r="10" fill="url(#rdpR)" stroke="currentColor" stroke-width=".6"/><circle cx="12" cy="12" r="5" fill="url(#rdpK)"/>',
    sheet:'<path d="M4 2h11l5 5v15H4z" fill="currentColor"/><path d="M7 9h10v2H7zM7 13h10v2H7z" fill="var(--pop)"/>',
    park:'<path d="M10 2h4v2h2v2h2v6h-5v10h-2V12H6V6h2V4h2z" fill="url(#rdpG)" stroke="currentColor" stroke-width=".6"/>'
  };
  const DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><pattern id="rdpK" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill="currentColor"/><rect x="1" y="1" width="1" height="1" fill="currentColor"/></pattern><pattern id="rdpY" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#F2D21B"/><rect width="1" height="1" fill="#1A1A1A"/></pattern><pattern id="rdpB" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#8FB3E8"/><rect width="1" height="1" fill="#2F5FD0"/></pattern><pattern id="rdpG" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#9ED9A8"/><rect width="1" height="1" fill="#3FA65A"/></pattern><pattern id="rdpR" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#F0A493"/><rect width="1" height="1" fill="#D9442B"/></pattern></defs></svg>';
  const STAR='<svg class="rdh-star" viewBox="0 0 100 100" shape-rendering="crispEdges" aria-hidden="true"><defs><pattern id="rdpS" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="1" height="1" fill="currentColor"/><rect x="1" y="1" width="1" height="1" fill="currentColor"/><rect x="1" width="1" height="1" fill="#888"/></pattern></defs><path d="M50 4 56 38 88 14 64 44 98 52 62 58 84 92 52 66 44 98 40 62 8 84 34 54 2 40 38 40 20 10z" fill="url(#rdpS)" stroke="var(--pop)" stroke-width="2.5"/></svg>';
  const BARS='<svg aria-hidden="true" width="54" height="42" viewBox="0 0 28 22" shape-rendering="crispEdges"><path d="M0 0h1v22H0zM2 0h2v22H2zM5 0h1v22H5zM7 0h3v22H7zM11 0h1v22h-1zM13 0h1v22h-1zM15 0h3v22h-3zM19 0h1v22h-1zM21 0h2v22h-2zM24 0h1v22h-1zM26 0h2v22h-2z" fill="currentColor"/></svg>';
  function logLines(){
    const L=[];
    try{ const n=window.__csCoachNews&&window.__csCoachNews.list(); (n||[]).slice(0,2).forEach(x=>L.push({t:x.d?dd(new Date(x.d+"T12:00:00")):"COACHING",x:String(x.t||"").replace(/<[^>]+>/g,""),go:"coaching",isNew:true})); }catch(e){}
    /* Only things that are new or need doing (Noa, Dec 16 2026): word of the day, the club week and Around the world already have their own cards below */
    const rv=document.getElementById("rvList"); if(vis("rvBox")&&rv&&rv.children.length) L.push({t:"NOTEBOOK",x:rv.children.length+" "+(rv.children.length===1?"word":"words")+" to review",scroll:"rvBox"});
    /* Dec 25 2026 (Noa): no news, no Today.log, for everybody ("Words to review" has its own card below) */
    return L.some(l=>l.isNew)?L.slice(0,5):[];
  }
  function note(){
    const tt=document.getElementById("ttText"); if(tt&&tt.textContent.trim()){ const lv=document.getElementById("ttLove"), lt=document.getElementById("ttLoveTxt");
      return {k:"THOUGHT FOR TODAY ✶",x:tt.textContent.trim(),love:lv?{on:lv.getAttribute("aria-pressed")==="true",txt:(lt&&lt.textContent.trim())||"I like this"}:null}; }
    const v=window.__csHubView;
    try{ const n=window.__csCoachNews&&window.__csCoachNews.list(); if(n&&n[0]) return {k:"NOTE FROM NOA ✉",x:String(n[0].t||"").replace(/<[^>]+>/g,""),go:"coaching"}; }catch(e){}
    if(v&&v.recap&&v.recap.summary) return {k:"LATEST CLASS RECAP ✉",x:(String(v.recap.summary).match(/^[\s\S]*?[.!?](?=\s|$)/)||[String(v.recap.summary)])[0],go:"coaching"};
    return null;
  }
  /* The Home star (Nov 27 2026, Noa): click it to switch between 7 designs; the last one is remembered (ncs-rdstar).
     Ink = currentColor (dark in light themes, light at night), accent = the pop color. */
  const STARS=[
    ["starburst",'<polygon points="50,3 57,33 82,12 66,38 97,44 66,52 84,80 58,62 50,97 42,62 16,80 34,52 3,44 34,38 18,12 43,33" fill="url(#rdpX)" stroke="var(--pop)" stroke-width="3.2" stroke-linejoin="miter"/>'],
    ["sparkle",'<path d="M46 6C50 36 56 42 86 50 56 58 50 64 46 94 42 64 36 58 6 50 36 42 42 36 46 6Z" fill="url(#rdpX)" stroke="var(--pop)" stroke-width="3.2"/><path d="M84 6C85 15 87 17 95 18 87 19 85 21 84 30 83 21 81 19 73 18 81 17 83 15 84 6Z" fill="currentColor" stroke="var(--pop)" stroke-width="2"/>'],
    ["sun",'<circle cx="50" cy="50" r="23" fill="url(#rdpD)" stroke="var(--pop)" stroke-width="3.5"/><path d="M50 4v12M50 84v12M4 50h12M84 50h12M17 17l8 8M75 75l8 8M17 83l8-8M75 25l8-8" stroke="currentColor" stroke-width="5"/>'],
    ["planet",'<circle cx="50" cy="50" r="25" fill="url(#rdpL)" stroke="currentColor" stroke-width="2.5"/><ellipse cx="50" cy="52" rx="47" ry="11" fill="none" stroke="var(--pop)" stroke-width="4.5" transform="rotate(-18 50 52)"/><path d="M26 42a25 25 0 0 1 48 0" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="88" cy="14" r="2.6" fill="currentColor"/><circle cx="12" cy="86" r="1.8" fill="currentColor"/>'],
    ["seal",'<circle cx="50" cy="50" r="44" fill="var(--pop)" stroke="currentColor" stroke-width="2.5"/><circle cx="50" cy="50" r="36" fill="none" stroke="var(--pop-ink,#1A1A1A)" stroke-width="1.3" stroke-dasharray="3 3"/><text x="50" y="62" text-anchor="middle" font-size="34" font-family="serif" font-weight="700" fill="var(--pop-ink,#1A1A1A)">日々</text><path id="rdSealArc" d="M15 50a35 35 0 0 1 70 0" fill="none"/><text font-size="7" font-family="monospace" font-weight="700" letter-spacing="2" fill="var(--pop-ink,#1A1A1A)"><textPath href="#rdSealArc" startOffset="50%" text-anchor="middle">DAY · BY · DAY</textPath></text>'],
    ["spiral",'<path d="M50 50a3.5 3.5 0 0 1 7 0a7 7 0 0 1-14 0a10.5 10.5 0 0 1 21 0a14 14 0 0 1-28 0a17.5 17.5 0 0 1 35 0a21 21 0 0 1-42 0a24.5 24.5 0 0 1 49 0a28 28 0 0 1-56 0a31.5 31.5 0 0 1 63 0" fill="none" stroke="currentColor" stroke-width="3.6"/><circle cx="50" cy="50" r="45" fill="none" stroke="var(--pop)" stroke-width="2.6" stroke-dasharray="2 4.5"/>'],
    ["flower",'<g fill="url(#rdpX)" stroke="var(--pop)" stroke-width="2.8"><ellipse cx="50" cy="20" rx="10" ry="17"/><ellipse cx="50" cy="80" rx="10" ry="17"/><ellipse cx="20" cy="50" rx="17" ry="10"/><ellipse cx="80" cy="50" rx="17" ry="10"/><ellipse cx="29" cy="29" rx="9" ry="15" transform="rotate(-45 29 29)"/><ellipse cx="71" cy="71" rx="9" ry="15" transform="rotate(-45 71 71)"/><ellipse cx="71" cy="29" rx="9" ry="15" transform="rotate(45 71 29)"/><ellipse cx="29" cy="71" rx="9" ry="15" transform="rotate(45 29 71)"/></g><circle cx="50" cy="50" r="12" fill="var(--pop)" stroke="currentColor" stroke-width="2.5"/><circle cx="45.5" cy="48" r="1.7" fill="currentColor"/><circle cx="54.5" cy="48" r="1.7" fill="currentColor"/><path d="M45 53q5 4 10 0" fill="none" stroke="currentColor" stroke-width="1.8"/>']];
  const STAR_DEFS='<defs><pattern id="rdpX" width="2" height="2" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="var(--bg)"/><rect width="1" height="1" fill="currentColor"/><rect x="1" y="1" width="1" height="1" fill="currentColor"/></pattern><pattern id="rdpD" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="var(--bg)"/><circle cx="2.5" cy="2.5" r="1.1" fill="currentColor"/></pattern><pattern id="rdpL" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="var(--bg)"/><rect width="1.8" height="5" fill="currentColor"/></pattern></defs>';
  const starIx=()=>{ let k=""; try{ k=(localStorage.getItem("ncs-rdstar")||"").replace(/"/g,""); }catch(e){} const i=STARS.findIndex(x=>x[0]===k); return i<0?0:i; };
  /* Dec 21 2026 (Noa): many people don't know the star changes. Until they click it once (ncs-rdstar is set then), a small
     pencil note with an arrow points at it: "Tap me to change me". Tapping the note changes the star too. */
  const starTried=()=>{ try{ return !!localStorage.getItem("ncs-rdstar"); }catch(e){ return true; } };
  const starHint=()=>starTried()||window.__csViewAsMode?"":`<button type="button" class="rdh-arthint" data-rdarthint="1" aria-label="Change the picture"><span>${matchMedia("(hover:hover)").matches?"Click me to<br>change me!":"Tap me!<br>I change"}</span><svg viewBox="0 0 60 40" aria-hidden="true"><path d="M4 30C18 34 34 30 44 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M36 12 45 12 46 21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  const starSVG=()=>starHint()+`<svg class="rdh-art rdh-blob" viewBox="0 0 100 100" aria-hidden="true" data-rdstar="${STARS[starIx()][0]}">${STAR_DEFS}<g class="rdh-art-g">${STARS[starIx()][1]}</g></svg>`;
  document.addEventListener("click",e=>{ let a=e.target.closest&&e.target.closest("#rdHome .rdh-art");
    if(!a&&e.target.closest&&e.target.closest("#rdHome [data-rdarthint]")) a=document.querySelector("#rdHome .rdh-art");
    if(!a) return; document.querySelectorAll("#rdHome .rdh-arthint").forEach(h=>{ h.classList.add("rd-bye"); setTimeout(()=>h.remove(),260); });
    const n=(starIx()+1)%STARS.length; try{ localStorage.setItem("ncs-rdstar",JSON.stringify(STARS[n][0])); }catch(er){}
    const g=a.querySelector(".rdh-art-g"); if(g){ g.innerHTML=STARS[n][1]; g.classList.remove("rd-swap"); void g.getBoundingClientRect(); g.classList.add("rd-swap"); } a.dataset.rdstar=STARS[n][0]; });
  let lastHTML="";
  function paint(){
    const view=document.getElementById("v-notes"); if(!view) return;
    let box=document.getElementById("rdHome"); if(!box){ box=document.createElement("div"); box.id="rdHome"; const h=view.querySelector("h1"); view.insertBefore(box,h?h.nextSibling:view.firstChild);
      const arr=document.getElementById("hmArrange"); if(arr){ const w=document.createElement("div"); w.className="rd-arr"; box.after(w); w.appendChild(arr); } }
    const now=new Date(), nm=firstName(), N=nextClass(), lines=logLines(), nt=note();
    const role=window.__csHubView?"PRIVATE 1:1":(vis("navClub")&&!document.getElementById("navClub").classList.contains("locked"))?"CLUB":"STUDENT";   /* the 🔒 Club button shows for everyone: only real members / trials are CLUB (Dec 3 2026) */
    const st=[["coaching","My coaching",vis("navCoaching")],["club","Club",vis("navClub")],["words","My notebook",1],["quiz","Practice",1],["sheet","Grammar ref.",1],["park","Buddy park",1]].filter(x=>x[2]);
    let ticket="";
    if(N.first){ const f=N.first, today=f.d.toDateString()===now.toDateString(), live=Date.now()>=f.d.getTime()-10*60000;
      ticket=`<section class="rdh-ticket${live?" rdh-live":""}" aria-label="${live?"Live now: your class":"Next class"}"><span class="rdh-tape" aria-hidden="true"></span>${live?'<span class="rdh-onair" aria-hidden="true"><i></i>ON AIR</span>':""}<div class="rdh-tk"><span class="rdh-k"><span>001 / ${live?"LIVE NOW":"NEXT CLASS"}${today&&!live?" · TODAY":""}</span><span>${esc(f.k)}</span></span><span class="rdh-when">${DOW[f.d.getDay()]} ${hm(f.d)}</span><span class="rdh-k"><span>${f.stu?`${esc(f.pre)}<a class="rdh-stu" href="private-students.html#s/${encodeURIComponent(f.stu)}" title="Open ${esc(f.who)}'s page in Private students">${esc(f.who)}</a>`:esc(f.what)}</span></span></div>${f.zoom?`<a class="rdh-join" href="${esc(f.zoom)}" target="_blank" rel="noopener">${BARS}<span>JOIN→</span></a>`:`<button type="button" class="rdh-join" data-rdgo="${f.go}" style="all:unset;cursor:pointer;width:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px">${BARS}<span style="font:700 13px var(--mono);border:1px solid currentColor;padding:7px 10px">OPEN→</span></button>`}</section>`; }
    /* Nov 27 2026 (Noa): nobody gets an empty ticket. Past students: come back; Hibi only (no club, no classes): try the club; anyone else with nothing scheduled: words to review */
    const tk=(k1,k2,when,sub,btn,attrs)=>`<section class="rdh-ticket"><span class="rdh-tape" aria-hidden="true"></span><div class="rdh-tk"><span class="rdh-k"><span>${k1}</span><span>${k2}</span></span><span class="rdh-when small">${when}</span><span class="rdh-k"><span>${sub}</span></span></div><button type="button" class="rdh-join" ${attrs} style="all:unset;cursor:pointer;width:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px">${BARS}<span style="font:700 13px var(--mono);border:1px solid currentColor;padding:7px 10px">${btn}</span></button></section>`;
    const hv=window.__csHubView, rvN=((document.getElementById("rvList")||{}).children||[]).length;
    if(!N.first&&!N.book){
      if(hv&&hv.past) ticket=tk("001 / MISS YOUR CLASSES?","W/ NOA","WANT TO COME BACK?","WRITE TO NOA, ANY TIME","WRITE→",'data-joindm="back"');
      else if(!hv&&(document.getElementById("navClub")||{classList:{contains:()=>true}}).classList.contains("locked")&&window.__csClubKnown) ticket=tk("001 / NOA'S ENGLISH CLUB","FREE TRIAL","TRY THE CLUB FREE","2 WEEKS OF LIVE CLASSES","TRY→",'data-rdgo="club"');
      else if(rvN) ticket=tk("001 / TODAY","MY NOTEBOOK",rvN+" "+(rvN===1?"WORD":"WORDS")+" TO REVIEW","A FEW MINUTES IS ENOUGH","REVIEW→",'data-rdscroll="rvBox"');
    }
    else if(N.book&&!N.first){ ticket=`<section class="rdh-ticket" aria-label="Book a class"><span class="rdh-tape" aria-hidden="true"></span><div class="rdh-tk"><span class="rdh-k"><span>001 / NEXT CLASS</span><span>W/ NOA</span></span><span class="rdh-when small">BOOK YOUR NEXT CLASS</span><span class="rdh-k"><span>WHENEVER IT SUITS YOU</span></span></div><a class="rdh-join" href="${esc(N.book)}" target="_blank" rel="noopener">${BARS}<span>BOOK→</span></a></section>`; }
    const dots=`<div class="rdh-dots" role="radiogroup" aria-label="Pop color"><span>POP COLOR</span>${POPS.map(p=>`<button type="button" class="rdh-dot" role="radio" data-rdpop="${p[0]}" aria-checked="${p[0]===pop()[0]}" aria-label="${p[1]}" title="${p[1]}" style="background:${p[2]}"></button>`).join("")}</div>`;
    const html=`${DEFS}${starSVG()}
      <div class="rdh-top"><p class="rdh-blurb">Hibi — not just an app, but a daily habit. English you actually use: words you saved, classes you took, mistakes you made on purpose.</p></div>
      <div><div class="rdh-meta"><b>${role}</b><span class="rdh-city">--${esc(rdCity())}--</span><span class="rdh-wx" hidden></span><span>${dd(now)}</span></div>
      <div class="rdh-title"><span class="rdh-hl">HIBI</span><small>日々</small></div>${nm?`<div class="rdh-name" aria-label="${esc(nm)}">${[...nm.toUpperCase()].slice(0,10).map(c=>`<span aria-hidden="true">${esc(c)}</span>`).join("")}</div>`:""}</div>
      <div class="rdh-row"><div class="rdh-tkw">${ticket}${dots}</div><div class="rdh-side"><!-- Dec 16 2026 (Noa): translator box on phones only (CSS hides it on computers, where Thought for today fills the space) --><form class="rdh-tr" data-rdtr="1" role="search"><span class="p" aria-hidden="true">&gt;</span><label class="sr" for="rdTrIn">Translator</label><input type="text" id="rdTrIn" placeholder="translate a word or phrase_" autocomplete="off"><button type="submit" aria-label="Translate">Translate ↵</button></form>
      ${nt?`<div class="rdh-note"><span class="rdh-tape" aria-hidden="true"></span><b>${esc(nt.k)}</b><span>${esc(nt.x.length>160?nt.x.slice(0,158)+"…":nt.x)}</span>${nt.love?`<button type="button" class="rdh-love" data-rdlove="1" aria-pressed="${nt.love.on}"><span aria-hidden="true">💛</span> ${esc(nt.love.txt)}</button>`:nt.go?`<button type="button" class="rdh-love" data-rdgo="${nt.go}">OPEN →</button>`:""}</div>`:""}</div></div>
      <div class="rdh-stw"><div class="rdh-lab"><span>Stamps ··· where to?</span><span>002—00${st.length+1}</span></div>
      <div class="rdh-stamps">${st.map((x,i)=>`<button type="button" class="rdh-st${x[0]==="sheet"?" dark":""}" data-rd${x[0]==="sheet"?"sheet":"go"}="${x[0]}"${x[0]==="sheet"?' aria-haspopup="dialog"':""}><svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">${ICO[x[0]]}</svg><span><i>${String(i+2).padStart(3,"0")}</i><b>${x[1]}${x[0]==="sheet"?'<em class="rdh-st-more" aria-hidden="true"> ▾</em>':""}</b></span></button>`).join("")}</div></div>
      ${lines.length?`<div class="rdh-bot"><div class="rdh-logw"><div class="rdh-lab"><span>Today.log</span><span>${dd(now)} ▮</span></div><div class="rdh-log">${lines.map(l=>`<button type="button" data-rd${l.go?"go":"scroll"}="${l.go||l.scroll}"><span class="t"><i class="rd-catsq" data-cat="${esc(CAT_OF[l.scroll||l.go]||"")}" aria-hidden="true"></i>${esc(l.t)}</span><span class="x">${esc(l.x)}</span>${l.isNew?'<span class="new">NEW</span>':'<span class="ar" aria-hidden="true">→</span>'}</button>`).join("")}</div></div></div>`:""}`;
    if(!document.getElementById("rdMore")){ const m=document.createElement("div"); m.id="rdMore"; m.className="rdh-lab rd-more"; m.innerHTML="<span>More for today</span><span class=\"rd-more-l\"></span>"; const a=box.nextElementSibling&&box.nextElementSibling.classList.contains("rd-arr")?box.nextElementSibling:box; a.after(m); }
    moreCards();
    if(html===lastHTML) return; const keep=document.activeElement&&document.activeElement.id==="rdTrIn"; if(keep) return; lastHTML=html; box.innerHTML=html; { const st=box.querySelector(".rdh-art"), r=window.__rdStarRot?window.__rdStarRot():0; if(st&&Math.abs(r)>.05) st.style.transform=`rotate(${r.toFixed(2)}deg)`; }
  }
  /* Nov 27 2026 (Noa): the cards under "More for today" each have one color that means something, the same color as their
     square in TODAY.LOG; the label lists the cards that are really there, in their order; Words to review starts folded. */
  function moreCards(){
    const vis=CARDS.map(c=>[document.getElementById(c[0]),c]).filter(([el])=>el&&!el.hidden&&el.getClientRects().length);
    vis.forEach(([el,c])=>{ if(el.dataset.rdcat!==c[1]) el.dataset.rdcat=c[1]; });
    vis.sort((a,b)=>a[0].getBoundingClientRect().top-b[0].getBoundingClientRect().top);
    const l=document.querySelector("#rdMore .rd-more-l"); if(l){ const h=vis.map(([,c])=>`<span><i class="rd-catsq" data-cat="${c[1]}" aria-hidden="true"></i>${c[2]}</span>`).join(" · "); if(l.innerHTML!==h) l.innerHTML=h; }
    /* every card: the same header strip with a fold/unfold button in the same spot (Nov 27 2026, Noa). Remembered per kind (ncs-rdfold);
       Words to review starts folded. */
    let st={}; try{ st=JSON.parse(localStorage.getItem("ncs-rdfold")||"{}")||{}; }catch(e){}
    vis.forEach(([el,c])=>{ if(el.querySelector(":scope > .rd-cbar")) return;
      const own=c[1]==="club"&&el.querySelector(".hc-h b"); const nm=own?own.firstChild.textContent.replace(/^[^A-Za-z]+/,"").trim():{duels:"Your duels",stoic:"Daily Stoic",club:"This week in the club",word:"Word of the day",world:"Around the world today",review:"Words to review"}[c[1]]||c[2];
      const bar=document.createElement("button"); bar.type="button"; bar.className="rd-cbar"; bar.innerHTML=`<i class="rd-catsq" data-cat="${c[1]}" aria-hidden="true"></i><span class="rd-cbar-t">${nm}</span><span class="rd-cbar-n"></span><span class="rd-cbar-x" aria-hidden="true"></span>`;
      const cs=getComputedStyle(el); el.style.setProperty("--cpad",cs.paddingLeft); el.style.setProperty("--cpadt",cs.paddingTop);
      el.prepend(bar); const fold=(c[1] in st)?!!st[c[1]]:c[1]==="review"; el.classList.toggle("rd-fold",fold); bar.setAttribute("aria-expanded",String(!fold));
      bar.addEventListener("click",()=>{ const f=!el.classList.contains("rd-fold"); el.classList.toggle("rd-fold",f); bar.setAttribute("aria-expanded",String(!f)); let s2={}; try{ s2=JSON.parse(localStorage.getItem("ncs-rdfold")||"{}")||{}; }catch(e){} s2[c[1]]=f?1:0; try{ localStorage.setItem("ncs-rdfold",JSON.stringify(s2)); }catch(e){} });
      new MutationObserver(()=>bar.setAttribute("aria-expanded",String(!el.classList.contains("rd-fold")))).observe(el,{attributes:true,attributeFilter:["class"]}); });
    const rv=document.getElementById("rvBox");
    if(rv){ const n=(document.getElementById("rvList")||{children:[]}).children.length, b=rv.querySelector(":scope > .rd-cbar .rd-cbar-n"); if(b){ const t=n?String(n):""; if(b.textContent!==t) b.textContent=t; } }   /* only write when it changed: writing it every time re-triggered the watcher above and froze the page (Nov 27 2026) */
  }
  if(RD){ setInterval(()=>{ if(document.getElementById("rdMore")) moreCards(); },1500);
    /* a card that redraws itself (e.g. Around the world → Yesterday) loses its strip: put it back in the same frame, so nothing jumps */
    let mq=0; const mo=new MutationObserver(()=>{ if(mq||root.classList.contains("hm-wait")) return;   /* while Home opens the cards are still hidden: once at the end is enough */ mq=1; queueMicrotask(()=>{ mq=0; if(document.getElementById("rdMore")) moreCards(); }); });
    const watch=()=>{ const v=document.getElementById("v-notes"); if(v){ mo.observe(v,{childList:true,subtree:true}); } else setTimeout(watch,500); }; watch(); }
  /* the card you jump to lights up for a moment so you can see where you landed */
  /* pocket pet shell color (Settings in the buddy's home), synced like the pop color */
  const TAMA={pink:"#FF6FB5",lime:"#B8E62E",yellow:"#F2D21B",orange:"#FF8A3D",mint:"#5CE0B0",purple:"#A98BFF",black:"#2A2A2E",white:"#F2F0E8"};
  function applyTama(){ let k=""; try{ k=(localStorage.getItem("ncs-tama")||"").replace(/"/g,""); }catch(e){} if(TAMA[k]) root.style.setProperty("--tama",TAMA[k]); else root.style.removeProperty("--tama"); root.toggleAttribute("data-tama-dark",k==="black"); let c=""; try{ c=localStorage.getItem("ncs-tama-clear")||""; }catch(e){} root.toggleAttribute("data-tama-clear",/1/.test(c)); let cc=""; try{ cc=localStorage.getItem("ncs-tama-color")||""; }catch(e){} root.toggleAttribute("data-tama-color",/1/.test(cc)); }
  applyTama(); setTimeout(applyTama,2500); window.addEventListener("storage",e=>{ if(e.key==="ncs-tama"||e.key==="ncs-tama-clear"||e.key==="ncs-tama-color") applyTama(); });
  /* Dec 21 2026 (Noa): Colour screen = the buddy in its real colours on a backlit pixel screen (ncs-tama-color) */
  document.addEventListener("change",e=>{ const t=e.target; if(!t||!t.matches||!t.matches("[data-tamacolor]")) return; try{ localStorage.setItem("ncs-tama-color",JSON.stringify(t.checked?"1":"")); }catch(er){} applyTama(); });
  document.addEventListener("change",e=>{ const t=e.target; if(!t||!t.matches||!t.matches("[data-tamaclear]")) return; try{ localStorage.setItem("ncs-tama-clear",JSON.stringify(t.checked?"1":"")); }catch(er){} applyTama(); });
  document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("[data-tamac]"); if(!b) return; try{ localStorage.setItem("ncs-tama",JSON.stringify(b.dataset.tamac)); }catch(er){} applyTama(); b.parentElement.querySelectorAll("[data-tamac]").forEach(x=>x.setAttribute("aria-pressed",String(x===b))); });
  function glow(el){ el.classList.remove("rd-glow"); void el.offsetWidth; el.classList.add("rd-glow"); setTimeout(()=>el.classList.remove("rd-glow"),2200); }
  document.addEventListener("click",e=>{
    const t=e.target.closest&&e.target.closest("#rdHome [data-rdgo],#rdHome [data-rdscroll],#rdHome [data-rdsheet],#rdHome [data-rdlove],#rdHome [data-rdpop]"); if(!t) return; e.preventDefault();
    if(t.dataset.rdlove){ const lv=document.getElementById("ttLove"); if(lv){ lv.click(); setTimeout(tick,60); } return; }
    if(t.dataset.rdpop){ set("ncs-pop",JSON.stringify(t.dataset.rdpop)); applyPop(); lastHTML=""; tick(); return; }
    if(t.dataset.rdgo==="students"){ location.href="private-students.html"; return; }
    if(t.dataset.rdgo==="buddy"){ if(window.csBuddy&&window.csBuddy.open) window.csBuddy.open(); else go("park"); return; }
    if(t.dataset.rdgo==="club:week"){ go("club"); setTimeout(()=>{ if(window.__clubTab) window.__clubTab("week"); setTimeout(()=>{ const v=document.getElementById("v-club"); const el=v&&([...v.querySelectorAll(".cl-next,.cl-sec,h2")].find(x=>x.offsetParent)); if(el){ el.scrollIntoView({behavior:"smooth",block:"start"}); glow(el); } },200); },150); return; }
    if(t.dataset.rdgo){ go(t.dataset.rdgo); return; }
    if(t.dataset.rdscroll){ const el=document.getElementById(t.dataset.rdscroll); if(el){ el.classList.remove("rd-fold"); el.scrollIntoView({behavior:"smooth",block:"start"}); glow(el); /* parts above can change height while scrolling: land again on the card */ [500,900].forEach(ms=>setTimeout(()=>{ const t=el.getBoundingClientRect().top; if(Math.abs(t-96)>16) scrollBy({top:t-96,behavior:"smooth"}); },ms)); } return; }
    if(t.dataset.rdsheet){ openTopics(t); }
  });
  document.addEventListener("submit",e=>{
    const f=e.target.closest&&e.target.closest("[data-rdtr]"); if(!f) return; e.preventDefault();
    const q=(document.getElementById("rdTrIn")||{}).value||""; if(openTranslator(q)) return; go("translate");
    setTimeout(()=>{ const i=document.getElementById("trIn"), b=document.getElementById("trBtn"); if(i){ i.value=q; i.dispatchEvent(new Event("input",{bubbles:true})); if(q.trim()&&b) b.click(); i.focus(); } },120);
  });
  /* phones: the menu row's folders (Essentials, Grammar notes…) open as a drop-down under the row, not sideways (Noa, Dec 1 2026) */
  const PHONE=matchMedia("(max-width:900px)");
  function navDropClose(){ const d=document.getElementById("rdNavDrop"); if(d) d.remove(); document.querySelectorAll("nav.side .navgroup.nfg > h4[aria-expanded]").forEach(h=>h.setAttribute("aria-expanded","false")); }
  document.addEventListener("click",e=>{
    if(!document.documentElement.classList.contains("rd")||!PHONE.matches) return;
    const h=e.target.closest&&e.target.closest("nav.side .navgroup.nfg > h4");
    if(!h){ if(!e.target.closest||!e.target.closest("#rdNavDrop")) navDropClose(); return; }
    e.preventDefault(); e.stopImmediatePropagation();
    const was=h.getAttribute("aria-expanded")==="true"; navDropClose(); if(was) return;
    const g=h.parentElement, items=[...g.querySelectorAll(".navbtn[data-go]")]; if(!items.length) return;
    const nav=document.querySelector("nav.side"), r=nav.getBoundingClientRect();
    const d=document.createElement("div"); d.id="rdNavDrop"; d.className="rd-navdrop"; d.setAttribute("role","menu"); d.style.top=Math.round(r.bottom+4)+"px";
    d.innerHTML='<div class="rd-nd-h">/ '+esc(h.textContent.replace(/[\d\s▾▸▼►›»]+$/,"").trim())+'</div>'+items.map((b,i)=>{ const lv=b.querySelector(".lvl,[class*='lvl']"), name=[...b.childNodes].filter(n=>n!==lv).map(n=>n.textContent).join("").trim();
      return '<button type="button" role="menuitem" data-ndi="'+i+'"'+(b.getAttribute("aria-current")==="true"?' aria-current="true"':'')+'><span>'+esc(name)+'</span>'+(lv?'<small>'+esc(lv.textContent.trim())+'</small>':'')+'</button>'; }).join("");
    d.addEventListener("click",ev=>{ const it=ev.target.closest("[data-ndi]"); if(!it) return; navDropClose(); items[+it.dataset.ndi].click(); });
    document.body.appendChild(d); h.setAttribute("aria-expanded","true");
    const f=d.querySelector("[aria-current]")||d.querySelector("button"); if(f) f.focus({preventScroll:true});
  },true);
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&document.getElementById("rdNavDrop")) navDropClose(); });
  addEventListener("scroll",()=>{ if(document.getElementById("rdNavDrop")) navDropClose(); },{passive:true});
  /* "Grammar notes" stamp: a sheet with every topic from the side menu, grouped */
  function openTopics(from){
    let sh=document.getElementById("rdTopics"); if(sh) sh.remove();
    const groups=[...document.querySelectorAll(".side .navgroup")].filter(g=>!g.classList.contains("mine")&&g.querySelector("[data-go]"));
    sh=document.createElement("div"); sh.id="rdTopics"; sh.className="rd-topics"; sh.setAttribute("role","dialog"); sh.setAttribute("aria-modal","true"); sh.setAttribute("aria-label","Grammar notes and topics");
    sh.innerHTML=`<div class="rdt-in"><div class="rdt-head"><div><div class="rdh-k"><span>GRAMMAR NOTES · EVERY TOPIC</span></div><div class="rdt-title">Grammar <span class="rdh-hl">notes</span></div><p>Short explanations with examples. Pick a topic.</p></div><button type="button" class="rdt-x" aria-label="Close">✕</button></div>
      ${groups.map((g,gi)=>{ const h=g.querySelector("h4"); const name=h?h.textContent.replace(/\d+\s*[▸▾▼▶]?\s*$/,"").replace(/^[\/\s★⭐]+/,"").trim():"Topics";
        const bs=[...g.querySelectorAll("[data-go]")].filter(b=>!b.hidden);
        return `<section><div class="rdh-lab"><span>${String(gi+1).padStart(2,"0")} / ${esc(name)}</span><span>${bs.length}</span></div><div class="rdt-grid">${bs.map(b=>`${(()=>{ const t=b.textContent.replace(/\s+/g," ").trim(); const m=t.match(/^(.*?)\s*((?:A1|A2|B1|B2|C1|C2)(?:[–-](?:A1|A2|B1|B2|C1|C2))?)$/); return `<button type="button" data-rdtopic="${esc(b.dataset.go)}"><span>${esc(m?m[1]:t)}</span>${m?`<i>${esc(m[2])}</i>`:""}</button>`; })()}`).join("")}</div></section>`; }).join("")}</div>`;
    document.body.appendChild(sh); document.documentElement.classList.add("rd-lock");
    const list=sh.querySelector(".rdt-in").innerHTML; let lent=null;
    const close=()=>{ if(lent) lent(); sh.remove(); document.documentElement.classList.remove("rd-lock"); if(from) from.focus(); };
    sh.addEventListener("click",e=>{ if(e.target===sh||e.target.closest(".rdt-x")) { close(); return; }
      if(e.target.closest("[data-rdtback]")){ if(lent) lent(); lent=null; sh.querySelector(".rdt-in").innerHTML=list; sh.scrollTop=0; const t=sh.querySelector(".rdt-x"); if(t) t.focus(); return; }
      const full=e.target.closest("[data-rdtfull]"); if(full){ const id=full.dataset.rdtfull; close(); go(id); return; }
      const b=e.target.closest("[data-rdtopic]"); if(b){ const id=b.dataset.rdtopic; lent=readIn(sh,id,b.querySelector("span")?b.querySelector("span").textContent:id,true); if(!lent){ close(); go(id); } } });
    sh.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
    const f=sh.querySelector(".rdt-x"); if(f) f.focus();
  }
  /* Nov 27 2026 (Noa): a topic (or the Translator) opens right inside the pop-up. The page itself is borrowed:
     moved into the pop-up while it's open, then put back exactly where it was. "Full page ↗" goes to the real page. */
  function readIn(sh,id,title,back){
    const v=document.getElementById("v-"+id); if(!v) return null;
    const home=document.createComment("rd-borrowed"), wasHidden=v.hidden; v.parentNode.insertBefore(home,v);
    const box=sh.querySelector(".rdt-in");
    box.innerHTML=`<div class="rdt-head rdt-rhead">${back?`<button type="button" class="rdt-back" data-rdtback>← All topics</button>`:"<span></span>"}<span class="rdt-rt">${esc(title)}</span><span class="rdt-acts"><button type="button" class="rdt-full" data-rdtfull="${esc(id)}">Full page ↗</button><button type="button" class="rdt-x" aria-label="Close">✕</button></span></div><div class="rdt-read"></div>`;
    v.hidden=false; v.classList.add("rd-lent"); box.querySelector(".rdt-read").appendChild(v); sh.scrollTop=0;
    const bk=box.querySelector("[data-rdtback]")||box.querySelector(".rdt-x"); if(bk) bk.focus();
    return ()=>{ v.classList.remove("rd-lent"); v.hidden=wasHidden; if(home.parentNode){ home.parentNode.insertBefore(v,home); home.remove(); } };
  }
  function openTranslator(q){
    let sh=document.getElementById("rdTopics"); if(sh) sh.remove();
    sh=document.createElement("div"); sh.id="rdTopics"; sh.className="rd-topics"; sh.setAttribute("role","dialog"); sh.setAttribute("aria-modal","true"); sh.setAttribute("aria-label","Translator");
    sh.innerHTML='<div class="rdt-in"></div>'; document.body.appendChild(sh); document.documentElement.classList.add("rd-lock");
    const lent=readIn(sh,"translate","Translator",false); if(!lent){ sh.remove(); document.documentElement.classList.remove("rd-lock"); return false; }
    const close=nf=>{ lent(); sh.remove(); document.documentElement.classList.remove("rd-lock"); const i=document.getElementById("rdTrIn"); if(i&&!nf) i.focus(); };
    sh.addEventListener("click",e=>{ if(e.target===sh||e.target.closest(".rdt-x")){ close(); return; }
      /* + Save to My notebook: the Save a word form opens, so this window steps aside (it was hiding the form, Noa Dec 1 2026) */
      if(e.target.closest("#trSave")){ close(true); return; } const full=e.target.closest("[data-rdtfull]"); if(full){ const tq=(document.getElementById("trIn")||{}).value||""; close(); go("translate"); setTimeout(()=>{ const i=document.getElementById("trIn"); if(i&&tq&&!i.value) i.value=tq; },150); } });
    sh.addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
    setTimeout(()=>{ const i=document.getElementById("trIn"), b=document.getElementById("trBtn"); if(i){ i.value=q; i.dispatchEvent(new Event("input",{bubbles:true})); if(q.trim()&&b) b.click(); i.focus(); } },60);
    return true;
  }

  /* the floating study buddy lives in a little pocket-pet device (pet / feed / settings) */
  function tama(){
    const root=document.getElementById("buddy"), pet=document.getElementById("bdPet"); if(!root||!pet) return false;
    if(document.getElementById("rdTama")) return true;
    const w=document.createElement("div"); w.id="rdTama"; w.className="rd-tama";
    w.innerHTML='<div class="rdtm-scr"></div><div class="rdtm-btns"><button type="button" data-tm="pet" aria-label="Pet your buddy">PET</button><button type="button" data-tm="feed" aria-label="Feed your buddy">FEED</button><button type="button" data-tm="set" aria-label="Buddy settings">⚙</button></div>';
    pet.parentNode.insertBefore(w,pet); w.querySelector(".rdtm-scr").appendChild(pet);
    w.addEventListener("click",e=>{ const b=e.target.closest("[data-tm]"); if(!b||!window.csBuddy) return; e.stopPropagation();
      if(b.dataset.tm==="pet"){ if(window.csBuddy.pet) window.csBuddy.pet(); else pet.click(); }
      else if(b.dataset.tm==="feed"){ if(window.csBuddy.feed) window.csBuddy.feed(); }
      else if(window.csBuddy.open) window.csBuddy.open(); });
    return true;
  }
  /* the Home star follows the mouse (Nov 27 2026, Noa): while the mouse is over it, it turns with the mouse around its middle,
     clockwise or counterclockwise. The "over it" area is a fixed circle, so the turning star never slips away from the mouse. */
  (function(){ if(!matchMedia("(hover:hover)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let rot=0, want=0, last=null, raf=0, hot=false; window.__rdStarRot=()=>rot;
    const star=()=>document.querySelector("#rdHome .rdh-art");
    const tick=()=>{ raf=0; const a=star(); if(!a) return; if(!hot) want*=0.96; rot+=(want-rot)*0.18; a.style.transform=`rotate(${rot.toFixed(2)}deg)`; a.classList.toggle("rd-hot",hot);
      if(Math.abs(want-rot)>.05||(!hot&&Math.abs(want)>.05)) raf=requestAnimationFrame(tick); else if(!hot){ rot=want=0; a.style.transform=""; } };
    const go=()=>{ if(!raf) raf=requestAnimationFrame(tick); };
    document.addEventListener("mousemove",e=>{ const a=star(); if(!a||!a.getClientRects().length){ hot=false; return; }
      const prev=a.style.transform; a.style.transform=""; const r=a.getBoundingClientRect(); a.style.transform=prev;
      const cx=r.left+r.width/2, cy=r.top+r.height/2, dx=e.clientX-cx, dy=e.clientY-cy, inside=Math.hypot(dx,dy)<r.width*0.46;
      if(!inside){ if(hot){ hot=false; last=null; go(); } return; }
      const ang=Math.atan2(dy,dx)*180/Math.PI; if(!hot){ hot=true; last=ang; want=rot; return; }
      let d=ang-last; if(d>180) d-=360; if(d<-180) d+=360; last=ang; if(Math.hypot(dx,dy)>12) want+=d; go(); },{passive:true});
  })();
  /* Dec 10 2026 (sweep): on phones the pocket pet fades while the page scrolls, so the text under it can be read */
  /* Dec 20 2026 (Noa: "it stutters to the side"): the class goes on the buddy only (not <html>, which restyled the whole page mid-scroll), added once per scroll */
  /* Dec 20 2026: on phones the buddy steps aside while you type in a field (it used to cover forms) */
  (function(){ const R=document.documentElement, typing=e=>e&&e.matches&&e.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]),textarea,select,[contenteditable="true"]')&&!e.closest("#buddy");
    addEventListener("focusin",e=>{ if(innerWidth<=600&&typing(e.target)) R.classList.add("bd-typing"); });
    addEventListener("focusout",()=>{ setTimeout(()=>{ if(!typing(document.activeElement)) R.classList.remove("bd-typing"); },120); }); })();
  (function(){ let t=0, on=false; addEventListener("scroll",()=>{ if(innerWidth>600) return; const b=document.getElementById("buddy"); if(!b) return; if(!on){ on=true; b.classList.add("bd-scrl"); } clearTimeout(t); t=setTimeout(()=>{ on=false; b.classList.remove("bd-scrl"); },700); },{passive:true}); })();
  (function waitTama(n){ if(tama()){ peek(); return; } if(n>60) return; setTimeout(()=>waitTama(n+1),500); })(0);
  /* Nov 27 2026 (Noa): on narrower windows the pocket pet hides behind the screen edge and only peeks out.
     Hover (or tap) slides it out; a click while it's out keeps it there until you click somewhere else. */
  function peek(){
    const root=document.getElementById("buddy"), w=document.getElementById("rdTama"); if(!root||!w) return;
    const narrow=()=>innerWidth<1500&&innerWidth>900;   /* phones: always fully visible, like before (Noa, Dec 3 2026) */
    const left=()=>root.classList.contains("at-ml")||root.classList.contains("at-bl");
    const upd=()=>{ root.style.setProperty("--tw",(w.offsetWidth||140)+"px"); const on=narrow()&&!document.documentElement.classList.contains("cs-simple"); const cl=root.classList, set=(c,v)=>{ if(cl.contains(c)!==v) cl.toggle(c,v); }; /* only touch the class when it really changes (the observer below would loop forever otherwise) */
      set("rd-peek",on); set("rd-peek-l",on&&left()); if(!on){ set("rd-out",false); set("rd-pin",false); } };
    upd(); addEventListener("resize",upd); new MutationObserver(upd).observe(root,{attributes:true,attributeFilter:["class"]});
    const out=v=>{ if(root.classList.contains("rd-out")!==v) root.classList.toggle("rd-out",v); };
    /* Dec 3 2026 (Noa): hovering the very edge made it stutter: sliding out moved it away from the mouse, it slid back, came out again…
       Now it waits a moment before hiding and only hides if the mouse really left (the CSS bridge in redesign.css covers the gap to the edge). */
    let hideT=0;
    w.addEventListener("mouseenter",()=>{ clearTimeout(hideT); if(root.classList.contains("rd-peek")) out(true); });
    root.addEventListener("mouseenter",()=>clearTimeout(hideT));
    root.addEventListener("mouseleave",()=>{ if(root.classList.contains("rd-pin")) return; clearTimeout(hideT); hideT=setTimeout(()=>{ if(!root.matches(":hover")&&!root.classList.contains("rd-pin")) out(false); },350); });
    w.addEventListener("click",e=>{ if(!root.classList.contains("rd-peek")) return;
      if(!root.classList.contains("rd-out")){ e.preventDefault(); e.stopPropagation(); out(true); root.classList.add("rd-pin"); return; }
      root.classList.add("rd-pin"); },true);
    document.addEventListener("pointerdown",e=>{ if(root.classList.contains("rd-pin")&&!root.contains(e.target)&&!e.target.closest(".bd-modal")){ root.classList.remove("rd-pin"); out(false); } });
  }

  /* a posterize filter: Buddy park scenes, rooms, toys and the buddy in its settings get flat print colors (+ a dot screen in CSS) */
  if(!document.getElementById("rdFx")){ const f=document.createElement("div"); f.id="rdFx"; f.setAttribute("aria-hidden","true"); f.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
    f.innerHTML='<svg width="0" height="0"><filter id="rdPoster" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="discrete" tableValues="0 .22 .45 .7 .9 1"/><feFuncG type="discrete" tableValues="0 .22 .45 .7 .9 1"/><feFuncB type="discrete" tableValues="0 .22 .45 .7 .9 1"/></feComponentTransfer></filter></svg>'; document.body.appendChild(f); }

  /* Settings → Look & feel: theme + pop color dots */
  function lookBox(){
    const P=document.getElementById("csPanel"); if(!P) return;
    const sec=[...P.querySelectorAll(".cs-sec")].find(s=>{ const h=s.querySelector(":scope > h4"); return h&&/look/i.test(h.textContent); })||P.querySelector(".cs-sec"); if(!sec) return;
    let b=document.getElementById("rdLook");
    const html=`<b>Theme</b><div class="rdl-row" role="radiogroup" aria-label="Theme">${RDT.map(t=>`<button type="button" role="radio" data-rdt="${t[0]}" aria-checked="${t[0]===rdt()}">${t[1]} ${t[2]}</button>`).join("")}</div>${isGuest()?"":`<label class="cs-tog"><input type="checkbox" id="rdOwn"${ownT()?' checked=""':""}><span><b>Different theme on this device</b><small>Off: your theme is the same everywhere you sign in. On: this device keeps its own.</small></span></label>`}<label class="cs-tog"><input type="checkbox" id="rdDood"${/off/.test(get("ncs-doodles",""))?"":' checked=""'}><span><b>Pencil doodles</b><small>Little drawings in the empty spaces of the page, on computers.</small></span></label><b>Pop color</b><small>Your highlight color. Saved to your account.</small><div class="rdl-row" role="radiogroup" aria-label="Pop color">${POPS.map(p=>`<button type="button" class="rdh-dot big" role="radio" data-pop="${p[0]}" aria-checked="${p[0]===pop()[0]}" aria-label="${p[1]}" title="${p[1]}" style="background:${p[2]}"></button>`).join("")}</div>`;
    if(!b){ b=document.createElement("div"); b.id="rdLook"; b.className="rd-look"; const h=sec.querySelector(":scope > h4"); (h||sec.firstChild)&&(h?h.after(b):sec.prepend(b));
      b.addEventListener("change",e=>{ if(e.target.id==="rdDood"){ const was=!/off/.test(get("ncs-doodles","")); if(window.__csViewAsMode||window.__csPreview||!window.__csDoodles){ e.target.checked=was; return; } e.target.toggleAttribute("checked",window.__csDoodles(e.target.checked)); return; } if(e.target.id!=="rdOwn") return; if(window.__csViewAsMode||window.__csPreview){ e.target.checked=ownT(); return; } setOwn(e.target.checked); e.target.toggleAttribute("checked",ownT()); b.querySelectorAll("[data-rdt]").forEach(y=>y.setAttribute("aria-checked",String(y.dataset.rdt===rdt()))); });
      b.addEventListener("click",e=>{ const x=e.target.closest("[data-rdt],[data-pop]"); if(!x) return; if(x.dataset.rdt) setRdt(x.dataset.rdt); else { set("ncs-pop",JSON.stringify(x.dataset.pop)); applyPop(); } lastHTML=""; tick();
        /* Dec 3 2026 (Noa): mark the choice in place instead of redrawing the buttons: a redraw removed the clicked button, so the outside-click check closed Settings */
        b.querySelectorAll("[data-rdt]").forEach(y=>y.setAttribute("aria-checked",String(y.dataset.rdt===rdt()))); b.querySelectorAll("[data-pop]").forEach(y=>y.setAttribute("aria-checked",String(y.dataset.pop===pop()[0]))); }); }
    if(b.innerHTML!==html) b.innerHTML=html;
    /* hide the old 5-theme picker inside Settings while the redesign is on */
    const old=[...P.querySelectorAll("button")].find(x=>!b.contains(x)&&/Sepia/.test(x.textContent));
    if(old){ const g=old.parentElement; if(g&&!g.classList.contains("rd-hide")){ g.classList.add("rd-hide"); const lab=g.previousElementSibling; if(lab&&lab.textContent.length<40&&!lab.contains(b)&&lab!==b) lab.classList.add("rd-hide"); } }
  }
  setInterval(lookBox,1500);

  const tick=()=>{ try{ paint(); }catch(e){ if(window.console) console.warn("rdHome",e); } };
  tick();   /* Dec 24 2026: right away (the page is already there), not only when every script has run: Home shows up sooner */
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",tick);
  window.addEventListener("cs-auth",()=>setTimeout(tick,300)); setInterval(tick,8000); setTimeout(tick,1500); setTimeout(tick,4000);
  window.__csRdPaint=tick;
  /* Dec 24 2026: show the Home cards once #rdHome is there and nothing has changed size for 0.2 s (1.5 s at most); see hm-wait in 002 */
  (function(){ const H=document.documentElement; if(!H.classList.contains("hm-wait")) return; let last="", same=0, t0=0;
    const end=()=>{ clearInterval(iv); H.classList.remove("hm-wait"); }, iv=setInterval(()=>{ if(!H.classList.contains("hm-wait")) return clearInterval(iv); if(document.readyState==="loading") return;
      const v=document.getElementById("v-notes"), rd=document.getElementById("rdHome"); if(!v) return end();
      if(v.hidden){ if(document.querySelector("main>section.view:not([hidden])")) end(); return; }
      if(!rd||!rd.children.length) return; if(!t0) t0=Date.now(); moreCards();
      const s=[...v.children].map(x=>x.id+x.offsetHeight).join(); same=s===last?same+1:0; last=s; if(same>=3||Date.now()-t0>1500) end(); },60); })();
  /* the translate box never cuts its hint: shorter hint when the box is narrow (Noa, Dec 2 2026) */
  const fitTr=()=>{ const i=document.getElementById("rdTrIn"); if(!i) return; const w=i.getBoundingClientRect().width, t=w&&w<120?"a word_":w&&w<215?"translate a word_":"translate a word or phrase_"; if(i.placeholder!==t) i.placeholder=t; };
  addEventListener("resize",fitTr); setInterval(fitTr,1500); setTimeout(fitTr,300);
  /* desktop: the search box starts on the notebook page's left edge and the last top-bar icon ends on its right edge (Noa, Dec 2 2026) */
  const alignTop=()=>{ const H=document.documentElement, ti=document.querySelector("header.top .top-in"), sw=document.getElementById("searchWrap"), m=document.querySelector("main");
    if(!ti||!sw||!m) return;
    const on=H.classList.contains("rd")&&!H.classList.contains("cs-simple")&&!H.classList.contains("tb-mode")&&innerWidth>900&&m.offsetWidth;
    if(!on){ sw.style.removeProperty("margin-left"); ti.style.removeProperty("padding-right"); return; }
    const mr=m.getBoundingClientRect(), cur=parseFloat(sw.style.marginLeft)||parseFloat(getComputedStyle(sw).marginLeft)||0;
    const ml=Math.max(8,Math.round(cur+(mr.left-sw.getBoundingClientRect().left)));
    if(Math.abs(ml-cur)>0.5) sw.style.setProperty("margin-left",ml+"px","important");
    const pr0=parseFloat(ti.style.paddingRight)||0, last=[...ti.children].filter(e=>e.offsetWidth).sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right)[0], lr=last?last.getBoundingClientRect().right:0;   /* the right-most one on screen (the ⚙ comes last visually but not in the page order; Dec 4 2026) */
    const pr=Math.max(0,Math.round(pr0+(lr-mr.right)));
    if(last&&Math.abs(pr-pr0)>0.5) ti.style.setProperty("padding-right",pr+"px","important"); };
  addEventListener("resize",alignTop); setInterval(alignTop,1500); setTimeout(alignTop,200); setTimeout(alignTop,1200);
})();
/* Home's top line (Noa, Dec 4 2026): the student's city (from their device's time zone) + a tiny pixel weather icon and the temperature
   (Open-Meteo, free, no account; checked at most once an hour, cached on the device). Was "--EN-- --ES--". */
function rdCity(){ try{ const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""; const c=tz.split("/").pop().replace(/_/g," "); return /^(UTC|GMT|Etc)/i.test(tz)||!c?"Hibi":c.toUpperCase(); }catch(e){ return "Hibi"; } }
(function(){
  const K="cs-wx", tz=(()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){ return ""; } })();
  const PX={sun:'<rect x="6" y="1" width="4" height="2"/><rect x="6" y="13" width="4" height="2"/><rect x="1" y="6" width="2" height="4"/><rect x="13" y="6" width="2" height="4"/><rect x="3" y="3" width="2" height="2"/><rect x="11" y="3" width="2" height="2"/><rect x="3" y="11" width="2" height="2"/><rect x="11" y="11" width="2" height="2"/><rect x="5" y="5" width="6" height="6"/>',
    cloud:'<rect x="4" y="6" width="5" height="2"/><rect x="3" y="8" width="11" height="2"/><rect x="2" y="10" width="13" height="3"/><rect x="9" y="5" width="4" height="3"/>',
    rain:'<rect x="4" y="3" width="5" height="2"/><rect x="3" y="5" width="11" height="2"/><rect x="2" y="7" width="13" height="3"/><rect x="4" y="12" width="1" height="2"/><rect x="8" y="12" width="1" height="2"/><rect x="12" y="12" width="1" height="2"/>',
    snow:'<rect x="7" y="2" width="2" height="12"/><rect x="2" y="7" width="12" height="2"/><rect x="4" y="4" width="2" height="2"/><rect x="10" y="4" width="2" height="2"/><rect x="4" y="10" width="2" height="2"/><rect x="10" y="10" width="2" height="2"/>',
    storm:'<rect x="4" y="2" width="5" height="2"/><rect x="2" y="4" width="13" height="4"/><rect x="8" y="9" width="2" height="2"/><rect x="6" y="11" width="2" height="2"/><rect x="8" y="13" width="2" height="2"/>',
    moon:'<rect x="6" y="2" width="5" height="2"/><rect x="4" y="4" width="4" height="2"/><rect x="3" y="6" width="3" height="4"/><rect x="4" y="10" width="4" height="2"/><rect x="6" y="12" width="6" height="2"/><rect x="10" y="10" width="3" height="2"/>'};
  const COL={sun:"#F2A900",moon:"#C9B458",cloud:"#8A96A8",rain:"#4F73FF",snow:"#7FB9D8",storm:"#7A5BC2"};
  const kind=(c,day)=>c<=1?(day?"sun":"moon"):c<=3||c===45||c===48?"cloud":c>=95?"storm":(c>=71&&c<=77)||c===85||c===86?"snow":"rain";
  const NAME={sun:"sunny",moon:"clear night",cloud:"cloudy",rain:"rain",snow:"snow",storm:"storm"};
  function paint(w){ document.querySelectorAll(".rdh-wx").forEach(el=>{ if(!w){ el.hidden=true; return; } const k=kind(w.c,w.d);
    el.innerHTML=`<svg viewBox="0 0 16 16" width="12" height="12" shape-rendering="crispEdges" aria-hidden="true" style="vertical-align:-1px"><g fill="${COL[k]}">${PX[k]}</g></svg> ${Math.round(w.t)}°`; el.title=`${NAME[k]}, ${Math.round(w.t)}°C right now`; el.hidden=false; }); }
  async function load(){ if(!tz||/^(UTC|GMT|Etc)/i.test(tz)) return;
    let c=null; try{ c=JSON.parse(localStorage.getItem(K)||"null"); }catch(e){}
    if(c&&c.tz===tz&&Date.now()-c.at<3600e3){ paint(c.w); return; } if(c&&c.tz===tz) paint(c.w);
    try{ let lat=c&&c.tz===tz?c.lat:null, lon=c&&c.tz===tz?c.lon:null;
      if(lat==null){ const name=tz.split("/").pop().replace(/_/g," "); const g=await (await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&language=en&name="+encodeURIComponent(name))).json(); const r=g&&g.results&&g.results[0]; if(!r) return; lat=r.latitude; lon=r.longitude; }
      const f=await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day&timezone=auto`)).json(); const cu=f&&f.current; if(!cu) return;
      const w={t:cu.temperature_2m,c:cu.weather_code,d:cu.is_day===1}; try{ localStorage.setItem(K,JSON.stringify({tz,lat,lon,at:Date.now(),w})); }catch(e){} paint(w); }catch(e){} }
  /* Home may be drawn again later (new day, role change): paint the new line too */
  let q=false; try{ new MutationObserver(()=>{ if(q) return; q=true; requestAnimationFrame(()=>{ q=false; const el=document.querySelector(".rdh-wx[hidden]"); if(el){ try{ const c=JSON.parse(localStorage.getItem(K)||"null"); if(c&&c.w) paint(c.w); }catch(e){} } }); }).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  setTimeout(load,800); setInterval(load,3600e3);
})();
