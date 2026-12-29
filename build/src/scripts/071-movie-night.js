/* Dec 18 2026 (Noa): club Movie Night card, next to the Secret Santa card on Home and on the Club page (side by side on computers, below it on phones).
   Sign-ups use the same RSVP as the class on Club → This week (clubVotes poll "r_<week>", opt = the weekdays the member is going to),
   so saving a seat here = "I'm going" on that week's Movie Night. Special class rule: it happens if MIN people sign up before the cutoff.
   The films are announced later: put their names in FILMS (one line each) and the card shows them. */
(function(){
  const NOA="J8D2tjQmBaaA2QN730tSfSrjfm73";
  const C={week:"2026-12-21",wd:2,date:"2026-12-22",time:"20:00",dur:90,min:4,cutH:6,zoom:"https://us06web.zoom.us/j/82201790640"};
  const FILMS=["The Call Centre · a dark British comedy-thriller (17 min)","Corporate Monster · a paranoid thriller (17 min)"];   /* Noa, Dec 19 2026; no spoilers here */
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function chileMs(iso,hm){ const [y,m,d]=iso.split("-").map(Number),[h,mi]=String(hm).split(":").map(Number),guess=Date.UTC(y,m-1,d,h,mi);
    const off=t=>{ const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Santiago",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(t)).map(x=>[x.type,x.value])); return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute)-t; };
    return guess-off(guess-off(guess)); }
  const T={start:chileMs(C.date,C.time)}; T.end=T.start+C.dur*60000; T.cut=T.start-C.cutH*3600000;
  const POLL="r_"+C.week, WD=String(C.wd);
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
  async function rsvps(){ const r=await api("POST",":runQuery",{structuredQuery:{from:[{collectionId:"clubVotes"}],where:{fieldFilter:{field:{fieldPath:"poll"},op:"EQUAL",value:S(POLL)}},limit:300}});
    return (r||[]).filter(x=>x.document).map(x=>plain(x.document)).filter(v=>v.uid); }
  const days=v=>String((v&&v.opt)||"").split(",").filter(Boolean);
  const say=t=>{ if(typeof window.toast==="function") window.toast(t); };
  const fmt=(t,o)=>new Date(t).toLocaleString("en-US",Object.assign({timeZone:"America/Santiago"},o));
  const isNoa=()=>me()===NOA&&!window.__csPreview;
  const member=()=>isNoa()||!!window.__csClub;

  /* pixel popcorn box for the corner (same idea as the Santa card's holly) */
  const POP=`<svg class="mn-pop" width="30" height="36" viewBox="0 0 15 18" shape-rendering="crispEdges" aria-hidden="true"><g fill="#FFF6D6"><rect x="2" y="2" width="4" height="3"/><rect x="5" y="0" width="5" height="4"/><rect x="9" y="2" width="4" height="3"/><rect x="1" y="5" width="13" height="2"/></g><g fill="#F2C21B"><rect x="4" y="3" width="2" height="1"/><rect x="8" y="1" width="2" height="1"/><rect x="11" y="4" width="2" height="1"/></g><g fill="#C8322B"><rect x="2" y="7" width="2" height="11"/><rect x="6" y="7" width="3" height="11"/><rect x="11" y="7" width="2" height="11"/></g><g fill="#fff"><rect x="4" y="7" width="2" height="11"/><rect x="9" y="7" width="2" height="11"/></g></svg>`;
  /* seats: one 🎟️ per person going + "+ you?" */
  const seats=(n,you)=>`<div class="sn-pile"><div class="sn-pile-h">${n?`${n} going so far`:"Be the first one in"} · <b>${n>=C.min?"it's on!":`${C.min-n} more needed`}</b></div><div class="sn-pile-row" aria-hidden="true">${"<span>🎟️</span>".repeat(n)}${you?'<span class="sn-you">+ you?</span>':""}</div></div>`;
  const when=`<div class="mn-when"><div><b>${esc(fmt(T.start,{month:"short",day:"numeric"}))}</b><span>${esc(fmt(T.start,{weekday:"long"}))}</span></div><div><b>${esc(fmt(T.start,{hour:"numeric",minute:"2-digit"}).replace(":00",""))}</b><span>Chile time</span></div><div><b>${C.dur} min</b><span>on Zoom</span></div></div>`;
  const films=()=>FILMS.length?`<div class="sn-lab">🎞️ What we're watching</div><ul class="mn-films">${FILMS.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`:`<div class="mn-tba"><span class="mn-tba-k">🎞️ Films</span><span>Noa picks them this week, announced soon</span></div>`;
  const wrap=body=>`<div class="mn-strip" aria-hidden="true"></div>${POP}<span class="sn-tag mn-tag">🎬 Club special</span>${body}`;

  let LIST=null, busy=false;
  function html(){
    const now=Date.now(), u=me(); if(!LIST) return "";
    const going=LIST.filter(v=>days(v).includes(WD)&&v.uid!==NOA), n=going.length, mine=LIST.find(v=>v.uid===u), on=!!mine&&days(mine).includes(WD);
    const live=now>=T.start-15*60000&&now<T.end;
    if(isNoa()) return wrap(`<h3 class="sn-t">Movie Night · ${n} going</h3>${when}${films()}${seats(n,false)}
      <div class="sn-rows">${going.map(v=>`<div class="sn-row"><span>${esc(v.name)}</span></div>`).join("")||'<p class="sn-muted">Nobody yet.</p>'}</div>
      <div class="sn-small">needs ${C.min}+ by ${esc(fmt(T.cut,{weekday:"short",hour:"numeric",minute:"2-digit"}))} · only you see this card</div>${live?`<a class="sn-btn" href="${C.zoom}" target="_blank" rel="noopener">🎥 Zoom link</a>`:""}`);
    if(now>=T.cut&&n<C.min&&!on) return wrap(`<h3 class="sn-t">Movie Night</h3><div class="sn-ok sn-wait">Not enough people signed up this time. We'll try again soon! 🍿</div>`);
    return wrap(`<h3 class="sn-t">Movie Night</h3><p>We watch together on Zoom, then talk about it in English. Popcorn is on you. 🍿</p>${when}${films()}
      ${on?`<div class="sn-ok">✓ Your seat is saved!${n>=C.min?" It's happening.":` We need ${C.min}+ people.`}</div>${live?`<a class="sn-btn" href="${C.zoom}" target="_blank" rel="noopener">🎥 Join on Zoom</a>`:""}<button type="button" class="sn-btn ghost" data-mngo="0">Can't make it anymore</button>`
        :(now<T.end?`<button type="button" class="sn-btn mn-btn" data-mngo="1">🍿 Save my seat</button>`:"")}
      ${seats(n,!on&&now<T.cut)}<div class="sn-small">Happens if ${C.min}+ sign up by ${esc(fmt(T.cut,{weekday:"short",hour:"numeric",minute:"2-digit"}))}</div>`);
  }
  async function render(){
    const now=Date.now(), sl=[["home","mnHome"],["club","mnClub"]].map(([w,id])=>{ const p=window.__csEvPair&&window.__csEvPair(w); if(!p) return null; let s=document.getElementById(id); if(!s){ s=document.createElement("section"); s.id=id; s.className="sn-card mn-card"; } if(s.parentElement!==p) p.append(s); return s; }).filter(Boolean);
    const off=!me()||!member()||window.__csGuest||window.__csPreview||now>T.end||!document.documentElement.classList.contains("rd");
    if(off){ sl.forEach(s=>{ s.hidden=true; s.innerHTML=""; }); return; }
    if(busy) return; busy=true; try{ LIST=await rsvps(); }catch(e){} busy=false;
    const h=html(); sl.forEach(s=>{ if(!h){ s.hidden=true; s.innerHTML=""; return; } s.hidden=false; if(s.dataset.h!==h){ s.dataset.h=h; s.innerHTML=h; } });
  }
  /* Dec 21 2026 (Noa): on computers the Movie Night card ends where its content ends; the space under it (next to the taller
     Secret Santa card) gets pencil doodles from the Hibi Tech Grunge kit (img/doodle/), as many as fit. Decoration only;
     a mouse over one smudges it a little, like a thumb on graphite. */
  const DOODLES=["globe","torus","contours","scribble","orbit","wavegrid","spiky","star"];
  /* [farthest pencil mark from the centre ÷ width, height ÷ width] of each drawing */
  const DDR={globe:[.505,1],torus:[.525,.783],contours:[.547,.993],scribble:[.524,.871],orbit:[.611,1],wavegrid:[.689,.955],spiky:[.503,.971],star:[.499,.99]};
  /* Dec 21 2026 (Noa: "less is more, more natural, not in a grid"): one big doodle plus one or two small ones, floating at
     different sizes and angles. The picks and spots change every day (same for everyone that day), never on every render. */
  /* Settings → Look & feel → "Pencil doodles" (Noa, Dec 29 2026): off = none anywhere. Saved to the account (ncs-doodles) */
  const ddNo=()=>{ try{ return /off/.test(localStorage.getItem("ncs-doodles")||""); }catch(e){ return false; } };
  window.__csDoodles=on=>{ if(on!=null) localStorage.setItem("ncs-doodles",JSON.stringify(on?"on":"off")); bkey=""; bdirty=true; doodles(); return !ddNo(); };
  function doodles(){
    if(ddNo()){ document.querySelectorAll("main>.dd-blank").forEach(x=>x.remove()); bkey=""; document.querySelectorAll("[data-ddfill]").forEach(d=>{ if(d.childElementCount) d.innerHTML=""; d.dataset.k=""; }); return; }
    document.querySelectorAll(".ev-pair").forEach(p=>{ if(!p.querySelector(":scope>.ev-doodles")){ const d=document.createElement("div"); d.className="ev-doodles"; d.dataset.ddfill=p.id; d.setAttribute("aria-hidden","true"); p.append(d); } });
    tail(); log(); blanks();   /* the corner right of each title used to have its own rule (head()); blanks() finds it now */
    /* Dec 21 2026 (Noa): doodles go in ANY empty space: a container with data-ddfill="<name>" gets filled (Today.log on Home, the Movie Night gap…) */
    document.querySelectorAll("[data-ddfill]").forEach(d=>{
      if(!d.offsetParent||d.clientHeight<64||d.clientWidth<120||(d.clientHeight<84&&d.clientWidth>d.clientHeight*1.9)){ if(d.childElementCount){ d.innerHTML=""; d.dataset.k=""; } return; }
      const H=d.clientHeight, W=d.clientWidth, key=Math.round(H/40)+"x"+Math.round(W/40); if(d.dataset.k===key&&d.childElementCount) return; d.dataset.k=key;
      /* Dec 23 2026 (Noa picked "Pure chance" from the prototype "Doodle styles"): one big doodle first, then 3 to 8 more of any size dropped
         anywhere they fit. Nobody spreads them out, so some end up close together and some alone, but they NEVER touch: each one is a circle
         (DDR = its farthest pencil mark from the centre), so that holds at any tilt (up to 70° either way). Everything stays inside its space.
         The date + the space's name decide it all: same for everyone, new at midnight Chile. */
      let r=[...(d.dataset.ddfill+"|"+Math.floor((Date.now()-3*36e5)/864e5))].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619),2166136261);
      const rnd=()=>{ r=r+0x6D2B79F5|0; let t=Math.imul(r^r>>>15,1|r); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }, rr=(a,b)=>a+rnd()*(b-a);
      const pick=DOODLES.slice(); for(let i=pick.length-1;i;i--){ const j=rnd()*(i+1)|0; [pick[i],pick[j]]=[pick[j],pick[i]]; }
      const m=Math.min(W,H), strip=W/H>2.6, B=[], gap=()=>rr(4,18);
      const drop=(R,g)=>{ for(let k=0;k<90;k++){ if(k%30===29) R*=.8; const x=rr(R+3,W-R-3), y=rr(R+3,H-R-3); if(!B.some(b=>Math.hypot(b.x-x,b.y-y)<b.R+R+g)){ B.push({x,y,R}); return; } } };
      drop(Math.min(m/2-3,250,m/2*rr(.68,.97)),0);
      const n=Math.max(3,Math.min(8,Math.round(rr(2.6,5)+W*H/75000)));
      for(let i=0;i<n;i++) drop(Math.max(12,m/2*(strip?1.15:1)*(rnd()<.35?rr(.34,.62):rr(.13,.32))),gap());
      const out=B.map((b,i)=>{ const kd=pick[i%pick.length], [f,a]=DDR[kd], w=b.R/f; return `<span class="ev-dd" style="left:${(b.x-w/2).toFixed(1)}px;top:${(b.y-w*a/2).toFixed(1)}px;--w:${w.toFixed(1)}px;--r:${rr(-70,70).toFixed(1)}deg"><canvas data-dd="${kd}"></canvas></span>`; });
      d.innerHTML=out.join(""); d.querySelectorAll("canvas[data-dd]").forEach(ddDraw);
    }); }
  /* Dec 21 2026 (Noa: "more doodles, in more places"): on computers, the empty paper at the bottom of whatever page is open
     (main keeps ~220px of room under the content, more on short pages) gets its own doodles. It sits inside main's bottom room,
     so it never pushes anything down, and each page has its own daily layout (data-ddfill="tail-<page>"). */
  function tail(){ const m=document.querySelector("main"); if(!m) return; let t=document.getElementById("ddTail");
    const off=()=>{ if(t){ t.hidden=true; t.innerHTML=""; t.dataset.k=""; } };
    if(innerWidth<900||!matchMedia("(hover:hover)").matches||document.documentElement.classList.contains("cs-simple")) return off();
    const v=[...document.querySelectorAll("main>section.view")].find(x=>!x.hidden&&x.offsetParent); if(!v) return off();
    /* everything in the page (the open view and the footer links under it), so the doodles never sit on text */
    let last=0; [...v.children,...[...m.children].filter(ch=>!ch.matches(".dd-tail,section.view"))].forEach(ch=>{ if(ch.classList.contains("dd-tail")||getComputedStyle(ch).position==="fixed") return; const r=ch.getBoundingClientRect(); if(r.height) last=Math.max(last,r.bottom); });
    const mr=m.getBoundingClientRect(), vr=v.getBoundingClientRect(), top=last-mr.top+28, h=mr.height-top-40;
    if(h<130) return off();
    if(!t){ t=document.createElement("div"); t.id="ddTail"; t.className="dd-tail"; t.setAttribute("aria-hidden","true"); m.append(t); }
    t.hidden=false; t.dataset.ddfill="tail-"+v.id; t.dataset.bleed="0";
    Object.assign(t.style,{top:top+"px",left:(vr.left-mr.left)+"px",width:vr.width+"px",height:h+"px"}); }
  /* Home, under Today.log: ALL the empty paper from the I'm stuck strip down to the next card, left of the Arrange button
     (Noa, Dec 21 2026: a short log left a big white gap, but only the thin part inside the log's own row was being measured) */
  function log(){ const m=document.querySelector("main"), rd=document.getElementById("rdHome"); if(!m) return; let t=document.getElementById("ddLog");
    const off=()=>{ if(t){ t.hidden=true; t.innerHTML=""; t.dataset.k=""; } };
    const lw=rd&&rd.offsetParent&&rd.querySelector(".rdh-logw"), lg=lw&&lw.querySelector(".rdh-log");
    if(!lg||innerWidth<900||!matchMedia("(hover:hover)").matches||document.documentElement.classList.contains("cs-simple")) return off();
    let nx=rd.nextElementSibling; while(nx&&(nx.classList.contains("rd-arr")||!nx.getBoundingClientRect().height)) nx=nx.nextElementSibling;
    const mr=m.getBoundingClientRect(), r=lw.getBoundingClientRect(), top=lg.getBoundingClientRect().bottom+10, end=nx?nx.getBoundingClientRect().top-12:rd.getBoundingClientRect().bottom, h=end-top;
    if(h<84) return off();
    if(!t){ t=document.createElement("div"); t.id="ddLog"; t.className="dd-tail"; t.dataset.ddfill="log"; t.dataset.bleed="0"; t.setAttribute("aria-hidden","true"); m.append(t); }
    t.hidden=false; Object.assign(t.style,{top:(top-mr.top)+"px",left:(r.left-mr.left)+"px",width:r.width+"px",height:h+"px"}); }
  /* Dec 23 2026 (Noa: "I see some white space on Hibi, let's see if you detect it"): the rules above only knew certain spots, so any other
     blank paper was missed. This one looks at the page itself (computers): it lays a 20px grid over the open page, marks every square with text,
     a card, a picture or a button on it, and gives the biggest blank rectangles that are left (at least 180 × 100, up to 4 a page) their doodles.
     Only bare paper counts, never the inside of a card. It looks again when the page changes, not on every tick. */
  let bkey="", bdirty=true, bobs=null, bro=null, bcost=0, braf=0;
  /* Dec 23 2026 (Noa: opening or closing a card left the doodles behind for up to 3 s, on top of the card or below the page): every box remembers
     the thing right above it (__a), and the moment the page changes size (ResizeObserver: before the screen is painted) the boxes move with it
     and the page is measured again. A box that still sits on blank paper keeps its doodles, it isn't redrawn. */
  const bfollow=m=>{ const mt=m.getBoundingClientRect().top; m.querySelectorAll(":scope>.dd-blank").forEach(t=>{ if(!t.__a||!t.__a.isConnected) return; const q=t.__a.getBoundingClientRect(); if(!q.height) return;
    const b=q.bottom-mt, d=b-t.__ab; if(Math.abs(d)>.5){ t.__ab=b; t.style.top=(parseFloat(t.style.top)+d)+"px"; } }); };
  const bresize=()=>{ const m=document.querySelector("main"); if(!m||ddNo()) return; bdirty=true; if(bcost<14) return doodles(); bfollow(m); tail(); log(); clearTimeout(braf); braf=setTimeout(doodles,120); };
  function blanks(){ const m=document.querySelector("main"); if(!m) return; const mine=()=>[...m.querySelectorAll(":scope>.dd-blank")];
    const off=()=>{ mine().forEach(x=>x.remove()); bkey=""; };
    if(innerWidth<900||!matchMedia("(hover:hover)").matches||document.documentElement.classList.contains("cs-simple")) return off();
    const v=[...document.querySelectorAll("main>section.view")].find(x=>!x.hidden&&x.offsetParent); if(!v||document.hidden) return v?0:off();
    if(!bobs){ bobs=new MutationObserver(l=>{ if(l.some(x=>!(x.target.closest&&x.target.closest(".dd-tail,.ev-doodles,#parkArea")))) bdirty=true; }); bobs.observe(m,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open","aria-expanded","aria-selected"]}); }
    if(!bro&&window.ResizeObserver){ bro=new ResizeObserver(bresize); bro.observe(m); }
    const mr=m.getBoundingClientRect(), vr=v.getBoundingClientRect(), key=v.id+Math.round(mr.height/8)+"x"+Math.round(vr.width/8); if(key===bkey&&!bdirty) return; bkey=key; bdirty=false; const t0=performance.now(); bfollow(m); const seen=[], hard=[];
    const G=20, L=vr.left, T=mr.top+16, C=Math.floor(vr.width/G), N=Math.min(700,Math.floor((mr.height-36)/G)), g=Array.from({length:N},()=>new Uint8Array(C));
    const mark=(q,p)=>{ hard.push(q); for(let y=Math.max(0,Math.floor((q.top-p-T)/G));y<Math.min(N,Math.ceil((q.bottom+p-T)/G));y++) g[y].fill(1,Math.max(0,Math.floor((q.left-p-L)/G)),Math.max(0,Math.min(C,Math.ceil((q.right+p-L)/G)))); };
    const rg=document.createRange(), clear="rgba(0, 0, 0, 0)";
    (function walk(e){ for(const x of e.children){ if(x.hidden||x.classList.contains("dd-blank")) continue;
        if(x.classList.contains("dd-tail")){ if(x.childElementCount) mark(x.getBoundingClientRect(),4); continue; }
        const c=getComputedStyle(x); if(c.display==="none"||c.visibility==="hidden"||c.position==="fixed") continue;
        const q=x.getBoundingClientRect(); if(q.height&&q.width&&x!==v) seen.push([x,q]); const box=c.backgroundColor!==clear||c.backgroundImage!=="none"||(parseFloat(c.borderLeftWidth)>0&&parseFloat(c.borderTopWidth)>0)||/^(CANVAS|IMG|svg|VIDEO|IFRAME|INPUT|TEXTAREA|SELECT|BUTTON)$/i.test(x.tagName);
        if(box&&x!==v){ if(q.width&&q.height) mark(q,4); if(c.overflow!=="visible"||/^(svg|BUTTON|IFRAME)$/i.test(x.tagName)) continue; }
        else if(parseFloat(c.borderTopWidth)>0||parseFloat(c.borderBottomWidth)>0){ if(parseFloat(c.borderTopWidth)>0) mark({left:q.left,right:q.right,top:q.top,bottom:q.top+1},0); if(parseFloat(c.borderBottomWidth)>0) mark({left:q.left,right:q.right,top:q.bottom-1,bottom:q.bottom},0); }
        for(const n of x.childNodes) if(n.nodeType===3&&n.data.trim()){ rg.selectNodeContents(n); for(const z of rg.getClientRects()) mark(x.closest("h1")?{left:z.left,right:z.right+64,top:z.top,bottom:z.bottom}:z,4); }   /* titles have a pixel icon after them */
        walk(x); } })(m);
    const found=[]; for(let k=0;k<4;k++){ let best=null, bs=0; const h=new Array(C).fill(0);
      for(let y=0;y<N;y++){ for(let x=0;x<C;x++) h[x]=g[y][x]?0:h[x]+1;
        for(let x=0;x<C;x++){ let mn=30; for(let z=x;z<C;z++){ mn=Math.min(mn,h[z]); if(mn<5) break; const w=z-x+1; if(w<9) continue; const a=w*mn; if(a>bs){ bs=a; best=[x,y-mn+1,w,mn]; } } } }
      if(!best) break;
      /* an old box that is still on blank paper and covers most of this space stays exactly as it is */
      const F={left:L+best[0]*G+6,top:T+best[1]*G+6,right:L+(best[0]+best[2])*G-6,bottom:T+(best[1]+best[3])*G-6}, area=q=>Math.max(0,q.right-q.left)*Math.max(0,q.bottom-q.top),
        cut=(a,b)=>area({left:Math.max(a.left,b.left),right:Math.min(a.right,b.right),top:Math.max(a.top,b.top),bottom:Math.min(a.bottom,b.bottom)});
      const keep=mine().find(t=>{ if(t.__v!==v.id||found.some(f=>f.t===t)) return false; const q=t.getBoundingClientRect(); return cut(q,F)>.6*area(F)&&q.bottom<=mr.bottom-16&&!hard.some(z=>cut(q,z)>1)&&!found.some(f=>cut(q,f.q)>1); });
      const q=keep?keep.getBoundingClientRect():F; found.push({q,t:keep||null});
      for(let i=best[1];i<best[1]+best[3];i++) g[i].fill(1,best[0],best[0]+best[2]);
      if(keep) for(let y=Math.max(0,Math.floor((q.top-T)/G));y<Math.min(N,Math.ceil((q.bottom-T)/G));y++) g[y].fill(1,Math.max(0,Math.floor((q.left-L)/G)),Math.max(0,Math.min(C,Math.ceil((q.right-L)/G)))); }
    const used=found.filter(f=>f.t).map(f=>f.t.dataset.ddfill); mine().forEach(t=>{ if(!found.some(f=>f.t===t)) t.remove(); });
    found.sort((a,b)=>a.q.top-b.q.top||a.q.left-b.q.left).forEach(f=>{ let t=f.t; const q=f.q; if(!t){ t=document.createElement("div"); t.className="dd-tail dd-blank"; t.dataset.bleed="0"; t.setAttribute("aria-hidden","true"); t.__v=v.id;
        let i=0; while(used.includes("blank"+i+"-"+v.id)) i++; t.dataset.ddfill="blank"+i+"-"+v.id; used.push(t.dataset.ddfill);
        Object.assign(t.style,{left:(q.left-mr.left)+"px",top:(q.top-mr.top)+"px",width:(q.right-q.left)+"px",height:(q.bottom-q.top)+"px"}); m.append(t); }
      let a=null; for(const z of seen) if(z[1].bottom<=q.top+8&&z[1].left<q.right&&z[1].right>q.left&&(!a||z[1].bottom>=a[1].bottom)) a=z;
      t.__a=a&&a[0]; t.__ab=a?a[1].bottom-mr.top:0; });
    bcost=performance.now()-t0; }
  /* each doodle is drawn on a canvas so the mouse can really smudge it: moving over the lines drags the graphite
     in the direction of the movement and leaves the smear there (until the page reloads), like a hand on pencil */
  function ddDraw(cv){ const im=new Image(); im.decoding="async"; im.onload=()=>{ const w=parseFloat(getComputedStyle(cv.parentElement).getPropertyValue("--w"))||110, pr=Math.min(devicePixelRatio||1,2);
      cv.width=Math.round(w*pr); cv.height=Math.round(w*pr*im.naturalHeight/im.naturalWidth); cv.style.width=w+"px"; cv.style.height=(w*im.naturalHeight/im.naturalWidth)+"px";
      const cx=cv.getContext("2d"); cx.drawImage(im,0,0,cv.width,cv.height); };
    im.src="img/doodle/"+cv.dataset.dd+".webp"; }
  if(matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){ let last=null, lastCv=null, tip=null;
    const local=(cv,e)=>{ const r=cv.getBoundingClientRect(), ang=(parseFloat(getComputedStyle(cv.parentElement).getPropertyValue("--r"))||0)*Math.PI/180;
      const dx=e.clientX-(r.left+r.width/2), dy=e.clientY-(r.top+r.height/2), c=Math.cos(-ang), sn=Math.sin(-ang), k=cv.width/cv.offsetWidth;
      return [(dx*c-dy*sn+cv.offsetWidth/2)*k,(dx*sn+dy*c+cv.offsetHeight/2)*k]; };
    document.addEventListener("pointermove",e=>{ if(e.pointerType!=="mouse"&&e.pointerType!=="pen") return; const cv=e.target.closest&&e.target.closest(".ev-dd canvas");
      if(!cv||!cv.width){ last=null; lastCv=null; return; } const pt=local(cv,e); if(cv!==lastCv||!last){ last=pt; lastCv=cv; return; }
      const cx=cv.getContext("2d"), R=Math.round(11*(cv.width/cv.offsetWidth)), dist=Math.hypot(pt[0]-last[0],pt[1]-last[1]); if(dist<1) return;
      const n=Math.min(40,Math.ceil(dist/1.5)), D=Math.ceil(2*R);
      if(!tip||tip.width!==D){ tip=document.createElement("canvas"); tip.width=tip.height=D; }   /* a soft round "fingertip" */
      const tx=tip.getContext("2d");
      for(let i=0;i<n;i++){ const a=[last[0]+(pt[0]-last[0])*i/n,last[1]+(pt[1]-last[1])*i/n], b=[last[0]+(pt[0]-last[0])*(i+1)/n,last[1]+(pt[1]-last[1])*(i+1)/n];
        tx.globalCompositeOperation="copy"; tx.drawImage(cv,a[0]-R,a[1]-R,D,D,0,0,D,D);
        tx.globalCompositeOperation="destination-in"; const g=tx.createRadialGradient(R,R,0,R,R,R); g.addColorStop(0,"rgba(0,0,0,1)"); g.addColorStop(1,"rgba(0,0,0,0)"); tx.fillStyle=g; tx.fillRect(0,0,D,D);
        cx.globalAlpha=.1; cx.drawImage(tip,b[0]-R,b[1]-R); }
      cx.globalAlpha=1; last=pt; },{passive:true}); }

  { let dt=0; const dl=()=>{ clearTimeout(dt); dt=setTimeout(doodles,120); }; addEventListener("resize",dl); setInterval(dl,3000);
    if(window.ResizeObserver){ const ro=new ResizeObserver(dl); const watch=()=>document.querySelectorAll(".ev-pair>.sn-card").forEach(c=>{ if(!c.dataset.ro){ c.dataset.ro="1"; ro.observe(c); } }); setInterval(watch,2000); watch(); } }
  let tm=0; const later=()=>{ clearTimeout(tm); tm=setTimeout(render,400); };
  ["cs-club","cs-hubview"].forEach(ev=>document.addEventListener(ev,later));
  window.addEventListener("cs-auth",later); window.addEventListener("hashchange",later);
  setInterval(later,5*60*1000); setTimeout(later,1800);
  document.addEventListener("click",async e=>{ const b=e.target.closest("[data-mngo]"); if(!b) return;
    const go=b.dataset.mngo==="1", u=me(); if(!u) return; b.disabled=true;
    try{ const cur=(LIST||[]).find(v=>v.uid===u), ds=new Set(days(cur)); go?ds.add(WD):ds.delete(WD);
      const opt=[...ds].sort().join(","), id="/clubVotes/"+POLL+"_"+u;
      if(!opt) await api("DELETE",id); else await api("PATCH",id,{fields:{uid:S(u),name:S((F().name&&F().name())||""),poll:S(POLL),opt:S(opt),at:I(Date.now())}});
      say(go?"🍿 Your seat is saved! See you at Movie Night.":"OK, maybe next time!");
      document.querySelectorAll(".mn-card").forEach(s=>s.dataset.h=""); await render(); }
    catch(er){ say(er.message); b.disabled=false; } });
})();
