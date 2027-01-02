/* 🎬 Workshops (Noa, Jan 2 2027): his old Skool videos, open to everyone on Hibi, in Practice → Workshops (#quiz/workshops, #quiz/workshops/<id>).
   Each one = video (Loom) → words → study guide → exercises. Texts and questions: build/workshops/*.txt → ws/*.json (build/ws_build.py).
   Exercises, AI feedback and saved answers are the same as in class recaps (window.__csLx in 005; saved in ncs-lesson-prog under ws_<id>).
   Video links: clubPublic/workshops (never in the public repo). Minutes watched: window.__clWatch (014) → ncs-reclog, ids ws_<id>. */
(function(){
  const V="20270102142330", area=()=>document.getElementById("wsArea"), $=s=>document.querySelector(s);
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const loomId=u=>(String(u||"").match(/loom\.com\/(?:share|embed)\/([a-f0-9]{32})/)||[])[1]||"";
  const X=()=>window.__csLx, W=()=>window.__clWatch, seen=id=>!!(W()&&W().list().includes("ws_"+id));
  let IDX=null, LINKS=null, linkErr=false, open="", DATA={}, player=null, want=null, wordsOpen=false;
  const panel=()=>$('.pr-panel[data-pp="ws"]'), vis=()=>{ const p=panel(), v=document.getElementById("v-quiz"); return !!(p&&!p.hidden&&v&&!v.hidden); };
  const get=u=>fetch(u+"?v="+V).then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); });
  const index=()=>IDX?Promise.resolve(IDX):get("ws/index.json").then(j=>IDX=j);
  const find=id=>{ for(const g of (IDX||{groups:[]}).groups){ const x=g.list.find(x=>x.id===id); if(x) return Object.assign({g:g.name},x); } return null; };
  const ok=x=>{ try{ const o=(X().prog("ws_"+x.id)||{}).ok||{}; return Math.min(x.n,Object.values(o).filter(v=>v===true).length); }catch(e){ return 0; } };
  const done=x=>ok(x)>=x.n;
  const fail=()=>{ const a=area(); if(a) a.innerHTML=`<div class="card ws-msg">The workshops didn't load. Check your internet and <button type="button" class="linklike" data-wsretry>try again</button>.</div>`; };
  function links(){ if(LINKS||!window.__wsLinks) return; window.__wsLinks().then(l=>{ LINKS=l||{}; linkErr=false; if(open&&!player) draw(); }).catch(()=>{ linkErr=true; if(open&&!player) draw(); }); }
  /* ---------- the list ---------- */
  function list(){ const a=area(); if(!a) return; open=""; player=null; X()&&X().close(); const h=document.getElementById("wsHome"); if(h) h.hidden=false;
    a.innerHTML=IDX.groups.map(g=>{ const n=g.list.filter(done).length;
      return `<section class="ws-g"><div class="ws-gh"><h2><span aria-hidden="true">${esc(g.ico)}</span> ${esc(g.name)}</h2><span class="ws-gn">${n?n+" of "+g.list.length+" done":g.list.length+" workshops"}</span></div><p class="ws-gi">${esc(g.intro)}</p>
        <div class="ws-list">${g.list.map(x=>{ const k=ok(x), d=done(x); return `<a class="ws-row${d?" ws-ok":""}" href="#quiz/workshops/${x.id}" data-wsopen="${x.id}"><span class="ws-ico" aria-hidden="true">${esc(x.ico)}</span><span class="ws-t"><b>${esc(x.title)}</b><small>${x.min} min · ${esc(x.lvl)}${seen(x.id)?" · watched":""}</small></span><span class="ws-st">${d?'<span class="ws-tick" aria-label="Done">✓</span>':k?`${k}/${x.n}`:""}</span></a>`; }).join("")}</div></section>`; }).join(""); }
  /* ---------- one workshop ---------- */
  function video(x){ const lm=loomId((LINKS||{})[x.id]);
    if(window.__csGuest&&!window.__csPreview) return `<div class="ws-novid">🎬 Members watch Noa's video here. The study guide and the exercises are below.</div>`;
    if(lm) return `<button type="button" class="ws-play" data-wsplay="${lm}"><span class="ws-pico" aria-hidden="true">▶</span><b>Play the workshop</b><small>${x.min} min · in Spanish, with examples in English</small></button>`;
    return `<div class="ws-novid">${LINKS||linkErr?`The video isn't loading right now. <button type="button" class="linklike" data-wsretry>Try again</button>`:"Loading the video…"}</div>`; }
  function draw(){ const a=area(), x=find(open), L=DATA[open]; if(!a||!x||!L) return; const lx=X(), voc=L.sections.some(s=>s.type==="vocab"), w=seen(x.id), k=ok(x);
    const top=`<button type="button" class="pr-back" data-wsback><span aria-hidden="true">←</span> <span class="pr-back-t">All workshops</span></button>
      <header class="ws-hd"><p class="ws-k">${esc(x.g)} · Level ${esc(x.lvl)}</p><h1>${esc(x.title)}</h1><p class="lede">${esc(x.summary)}</p></header>`;
    const nav=`<nav class="ws-steps" aria-label="Steps"><button type="button" data-wsgo="wsVid">${w?"✓":"1"} Watch</button>${voc?`<button type="button" data-wsgo="wsWords">2 Words</button>`:""}<button type="button" data-wsgo="wsGuide">${voc?3:2} Study guide</button><button type="button" data-wsgo="lxPractice">${k>=x.n?"✓":voc?4:3} Exercises${k?` <span>${k}/${x.n}</span>`:""}</button></nav>`;
    const rest=`${voc?`<details class="ws-words" id="wsWords"${wordsOpen?" open":""}><summary>📚 ${L.sections.filter(s=>s.type==="vocab").reduce((n,s)=>n+s.items.length,0)} words to save</summary>${lx.sections(L,s=>s.type==="vocab")}</details>`:""}
      <div id="wsGuide" class="ws-guide"><h2>📖 Study guide</h2>${lx.sections(L,s=>s.type!=="vocab")}</div>
      ${lx.practice(L)}
      ${L.yourTurn?`<section class="lx-sec lx-turn"><h3>🎤 Say it out loud</h3><p>${lx.md(L.yourTurn)}</p></section>`:""}
      ${k>=x.n?`<div class="lx-done">🎉 All ${x.n} right! Great work.</div>`:""}
      ${x.prac||(L.links||[]).length?`<section class="lx-sec ws-more"><h3>Keep practicing</h3>${x.prac?`<p>✏️ <a href="${esc(prac(x.prac))}">${esc(x.prac.label)}</a>, in Practice</p>`:""}${(L.links||[]).map(l=>`<p>🔗 <a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)} ↗</a></p>`).join("")}</section>`:""}`;
    /* never redraw a video that's playing: only the parts around it change */
    const v=a.querySelector(".ws-view");
    if(v&&v.dataset.id===x.id&&player&&player.isConnected){ v.querySelector(".ws-nav").innerHTML=nav; v.querySelector(".ws-rest").innerHTML=rest; }
    else { player=null; a.innerHTML=`<div class="ws-view lx" data-id="${x.id}"><div class="ws-top">${top}</div><div class="ws-nav">${nav}</div><div id="wsVid">${video(x)}</div><div class="ws-rest">${rest}</div></div>`; } }
  const prac=p=>{ const vp=["everyday-phrasal-verbs","english-at-work","confused-words","everyday-expressions","travel"]; return p.s==="sound-natural"?"#quiz/pronunciation":p.s==="ed-endings"?"#quiz/pronunciation/ed-endings":"#quiz/"+(vp.includes(p.s)?"word-packs/":"grammar/")+p.s; };
  function show(id,keep){ const x=find(id); if(!x) return list(); if(open!==id) wordsOpen=false; open=id; const h=document.getElementById("wsHome"); if(h) h.hidden=true; const a=area(); if(!DATA[id]) a.innerHTML=`<div class="card ws-msg">Loading…</div>`;
    links(); const go=()=>{ if(open!==id) return; if(!X()) return setTimeout(go,200); X().open(DATA[id],draw); draw(); if(!keep) window.scrollTo({top:0}); };
    if(DATA[id]) return go(); get("ws/"+id+".json").then(j=>{ j.id="ws_"+id; DATA[id]=j; go(); }).catch(()=>{ if(open===id) fail(); }); }
  function start(id,keep){ index().then(()=>id?show(id,keep):list()).catch(fail); }
  const url=id=>{ const h="#quiz/workshops"+(id?"/"+id:""); if(location.hash!==h) try{ history.pushState(null,"",h); }catch(e){} };
  const panelOn=()=>{ if(vis()) return; const b=$('#v-quiz [data-pr="ws"]'); if(b) b.click(); };
  /* links: #quiz/workshops/<id> (the other Practice pages keep their own) */
  function deep(){ const D=window.__csDeep=window.__csDeep||{}, q=D.quiz; if(!q) return setTimeout(deep,150); if(q.ws) return; const h0=q.hash, o0=q.open;
    D.quiz={ ws:1, hash:()=>vis()?"#quiz/workshops"+(open?"/"+open:""):h0(), open:p=>{ if((p||[])[0]!=="workshops") return o0(p); want=p[1]||""; const id=want||""; setTimeout(()=>{ panelOn(); start(id); want=null; [60,500].forEach(t=>setTimeout(()=>{ if(!vis()) return; const h="#quiz/workshops"+(open?"/"+open:""); if(location.hash!==h) try{ history.replaceState(null,"",h); }catch(e){} },t)); },0); } }; 
    const h=location.hash==="#quiz"?window.__hash0||"":location.hash, m=h.match(/^#quiz\/workshops(?:\/([\w-]+))?$/); if(m){ url(m[1]||""); D.quiz.open(["workshops",m[1]]); } }
  deep();
  document.addEventListener("click",e=>{ const t=e.target; if(!t.closest) return;
    if(t.closest('#v-quiz [data-pr="ws"]')){ if(want==null) setTimeout(()=>{ start(""); url(""); },0); return; }
    const a=area(); if(!a||!a.contains(t)) return;
    const o=t.closest("[data-wsopen]"); if(o){ if(e.metaKey||e.ctrlKey) return; e.preventDefault(); url(o.dataset.wsopen); show(o.dataset.wsopen); return; }
    if(t.closest("[data-wsback]")){ const id=open; list(); url(""); const r=a.querySelector(`[data-wsopen="${id}"]`); if(r) r.scrollIntoView({block:"center"}); return; }
    if(t.closest("[data-wsretry]")){ LINKS=null; linkErr=false; start(open); return; }
    const g=t.closest("[data-wsgo]"); if(g){ const el=document.getElementById(g.dataset.wsgo); if(el&&el.tagName==="DETAILS"){ el.open=true; wordsOpen=true; } if(el) (window.csScrollTop?window.csScrollTop(el):el.scrollIntoView({block:"start",behavior:"smooth"})); return; }
    const p=t.closest("[data-wsplay]"); if(p){ const id="ws_"+open, d=document.createElement("div"); d.className="ws-frame";
      d.innerHTML=`<iframe src="https://www.loom.com/embed/${p.dataset.wsplay}?autoplay=1&hide_owner=true&hide_share=true&hide_title=true&hideEmbedTopBar=true" title="Workshop" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      p.replaceWith(d); player=d; if(W()){ if(!seen(open)) W().set(id,true); W().loom(d.firstChild,id); } return; }
    if(open&&DATA[open]&&X()){ X().open(DATA[open],draw); X().tap(t,DATA[open]); } });
  document.addEventListener("toggle",e=>{ if(e.target.id==="wsWords"&&e.target.isConnected) wordsOpen=e.target.open; },true);
  document.addEventListener("input",e=>{ const a=area(); if(open&&a&&a.contains(e.target)&&X()) X().type(DATA[open],e.target); });
  document.addEventListener("keydown",e=>{ const a=area(); if(e.key!=="Enter"||!open||!a||!a.contains(e.target)||!e.target.matches("input")) return; e.preventDefault(); const p=e.target.closest("[data-part]"); if(p){ X().open(DATA[open],draw); X().check(DATA[open],+p.dataset.part); } });
  /* leaving the page stops the video and gives the exercises back to My coaching */
  setInterval(()=>{ if(open&&!vis()){ X()&&X().close(); if(player&&player.isConnected){ player.remove(); player=null; } open=""; } },1000);
  window.addEventListener("cs-cloud-merged",()=>{ if(!vis()||!IDX) return; const f=document.activeElement; if(open){ if(!(f&&area().contains(f)&&/INPUT|TEXTAREA/.test(f.tagName))) draw(); } else list(); });
  /* 🎬 on the notes that match a workshop */
  function notes(){ index().then(()=>{ const M={}; IDX.groups.forEach(g=>g.list.forEach(x=>(x.notes||[]).forEach(n=>(M[n]=M[n]||[]).push(x))));
    Object.keys(M).forEach(n=>{ const v=document.getElementById("v-"+n); if(!v||v.querySelector(".ws-note")) return; const d=document.createElement("div"); d.className="gl-prac ws-note";
      d.innerHTML=`<b>🎬 ${M[n].length>1?"Workshops":"Workshop"} with Noa</b><span>${M[n].map(x=>`<a href="#quiz/workshops/${x.id}">${esc(x.title)} →</a>`).join("")}</span>`; v.appendChild(d); }); }).catch(()=>{}); }
  setTimeout(notes,2500);
})();
