/* ---------- usage counts (for Noa's teacher view): how often each part of the site is used, per day ---------- */
(function(){
  const DAY=()=>{ const d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
  let pend={}, timer=null;
  function flush(){
    timer=null; const keys=Object.keys(pend); if(!keys.length) return;
    const u=LS.get("ncs-usage",{})||{}, d=DAY(); u[d]=u[d]||{};
    keys.forEach(k=>{ u[d][k]=(u[d][k]|0)+pend[k]; }); pend={};
    const ds=Object.keys(u).sort((a,b)=>new Date(b)-new Date(a)); ds.slice(35).forEach(k=>delete u[k]);
    LS.set("ncs-usage",u);
  }
  window.csUse=function(k){ pend[k]=(pend[k]|0)+1; if(!timer) timer=setTimeout(flush,45000); };
  document.addEventListener("visibilitychange",()=>{ if(document.hidden) flush(); });
  window.addEventListener("pagehide",flush);
  document.addEventListener("cs-fcround",e=>{ if(!(e.detail&&e.detail.n<5)) csUse("flash"); });
  document.addEventListener("cs-modround",e=>{ const d=e.detail||{}; csUse(d.irr?"irr":d.mod?"gram":"vocab"); });
  document.addEventListener("cs-sentence",()=>csUse("sentence"));
  document.addEventListener("cs-said",()=>csUse("say"));
  document.addEventListener("click",e=>{ if(e.target.closest("#trBtn")) csUse("translate"); if(e.target.closest("[data-vlearn]")) csUse("vcards"); },true);
  /* Dec 19 2026 (Noa): what people click, so he can see what's used and what only takes space. Only Noa sees it (Hibi members → 📊 Usage);
     members aren't told. One count per click: the first rule that matches wins (specific things first, then whole cards).
     A rule's key can end in "=" to add the element's own data value (e.g. b:feed, pr:level, club:wall). Labels live in members.html (USE_C). */
  const CLICKS=[
    ["nav [data-go=\"stuck\"]","c:stuck"],["#rdHome .rdh-ticket","c:ticket-home"],[".cl-next","c:ticket-club"],
    ["#rdHome [data-rdgo=buddy]","c:buddy-note"],["#rdHome [data-rdlove]","c:thought-love"],["#rdHome .rdh-art","c:thought"],
    ["#mnHome,#mnClub","c:movie"],["#snHome,#snClub,#snGiftBtn","c:santa"],["#hmArrange","c:arrange"],
    ["#homeClub","c:home-club"],["#todayBox","c:word-day"],["#awBox","c:world"],["#rvBox","c:review"],["#dzBox","c:duels"],["#tStoic","c:stoic"],
    ["[data-recgo],.cl-rec","c:recording"],["[data-psstart]","c:stage-start"],["[data-rn]","c:note-format"],
    ["[data-bd]","b:=bd"],["[data-bdgo]","b:go"],["[data-pr]","pr:=pr"],["[data-clt]","club:=clt"]];
  document.addEventListener("click",e=>{
    if(!e.target.closest) return;
    for(const [sel,key] of CLICKS){ const el=e.target.closest(sel); if(!el) continue;
      const m=key.match(/^(.*:)=(.+)$/); let k=key;
      if(m){ const v=String(el.dataset[m[2]]||"").replace(/[^\w-]/g,"").slice(0,24); if(!v) return; k=m[1]+v; }
      csUse(k); return; }
  },true);
  document.addEventListener("cs-modround",e=>{ const d=e.detail||{}; if(d.mod&&typeof d.mod==="string") csUse("m:"+d.mod.replace(/[^\w-]/g,"").slice(0,24)); });
})();
