
/* Sin Nervios course page (Noa, Dec 20 2026): its own menu item for the course's students (and Noa).
   Students read their own users/{uid}/data/sn-view (written by tools/hubsync.py course-sync: the course info, the 4 classes with
   recordings + recaps, and ONLY their own notes from Noa). Noa reads the master copy in his t-hubmeta.snCourse (everyone + all notes).
   Nothing here writes. Recordings, recaps, notes and the Zoom link are added by Claude with hubsync (course-set / course-class / course-note). */
(function(){
  const NOA="J8D2tjQmBaaA2QN730tSfSrjfm73";
  const F=()=>window.__csFire, me=()=>{ try{ return F()&&F().uid&&F().uid(); }catch(e){ return null; } };
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  /* tiny text format for recaps and notes: **bold**, *italic*, "- " bullets, blank line = new paragraph */
  const md=t=>{ const inl=x=>esc(x).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/\*(.+?)\*/g,"<i>$1</i>");
    return String(t||"").trim().split(/\n\s*\n/).map(b=>{ const L=b.split("\n"); return L.every(l=>/^\s*[-•]\s+/.test(l))?`<ul>${L.map(l=>`<li>${inl(l.replace(/^\s*[-•]\s+/,""))}</li>`).join("")}</ul>`:`<p>${L.map(inl).join("<br>")}</p>`; }).join(""); };
  const okUrl=u=>/^https:\/\//.test(String(u||""));
  async function getJ(uid,key){ const f=F(); if(!f||!f.token) throw new Error("not ready"); const tok=await f.token(); if(!tok) return null;
    const r=await fetch(f.base+`/users/${uid}/data/${key}`,{headers:{"Authorization":"Bearer "+tok}}); if(r.status===404||r.status===403) return null; if(!r.ok) throw new Error("net");
    const d=await r.json(); const x=(d&&d.fields)||{}; if(x.deleted&&x.deleted.booleanValue) return null; try{ return JSON.parse((x.json&&x.json.stringValue)||"null"); }catch(e){ return null; } }
  /* Chile time helpers (classes are 20:00–21:30 Chile time) */
  function chileMs(iso,hm){ const [y,m,d]=iso.split("-").map(Number),[h,mi]=String(hm).split(":").map(Number),guess=Date.UTC(y,m-1,d,h,mi);
    const off=t=>{ const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Santiago",hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(t)).map(x=>[x.type,x.value])); return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour%24,+p.minute)-t; };
    return guess-off(guess-off(guess)); }
  const dayTxt=iso=>{ try{ return new Date(iso+"T12:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}); }catch(e){ return iso; } };
  const clp=n=>"$"+Math.round(+n||0).toLocaleString("es-CL");
  /* Noa's payment tracker (Dec 20 2026): members[].pay = [{date,amount,cur,method,ref,fee,note}], members[].boleta; added with hubsync course-pay / course-boleta */
  /* paidBy = the full name of whoever paid for both places (dúo); set with hubsync course-duo */
  const payBox=m=>{ if(m.paidBy&&!(m.pay||[]).length) return `<div class="snv-pay is-paid"><span class="snv-tag">✓ Paid</span><div class="snv-pr">Dúo: included in ${esc(m.paidBy)}'s payment</div></div>`;
    const ps=(m.pay||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))), sum=ps.reduce((a,p)=>a+(+p.amount||0),0);
    const rows=ps.map(p=>`<div class="snv-pr">${esc(p.date?dayTxt(p.date):"")} · <b>${esc(p.cur==="USD"?"US$"+p.amount:clp(p.amount))}</b> · ${esc(p.method||"")}${p.fee?` <span class="snv-wait">(fee ${clp(p.fee)})</span>`:""}${p.ref?` <span class="snv-wait">#${esc(p.ref)}</span>`:""}${p.note?` · ${esc(p.note)}`:""}</div>`).join("");
    return `<div class="snv-pay ${ps.length?"is-paid":"is-pend"}"><span class="snv-tag">${ps.length?"✓ Paid "+(m.due&&sum<m.due?"(partly)":""):"No payment yet"}</span>${ps.length?` <span class="snv-boleta">${m.boleta?"📄 Boleta: "+esc(m.boleta===true?"issued":m.boleta):"📄 Boleta: not issued"}</span>`:""}${rows}</div>`; };
  let D=null, noa=false, loaded=false;
  function nav(){ const b=document.getElementById("navSinNervios"); if(b) b.hidden=!D; }
  function render(){
    const box=document.getElementById("snvArea"); if(!box) return;
    if(!D){ box.innerHTML=`<p class="muted">${loaded?"This page is for the students of the Sin Nervios course.":"Loading your course…"}</p>`; return; }
    const time=D.time||["20:00","21:30"], now=Date.now(), cls=(D.classes||[]).slice().sort((a,b)=>a.n-b.n);
    const st=c=>{ const s=chileMs(c.date,time[0]), e=chileMs(c.date,time[1]); return now>=e?"done":now>=s-15*60000?"live":"soon"; };
    const next=cls.find(c=>st(c)!=="done");
    const zoom=okUrl(D.zoom)?`<a class="snv-zoom" href="${esc(D.zoom)}" target="_blank" rel="noopener">🎥 Join on Zoom</a>`:`<span class="snv-zsoon">Zoom link: Noa adds it here before the first class</span>`;
    let h="";
    if(noa) h+=`<div class="snv-noa">👀 <b>Only you see this box.</b> Your students see this same page, but only their own notes. To add the Zoom link, a recording, a recap or a note for someone, just tell Claude.</div>`;
    if(next){ const live=st(next)==="live";
      h+=`<div class="snv-next${live?" is-live":""}"><div class="snv-k">${live?"● Live now":"Next class"} · ${esc(next.n)} / ${cls.length}</div>
        <div class="snv-when"><b>${esc(dayTxt(next.date))}</b><span>${esc(time[0])}–${esc(time[1])} · Chile time</span></div>
        <div class="snv-t">${esc(next.title||"")}</div>${next.topic?`<p class="snv-tp">${esc(next.topic)}</p>`:""}<div class="snv-acts">${zoom}</div></div>`; }
    else h+=`<div class="snv-next snv-fin"><div class="snv-k">Course finished 🎉</div><div class="snv-t">You did it. Four classes of speaking without freezing.</div>${D.clubWeeks?`<p class="snv-tp">Your gift: <b>${esc(D.clubWeeks)} free weeks in Noa's English Club</b>. Noa turns them on for you, and you'll see the Club in your menu.</p>`:""}</div>`;
    h+=`<h2 class="snv-h">The ${cls.length} classes</h2><ol class="snv-list">`+cls.map(c=>{ const s=st(c);
      /* Jan 2 2027 (Noa): Zoom recordings last a week: "until" = last day to watch; after it only the recap and the board stay */
      const gone=c.until&&Date.now()>chileMs(c.until,"23:59"), untilTxt=c.until&&!gone?`<span class="snv-until">Watch it until ${esc(dayTxt(c.until))}</span>`:"";
      const rec=okUrl(c.rec)&&!gone?`<a class="snv-btn" href="${esc(c.rec)}" target="_blank" rel="noopener">▶ Watch the recording</a>${untilTxt}`:s==="done"&&!c.rec?`<span class="snv-wait">Recording: coming soon</span>`:"";
      const brd=c.board&&Array.isArray(c.board.cards)&&c.board.cards.length?`<button type="button" class="snv-btn snv-brd" data-board="sn|${esc(c.n)}">🧩 Live board</button>`:"";
      const recap=c.recap?`<details class="snv-recap"><summary>📝 Class recap</summary><div class="snv-md">${md(c.recap)}</div></details>`:"";
      return `<li class="snv-c snv-${s}"><div class="snv-cn">${esc(c.n)}</div><div class="snv-cb"><div class="snv-cd">${esc(dayTxt(c.date))} · ${esc(time[0])}${s==="done"?' · <span class="snv-ok">✓ done</span>':s==="live"?' · <span class="snv-lv">live now</span>':""}</div>
        <div class="snv-ct">${esc(c.title||"")}</div>${c.topic?`<div class="snv-ctp">${esc(c.topic)}</div>`:""}${rec||brd||recap?`<div class="snv-cx">${rec}${brd}${recap}</div>`:""}</div></li>`; }).join("")+`</ol>`;
    if(noa){ const ms=D.members||[], N=D.notes||{};
      const tot=ms.reduce((n,m)=>n+(m.pay||[]).reduce((a,p)=>a+(+p.amount||0),0),0), paidN=ms.filter(m=>(m.pay||[]).length||m.paidBy).length;
      h+=`<h2 class="snv-h">Who's in (${ms.length})</h2>`+(ms.length?`<p class="snv-sum">💰 <b>${clp(tot)}</b> collected · ${paidN} of ${ms.length} paid${ms.length-paidN?` · ${ms.length-paidN} no payment yet`:""}</p>`:"")+(ms.length?`<ul class="snv-who">${ms.map(m=>{ const ns=(m.uid&&N[m.uid])||[]; return `<li><div class="snv-wn"><b>${esc(m.name||m.email||"?")}</b>${m.uid?"":' <span class="snv-wait">not signed in to Hibi yet</span>'}</div>${payBox(m)}${ns.length?`<div class="snv-wnotes">${ns.slice().reverse().map(n=>`<div class="snv-note"><div class="snv-nd">${esc(n.date?dayTxt(n.date):"")}</div><div class="snv-md">${md(n.text)}</div></div>`).join("")}</div>`:'<div class="snv-wait">No notes yet</div>'}</li>`; }).join("")}</ul>`:`<p class="muted">Nobody yet. When someone signs up, tell Claude their email and they'll appear here (and get this page).</p>`); }
    else { const ns=D.myNotes||[];
      h+=`<h2 class="snv-h">Noa's notes for you</h2>`+(ns.length?ns.slice().reverse().map(n=>`<div class="snv-note"><div class="snv-nd">${esc(n.date?dayTxt(n.date):"")}</div><div class="snv-md">${md(n.text)}</div></div>`).join(""):`<p class="snv-empty">After the classes, Noa leaves you a note here: what went well and what to work on next. Only you can see it.</p>`); }
    h+=`<h2 class="snv-h">How it works</h2><ul class="snv-how">
      <li><b>${cls.length} Tuesdays</b>, ${esc(time[0])}–${esc(time[1])} (Chile time), live on Zoom. Small group: max 6 people.</li>
      <li>Every class is <b>recorded</b>, only for this group. Missed one? Watch it here during the week after the class.</li>
      <li>After each class you get a <b>recap</b> with the phrases from that day, the class's <b>live board</b> (save any phrase to My notebook), and Noa's notes for you.</li>
      ${D.clubWeeks?`<li>Finish the course and you get <b>${esc(D.clubWeeks)} free weeks</b> in Noa's English Club.</li>`:""}
      <li>Questions? <button type="button" class="snv-link" data-go="feedback">Write to Noa</button></li></ul>`;
    window.__snBoards={}; cls.forEach(c=>{ if(c.board&&Array.isArray(c.board.cards)) window.__snBoards[c.n]=c.board; });   // opened by the club's board viewer (data-board="sn|N")
    box.innerHTML=h;
  }
  async function load(){ const u=me(); if(!u) return false;
    noa=u===NOA;
    try{ if(noa){ const m=await getJ(NOA,"t-hubmeta"); D=(m&&m.snCourse)||null; } else D=await getJ(u,"sn-view"); }catch(e){ return false; }
    if(D&&D.hide) D=null;
    loaded=true; nav(); render(); kick(); return true; }
  /* Dec 21 2026 (Noa): only the course's students (and Noa) ever see this page: anyone else who lands on #sinnervios goes to Home */
  function kick(){ if(!loaded||D) return; const v=document.getElementById("v-sinnervios"); if(v&&!v.hidden){ if(window.csGo) window.csGo("notes"); else location.replace("#notes"); } }
  window.addEventListener("hashchange",()=>setTimeout(kick,0));
  let tries=0; (function tick(){ load().then(ok=>{ if(!ok&&++tries<40) setTimeout(tick,1500); }); })();
  document.addEventListener("click",e=>{ if(e.target.closest('[data-go="sinnervios"]')) setTimeout(()=>{ render(); kick(); },0); });
  setInterval(()=>{ const v=document.getElementById("v-sinnervios"); if(v&&!v.hidden&&D) render(); },60000);   /* "next class" / "live now" stay current */
  window.__csSinNervios=()=>D; window.__csSnReload=()=>load();
})();
