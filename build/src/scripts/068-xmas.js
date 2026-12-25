/* Christmas on Home (Noa chose prototype C, Dec 4 2026): pixel string lights along the top of the notebook page
   and a taped "N days to Christmas" tag. Shows Dec 1 – Jan 1 (from Dec 25: "Happy holidays!"; Noa, Dec 25 2026). Hidden in Simple mode and when printing. */
(function(){
  const H=document.documentElement;
  function daysLeft(){ const n=new Date(); if(n.getMonth()===0&&n.getDate()===1) return 0; if(n.getMonth()!==11) return null; return Math.max(0,25-n.getDate()); }
  const COLS=["#d6382c","#2f8f4e","#f2c21b","var(--pop)","#3a7bd5","#e85d9c"];
  function lights(w){ const step=40, n=Math.max(4,Math.floor(w/step)); let pts=[], s="";
    for(let i=0;i<=n;i++){ const x=Math.round(i*w/n), y=6+Math.round(Math.sin(i*0.8)*3)+(i%2?6:0); pts.push([x,y]); }
    s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
    pts.forEach(([x,y],i)=>{ if(i===0||i===n) return; const c=COLS[i%COLS.length];
      s+=`<g class="xm-b" style="--d:${(i%5)*0.37}s"><rect x="${x-3}" y="${y}" width="6" height="5" fill="var(--ink)"/><rect x="${x-5}" y="${y+5}" width="10" height="10" fill="${c}"/><rect x="${x-3}" y="${y+15}" width="6" height="3" fill="${c}"/><rect x="${x-3}" y="${y+7}" width="3" height="3" fill="#fff" opacity=".75"/>`;
      for(let k=0;k<6;k++) s+=`<rect class="xm-g" x="${x-9+((k*7)%18)}" y="${y+2+((k*5)%20)}" width="2" height="2" fill="${c}" opacity=".45"/>`;
      s+=`</g>`; });
    return `<svg width="${w}" height="40" viewBox="0 0 ${w} 40" shape-rendering="crispEdges" aria-hidden="true">${s}</svg>`; }
  function paint(){ const home=document.getElementById("rdHome"); if(!home) return; let box=home.querySelector(".xm-box"); const d=daysLeft();
    if(d==null||!H.classList.contains("rd")){ if(box) box.remove(); home.classList.remove("xm-on"); return; }
    home.classList.add("xm-on");
    const txt=d===0?"Happy holidays!":d===1?"1 day to Christmas":d+" days to Christmas";
    const hw=Math.round(home.getBoundingClientRect().width); if(hw<200) return; /* Home is hidden (another page is open): wait until it shows (Dec 7 2026) */
    if(!box){ box=document.createElement("div"); box.className="xm-box"; box.setAttribute("aria-hidden","true"); home.prepend(box); }
    /* never wider than the screen: 1px past the edge let phones slide the whole page sideways (Noa, Dec 18 2026) */
    const w=Math.max(200,Math.min(hw+60,Math.floor(document.documentElement.clientWidth-box.getBoundingClientRect().left)));
    if(box.dataset.w==String(w)&&box.dataset.t===txt) return;
    box.dataset.w=String(w); box.dataset.t=txt;
    box.innerHTML=`<div class="xm-lights">${lights(w)}</div><div class="xm-tag"><span class="xm-tape"></span>${txt}</div>`; }
  let t=0; const later=()=>{ clearTimeout(t); t=setTimeout(paint,80); };
  addEventListener("resize",later); document.addEventListener("cs-hubview",later); window.addEventListener("cs-auth",later);
  /* Home re-renders itself: put the lights back when it does */
  function watch(){ const home=document.getElementById("rdHome"); if(!home) return setTimeout(watch,500); new MutationObserver(()=>{ if(!home.querySelector(".xm-box")) later(); }).observe(home,{childList:true}); if(window.ResizeObserver) new ResizeObserver(later).observe(home); paint(); }
  watch(); setInterval(paint,60*60*1000);
})();
