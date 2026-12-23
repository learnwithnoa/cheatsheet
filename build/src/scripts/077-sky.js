/* The sky of the Buddy park (Noa, Dec 23 2026): five times of day, dawn / day / sunset / twilight / night, on each person's own local time, fading slowly
   from one to the next. Used by the mini park in the "who's here" pop-up (075), the big park's ✨ Auto scene and the study music room's window (buddy.js).
   Sunrise and sunset are worked out here (no internet) from the person's city: the one they picked on the members map, their time zone's city, or the one Home's
   weather found. No city = 6:30 and 20:00.
   window.__csSky = { state(date) → {k phase, v colours, f 0..1 the sun's way across the sky}, small() / big() layers, paint(el) }. An element with [data-sky] is repainted every minute. */
(function(){
  const P={night:{s1:"#0d1433",s2:"#1a2550",s3:"#2b3a68",g1:"#264a2c",g2:"#34603a",sun:"#8fa4d8",stars:1,halo:0,dim:.55},
    dawn:{s1:"#8fb0dc",s2:"#f3b3b4",s3:"#ffdcae",g1:"#86b382",g2:"#a5c98e",sun:"#fff0b8",stars:0,halo:.55,dim:.92},
    day:{s1:"#a9dcff",s2:"#bfe6ff",s3:"#d8f0ff",g1:"#9bd88a",g2:"#b9dd8a",sun:"#ffe26a",stars:0,halo:.12,dim:1},
    sunset:{s1:"#7d5f9f",s2:"#ee7f68",s3:"#ffc061",g1:"#84a350",g2:"#b3b356",sun:"#ffdf80",stars:0,halo:.6,dim:.86},
    twilight:{s1:"#1f1f54",s2:"#533a83",s3:"#b0669c",g1:"#3b5f4a",g2:"#4d7552",sun:"#ff9f86",stars:.45,halo:0,dim:.68}};
  const R=Math.PI/180, get=k=>{ try{ return JSON.parse(localStorage.getItem(k)||"null"); }catch(e){ return null; } };
  /* a city only counts when its midday fits the device's clock (someone travelling keeps their local time) */
  function place(off){ const tz=(()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){ return ""; } })();
    const me=get("ncs-mapme"), t=get("cs-maptz"), w=get("cs-wx"), L=[];
    if(me&&!me.c&&!me.off) L.push([+me.la,+me.lo]); if(t&&t.tz===tz&&t.loc) L.push([+t.loc.la,+t.loc.lo]); if(w&&w.tz===tz) L.push([+w.lat,+w.lon]);
    return L.find(x=>isFinite(x[0])&&isFinite(x[1])&&Math.abs(x[1]/15-off)<3.6)||null; }
  function sun(d){ const off=-d.getTimezoneOffset()/60, p=place(off); if(!p) return [390,1200];
    const day=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5), b=2*Math.PI*(day-81)/364, eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b);
    const dec=23.44*Math.sin(2*Math.PI*(284+day)/365)*R, la=p[0]*R, c=(Math.sin(-.833*R)-Math.sin(la)*Math.sin(dec))/(Math.cos(la)*Math.cos(dec));
    const h=Math.max(2.5,Math.min(10.5,Math.acos(Math.max(-1,Math.min(1,c)))/R/15)), n=12-p[1]/15+off-eq/60; return [(n-h)*60,(n+h)*60]; }
  const mix=(a,b,k)=>typeof a==="number"?a+(b-a)*k:"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,"0")).join("");
  function state(d){ d=d||new Date(); const [r,s]=sun(d); let t=d.getHours()*60+d.getMinutes(); if(t<s+80-1440) t+=1440;
    const K=[[-2000,"night"],[r-60,"night"],[r+5,"dawn"],[r+30,"dawn"],[r+90,"day"],[s-100,"day"],[s-30,"sunset"],[s-5,"sunset"],[s+22,"twilight"],[s+40,"twilight"],[s+80,"night"],[9000,"night"]];
    let i=0; while(t>=K[i+1][0]) i++; const k=(t-K[i][0])/(K[i+1][0]-K[i][0]), a=P[K[i][1]], b=P[K[i+1][1]], v={}; for(const x in a) v[x]=mix(a[x],b[x],k);
    return {k:K[k<.5?i:i+1][1], v, f:(t-r)/(s-r), rise:r, set:s}; }
  const stars=n=>'<div class="sk-st">'+Array.from({length:n},(_,i)=>`<i style="left:${((i*37.7+5)%98).toFixed(1)}%;top:${((i*13.3+2)%88).toFixed(1)}%"></i>`).join("")+"</div>";
  const orbs='<div class="sk-halo"></div><div class="sk-sun"></div><span class="sk-moon">🌙</span>';
  const small=()=>`<div class="sk" aria-hidden="true"><div class="sk-top">${stars(20)}${orbs}<span class="sk-cl" style="left:14%;top:16%">☁️</span><span class="sk-cl" style="left:68%;top:28%">☁️</span></div><div class="sk-gr"></div><div class="sk-hill"></div><div class="sk-hill sk-light"></div></div>`;
  const big=()=>`<div class="park-deco sk-big" aria-hidden="true">${stars(34)}${orbs}</div>`;
  function paint(el){ if(!el) return; const s=state(); el.dataset.sky=s.k; for(const x in s.v) el.style.setProperty("--k-"+x,s.v[x]); el.classList.toggle("nt",s.v.dim<.75);
    el.querySelectorAll(".sk-sun,.sk-halo").forEach(q=>{ const f=Math.max(0,Math.min(1,s.f)); q.style.left=(8+f*84).toFixed(1)+"%"; q.style.top=(100-Math.sin(f*Math.PI)*82).toFixed(1)+"%"; q.style.visibility=s.f<-.02||s.f>1.02?"hidden":""; }); }
  window.__csSky={state,small,big,paint};
  const all=()=>{ if(!document.hidden) document.querySelectorAll("[data-sky]").forEach(e=>{ if(e.offsetParent) paint(e); }); };
  setInterval(all,60000); document.addEventListener("visibilitychange",all);
})();
