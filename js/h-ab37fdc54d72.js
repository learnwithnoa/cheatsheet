
/* Dec 20 2026 (Noa): ask members for a review, on My coaching (1:1 students) and on the Club page (club members).
   A small card after the page intro, once they've been around for 2 weeks: "Write a review" / "Later" (back in 2 weeks) / "No thanks" (never again).
   The form: 3 short questions + up to 2 badges + the name to show + an optional photo + "Noa can show my review" (required).
   Saved in their own ncs-review (synced). Nothing is public until Noa approves it in Hibi members → ⭐ Reviews; then the pay helper's
   /api/reviews puts it first on the reviews wall on hibi.cl and hibi.cl/programas. Never in View as, guest, preview or for Noa. */
(function(){
  const KA="ncs-rvask", KR="ncs-review", DAY=864e5;
  const get=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
  const set=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const B=[["seg","💪","Hablo con más seguridad","I speak with more confidence"],["nerv","😌","Menos nervios","Less nervous"],["flu","🗣️","Más fluidez","More fluent"],["meta","🎯","Logré mi meta","I reached my goal"],["fun","😂","Me divertí","I had fun"],["rec","👍","Lo recomiendo","I recommend it"]];
  const off=()=>{ let g=null; try{ g=sessionStorage.getItem("cs-guest"); }catch(e){} return !!(window.__csViewAsMode||window.__csPreview||g||window.__csTeacher); };
  const shown=id=>{ const b=document.getElementById(id); return !!b&&!b.hidden; };
  function ask(){ const a=get(KA,null)||{}; if(!a.first){ a.first=Date.now(); set(KA,a); } return a; }
  function due(){ if(off()||get(KR,null)) return false; const a=ask(); if(a.no) return false; if(Date.now()-a.first<14*DAY) return false; if(a.later&&Date.now()-a.later<14*DAY) return false; return true; }
  function card(k){ const c=document.createElement("div"); c.className="rvn"; c.dataset.rvk=k;
    c.innerHTML=`<span class="rvn-ic" aria-hidden="true">⭐</span><div><b>${k==="c"?"How's the club going for you?":"How are your classes with Noa going?"}</b><p>Three quick questions, 2 minutes. Your review helps other people decide to start speaking English${k==="c"?" with the club":""}. Write in English or Spanish.</p>
      <div class="rvn-btns"><button type="button" class="rvn-go" data-rvgo="${k}">Write a review</button><button type="button" data-rvlater>Later</button><button type="button" data-rvnever>No thanks</button></div></div>`; return c; }
  function paint(){ document.querySelectorAll(".rvn").forEach(x=>x.remove()); if(!due()) return;
    [["v-coaching","navCoaching","o"],["v-club","navClub","c"]].forEach(([v,nav,k])=>{ if(!shown(nav)||(k==="c"&&!window.__csClub)) return;   /* the Club page shows to everyone (🔒): only real members and trials get the club card */ const view=document.getElementById(v), lede=view&&view.querySelector(".lede"); if(lede) lede.after(card(k)); }); }
  function form(k){ if(off()) return; const me=(window.__csFire&&window.__csFire.name&&window.__csFire.name())||"";
    const parts=String(me).trim().split(/\s+/), def=parts[0]?(parts[0]+(parts[1]?" "+parts[1].charAt(0).toUpperCase()+".":"")):"";
    let ph=""; try{ ph=window.csMyPhoto?window.csMyPhoto():""; }catch(e){} if(!/^https:\/\//.test(ph||"")) ph="";
    const d=document.createElement("div"); d.className="rvf-ov"; d.setAttribute("role","dialog"); d.setAttribute("aria-modal","true"); d.setAttribute("aria-labelledby","rvfT");
    d.innerHTML=`<form class="rvf" novalidate><button type="button" class="rvf-x" aria-label="Close" data-rvx></button><h2 id="rvfT">Your review</h2>
      <p class="rvf-sub">${k==="c"?"About Noa's English Club.":"About your 1:1 classes with Noa."} English or Spanish, whatever feels easier.</p>
      <label>1 · Before, what was hard for you?<textarea name="q1" rows="2" maxlength="400" placeholder="Me bloqueaba al hablar, me daba vergüenza…"></textarea></label>
      <label>2 · What's different now?<textarea name="q2" rows="3" maxlength="500" placeholder="Now I can…"></textarea></label>
      <label>3 · Who would you recommend it to?<textarea name="q3" rows="2" maxlength="300" placeholder="A cualquiera que…"></textarea></label>
      <fieldset><legend>Pick up to 2 that fit</legend><div class="rvf-chips">${B.map(b=>`<button type="button" data-rvb="${b[0]}" aria-pressed="false">${b[1]} ${b[2]}</button>`).join("")}</div></fieldset>
      <label>Name to show<input type="text" name="n" maxlength="40" value="${esc(def)}"></label>
      ${ph?`<label class="rvf-ok"><input type="checkbox" name="ph" checked> Show my Hibi profile photo</label>`:""}
      <label class="rvf-ok"><input type="checkbox" name="ok"> Noa can show my review on hibi.cl and on his social media</label>
      <p class="rvf-err" role="alert" hidden></p>
      <button type="submit" class="rvf-send">Send my review</button></form>`;
    const close=()=>{ d.remove(); document.removeEventListener("keydown",key); };
    const key=e=>{ if(e.key==="Escape") close(); };
    d.addEventListener("click",e=>{ if(e.target===d||e.target.closest("[data-rvx]")){ close(); return; }
      const c=e.target.closest("[data-rvb]"); if(!c) return; const on=c.getAttribute("aria-pressed")==="true";
      if(!on&&d.querySelectorAll('[data-rvb][aria-pressed="true"]').length>=2) return; c.setAttribute("aria-pressed",String(!on)); });
    d.querySelector("form").addEventListener("submit",e=>{ e.preventDefault(); const f=e.target, err=f.querySelector(".rvf-err");
      const q=n=>String(f[n].value||"").trim(), q1=q("q1"), q2=q("q2"), q3=q("q3");
      const fail=m=>{ err.textContent=m; err.hidden=false; };
      if(!q2) return fail("Tell us what's different now (question 2).");
      if(!f.ok.checked) return fail("Tick the box so Noa can show your review.");
      const b=[...f.querySelectorAll('[data-rvb][aria-pressed="true"]')].map(x=>x.dataset.rvb);
      set(KR,{k,q1,q2,q3,b,name:q("n")||def,img:f.ph&&f.ph.checked?ph:"",ok:true,at:Date.now()});
      f.innerHTML=`<button type="button" class="rvf-x" aria-label="Close" data-rvx></button><h2 id="rvfT">Thank you! 💛</h2><p class="rvf-sub">Noa reads every review before it goes on hibi.cl. It means a lot.</p><button type="button" class="rvf-send" data-rvx>Close</button>`;
      paint(); });
    document.addEventListener("keydown",key); document.body.appendChild(d); setTimeout(()=>{ const t=d.querySelector("textarea"); if(t) t.focus(); },30); }
  document.addEventListener("click",e=>{ const g=e.target.closest("[data-rvgo]"); if(g){ form(g.dataset.rvgo); return; }
    if(e.target.closest("[data-rvlater]")){ const a=ask(); a.later=Date.now(); set(KA,a); paint(); return; }
    if(e.target.closest("[data-rvnever]")){ const a=ask(); a.no=true; set(KA,a); paint(); } });
  /* "#review" or ?review=1 opens the form straight away (Noa can send that link) */
  function deep(){ try{ if(location.hash==="#review"||new URLSearchParams(location.search).get("review")==="1"){ if(off()||get(KR,null)) return; history.replaceState(null,"",location.pathname); if(shown("navCoaching")) form("o"); else if(window.__csClub) form("c"); } }catch(e){} }
  window.addEventListener("cs-auth",e=>{ if(e.detail&&e.detail.signedIn) setTimeout(()=>{ paint(); deep(); },2500); });
  window.addEventListener("hashchange",()=>setTimeout(paint,300));
  ["navCoaching","navClub"].forEach(id=>{ const n=document.getElementById(id); if(n) try{ new MutationObserver(paint).observe(n,{attributes:true,attributeFilter:["hidden"]}); }catch(e){} });
})();
