/* Dec 9 2026 (Noa): club Secret Santa, English edition. A Christmas card on Home (before "More for today") and on the Club page.
   Club members sign up with 3 things they like (clubVotes, poll "santa26", field likes) until Tue Dec 15, 8pm (Chile).
   The pay helper's hourly run (pay/worker.js santaRun) then draws the names, writes each person's match to users/{uid}/data/santa
   and sends a Hibi message. Each member writes their gift (a short poem + a series/book/podcast recommendation) to their own
   users/{uid}/data/santa-gift until Mon Dec 21, 14:00 (moved from Sat 19 23:59, Noa Dec 20). Reveal party: Deep Dive Monday, Dec 21, 8pm. After it, everyone finds the gift
   they received on this card. Noa sees the sign-ups, the pairs, who has sent a gift, backup gifts and a Party mode for screen sharing. */
(function(){
  const NOA="J8D2tjQmBaaA2QN730tSfSrjfm73";
  const C={id:"santa26",signup:["2026-12-15","20:00"],gift:["2026-12-21","14:00"],party:["2026-12-21","20:00"],min:6,end:"2026-12-31",zoom:"https://us06web.zoom.us/j/87831226919"};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const nl=s=>esc(s).replace(/\n/g,"<br>");
  function chileMs(iso,hm){ const [y,m,d]=iso.split("-").map(Number),[h,mi]=String(hm).split(":").map(Number),guess=Date.UTC(y,m-1,d,h,mi);
    const off=t=>{ const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Santiago",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(t)).map(x=>[x.type,x.value])); return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute)-t; };
    return guess-off(guess-off(guess)); }
  const T={cut:chileMs(...C.signup),gift:chileMs(...C.gift),party:chileMs(...C.party),end:chileMs(C.end,"23:59"),tidy:chileMs("2026-12-22","21:30")};
  const F=()=>window.__csFire, me=()=>F()&&F().uid&&F().uid();
  const S=v=>({stringValue:String(v)}), I=v=>({integerValue:String(Math.round(v))});
  async function api(method,path,body){ const f=F(); if(!f||!f.token) throw new Error("not ready");
    if(f.readOnly&&f.readOnly()&&method!=="GET"&&!/:runQuery$/.test(path)) throw new Error("View as is read-only: nothing is saved.");
    const tok=await f.token(); if(!tok) throw new Error("Please sign in again.");
    const r=await fetch(f.base+path,{method,headers:{"Authorization":"Bearer "+tok,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
    if(r.status===404) return null; if(!r.ok) throw new Error(r.status===403?"Hibi couldn't save that (no permission).":"Hibi couldn't reach the server. Try again.");
    return r.json(); }
  const val=v=>v.stringValue!=null?v.stringValue:v.integerValue!=null?+v.integerValue:v.booleanValue!=null?v.booleanValue:null;
  const plain=d=>{ const o={}; const f=(d&&d.fields)||{}; for(const k in f) o[k]=val(f[k]); return o; };
  async function getJ(uid,key){ const d=await api("GET",`/users/${uid}/data/${key}`); if(!d||!d.fields) return null; const p=plain(d); if(p.deleted) return null; try{ return JSON.parse(p.json||"null"); }catch(e){ return null; } }
  async function setJ(uid,key,obj){ await api("PATCH",`/users/${uid}/data/${key}`,{fields:{json:S(JSON.stringify(obj)),deleted:{booleanValue:false},at:{timestampValue:new Date().toISOString()}}}); }
  async function signups(){ const r=await api("POST",":runQuery",{structuredQuery:{from:[{collectionId:"clubVotes"}],where:{fieldFilter:{field:{fieldPath:"poll"},op:"EQUAL",value:S(C.id)}},limit:300}});
    return (r||[]).filter(x=>x.document).map(x=>plain(x.document)).filter(v=>v.uid&&v.opt); }   /* Dec 10 2026: Noa plays too */
  const say=t=>{ if(typeof window.toast==="function") window.toast(t); };
  const first=n=>String(n||"").trim().split(/\s+/)[0]||"";
  const fmt=t=>new Date(t).toLocaleString("en-US",{timeZone:"America/Santiago",weekday:"short",month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}).replace(/:00/,"");
  const isNoa=()=>me()===NOA&&!window.__csPreview;
  const member=()=>isNoa()||!!window.__csClub;

  /* pixel Christmas lights (same look as Home's) */
  const COLS=["#C8322B","#2F7D46","#F2C21B","#3a7bd5","#e85d9c"];
  function lights(w){ const n=Math.max(4,Math.floor(w/38)); let pts=[],s="";
    for(let i=0;i<=n;i++) pts.push([Math.round(i*w/n),6+Math.round(Math.sin(i*.8)*3)+(i%2?6:0)]);
    s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#1A1A1A" stroke-width="2"/>`;
    pts.forEach(([x,y],i)=>{ if(!i||i===n) return; const c=COLS[i%COLS.length];
      s+=`<g class="sn-b" style="--d:${(i%5)*.37}s"><rect x="${x-3}" y="${y}" width="6" height="5" fill="#1A1A1A"/><rect x="${x-5}" y="${y+5}" width="10" height="10" fill="${c}"/><rect x="${x-3}" y="${y+15}" width="6" height="3" fill="${c}"/><rect x="${x-3}" y="${y+7}" width="3" height="3" fill="#fff" opacity=".75"/></g>`; });
    return `<svg width="${w}" height="40" viewBox="0 0 ${w} 40" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`; }
  const HOLLY=`<svg class="sn-holly" width="34" height="26" viewBox="0 0 17 13" shape-rendering="crispEdges" aria-hidden="true"><g fill="#2F7D46"><rect x="0" y="4" width="7" height="3"/><rect x="1" y="3" width="5" height="1"/><rect x="1" y="7" width="5" height="1"/><rect x="9" y="4" width="7" height="3"/><rect x="10" y="3" width="5" height="1"/><rect x="10" y="7" width="5" height="1"/></g><g fill="#1F5A31"><rect x="3" y="5" width="3" height="1"/><rect x="11" y="5" width="3" height="1"/></g><g fill="#C8322B"><rect x="6" y="7" width="3" height="3"/><rect x="8" y="9" width="3" height="3"/><rect x="5" y="10" width="3" height="3"/></g></svg>`;
  const GIFTS=`<div class="sn-gifts"><div><i>✍️</i><span><b>A short poem</b> for them (4–8 lines, in English)</span></div><div><i>🎧</i><span><b>A recommendation</b>: a series, a book or a podcast picked just for them</span></div></div>`;
  const PARTY=`<p class="sn-note">🎉 Reveal party: <b>Monday Dec 21, 8pm</b> (Deep Dive Monday)</p>`;
  /* Dec 12 2026 (Noa, option B): a gift pile instead of a bar that looked "full" at 6 — one 🎁 per Santa + "+ you?", and it says it's still open */
  const meter=(n,you)=>`<div class="sn-pile"><div class="sn-pile-h">${n?`${n} Santa${n===1?"":"s"} so far`:"Be the first Santa"} · <b>${n>=C.min?"still open":`${C.min-n} more needed`}</b></div><div class="sn-pile-row" aria-hidden="true">${"<span>🎁</span>".repeat(n)}${you?'<span class="sn-you">+ you?</span>':""}</div></div>`;
  const wrap=(tag,body)=>`<div class="sn-lights"></div>${HOLLY}<span class="sn-tag ${tag[0]}">${tag[1]}</span>${body}`;

  let LIST=null, MINE=null, GIFT=null, ADMIN=null, busy=false, editing=false;
  async function load(){
    const u=me(); if(!u) return;
    const now=Date.now();
    if(isNoa()){ LIST=await signups().catch(()=>[]); if(now>=T.cut){ ADMIN=(await getJ(NOA,"t-santa").catch(()=>null))||{};
        MINE=await getJ(NOA,"santa").catch(()=>null); GIFT=MINE&&MINE.to?await getJ(NOA,"santa-gift").catch(()=>null):null;
        if(ADMIN.pairs){ const gs=await Promise.all(ADMIN.pairs.map(p=>getJ(p.uid,"santa-gift").catch(()=>null))); ADMIN.gifts={}; ADMIN.pairs.forEach((p,i)=>{ if(gs[i]&&(gs[i].poem||gs[i].title)) ADMIN.gifts[p.uid]=gs[i]; }); } } return; }
    if(now<T.cut) LIST=await signups().catch(()=>null);
    else { MINE=await getJ(u,"santa").catch(()=>null); if(MINE&&MINE.to) GIFT=await getJ(u,"santa-gift").catch(()=>null); if(!MINE) LIST=await signups().catch(()=>null); }
  }
  function giftForm(g,toName){ g=g||{}; const k=g.kind||"series";
    return `<form class="sn-form" data-snform="1"><label for="snPoem">✍️ Your poem for ${esc(first(toName))}</label><textarea id="snPoem" name="poem" rows="6" maxlength="1500" placeholder="Roses are red…  (4–8 lines, in English)">${esc(g.poem||"")}</textarea>
      <label>🎧 Your recommendation</label><div class="sn-kinds" role="radiogroup">${[["series","📺 Series"],["book","📖 Book"],["podcast","🎧 Podcast"]].map(([v,t])=>`<label class="sn-kind"><input type="radio" name="kind" value="${v}"${k===v?" checked":""}> ${t}</label>`).join("")}</div>
      <input name="title" maxlength="100" placeholder="Title (e.g. Ted Lasso)" value="${esc(g.title||"")}" aria-label="Title">
      <textarea name="why" rows="2" maxlength="300" placeholder="Why it's perfect for them, in one or two lines" aria-label="Why">${esc(g.why||"")}</textarea>
      <button type="submit" class="sn-btn">${g.poem?"💾 Save changes":"🎁 Send my gift"}</button>
      <p class="sn-small">You can change it until ${esc(fmt(T.gift))}. ${esc(first(toName))} sees it at the party.</p></form>`; }
  function html(){
    const now=Date.now(), u=me();
    if(isNoa()) return adminHTML(now);
    if(now<T.cut){ if(!LIST) return ""; const mine=LIST.find(v=>v.uid===u), n=LIST.length;
      if(mine&&!editing) return wrap(["red","🎅 Club special"],`<h3 class="sn-t">You're in! ✓</h3>${n>=C.min?`<div class="sn-ok">${n} people are in. It's on! 🎉</div>`:`<div class="sn-ok sn-wait">${n} in so far · we need ${C.min}+. Invite your club friends!</div>`}
        <div class="sn-lab">What your Santa will see</div><div class="sn-likes">${String(mine.likes||"").split(/\s*,\s*/).filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("")||'<span>(nothing yet)</span>'}</div>
        <p>On <b>${esc(fmt(T.cut))}</b> Hibi tells you who you got. Only you will see it.</p>
        <button type="button" class="sn-btn ghost" data-snedit="1">✏️ Change my likes</button><button type="button" class="sn-btn ghost" data-snleave="1">Leave Secret Santa</button>
        <div class="sn-small">Sign-ups close ${esc(fmt(T.cut))} · party Mon Dec 21</div>`);
      return wrap(["red","🎅 Club special"],`<h3 class="sn-t">Secret Santa,<br>English edition</h3><p>Join, and Hibi secretly picks a club member for you. Your gift costs nothing:</p>${GIFTS}
        <form data-snjoin="1"><label class="sn-lab" for="snLikes">Tell your Santa 3 things you like</label><input id="snLikes" name="likes" maxlength="120" placeholder="cats, true crime podcasts, reggaeton…" value="${esc(mine?mine.likes||"":"")}" required>
        ${mine?`<button type="submit" class="sn-btn">💾 Save my likes</button><button type="button" class="sn-btn ghost" data-snundo="1">Cancel</button>`:`<button type="submit" class="sn-btn">🎁 I'm in</button>`}</form>${meter(n,!mine)}<div class="sn-small">Sign-ups open until ${esc(fmt(T.cut))} · no limit</div>${PARTY}`); }
    /* after sign-ups close */
    if(MINE&&MINE.got&&now>T.party) return wrap(["green","🎁 Your gift"],gotBlock());
    if(MINE&&MINE.to) return wrap(["green","🤫 Top secret"],mineBlock(now));
    if(LIST&&LIST.some(v=>v.uid===u)) return wrap(["red","🎅 Secret Santa"],`<h3 class="sn-t">Drawing the names…</h3><p>Sign-ups are closed. Hibi draws the names within the hour and sends you a message with your person. If fewer than ${C.min} people joined, Noa decides what happens.</p>${PARTY}`);
    return "";
  }
  function gotBlock(){ { const g=MINE.got; return `<h3 class="sn-t">From your Secret Santa</h3><div class="sn-from">From <b>${esc(g.from)}</b></div>${g.poem?`<blockquote class="sn-poem">${nl(g.poem)}</blockquote>`:""}${g.title?`<div class="sn-rec"><b>${esc({series:"📺 Series",book:"📖 Book",podcast:"🎧 Podcast",website:"🌐 Website"}[g.kind]||"🎧")}: ${esc(g.title)}</b>${g.why?`<span>${esc(g.why)}</span>`:""}</div>`:""}<div class="sn-small">Merry Christmas! 🎄</div>`; } }
  function mineBlock(now){ { const open=now<T.gift, done=GIFT&&(GIFT.poem||GIFT.title);
      return `<h3 class="sn-t">Your person is…</h3><div class="sn-match"><div class="sn-who">${esc(MINE.toName)}</div>${MINE.toLikes?`<div class="sn-lk">likes: ${esc(MINE.toLikes)}</div>`:""}</div>
        ${open?(done&&!editing?`<div class="sn-ok">✅ Your gift is ready. You can still change it until ${esc(fmt(T.gift))}.</div><button type="button" class="sn-btn ghost" data-snedit="1">✏️ See / change my gift</button>`:giftForm(GIFT,MINE.toName)):(done?`<div class="sn-ok">✅ Gift sent. Now keep the secret until Monday! 🤐</div>`:`<div class="sn-ok sn-wait">The gift deadline passed. Write to Noa if you still want to send yours.</div>`)}
        <p>Come to the <b>reveal party, Monday Dec 21, 8pm</b>. Everyone guesses who their Santa was. 🎄</p>${now<T.party+3*3600000?`<a class="sn-btn" href="${C.zoom}" target="_blank" rel="noopener">🎥 Zoom link</a>`:""}<div class="sn-small">Don't tell anyone! 🤐</div>`; } }
  function adminHTML(now){
    const list=LIST||[], A=ADMIN||{};
    const mine=list.find(v=>v.uid===NOA);
    const myJoin=mine&&!editing?`<div class="sn-mine"><div class="sn-lab">🎅 You're playing too · your Santa sees</div><div class="sn-likes">${String(mine.likes||"").split(/\s*,\s*/).filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("")}</div><button type="button" class="sn-btn ghost" data-snedit="1">✏️ Change my likes</button></div>`
      :`<form class="sn-mine" data-snjoin="1"><label class="sn-lab" for="snLikes">${mine?"Your likes":"🎅 Play too? Your 3 likes"}</label><input id="snLikes" name="likes" maxlength="120" value="${esc(mine?mine.likes||"":"")}" required>${mine?`<button type="submit" class="sn-btn">💾 Save my likes</button><button type="button" class="sn-btn ghost" data-snundo="1">Cancel</button>`:`<button type="submit" class="sn-btn">🎁 I'm in</button>`}</form>`;
    if(now<T.cut) return wrap(["red","👑 Noa · Secret Santa"],`<h3 class="sn-t">Secret Santa · ${list.length} so far</h3>${meter(list.length,false)}<div class="sn-small">needs ${C.min}+ · sign-ups close ${esc(fmt(T.cut))} · names drawn right after</div>
      <div class="sn-rows">${list.map(v=>`<div class="sn-row"><span>${esc(v.name)}</span><span class="sn-muted">${esc(v.likes||"")}</span></div>`).join("")||'<p class="sn-muted">Nobody yet.</p>'}</div>${myJoin}${PARTY}`);
    if(A.cancel) return wrap(["red","👑 Noa · Secret Santa"],`<h3 class="sn-t">Cancelled</h3><p>You cancelled Secret Santa this year.</p>`);
    if(!A.drawn) return wrap(["red","👑 Noa · Secret Santa"],`<h3 class="sn-t">${list.length} signed up</h3>${A.short||list.length<C.min?`<p>Fewer than ${C.min} people joined. What do you want to do?</p><button type="button" class="sn-btn" data-snforce="1"${list.length<2?" disabled":""}>🎲 Draw anyway with ${list.length}</button><button type="button" class="sn-btn ghost" data-sncancel="1">Cancel Secret Santa</button><div class="sn-small">Names are drawn in the next hourly run after you choose.</div>`:`<p>Names are drawn in the next hourly run.</p>`}`);
    const P=A.pairs||[], G=A.gifts||{}, B=A.backup||{}, sent=P.filter(p=>G[p.uid]).length;
    /* Dec 10 2026 (Noa): he plays too, so whoever has him stays a secret on his own card until the party */
    /* the givers stay hidden (with every other name shown he could work out his own Santa); the party reveals them */
    const secret=!!(MINE&&MINE.to)&&now<T.party+3*3600000;
    const own=MINE&&MINE.got&&now>T.party?`<div class="sn-mine">${gotBlock()}</div>`:MINE&&MINE.to?`<div class="sn-mine">${mineBlock(now)}</div>`:"";
    return wrap(["red","👑 Noa · Secret Santa"],`${own}<h3 class="sn-t">${sent} / ${P.length} gifts sent</h3><div class="sn-rows">${P.map(p=>`<div class="sn-row"><span>${G[p.uid]?"✅":B[p.to]&&p.to!==NOA?"🛟":"⏳"} ${secret?"🤫 Santa":esc(p.name)}</span><span class="sn-muted">→ ${p.to===NOA?"you":esc(p.toName)}${!G[p.uid]&&!B[p.to]&&p.to!==NOA&&now>T.gift?` <button type="button" class="sn-mini" data-snbackup="${esc(p.to)}" data-snbn="${esc(p.toName)}">✍️ backup gift</button>`:""}</span></div>`).join("")}</div>
      <div class="sn-small">✅ sent · ⏳ not yet · 🛟 your backup gift. Reminders go out Thu 10:00 and Sat 12:00.${secret?" You're playing too, so the Santas stay hidden until the party.":""}</div>
      <button type="button" class="sn-btn" data-snparty="1">🎄 Party mode (share your screen)</button>`);
  }
  /* ---------- party mode: one gift per screen, then reveal the Santa ---------- */
  function party(){ const A=ADMIN||{}, P=(A.pairs||[]), G=A.gifts||{}, B=A.backup||{};
    let items=P.map(p=>{ const g=G[p.uid]||B[p.to]; return g?{to:p.toName,from:G[p.uid]?p.name:"Noa (backup Santa)",g}:null; }).filter(Boolean);
    /* random order (Noa, Dec 21 2026), kept on this device so closing and reopening Party mode doesn't reshuffle */
    let ord=null; try{ ord=JSON.parse(localStorage.getItem("sn-order")||"null"); }catch(e){}
    const names=items.map(x=>x.to);
    if(!Array.isArray(ord)||ord.length!==names.length||names.some(n=>!ord.includes(n))){ ord=names.slice(); for(let k=ord.length-1;k>0;k--){ const j=Math.floor(Math.random()*(k+1)); [ord[k],ord[j]]=[ord[j],ord[k]]; } try{ localStorage.setItem("sn-order",JSON.stringify(ord)); }catch(e){} }
    items=ord.map(n=>items.find(x=>x.to===n));
    if(!items.length){ say("No gifts yet."); return; }
    let i=0, shown=false; try{ i=Math.min(items.length-1,Math.max(0,+(localStorage.getItem("sn-pos")||0)||0)); }catch(e){} const keep=()=>{ try{ localStorage.setItem("sn-pos",String(i)); }catch(e){} }; const ov=document.createElement("div"); ov.className="sn-ov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-label","Secret Santa party");
    const draw=()=>{ const x=items[i], g=x.g; ov.innerHTML=`<div class="sn-pbox"><div class="sn-lights"></div><button type="button" class="sn-x" data-snpx="1" aria-label="Close">✕</button>
      <div class="sn-pn">🎁 ${i+1} / ${items.length}</div><div class="sn-pfor">For <b>${esc(x.to)}</b></div>${g.poem?`<blockquote class="sn-poem big">${nl(g.poem)}</blockquote>`:""}
      ${g.title?`<div class="sn-rec big"><b>${esc({series:"📺 Series",book:"📖 Book",podcast:"🎧 Podcast",website:"🌐 Website"}[g.kind]||"🎧")}: ${esc(g.title)}</b>${g.why?`<span>${esc(g.why)}</span>`:""}</div>`:""}
      <div class="sn-preveal">${shown?`🎅 Secret Santa: <b>${esc(x.from)}</b>`:`<button type="button" class="sn-btn" data-snrev="1">👀 Who was the Santa?</button>`}</div>
      <div class="sn-pnav"><button type="button" class="sn-btn ghost" data-snprev="1"${i?"":" disabled"}>← Back</button><button type="button" class="sn-btn ghost" data-snnext="1"${i<items.length-1?"":" disabled"}>Next gift →</button></div></div>`;
      paintLights(ov); };
    ov.addEventListener("click",e=>{ const t=e.target; if(t===ov||t.closest("[data-snpx]")){ ov.remove(); return; } if(t.closest("[data-snrev]")){ shown=true; draw(); }
      if(t.closest("[data-snnext]")&&i<items.length-1){ i++; shown=false; keep(); draw(); } if(t.closest("[data-snprev]")&&i){ i--; shown=false; keep(); draw(); } });
    document.body.appendChild(ov); draw(); }
  /* ---------- backup gift (Noa writes it for someone whose Santa didn't send one) ---------- */
  function backup(to,toName){ const ov=document.createElement("div"); ov.className="sn-ov"; ov.innerHTML=`<div class="sn-pbox small"><button type="button" class="sn-x" data-snpx="1" aria-label="Close">✕</button><h3 class="sn-t">Backup gift for ${esc(toName)}</h3>${giftForm((ADMIN.backup||{})[to],toName).replace('data-snform="1"','data-snbform="'+esc(to)+'"')}</div>`;
    ov.addEventListener("click",e=>{ if(e.target===ov||e.target.closest("[data-snpx]")) ov.remove(); }); document.body.appendChild(ov); }
  async function saveNoa(patch){ const cur=(await getJ(NOA,"t-santa"))||{}; Object.assign(cur,patch(cur)); await setJ(NOA,"t-santa",cur); ADMIN=Object.assign(ADMIN||{},cur); }

  /* ---------- placing the card on Home and on the Club page ---------- */
  function paintLights(root){ root.querySelectorAll(".sn-lights").forEach(l=>{ const w=Math.round(l.parentElement.getBoundingClientRect().width)+28; if(w<60||l.dataset.w==String(w)) return; l.dataset.w=String(w); l.innerHTML=lights(w); }); }
  /* Dec 18 2026 (Noa): the card now sits in a pair box (#evHome / #evClub) next to the Movie Night card (071), side by side on computers */
  function pair(id){ let p=document.getElementById(id); if(!p){ p=document.createElement("div"); p.id=id; p.className="ev-pair"; } return p; }
  window.__csEvPair=function(where){ const home=document.getElementById("v-notes"), rd=document.getElementById("rdHome");
    if(where==="home"){ if(!home||!rd) return null; const p=pair("evHome"), more=document.getElementById("rdMore"), arr=rd.nextElementSibling&&rd.nextElementSibling.classList.contains("rd-arr")?rd.nextElementSibling:rd;
      if(more&&more.parentElement===arr.parentElement){ if(p.nextElementSibling!==more) more.before(p); } else if(arr.nextElementSibling!==p) arr.after(p); return p; }
    const cm=document.getElementById("clubMain"); if(!cm) return null; const p=pair("evClub"); if(p.nextElementSibling!==cm) cm.before(p); return p; };
  function slot(where,id){ const p=window.__csEvPair(where); if(!p) return null; let s=document.getElementById(id); if(!s){ s=document.createElement("section"); s.id=id; s.className="sn-card"; } if(s.parentElement!==p) p.prepend(s); return s; }
  function slots(){ return [slot("home","snHome"),slot("club","snClub")].filter(Boolean); }
  /* Dec 22 2026 (Noa): once Movie Night is over (T.tidy) the big cards leave Home and the Club page, and whoever got a gift keeps a small
     "🎁 My gift" button left of the Instagram group button (same height). It opens their Christmas letter (same look as the images Noa sent to the
     Instagram group) with a "Say thank you" button that opens a private message to their Santa, already written; they can change it before sending.
     Letters: users/{uid}/data/santa.cards [{to,from,poem,ps,title,why,bud,fbud,thanks:[{uid,name}]}], written by the pay helper (santaCards). */
  let CARDS=null, cardsFor="";
  async function giftBtn(){
    const row=document.querySelector("#v-club .cl-h1row"), ig=row&&row.querySelector(".cl-igtop"); let b=document.getElementById("snGiftBtn"); const now=Date.now(), u=me();
    const h1=row&&row.querySelector("h1"), off=()=>{ if(b) b.hidden=true; if(h1) h1.style.paddingRight=""; };
    if(!row||!u||now<T.tidy||now>T.end||!member()||window.__csGuest||window.__csPreview||!document.documentElement.classList.contains("rd")) return off();
    if(cardsFor!==u){ cardsFor=u; CARDS=null; try{ const d=await getJ(u,"santa"); CARDS=(d&&d.cards)||(d&&d.got?[{to:"you",from:d.got.from,poem:d.got.poem||"",ps:"P.S. A recommendation for you",title:d.got.title||"",why:d.got.why||"",thanks:[]}]:null); }catch(e){ cardsFor=""; } }
    if(!CARDS||!CARDS.length) return off();
    if(!b){ b=document.createElement("button"); b.type="button"; b.id="snGiftBtn"; b.className="sn-giftbtn"; b.title="Your Secret Santa gift"; b.setAttribute("aria-label","My Secret Santa gift"); b.innerHTML='<span aria-hidden="true">🎁</span><span class="sn-gl">My gift</span>'; }
    if(ig?ig.previousElementSibling!==b:b.parentElement!==row) ig?ig.before(b):row.append(b);
    b.hidden=false; const w=ig&&!ig.hidden&&ig.offsetWidth?ig.offsetWidth+10:0; b.style.right=w+"px"; if(b.offsetWidth&&h1) h1.style.paddingRight=(w+b.offsetWidth+12)+"px";
  }
  function letter(){ if(!CARDS) return; const ov=document.createElement("div"); ov.className="sn-ov sl-ov"; ov.setAttribute("role","dialog"); ov.setAttribute("aria-modal","true"); ov.setAttribute("aria-label","Your Secret Santa gift");
    const pic=(p,c)=>/^img\/santa\/\d+\.svg$/.test(p||"")?`<img class="${c}" src="${p}" alt="">`:"";
    ov.innerHTML=`<div class="sl-stack">${CARDS.map((c,i)=>`<article class="sl"><div class="sl-in">${i?"":'<button type="button" class="sn-x" data-snpx="1" aria-label="Close">✕</button>'}
      <header class="sl-h"><div class="sl-tf"><div>To: <b>${esc(c.to)}</b></div><div>From: <b>${esc(c.from)}</b></div></div><div class="sl-stamp"><div>${pic(c.fbud,"")}</div><span aria-hidden="true">DEC 21<br>2026</span></div></header>
      <p class="sl-poem">${nl(c.poem)}</p>${c.title?`<div class="sl-ps">${pic(c.bud,"sl-me")}<div><small>${esc(c.ps)}</small><b>${esc(c.title)}</b><span>${nl(c.why)}</span></div></div>`:""}
      <footer>Noa's English Club · Secret Santa 2026</footer></div>${(c.thanks||[]).length?`<div class="sl-ty">${c.thanks.map(t=>`<button type="button" class="sn-btn" data-snty="${esc(t.uid)}" data-snn="${esc(t.name)}">💌 Say thank you to ${esc(first(t.name))}</button>`).join("")}</div>`:""}</article>`).join("")}</div>`;
    const back=document.activeElement, close=()=>{ ov.remove(); document.removeEventListener("keydown",key,true); }, key=e=>{ if(e.key==="Escape"){ e.stopPropagation(); close(); if(back&&back.focus) back.focus(); } };
    ov.addEventListener("click",e=>{ if(e.target===ov||e.target.classList.contains("sl-stack")||e.target.closest("[data-snpx]")){ close(); return; }
      const t=e.target.closest("[data-snty]"); if(t){ close(); window.__clubDM&&window.__clubDM(t.dataset.snty,t.dataset.snn,`Hi ${first(t.dataset.snn)}! Thank you so much for my Secret Santa gift 🎁`); } });
    document.addEventListener("keydown",key,true); document.body.appendChild(ov); const x=ov.querySelector(".sn-x"); if(x) x.focus(); }
  addEventListener("resize",()=>giftBtn());
  document.addEventListener("click",e=>{ if(e.target.closest("#snGiftBtn")) letter(); });
  async function render(force){
    giftBtn().catch(()=>{});
    const now=Date.now(), sl=slots();
    const off=!me()||!member()||window.__csGuest||window.__csPreview||now>=T.tidy||(!document.documentElement.classList.contains("rd"));
    if(off){ sl.forEach(s=>{ s.hidden=true; s.innerHTML=""; }); return; }
    if(busy) return; if(!force&&sl.some(s=>s.contains(document.activeElement)&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))) return;
    busy=true; try{ await load(); }catch(e){} busy=false;
    const h=html(); sl.forEach(s=>{ if(!h){ s.hidden=true; s.innerHTML=""; return; } s.hidden=false; if(s.dataset.h!==h){ s.dataset.h=h; s.innerHTML=h; } paintLights(s); });
  }
  let tm=0; const later=(f)=>{ clearTimeout(tm); tm=setTimeout(()=>render(f),250); };
  ["cs-club","cs-hubview"].forEach(ev=>document.addEventListener(ev,()=>later()));
  window.addEventListener("cs-auth",()=>later()); window.addEventListener("hashchange",()=>later()); addEventListener("resize",()=>document.querySelectorAll(".sn-card").forEach(paintLights));
  setInterval(()=>later(),5*60*1000); setTimeout(()=>later(),1500);
  document.addEventListener("submit",async e=>{ const f=e.target;
    if(f.matches("[data-snjoin]")){ e.preventDefault(); const likes=f.likes.value.trim().slice(0,120); if(!likes){ f.likes.focus(); return; }
      try{ await api("PATCH","/clubVotes/"+C.id+"_"+me(),{fields:{uid:S(me()),name:S((F().name&&F().name())||""),poll:S(C.id),opt:S("1"),likes:S(likes),at:I(Date.now())}}); say(editing?"💾 Your likes are saved.":"🎅 You're in! Hibi tells you your person on Dec 15."); editing=false; document.querySelectorAll(".sn-card").forEach(s=>s.dataset.h=""); render(true); }catch(er){ say(er.message); } }
    if(f.matches("[data-snform]")||f.matches("[data-snbform]")){ e.preventDefault(); const g={poem:f.poem.value.trim().slice(0,1500),kind:(f.querySelector("input[name=kind]:checked")||{}).value||"series",title:f.title.value.trim().slice(0,100),why:f.why.value.trim().slice(0,300),at:Date.now()};
      if(!g.poem||!g.title){ say("Write your poem and the title of your recommendation."); return; }
      try{ if(f.dataset.snbform){ const to=f.dataset.snbform; await saveNoa(cur=>({backup:Object.assign({},cur.backup,{[to]:Object.assign(g,{backup:true})})})); f.closest(".sn-ov").remove(); say("🛟 Backup gift saved."); render(true); return; }
        await setJ(me(),"santa-gift",g); GIFT=g; editing=false; say("🎁 Gift saved! Shh…"); render(true); }catch(er){ say(er.message); } } });
  document.addEventListener("click",async e=>{ const t=e.target;
    /* Dec 10 2026 (Laura): "Change my likes" did nothing (the reload put the card back to "You're in"): now it opens the form with her likes filled in */
    if(t.closest("[data-snedit]")){ editing=true; document.querySelectorAll(".sn-card").forEach(s=>s.dataset.h=""); await render(true); if(Date.now()<T.cut){ const inp=[...document.querySelectorAll(".sn-card #snLikes")].find(x=>x.offsetParent); if(inp){ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); } } return; }
    if(t.closest("[data-snundo]")){ editing=false; document.querySelectorAll(".sn-card").forEach(s=>s.dataset.h=""); render(true); return; }
    if(t.closest("[data-snleave]")){ try{ await api("DELETE","/clubVotes/"+C.id+"_"+me()); say("You left Secret Santa."); render(true); }catch(er){ say(er.message); } return; }
    if(t.closest("[data-snforce]")){ try{ await saveNoa(()=>({force:true,cancel:false})); say("🎲 Names are drawn in the next hourly run."); render(true); }catch(er){ say(er.message); } return; }
    if(t.closest("[data-sncancel]")){ try{ await saveNoa(()=>({cancel:true})); say("Secret Santa cancelled."); render(true); }catch(er){ say(er.message); } return; }
    const b=t.closest("[data-snbackup]"); if(b){ backup(b.dataset.snbackup,b.dataset.snbn); return; }
    if(t.closest("[data-snparty]")){ party(); return; } });
})();
