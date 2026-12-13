
/* ---- a newer Hibi is online ----
   Dec 13 2026 (Noa): fewer interruptions. Normal updates never show a bar: Hibi refreshes quietly when the person comes back
   to it after 60+ minutes away and isn't busy (typing, mid-exercise), or simply the next time they open it.
   The "Hibi just got an update" bar only shows for a must-have fix: version.json "must" (from build/MUST_UPDATE) newer than this page. */
(function(){ const BUILD="⟦build⟧"; let hiddenAt=0, shown=false;
  const busy=()=>!!(window.__csBusy&&window.__csBusy());
  async function latest(){ try{ const r=await fetch("version.json?t="+Date.now(),{cache:"no-store"}); if(!r.ok) return null; return await r.json(); }catch(e){ return null; } }
  function offer(){ if(shown) return; shown=true; const b=document.createElement("div"); b.className="cs-upd"; b.setAttribute("role","status");
    b.innerHTML='<span>✨ Hibi just got an update.</span><button type="button" class="cs-upd-go">Refresh</button><button type="button" class="cs-upd-x" aria-label="Later">×</button>';
    b.querySelector(".cs-upd-go").onclick=()=>location.reload(); b.querySelector(".cs-upd-x").onclick=()=>b.remove(); document.body.appendChild(b); }
  async function check(back){ const j=await latest(); if(!j||!j.v||j.v<=BUILD) return;
    if(back&&!busy()){ location.reload(); return; }
    if(j.must&&j.must>BUILD) offer(); }
  window.csCheckUpdate=()=>check(false);
  document.addEventListener("visibilitychange",()=>{ if(document.hidden){ hiddenAt=Date.now(); return; } const away=hiddenAt?Date.now()-hiddenAt:0; check(away>60*60*1000); });
  setInterval(()=>{ if(!document.hidden) check(false); },30*60*1000);
  setTimeout(()=>check(false),60*1000);
})();
