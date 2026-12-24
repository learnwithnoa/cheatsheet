
/* Lazy pieces (Dec 24 2026): the question banks, the lessons and the older What's new entries are big, and Home doesn't need them.
   They load a moment after the page (or right away when something asks for one), so Home opens faster on phones.
   window.__lz("banks") -> a promise with what the piece returns. A piece calls window.__lzGot(name, fn) when it arrives.
   The map is filled in by build/parts/post_zzz_split.py; sw.js keeps the files for offline. */
(function(){
  const MAP=/*LZMAP*/{}, P={}, got={};
  window.__lzGot=(n,fn)=>{ got[n]=fn; };
  window.__lz=n=>P[n]||(P[n]=new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=MAP[n]; s.async=true;
    const bad=e=>{ delete P[n]; s.remove(); no(e||new Error("lazy piece "+n)); };
    s.onerror=()=>bad(); s.onload=()=>{ if(!got[n]) return bad(); try{ ok(got[n]()); }catch(e){ bad(e); } };
    document.head.appendChild(s); }));
  /* fetched in the quiet moment after Home is up (not in the small frames of the teacher pages) */
  if(!/[?&]tb=1/.test(location.search)) addEventListener("load",()=>setTimeout(()=>{ const go=()=>["banks","lessons"].forEach(n=>window.__lz(n).catch(()=>{}));
    window.requestIdleCallback?requestIdleCallback(go,{timeout:3000}):go(); },1500));
})();
