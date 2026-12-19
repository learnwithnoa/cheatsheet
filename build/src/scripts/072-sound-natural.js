/* Practice → Pronunciation → 🗣️ Sound natural (Noa, Dec 19 2026; idea from a Portuguese course reel).
   Each card (Noa, Dec 19 2026: start from the English sentence, not Spanish): the written English sentence → the member says it
   out loud the natural way → Reveal shows STEP (what happens first) → NATURAL (how people really say it), with 🔊 the natural version
   in Hibi's Gemini voice ("natural" style in cloud.js ttsOnce, cached on the device in the cs-voice IndexedDB), 🐢 the written
   version slowly in the phone's own voice, why it works, a watch-out, and Missed / Hard / Got it / Easy.
   Ratings feed spaced repetition in ncs-natsr {cardId:{l 0-5, d due ms, t last}} (synced like every ncs- key; QUIET in cloud.js).
   Noa doesn't want his own voice on it. More lessons: add them to L (same card shape). */
(function(){
  const L=[
    {id:"gwg", name:"Gonna, wanna, gotta", es:"Going to, want to, have got to", cards:[
      {id:"g1", es:"¿Qué vas a hacer?", w:"What are you going to do?", s:"What are you gonna do?", n:"Whatcha gonna do?", why:"<b>going to</b> → <b>gonna</b>, and <b>what are you</b> melts into <b>whatcha</b>.", out:"Write <i>going to</i> in emails and work messages. <i>Gonna</i> is for speaking."},
      {id:"g2", es:"Te voy a llamar más tarde.", w:"I'm going to call you later.", s:"I'm gonna call you later.", n:"I'm gonna call ya later.", why:"<b>going to</b> + a verb → <b>gonna</b>. A weak <b>you</b> often sounds like <b>ya</b>.", out:"Only <i>going to</i> + a verb becomes gonna. <i>I'm going to the beach</i> stays <i>going to</i>."},
      {id:"g3", es:"Quiero irme a casa.", w:"I want to go home.", s:"I want to go home.", n:"I wanna go home.", why:"<b>want to</b> → <b>wanna</b>: the t's disappear and it's one quick word.", out:"With he/she it's <i>wants to</i>, and that never becomes wanna: <i>She wants to go.</i>"},
      {id:"g4", es:"¿Quieres un café?", w:"Do you want a coffee?", s:"D'you want a coffee?", n:"D'ya wanna coffee?", why:"<b>want a</b> also becomes <b>wanna</b>, and <b>do you</b> shrinks to <b>d'ya</b>.", out:"Wanna can mean <i>want to</i> or <i>want a</i>. The rest of the sentence tells you which."},
      {id:"g5", es:"Tengo que irme.", w:"I have got to go.", s:"I've got to go.", n:"I gotta go.", why:"<b>have got to</b> → <b>'ve got to</b> → <b>gotta</b>. The <b>'ve</b> is so quiet it almost vanishes.", out:"Gotta is very common at the end of a call or chat: <i>Sorry, I gotta go!</i>"},
      {id:"g6", es:"Tenemos que terminar esto hoy.", w:"We have got to finish this today.", s:"We've got to finish this today.", n:"We gotta finish this today.", why:"Same as before: <b>we've got to</b> → <b>we gotta</b>.", out:"In writing, use <i>we have to</i> or <i>we need to</i>."},
      {id:"g7", es:"¿Qué quieres hacer?", w:"What do you want to do?", s:"What do you wanna do?", n:"Whaddya wanna do?", why:"<b>what do you</b> → <b>whaddya</b>, and <b>want to</b> → <b>wanna</b>.", out:"<i>Whaddya</i> (what do you) and <i>whatcha</i> (what are you) sound close. Listen for the verb after them."},
      {id:"g8", es:"No voy a mentir, me encantó.", w:"I'm not going to lie, I loved it.", s:"I'm not gonna lie, I loved it.", n:"Not gonna lie, I loved it.", why:"People often drop <b>I'm</b> at the start: <b>not gonna lie</b> is almost a fixed phrase.", out:"You'll also see it written as <i>NGL</i> in messages."},
      {id:"g9", es:"¿Vas a venir?", w:"Are you going to come?", s:"Are you gonna come?", n:"You gonna come?", why:"In quick questions, <b>are</b> often disappears: <b>you gonna…?</b>", out:"The question is in your voice: go up at the end, or it sounds like a statement."},
      {id:"g10", es:"Tienes que probar esto.", w:"You have got to try this.", s:"You've got to try this.", n:"You gotta try this.", why:"<b>you've got to</b> → <b>you gotta</b>. Great for recommending something you love.", out:"Stress <b>gotta</b> to sound excited: <i>You GOTTA try this.</i>"}
    ]}
  ];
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
  function clip(text,style){ style=style||"natural"; const k="kore|"+(style==="natural"?"nat":"slow2")+"|"+text.trim().toLowerCase(); if(mem[k]) return mem[k];
    mem[k]=dbGet(k).then(hit=>hit||window.__csTTS(text,style).then(r=>{ dbPut(k,r); return r; })).catch(e=>{ delete mem[k]; throw e; }); return mem[k]; }
  function toBuffer(r){ const bin=atob(r.data), n=bin.length>>1, m=/rate=(\d+)/.exec(r.mime||""), b=vac.createBuffer(1,n,m?+m[1]:24000), ch=b.getChannelData(0);
    for(let i=0;i<n;i++){ let v=(bin.charCodeAt(2*i+1)<<8)|bin.charCodeAt(2*i); if(v>=32768) v-=65536; ch[i]=v/32768; } return b; }
  function stop(){ sid++; if(src){ try{ src.onended=null; src.stop(); }catch(e){} src=null; } try{ speechSynthesis.cancel(); }catch(e){} document.querySelectorAll("#natArea .nt-play.playing").forEach(x=>x.classList.remove("playing")); }
  function local(text,rate,btn){ try{ if(window.csSpeak){ window.csSpeak(text,{rate,onend:()=>btn&&btn.classList.remove("playing")}); return; }
    const u=new SpeechSynthesisUtterance(text); u.lang="en-US"; u.rate=rate; u.onend=u.onerror=()=>btn&&btn.classList.remove("playing"); speechSynthesis.speak(u); }catch(e){ btn&&btn.classList.remove("playing"); } }
  function natural(text,btn,style){ style=style||"natural"; const rate=style==="natural"?1:.75; stop(); const id=++sid; btn&&btn.classList.add("playing"); ctx(); window.csUnlockAudio&&window.csUnlockAudio(false);
    const fell=()=>{ if(natural.told) return; natural.told=1; try{ window.toast&&window.toast("The AI voice isn't available right now, so this is your device's voice. Try again in a bit."); }catch(e){} };
    if(typeof window.__csTTS!=="function"){ local(text,rate,btn); fell(); return; }
    clip(text,style).then(r=>{ const a=ctx(); if(!a) throw new Error("no audio");
        return /l16|pcm/i.test(r.mime||"l16")?toBuffer(r):a.decodeAudioData(Uint8Array.from(atob(r.data),ch=>ch.charCodeAt(0)).buffer); })
      .then(buf=>{ if(id!==sid) return; const a=ctx(); const s=a.createBufferSource(); s.buffer=buf; s.connect(a.destination);
      s.onended=()=>{ if(src===s) src=null; btn&&btn.classList.remove("playing"); }; src=s; s.start(); })
      .catch(()=>{ if(id===sid){ local(text,rate,btn); fell(); } }); }
  function prefetch(c){ try{ if(typeof window.__csTTS==="function"&&c) { clip(c.n).catch(()=>{}); clip(c.w,"slow").catch(()=>{}); } }catch(e){} }

  /* ---------- progress ---------- */
  const stat=ls=>{ const S=get(), now=Date.now(); let learned=0, due=0, fresh=0;
    ls.cards.forEach(c=>{ const r=S[c.id]; if(!r) fresh++; else { if(r.l>=2) learned++; if(r.d<=now) due++; } }); return {learned,due,fresh,all:ls.cards.length}; };
  function sub(){ const t=document.getElementById("prNatSub"); if(!t) return; const s=stat(L[0]); t.textContent=s.learned?`${s.learned} / ${s.all} learned${s.due?` · ${s.due} to review`:""}`:"Gonna, wanna, gotta"; }
  function rate(c,how){ const S=get(), r=S[c.id]||{l:0}, now=Date.now();
    let l=r.l|0; if(how==="miss") l=0; else if(how==="hard") l=Math.max(1,l); else if(how==="ok") l=Math.min(5,l+1); else l=Math.min(5,l+2);
    S[c.id]={l, d: how==="miss"?now:dayStart(now)+IV[l]*DAY, t:now}; put(S);
    if(how==="miss") queue.push(c);   /* comes back at the end of this round */
    done++; try{ window.csUse&&window.csUse("nat-"+how); }catch(e){} }

  /* ---------- screens ---------- */
  function home(){ const box=area(); if(!box) return; stop(); lesson=null; sub();
    box.innerHTML=`<div class="nt-how"><b>How it works</b><ol><li>Read the sentence.</li><li>Say it <b>out loud</b>, fast and relaxed, the way you'd say it to a friend.</li><li>Reveal it and 🔊 hear how people really say it.</li><li>Be honest: Missed, Hard, Got it or Easy. Hard ones come back sooner.</li></ol></div>`+
      L.map((ls,i)=>{ const s=stat(ls); return `<div class="nt-lesson"><div><span class="nt-k">Lesson ${i+1}</span><b>${esc(ls.name)}</b><span class="nt-es">${esc(ls.es)} · ${ls.cards.length} cards</span><span class="nt-st">${s.learned} learned${s.due?` · ${s.due} to review`:""}${s.fresh?` · ${s.fresh} new`:""}</span></div><button type="button" class="nt-go" data-ntstart="${i}">${s.fresh===s.all?"Start":s.due||s.fresh?"Continue":"Practice again"} →</button></div>`; }).join("")+
      `<p class="nt-soon">More lessons are on the way: <i>did you → didja</i>, dropped t's, linking words…</p>`; }
  function start(i){ lesson=L[i]; const S=get(), now=Date.now();
    const due=lesson.cards.filter(c=>S[c.id]&&S[c.id].d<=now).sort((a,b)=>S[a.id].d-S[b.id].d), fresh=lesson.cards.filter(c=>!S[c.id]);
    queue=due.concat(fresh); if(!queue.length) queue=lesson.cards.slice().sort(()=>Math.random()-.5);
    pos=0; done=0; shown=false; card(); }
  function card(){ const box=area(); if(!box||!lesson) return; stop(); const c=queue[pos];
    if(!c){ sub(); box.innerHTML=`<div class="nt-card nt-end"><div class="nt-big">🎉</div><b>Round done: ${done} card${done===1?"":"s"}.</b><p>The ones you found hard come back sooner. Come back tomorrow for your reviews.</p><div class="nt-row"><button type="button" class="nt-go" data-ntstart="${L.indexOf(lesson)}">Practice again</button><button type="button" class="nt-ghost" data-nthome>All lessons</button></div></div>`; return; }
    prefetch(c);
    box.innerHTML=`<div class="nt-card"><div class="nt-top"><span>${esc(lesson.name)}</span><span>${pos+1} / ${queue.length}</span></div>
      <p class="nt-lab">Say it out loud, the way you'd say it to a friend</p><p class="nt-q">${esc(c.w)}</p>
      ${shown?`<div class="nt-steps">${c.s&&c.s!==c.w&&c.s!==c.n?`<div><span class="nt-k">Step</span><span>${esc(c.s)}</span></div>`:""}<div class="nt-nat"><span class="nt-k">How people say it</span><span>${esc(c.n)}</span></div><div class="nt-mean"><span class="nt-k">Means</span><span>${esc(c.es)}</span></div></div>
        <div class="nt-row"><button type="button" class="nt-play nt-go" data-ntplay="n">🔊 Hear it</button><button type="button" class="nt-play nt-ghost" data-ntplay="w">🐢 Slow, as written</button></div>
        <p class="nt-why"><span class="nt-k">Why</span>${c.why}</p>${c.out?`<p class="nt-why nt-out"><span class="nt-k">Watch out</span>${c.out}</p>`:""}
        <div class="nt-rate">${[["miss","Missed"],["hard","Hard"],["ok","Got it"],["easy","Easy"]].map(([k,l])=>`<button type="button" data-ntrate="${k}" class="nt-r-${k}">${l}</button>`).join("")}</div>`
      :`<button type="button" class="nt-reveal" data-ntreveal>Reveal</button>`}
      <button type="button" class="nt-back" data-nthome>← All lessons</button></div>`;
    if(shown){ const b=box.querySelector('[data-ntplay="n"]'); natural(c.n,b); } }
  document.addEventListener("click",e=>{ const t=e.target.closest&&e.target.closest("[data-ntstart],[data-nthome],[data-ntreveal],[data-ntplay],[data-ntrate]"); if(!t||!t.closest("#natArea")) return;
    if(t.dataset.ntstart!=null) return start(+t.dataset.ntstart);
    if(t.hasAttribute("data-nthome")) return home();
    if(t.hasAttribute("data-ntreveal")){ shown=true; return card(); }
    const c=queue[pos]; if(!c) return;
    if(t.dataset.ntplay==="n") return natural(c.n,t);
    if(t.dataset.ntplay==="w") return natural(c.w,t,"slow");
    if(t.dataset.ntrate){ rate(c,t.dataset.ntrate); pos++; shown=false; card(); } });
  document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest('[data-pr="natural"]')) setTimeout(()=>{ if(!lesson) home(); },0); });
  document.addEventListener("keydown",e=>{ const box=area(); if(!box||!box.offsetParent||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||"")) return;
    if(e.key===" "||e.key==="Enter"){ const r=box.querySelector("[data-ntreveal]"); if(r){ e.preventDefault(); r.click(); } }
    const m={"1":"miss","2":"hard","3":"ok","4":"easy"}[e.key]; if(m){ const b=box.querySelector(`[data-ntrate="${m}"]`); if(b) b.click(); } });
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",sub); else sub();
  window.addEventListener("cs-cloud-merged",sub);
})();
