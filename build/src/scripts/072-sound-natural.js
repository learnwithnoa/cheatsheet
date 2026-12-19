/* Practice → Pronunciation → 🗣️ Sound natural (Noa, Dec 19 2026; idea from a Portuguese course reel).
   Each card (Noa, Dec 19 2026: start from the English sentence, not Spanish): the written English sentence → the member says it
   out loud the natural way → Reveal shows STEP (what happens first) → NATURAL (how people really say it), with 🔊 the natural version
   in Hibi's Gemini voice ("natural" style in cloud.js ttsOnce, cached on the device in the cs-voice IndexedDB), 🐢 the written
   version slowly in the phone's own voice, why it works, a watch-out, and Missed / Hard / Got it / Easy.
   Ratings feed spaced repetition in ncs-natsr {cardId:{l 0-5, d due ms, t last}} (synced like every ncs- key; QUIET in cloud.js).
   Noa doesn't want his own voice on it. More lessons: add them to L (same card shape). */
(function(){
  ⟦include:parts/natbank.js⟧
  /* every lesson is open from the start (Noa, Dec 19 2026); L = all lessons in order, each knows its part */
  const L=[]; NAT_PARTS.forEach((p,pi)=>p.lessons.forEach(ls=>{ ls.part=pi; L.push(ls); }));
  const ALL=[].concat(...L.map(ls=>ls.cards.map(c=>(c.ls=ls,c))));
  const K="ncs-natsr", DAY=864e5, IV=[0,1,3,7,14,30];
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const get=()=>{ try{ const v=JSON.parse(localStorage.getItem(K)||"{}"); return v&&typeof v==="object"?v:{}; }catch(e){ return {}; } };
  const put=v=>{ try{ localStorage.setItem(K,JSON.stringify(v)); window.__csOnSet&&window.__csOnSet(K); }catch(e){} };
  const dayStart=t=>{ const d=new Date(t-4*36e5); d.setHours(0,0,0,0); return d.getTime()+4*36e5; };   /* a day starts at 4 am, like flashcards */
  const area=()=>document.getElementById("natArea");
  let lesson=null, queue=[], pos=0, shown=false, done=0;

  /* ---------- voices ---------- */
  let vac=null, src=null, sid=0; const mem={};
  function ctx(){ try{ if(!vac){ const A=window.AudioContext||window.webkitAudioContext; if(A) vac=new A(); } if(vac&&vac.state!=="running") vac.resume(); }catch(e){} return vac; }
  let db=null;
  function idb(){ if(db) return db; db=new Promise(res=>{ try{ const r=indexedDB.open("cs-voice",1); r.onupgradeneeded=()=>r.result.createObjectStore("clips"); r.onsuccess=()=>res(r.result); r.onerror=()=>res(null); }catch(e){ res(null); } }); return db; }
  const dbGet=k=>idb().then(d=>d?new Promise(res=>{ try{ const q=d.transaction("clips").objectStore("clips").get(k); q.onsuccess=()=>res(q.result||null); q.onerror=()=>res(null); }catch(e){ res(null); } }):null);
  const dbPut=(k,v)=>idb().then(d=>{ try{ if(d) d.transaction("clips","readwrite").objectStore("clips").put(v,k); }catch(e){} });
  function clip(text,style,how){ style=style||"natural"; how=how||""; const k="puck|"+(style==="natural"?"nat":"slow2")+(how?"|"+how:"")+"|"+text.trim().toLowerCase(); if(mem[k]) return mem[k];
    mem[k]=dbGet(k).then(hit=>hit||window.__csTTS(text,style,how,"m").then(r=>{ dbPut(k,r); return r; })).catch(e=>{ delete mem[k]; throw e; }); return mem[k]; }
  function toBuffer(r){ const bin=atob(r.data), n=bin.length>>1, m=/rate=(\d+)/.exec(r.mime||""), b=vac.createBuffer(1,n,m?+m[1]:24000), ch=b.getChannelData(0);
    for(let i=0;i<n;i++){ let v=(bin.charCodeAt(2*i+1)<<8)|bin.charCodeAt(2*i); if(v>=32768) v-=65536; ch[i]=v/32768; } return b; }
  function stop(){ sid++; if(src){ try{ src.onended=null; src.stop(); }catch(e){} src=null; } try{ speechSynthesis.cancel(); }catch(e){} document.querySelectorAll("#natArea .playing").forEach(x=>x.classList.remove("playing")); }
  function local(text,rate,btn){ try{ if(window.csSpeak){ window.csSpeak(text,{rate,onend:()=>btn&&btn.classList.remove("playing")}); return; }
    const u=new SpeechSynthesisUtterance(text); u.lang="en-US"; u.rate=rate; u.onend=u.onerror=()=>btn&&btn.classList.remove("playing"); speechSynthesis.speak(u); }catch(e){ btn&&btn.classList.remove("playing"); } }
  let told=false;
  function play(text,btn,style,how){ style=style||"natural"; const rate=style==="natural"?1:.75; stop(); const id=++sid; btn&&btn.classList.add("playing"); ctx(); window.csUnlockAudio&&window.csUnlockAudio(false);
    const fell=()=>{ if(told) return; told=true; try{ window.toast&&window.toast("The AI voice isn't available right now, so this is your device's voice. Try again in a bit."); }catch(e){} };
    if(typeof window.__csTTS!=="function"){ local(text,rate,btn); fell(); return; }
    clip(text,style,how).then(r=>{ const a=ctx(); if(!a) throw new Error("no audio");
        return /l16|pcm/i.test(r.mime||"l16")?toBuffer(r):a.decodeAudioData(Uint8Array.from(atob(r.data),ch=>ch.charCodeAt(0)).buffer); })
      .then(buf=>{ if(id!==sid) return; const a=ctx(); const s=a.createBufferSource(); s.buffer=buf; s.connect(a.destination);
        s.onended=()=>{ if(src===s) src=null; btn&&btn.classList.remove("playing"); }; src=s; s.start(); })
      .catch(()=>{ if(id===sid){ local(text,rate,btn); fell(); } }); }
  const sayN=c=>c.say||c.n;
  const playN=(c,btn)=>play(sayN(c),btn,"natural",c.how);
  function prefetch(c){ try{ if(typeof window.__csTTS==="function"&&c){ clip(sayN(c),"natural",c.how).catch(()=>{}); clip(c.w,"slow").catch(()=>{}); } }catch(e){} }

  /* ---------- progress ---------- */
  const stat=cards=>{ const S=get(), now=Date.now(); let learned=0, due=0, fresh=0;
    cards.forEach(c=>{ const r=S[c.id]; if(!r) fresh++; else { if(r.l>=2) learned++; if(r.d<=now) due++; } }); return {learned,due,fresh,all:cards.length}; };
  function sub(){ const t=document.getElementById("prNatSub"); if(!t) return; const s=stat(ALL);
    t.textContent=s.learned||s.due?`${s.learned} / ${s.all} learned${s.due?` · ${s.due} to review`:""}`:`${L.length} lessons · gonna, wanna, gotta and more`; }
  const partCards=pi=>[].concat(...NAT_PARTS[pi].lessons.map(x=>x.cards));
  const partDone=pi=>{ const s=stat(partCards(pi)); return s.all>0&&s.learned===s.all; };
  window.__csNatDone=pi=>!!NAT_PARTS[pi]&&partDone(pi);   /* buddy.js: a part's toy unlocks when every card in it is learned */
  function rate(c,how){ const S=get(), r=S[c.id]||{l:0}, now=Date.now(), pi=c.ls?c.ls.part:-1, was=pi>=0&&partDone(pi);
    let l=r.l|0; if(how==="miss") l=0; else if(how==="hard") l=Math.max(1,l); else if(how==="ok") l=Math.min(5,l+1); else l=Math.min(5,l+2);
    S[c.id]={l, d: how==="miss"?now:dayStart(now)+IV[l]*DAY, t:now}; put(S);
    if(pi>=0&&!was&&partDone(pi)){ try{ window.__bdNatCheer&&window.__bdNatCheer(pi); }catch(e){} }
    if(how==="miss") queue.push(c);   /* comes back at the end of this round */
    done++; try{ window.csUse&&window.csUse("nat-"+how); }catch(e){} }

  /* ---------- screens ---------- */
  let mode="say", title="", choice=null, opts=[], picked=null;
  const bar=(a,b)=>`<span class="nt-bar" aria-hidden="true"><i style="width:${b?Math.round(a/b*100):0}%"></i></span>`;
  function home(){ const box=area(); if(!box) return; stop(); lesson=null; sub();
    const S=stat(ALL);
    box.innerHTML=`<details class="nt-how"${S.learned||S.due?"":" open"}><summary><b>How it works</b></summary><ol><li>Read the sentence.</li><li>Say it <b>out loud</b>, fast and relaxed, the way you'd say it to a friend.</li><li>Reveal it and 🔊 hear how people really say it.</li><li>Be honest: Missed, Hard, Got it or Easy. Hard ones come back sooner.</li><li>🎧 <b>Listen</b> mode trains your ear: hear it and pick what they said.</li></ol><p>Every lesson is open: start wherever you like. Part 1 is the easiest.</p></details>`+
      (S.due?`<button type="button" class="nt-today" data-ntreview><span>📅 Today's review</span><b>${S.due} card${S.due===1?"":"s"}</b></button>`:"")+
      NAT_PARTS.map((p,pi)=>{ const cs=[].concat(...p.lessons.map(x=>x.cards)), ps=stat(cs), full=ps.learned===ps.all;
        return `<section class="nt-part"><div class="nt-ph"><span class="nt-k">Part ${pi+1} · ${esc(p.lv)}</span><b>${esc(p.name)}</b>${full?`<span class="nt-badge">🏅 Part done</span>`:`<span class="nt-st">${ps.learned} / ${ps.all} learned</span>`}${bar(ps.learned,ps.all)}</div>`+
        p.lessons.map(ls=>{ const i=L.indexOf(ls), s=stat(ls.cards);
          return `<div class="nt-lesson"><div class="nt-li"><span class="nt-k">Lesson ${i+1}</span><b>${esc(ls.name)}</b><span class="nt-es">${esc(ls.es)} · ${ls.cards.length} cards</span><span class="nt-st">${s.learned} learned${s.due?` · ${s.due} to review`:""}${s.fresh===s.all?"":s.fresh?` · ${s.fresh} new`:""}</span>${bar(s.learned,s.all)}</div><div class="nt-lb"><button type="button" class="nt-go" data-ntstart="${i}">${s.fresh===s.all?"Start":s.due||s.fresh?"Continue":"Again"} →</button><button type="button" class="nt-ghost" data-ntlisten="${i}">🎧 Listen</button></div></div>`; }).join("")+`</section>`; }).join("");
    try{ window.csUse&&window.csUse("p:natural"); }catch(e){} }
  function begin(list,t,m){ const S=get(), now=Date.now();
    const due=list.filter(c=>S[c.id]&&S[c.id].d<=now).sort((a,b)=>S[a.id].d-S[b.id].d), fresh=list.filter(c=>!S[c.id]);
    queue=m==="review"?due:due.concat(fresh); if(!queue.length) queue=list.slice().sort(()=>Math.random()-.5);
    if(m==="review") queue=queue.slice(0,20);
    mode=m==="listen"?"listen":"say"; title=t; pos=0; done=0; shown=false; picked=null; lesson={cards:list}; card(); }
  function start(i,m){ const ls=L[i]; lesson=ls; begin(ls.cards,ls.name,m); lesson.idx=i; }
  function pool(c){ const same=(c.ls||{cards:[]}).cards.filter(x=>x!==c), rest=same.length>=2?same:ALL.filter(x=>x!==c);
    const pick=rest.slice().sort(()=>Math.random()-.5).slice(0,2).map(x=>x.w); return [c.w].concat(pick).sort(()=>Math.random()-.5); }
  function card(){ const box=area(); if(!box||!lesson) return; stop(); const c=queue[pos];
    if(!c){ sub(); box.innerHTML=`<div class="nt-card nt-end"><div class="nt-big">🎉</div><b>Round done: ${done} card${done===1?"":"s"}.</b><p>The ones you found hard come back sooner. Come back tomorrow for your reviews.</p><div class="nt-row">${lesson.idx!=null?`<button type="button" class="nt-go" data-ntstart="${lesson.idx}">Practice again</button>`:""}<button type="button" class="nt-ghost" data-nthome>All lessons</button></div></div>`; return; }
    prefetch(c); if(mode==="listen"&&!shown&&picked==null) opts=pool(c);
    const reveal=`<div class="nt-steps">${mode==="listen"?`<div><span class="nt-k">Written</span><span>${esc(c.w)}</span></div>`:""}${c.s&&c.s!==c.w&&c.s!==c.n?`<div><span class="nt-k">Step</span><span>${esc(c.s)}</span></div>`:""}<div class="nt-nat"><span class="nt-k">How people say it</span><span>${esc(c.n)}</span></div><div class="nt-mean"><span class="nt-k">Means</span><span>${esc(c.es)}</span></div></div>
        <div class="nt-row"><button type="button" class="nt-play nt-go" data-ntplay="n">🔊 Hear it</button><button type="button" class="nt-play nt-ghost" data-ntplay="w">🐢 Slow, as written</button></div>
        <p class="nt-why"><span class="nt-k">Why</span>${c.why}</p>${c.out?`<p class="nt-why nt-out"><span class="nt-k">Watch out</span>${c.out}</p>`:""}
        <div class="nt-rate">${[["miss","Missed"],["hard","Hard"],["ok","Got it"],["easy","Easy"]].map(([k,l])=>`<button type="button" data-ntrate="${k}" class="nt-r-${k}">${l}</button>`).join("")}</div>`;
    const top=`<div class="nt-top"><span>${esc(title)}${mode==="listen"?" · 🎧 Listen":""}</span><span>${pos+1} / ${queue.length}</span></div>`;
    if(mode==="listen") box.innerHTML=`<div class="nt-card">${top}<p class="nt-lab">Listen. What did they say?</p>
      <button type="button" class="nt-play nt-big-play" data-ntplay="n">🔊 Play it again</button>
      <div class="nt-opts">${opts.map((o,k)=>`<button type="button" data-ntpick="${k}" class="${picked==null?"":o===c.w?"nt-right":k===picked?"nt-wrong":"nt-dim"}"${picked==null?"":" disabled"}>${esc(o)}</button>`).join("")}</div>
      ${picked==null?"":`<p class="nt-verdict">${opts[picked]===c.w?"✅ Yes! That's it.":"Not quite: it was the green one."}</p>`+reveal}
      <button type="button" class="nt-back" data-nthome>← All lessons</button></div>`;
    else box.innerHTML=`<div class="nt-card">${top}
      <p class="nt-lab">Say it out loud, the way you'd say it to a friend</p><p class="nt-q">${esc(c.w)}</p>
      ${shown?reveal:`<button type="button" class="nt-reveal" data-ntreveal>Reveal</button>`}
      <button type="button" class="nt-back" data-nthome>← All lessons</button></div>`;
    if(mode==="listen"&&picked==null){ playN(c,box.querySelector('[data-ntplay="n"]')); }
    else if(shown&&mode==="say"){ playN(c,box.querySelector('[data-ntplay="n"]')); } }
  document.addEventListener("click",e=>{ const t=e.target.closest&&e.target.closest("[data-ntstart],[data-ntlisten],[data-ntreview],[data-nthome],[data-ntreveal],[data-ntplay],[data-ntrate],[data-ntpick]"); if(!t||!t.closest("#natArea")) return;
    if(t.dataset.ntstart!=null) return start(+t.dataset.ntstart,"say");
    if(t.dataset.ntlisten!=null) return start(+t.dataset.ntlisten,"listen");
    if(t.hasAttribute("data-ntreview")){ begin(ALL,"Today's review","review"); return; }
    if(t.hasAttribute("data-nthome")) return home();
    if(t.hasAttribute("data-ntreveal")){ shown=true; return card(); }
    const c=queue[pos]; if(!c) return;
    if(t.dataset.ntpick!=null){ picked=+t.dataset.ntpick; shown=true; try{ window.csUse&&window.csUse(opts[picked]===c.w?"nat-hear-ok":"nat-hear-miss"); }catch(er){} card(); return; }
    if(t.dataset.ntplay==="n") return playN(c,t);
    if(t.dataset.ntplay==="w") return play(c.w,t,"slow");
    if(t.dataset.ntrate){ rate(c,t.dataset.ntrate); pos++; shown=false; picked=null; card(); } });
  document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest('[data-pr="natural"]')) setTimeout(()=>{ if(!lesson) home(); },0); });
  document.addEventListener("keydown",e=>{ const box=area(); if(!box||!box.offsetParent||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||"")) return;
    if(e.key===" "||e.key==="Enter"){ const r=box.querySelector("[data-ntreveal]"); if(r){ e.preventDefault(); r.click(); } }
    const m={"1":"miss","2":"hard","3":"ok","4":"easy"}[e.key]; if(m){ const b=box.querySelector(`[data-ntrate="${m}"]`); if(b) b.click(); } });
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",sub); else sub();
  window.addEventListener("cs-cloud-merged",sub);
})();
