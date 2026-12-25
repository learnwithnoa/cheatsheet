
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
      <div class="rvn-btns"><button type="button" class="rvn-go" data-rvgo="${k}">${get(dk(k),null)?"Finish my review":"Write a review"}</button><button type="button" data-rvlater>Later</button><button type="button" data-rvnever>No thanks</button></div></div>`; return c; }
  function paint(){ document.querySelectorAll(".rvn").forEach(x=>x.remove()); if(!due()) return;
    [["v-coaching","navCoaching","o"],["v-club","navClub","c"]].forEach(([v,nav,k])=>{ if(!shown(nav)||(k==="c"&&!window.__csClub)) return;   /* the Club page shows to everyone (🔒): only real members and trials get the club card */ const view=document.getElementById(v), lede=view&&view.querySelector(".lede"); if(lede) lede.after(card(k)); }); }
  /* Form texts, one language at a time (Noa, Dec 25 2026). Badges are saved by key, so the language never changes the review */
  const T={en:{h:"Your review",o:"About your 1:1 sessions with Noa.",c:"About Noa's English Club.",any:"Write in English or Spanish, whatever feels easier.",
      q1:"1 · Before, what was hard for you?",p1:"I froze when I had to speak…",q2:"2 · What's different now?",p2:"Now I can…",q3:"3 · Who would you recommend it to?",p3:"Anyone who…",
      opt:"optional",req:"required",b:"Pick up to 2 that fit",n:"Name to show",ph:"Show my Hibi profile photo",ok:"Noa can show my review on hibi.cl and on his social media",
      e2:"Tell us what's different now (question 2).",eo:"Tick the box so Noa can show your review.",send:"Send my review",kept:"We kept what you wrote last time.",
      ty:"Thank you! 💛",tyb:"Noa reads every review before it goes on hibi.cl. It means a lot.",x:"Close",had:"You already sent a review",hadb:"Thank you! If you want to change it or add something, send Noa a message.",
      noo:"This form is for Noa's 1:1 students",noc:"This form is for club members",nob:"If that's you, send Noa a message so he can check your access."},
    es:{h:"Tu reseña",o:"Sobre tus sesiones 1:1 con Noa.",c:"Sobre Noa's English Club.",any:"Escribe en español o en inglés, como te acomode más.",
      q1:"1 · Antes, ¿qué te costaba?",p1:"Me bloqueaba al hablar…",q2:"2 · ¿Qué es distinto ahora?",p2:"Ahora puedo…",q3:"3 · ¿A quién se lo recomendarías?",p3:"A cualquiera que…",
      opt:"opcional",req:"obligatorio",b:"Elige hasta 2 que te representen",n:"Nombre que se muestra",ph:"Mostrar mi foto de perfil de Hibi",ok:"Noa puede mostrar mi reseña en hibi.cl y en sus redes sociales",
      e2:"Cuéntanos qué es distinto ahora (pregunta 2).",eo:"Marca la casilla para que Noa pueda mostrar tu reseña.",send:"Enviar mi reseña",kept:"Guardamos lo que escribiste la última vez.",
      ty:"¡Gracias! 💛",tyb:"Noa lee cada reseña antes de publicarla en hibi.cl. Significa mucho.",x:"Cerrar",had:"Ya enviaste una reseña",hadb:"¡Gracias! Si quieres cambiarla o agregar algo, escríbele a Noa.",
      noo:"Este formulario es para estudiantes 1:1 de Noa",noc:"Este formulario es para miembros del club",nob:"Si es tu caso, escríbele a Noa para que revise tu acceso."}};
  /* what they're writing is kept on this device, per account and per form, until they send it */
  const dk=k=>"cs-rvdraft-"+((window.__csFire&&window.__csFire.uid&&window.__csFire.uid())||"me")+"-"+k;
  function box(){ document.querySelectorAll(".rvf-ov").forEach(x=>x.remove()); const d=document.createElement("div"); d.className="rvf-ov"; d.setAttribute("role","dialog"); d.setAttribute("aria-modal","true"); d.setAttribute("aria-labelledby","rvfT");
    const key=e=>{ if(!d.isConnected){ document.removeEventListener("keydown",key); return; } if(e.key==="Escape") d.remove(); };
    d.addEventListener("click",e=>{ if(e.target===d||e.target.closest("[data-rvx]")) d.remove(); }); document.addEventListener("keydown",key); document.body.appendChild(d); return d; }
  const msg=(t,h,b)=>`<button type="button" class="rvf-x" aria-label="Close" data-rvx></button><h2 id="rvfT">${h}</h2><p class="rvf-sub">${b}</p><button type="button" class="rvf-send" data-rvx>${t.x}</button>`;
  function note(h,b,lang){ const t=T[lang==="es"?"es":"en"]; box().innerHTML=`<div class="rvf">${msg(t,t[h],t[b])}</div>`; }
  function form(k,lang){ if(off()) return; const me=(window.__csFire&&window.__csFire.name&&window.__csFire.name())||"";
    const parts=String(me).trim().split(/\s+/), def=parts[0]?(parts[0]+(parts[1]?" "+parts[1].charAt(0).toUpperCase()+".":"")):"";
    let ph=""; try{ ph=window.csMyPhoto?window.csMyPhoto():""; }catch(e){} if(!/^https:\/\//.test(ph||"")) ph="";
    const D=dk(k), old=get(D,null), v=Object.assign({q1:"",q2:"",q3:"",n:def,b:[],ph:true,ok:false,lang:"en"},old||{}); if(T[lang]) v.lang=lang;
    const d=box(), wrote=()=>!!(v.q1||v.q2||v.q3).trim();
    const read=()=>{ const f=d.querySelector("form"); if(!f||!f.q1) return; ["q1","q2","q3","n"].forEach(n=>v[n]=String(f[n].value||"")); v.ok=f.ok.checked; if(f.ph) v.ph=f.ph.checked; v.b=[...f.querySelectorAll('[data-rvb][aria-pressed="true"]')].map(x=>x.dataset.rvb); };
    const keep=()=>{ read(); try{ if(wrote()||v.b.length) set(D,v); else localStorage.removeItem(D); }catch(e){} };
    const grow=t=>{ t.style.height="auto"; t.style.height=(t.scrollHeight+3)+"px"; };
    function draw(kept){ const t=T[v.lang], l=(n,q,p,m,r)=>`<label><span>${q} <i>${r?t.req:t.opt}</i></span><textarea name="${n}" rows="2" maxlength="${m}" placeholder="${p}"${r?" required":""}>${esc(v[n])}</textarea></label>`;
      d.lang=v.lang; d.innerHTML=`<form class="rvf" novalidate><button type="button" class="rvf-x" aria-label="Close" data-rvx></button><h2 id="rvfT">${t.h}</h2>
      <div class="rvf-lang" role="group" aria-label="Language / Idioma">${["en","es"].map(x=>`<button type="button" data-rvl="${x}" aria-pressed="${x===v.lang}">${x==="en"?"English":"Español"}</button>`).join("")}</div>
      <p class="rvf-sub"><b>${t[k]}</b> ${t.any}</p>${kept?`<p class="rvf-kept" role="status">${t.kept}</p>`:""}
      ${l("q1",t.q1,t.p1,400)}${l("q2",t.q2,t.p2,500,1)}${l("q3",t.q3,t.p3,300)}
      <fieldset><legend>${t.b} <i>${t.opt}</i></legend><div class="rvf-chips">${B.map(b=>`<button type="button" data-rvb="${b[0]}" aria-pressed="${v.b.includes(b[0])}">${b[1]} ${b[v.lang==="es"?2:3]}</button>`).join("")}</div></fieldset>
      <label>${t.n}<input type="text" name="n" maxlength="40" value="${esc(v.n)}"></label>
      ${ph?`<label class="rvf-ok"><input type="checkbox" name="ph"${v.ph?" checked":""}><span>${t.ph}</span></label>`:""}
      <label class="rvf-ok"><input type="checkbox" name="ok" required${v.ok?" checked":""}><span>${t.ok} <i>${t.req}</i></span></label>
      <p class="rvf-err" role="alert" hidden></p>
      <button type="submit" class="rvf-send">${t.send}</button></form>`; d.querySelectorAll("textarea").forEach(grow); }
    d.addEventListener("input",e=>{ if(e.target.tagName==="TEXTAREA") grow(e.target); keep(); });
    d.addEventListener("click",e=>{ const L=e.target.closest("[data-rvl]"); if(L){ read(); v.lang=L.dataset.rvl; keep(); draw(); d.querySelector(`[data-rvl="${v.lang}"]`).focus(); return; }
      const c=e.target.closest("[data-rvb]"); if(!c) return; const on=c.getAttribute("aria-pressed")==="true";
      if(!on&&d.querySelectorAll('[data-rvb][aria-pressed="true"]').length>=2) return; c.setAttribute("aria-pressed",String(!on)); keep(); });
    d.addEventListener("submit",e=>{ e.preventDefault(); read(); const f=e.target, t=T[v.lang], err=f.querySelector(".rvf-err");
      const fail=(m,el)=>{ err.textContent=m; err.hidden=false; el.focus(); };
      if(!v.q2.trim()) return fail(t.e2,f.q2);
      if(!v.ok) return fail(t.eo,f.ok);
      set(KR,{k,q1:v.q1.trim(),q2:v.q2.trim(),q3:v.q3.trim(),b:v.b,name:v.n.trim()||def,img:ph&&v.ph?ph:"",ok:true,at:Date.now()});
      try{ localStorage.removeItem(D); }catch(x){}
      f.innerHTML=msg(t,t.ty,t.tyb); paint(); });
    draw(!!old&&wrote()); setTimeout(()=>{ const t=d.querySelector("textarea"); if(t) t.focus(); },30); }
  document.addEventListener("click",e=>{ const g=e.target.closest("[data-rvgo]"); if(g){ form(g.dataset.rvgo); return; }
    if(e.target.closest("[data-rvlater]")){ const a=ask(); a.later=Date.now(); set(KA,a); paint(); return; }
    if(e.target.closest("[data-rvnever]")){ const a=ask(); a.no=true; set(KA,a); paint(); } });
  /* Links Noa can send (Dec 25 2026): ?review=1a1 = always the 1:1 form, ?review=club = always the club form; add &lang=es for Spanish.
     The old ?review=1 / #review still work (1:1 if they have My coaching, else the club). It waits until that page has loaded, however slow the connection. */
  let going=false;
  function deep(){ try{ const Q=new URLSearchParams(location.search), w=Q.get("review")||(location.hash==="#review"?"1":""); if(going||!/^(1a1|club|1)$/.test(w)) return; going=true;
      const lang=Q.get("lang")==="es"?"es":Q.get("lang")==="en"?"en":"", t0=Date.now(); Q.delete("review"); Q.delete("lang"); const rest=Q.toString(); history.replaceState(null,"",location.pathname+(rest?"?"+rest:""));
      (function go(){ if(off()) return; if(get(KR,null)) return note("had","hadb",lang); const s=Date.now()-t0;
        if(w!=="club"&&shown("navCoaching")) return form("o",lang); if(window.__csClub&&(w==="club"||(w==="1"&&s>8000))) return form("c",lang);
        if(s>20000){ if(w!=="1") note(w==="club"?"noc":"noo","nob",lang); return; } setTimeout(go,400); })(); }catch(e){} }
  window.addEventListener("cs-auth",e=>{ if(e.detail&&e.detail.signedIn) setTimeout(()=>{ paint(); deep(); },2500); });
  window.addEventListener("hashchange",()=>setTimeout(paint,300));
  ["navCoaching","navClub"].forEach(id=>{ const n=document.getElementById(id); if(n) try{ new MutationObserver(paint).observe(n,{attributes:true,attributeFilter:["hidden"]}); }catch(e){} });
})();
