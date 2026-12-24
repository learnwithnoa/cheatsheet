/* Members map (Noa, Dec 21 2026: "everyone on Hibi"): a dotted world map under the Buddy park showing where members study from.
   - Each member's park doc carries loc {n city, cc country, la, lo}: the city they chose on this card (ncs-mapme), or their device's time zone city.
     City or country only, never an address. "Hide me" (ncs-mapme {off:1}) takes them off the map.
   - Opens on "Whole world" (Noa, Dec 23 2026). "Our part of the world": a close-up (1° dots, map.json w1) fitted around where most members are, by city; members far away show as chips
     under it. "Chile up close" = cities on the 0.4° grid, "Whole world" = by country. Anyone studying right now (075 presence) pulses green.
   - Members without a place yet (they haven't opened Hibi since the map came out) are counted under the map; their place fills in on their next visit.
   - Noa can set a member's city in Hibi members (roles/{uid}.loc, everyone signed in can read roles). Order: the member's own pick (loc.src "me") >
     Noa's city > their device's time zone. "Hide me" publishes loc {off:1}, which hides them even if Noa set a city.
   - Country only (loc.c 1, e.g. from a cal.com booking: "Chile"): on the world view they count in their country; on the close-ups they show as a
     "Chile · city not set" button under the map instead of a fake dot.
   - Asked once (ncs-mapask, synced): the first time someone opens the Buddy park without a city of their own, a small window asks
     "Is this where you study from?" (Yes / pick another city / hide me) or "Where do you study from?" when Hibi has nothing; closing it counts as answered.
   - Everyone active in the last 30 days counts, minus Noa and hidden accounts. Grids + time zone table load from map.json only when the park opens. */
(function(){
  const NOA="J8D2tjQmBaaA2QN730tSfSrjfm73", AWAY=30*864e5;
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const get=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
  const put=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); window.__csOnSet&&window.__csOnSet(k); }catch(e){} };
  const tzNow=()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){ return ""; } };
  const country=cc=>{ try{ return new Intl.DisplayNames(["en"],{type:"region"}).of(cc)||cc; }catch(e){ return cc; } };
  let DATA=null, loading=null;
  const load=()=>DATA?Promise.resolve(DATA):(loading||(loading=fetch("map.json?v=2").then(r=>r.json()).then(d=>(DATA=d)).catch(()=>{ loading=null; return null; })));
  function fromTz(tz){ if(!DATA||!tz) return null; let z=DATA.tz[tz], name=tz;
    if(!z){ const last=tz.split("/").pop(); const k=Object.keys(DATA.tz).find(x=>x.split("/").pop()===last); if(k){ z=DATA.tz[k]; name=k; } }
    if(!z) return null; return {n:name.split("/").pop().replace(/_/g," "),cc:z[0],la:z[1],lo:z[2]}; }
  /* what goes in my park doc: null = not on the map */
  window.__csMapLoc=function(){ const me=get("ncs-mapme",null); if(me&&me.off) return null;
    if(me&&me.n&&me.cc&&isFinite(me.la)&&isFinite(me.lo)) return {n:String(me.n).slice(0,40),cc:String(me.cc).slice(0,2),la:Math.round(me.la*10)/10,lo:Math.round(me.lo*10)/10,src:"me",...(me.c?{c:1}:{})};
    const tz=tzNow(), c=get("cs-maptz",null); if(c&&c.tz===tz) return c.loc||null;
    load().then(()=>{ const loc=fromTz(tz); put("cs-maptz",{tz,loc}); if(loc&&window.__bdPubPark) window.__bdPubPark(); });
    return null; };
  window.__csMapHidden=()=>{ const me=get("ncs-mapme",null); return !!(me&&me.off); };
  /* cs-maptz is device-only (a time zone belongs to the device) */

  const SAMPLE=[["Sam","Santiago","CL",-33.45,-70.67,1],["Alex","Santiago","CL",-33.45,-70.67,0],["Robin","Santiago","CL",-33.45,-70.67,0],["Vale","Valparaíso","CL",-33.05,-71.62,1],["Fer","Concepción","CL",-36.82,-73.05,0],["Dani","Antofagasta","CL",-23.65,-70.4,0],["Julián","Buenos Aires","AR",-34.6,-58.38,0],["Caro","Bogotá","CO",4.71,-74.07,0],["Gio","Madrid","ES",40.42,-3.7,0],["Nico","Berlin","DE",52.52,13.4,1],["Pau","Mexico City","MX",19.43,-99.13,0],["Mar","Lima","PE",-12.05,-77.04,0]]
    .map((x,i)=>({uid:"s"+i,first:x[0]+" (sample)",loc:{n:x[1],cc:x[2],la:x[3],lo:x[4]},on:!!x[5]}));
  let mode="world", sel=null, editing=false, found=null;
  const onlineIds=()=>{ try{ return new Set((window.__csOnline?window.__csOnline.list():[]).map(x=>x.uid)); }catch(e){ return new Set(); } };
  const myUid=()=>{ try{ return window.__csPark&&window.__csPark.uid(); }catch(e){ return ""; } };
  const atMs=x=>x.at&&typeof x.at.toMillis==="function"?x.at.toMillis():(typeof x.at==="number"?x.at:0);
  const okLoc=l=>!!(l&&l.cc&&isFinite(l.la)&&isFinite(l.lo));
  /* where someone shows: their own pick, else the city Noa set, else their time zone city; nowhere if they hid themselves */
  const where=(own,role)=>{ if(own&&own.off) return null; if(okLoc(own)&&own.src==="me") return own; if(role&&okLoc(role.loc)) return role.loc; return okLoc(own)?own:null; };
  const myRole=()=>{ const R=window.__csParkRoles||{}; return R[myUid()]||{}; };
  const myPlace=()=>window.__csMapHidden()?null:where(window.__csMapLoc(),myRole());
  function people(){ if(window.__csGuest) return SAMPLE; const L=window.__csParkList||[], R=window.__csParkRoles||{}, ids=onlineIds(), u=myUid(), mine=myPlace(), seen=new Set(L.map(x=>x.uid));
    const rl=x=>R[x.uid]||x.role||{};
    const out=L.filter(x=>!x.me&&x.uid!==NOA&&!rl(x).hidden&&(!atMs(x)||Date.now()-atMs(x)<AWAY||okLoc(rl(x).loc))).map(x=>({uid:x.uid,first:x.first||"Someone",loc:where(x.loc,rl(x)),on:ids.has(x.uid)})).filter(x=>x.loc);
    /* people Noa placed who haven't opened Hibi since the park started */
    Object.keys(R).forEach(id=>{ const r=R[id]; if(seen.has(id)||id===NOA||id===u||r.hidden||!okLoc(r.loc)) return; out.push({uid:id,first:r.loc.first||"Someone",loc:r.loc,on:ids.has(id)}); });
    if(mine&&u!==NOA) out.push({uid:u,first:"You",loc:mine,on:false,me:true});
    return out; }
  /* active members with no place yet (they get one the next time they open Hibi) */
  function waiting(){ if(window.__csGuest) return 0; const L=window.__csParkList||[], R=window.__csParkRoles||{};
    return L.filter(x=>{ const r=R[x.uid]||x.role||{}; return !x.me&&x.uid!==NOA&&!(x.loc&&(x.loc.cc||x.loc.off))&&!r.hidden&&!okLoc(r.loc)&&(!atMs(x)||Date.now()-atMs(x)<AWAY); }).length; }
  /* the region view: 1° land dots, fitted around the biggest group of members */
  let W1=null;
  function w1(){ if(W1) return W1; const d=DATA.w1; W1={rows:d.rows,lat0:d.lat0,bits:d.b64.map(b=>{ const s=atob(b), a=new Uint8Array(s.length); for(let i=0;i<s.length;i++) a[i]=s.charCodeAt(i); return a; })}; return W1; }
  const land1=(r,c)=>{ const w=w1(); if(r<0||r>=w.rows) return false; c=((c%360)+360)%360; const a=w.bits[r]; return !!(a[c>>3]&(1<<(c&7))); };
  const dist=(a,b)=>{ const dl=Math.abs(a.lo-b.lo), x=Math.min(dl,360-dl)*Math.cos((a.la+b.la)/2*Math.PI/180), y=a.la-b.la; return Math.sqrt(x*x+y*y); };
  function region(ps){ if(!ps.length) return null; const by={};
    ps.forEach(p=>{ const k=p.loc.cc; by[k]=by[k]||{n:0,la:p.loc.la,lo:p.loc.lo}; by[k].n++; });
    const cs=Object.values(by).sort((a,b)=>b.n-a.n), anchor=cs[0];
    /* close-up around the biggest country: big enough for 3 in 4 members (at least 10° around it, at most 65°); the rest become chips under the map */
    const ds=ps.map(p=>dist(p.loc,anchor)).sort((a,b)=>a-b), rad=Math.min(65,Math.max(10,ds[Math.min(ds.length-1,Math.ceil(ds.length*.75)-1)]+.5));
    const inR=ps.filter(p=>dist(p.loc,anchor)<=rad);
    let x0=Math.min(...inR.map(p=>p.loc.lo)), x1=Math.max(...inR.map(p=>p.loc.lo)), y0=Math.min(...inR.map(p=>p.loc.la)), y1=Math.max(...inR.map(p=>p.loc.la));
    x0-=9; x1+=9; y0-=7; y1+=6;
    /* never tighter than 36°×30°, and not taller than it is wide */
    if(x1-x0<36){ const m=(x0+x1)/2; x0=m-18; x1=m+18; } if(y1-y0<30){ const m=(y0+y1)/2; y0=m-15; y1=m+15; }
    if(y1-y0>(x1-x0)*1.05){ const m=(x0+x1)/2, h=(y1-y0)/1.05; x0=m-h/2; x1=m+h/2; }
    y1=Math.min(y1,78); y0=Math.max(y0,-56);
    const lon0=Math.floor(x0), lat0=Math.ceil(y1); return {lon0,lat0,step:1,cols:Math.ceil(x1)-lon0,rows:lat0-Math.floor(y0),r:true}; }
  let V=null;  /* the current view: {lon0,lat0,step,cols,rows} */
  const view=ps=>mode==="chile"?DATA.cl:mode==="world"?Object.assign({lon0:-180},DATA.world):(region(ps)||Object.assign({lon0:-180},DATA.world));
  const xy=(la,lo)=>[(lo-V.lon0)/V.step,(V.lat0-la)/V.step];
  const inside=q=>{ const [x,y]=xy(q.la,q.lo); return x>=0&&y>=0&&x<V.cols&&y<V.rows; };
  function places(ps){ const by={}, city=mode!=="world";
    ps.forEach(p=>{ const k=city?p.loc.cc+"|"+p.loc.n:p.loc.cc; const q=by[k]||(by[k]={id:k,name:city?p.loc.n:country(p.loc.cc),cc:p.loc.cc,ppl:[],c:{}}); q.ppl.push(p); const ck=p.loc.n; q.c[ck]=q.c[ck]||{n:0,la:p.loc.la,lo:p.loc.lo}; q.c[ck].n++; });
    let L=Object.values(by).map(q=>{ const big=Object.values(q.c).sort((a,b)=>b.n-a.n)[0]; return Object.assign(q,{la:big.la,lo:big.lo}); });
    /* close-up: cities closer than ~1.6 dots join the bigger one (Santiago + Rancagua = "Santiago +1") */
    if(mode==="region"){ L.sort((a,b)=>b.ppl.length-a.ppl.length); const keep=[];
      L.forEach(q=>{ const t=keep.find(k=>k.cc===q.cc&&dist(k,q)<1.6); if(t){ t.ppl.push(...q.ppl); t.more=(t.more||0)+1; } else keep.push(q); }); L=keep; }
    return L.map(q=>Object.assign(q,{n:q.ppl.length,o:q.ppl.filter(p=>p.on).length,label:q.name})); }
  let GRID={};
  function grid(){ const g=V, key=mode==="region"?"r"+[g.lon0,g.lat0,g.cols,g.rows]:mode; if(GRID[key]) return GRID[key]; let s="";
    if(g.r){ const r0=w1().lat0-g.lat0; for(let r=0;r<g.rows;r++) for(let c=0;c<g.cols;c++){ const on=land1(r0+r,g.lon0+180+c);
        s+=on?`<rect class="mm-land" x="${c+.16}" y="${r+.16}" width=".68" height=".68"/>`:(c%2===0&&r%2===0?`<rect class="mm-sea" x="${c+.4}" y="${r+.4}" width=".2" height=".2"/>`:""); } return GRID[key]=s; }
    const rr=g.g.split("|");
    for(let r=0;r<g.rows;r++){ const row=rr[r]; for(let c=0;c<g.cols;c++){ s+=row[c]==="1"?`<rect class="mm-land" x="${c+.18}" y="${r+.18}" width=".64" height=".64"/>`:(c%2===0&&r%2===0?`<rect class="mm-sea" x="${c+.4}" y="${r+.4}" width=".2" height=".2"/>`:""); } }
    return GRID[key]=s; }
  function card(){ const v=document.getElementById("v-park"); if(!v) return null; let c=document.getElementById("mmCard");
    if(!c){ c=document.createElement("section"); c.id="mmCard"; c.className="mm-card"; c.setAttribute("aria-labelledby","mmH");
      const after=document.getElementById("parkLegend")||document.getElementById("parkArea"); if(!after) return null; after.after(c); }
    return c; }
  function draw(){ const c=card(); if(!c||!DATA) return; const ps=people(), cOnly=p=>!!(p.loc&&p.loc.c), exact=ps.filter(p=>!cOnly(p)); V=view(exact.length?exact:ps); const g=V, zoomed=mode!=="world"; let all=places(mode==="world"?ps:exact); const list=all.filter(inside);
    /* members outside the close-up: one chip per country */
    const fb={}; all.filter(q=>!inside(q)).forEach(q=>{ const f=fb[q.cc]||(fb[q.cc]={id:"far|"+q.cc,name:country(q.cc),label:country(q.cc),cc:q.cc,ppl:[],far:1}); f.ppl.push(...q.ppl); });
    if(mode!=="world") ps.filter(cOnly).forEach(p=>{ const k="cty|"+p.loc.cc, f=fb[k]||(fb[k]={id:k,name:country(p.loc.cc)+" · city not set",label:country(p.loc.cc),cc:p.loc.cc,ppl:[],far:1,cty:1}); f.ppl.push(p); });
    const far=Object.values(fb).map(f=>Object.assign(f,{n:f.ppl.length,o:f.ppl.filter(p=>p.on).length})).sort((a,b)=>(a.cty?1:0)-(b.cty?1:0)||b.n-a.n); all=list.concat(far);
    if(!all.some(p=>p.id===sel)){ const mine=list.find(p=>p.ppl.some(x=>x.me)); sel=(mine||list.slice().sort((a,b)=>b.n-a.n)[0]||{}).id||null; }
    /* labels: right of the square, else left, above or below, whichever doesn't bump into a square or an earlier label */
    const sm=innerWidth<640, u=mode==="world"?1:g.cols/62, fs=mode==="region"?g.cols/(sm?30:42):zoomed?(sm?2.6:1.6):(sm?4.4:2.3), boxes=[], hit=(r)=>boxes.some(o=>r.x<o.x+o.w&&r.x+r.w>o.x&&r.y<o.y+o.h&&r.y+r.h>o.y)||r.x<0||r.x+r.w>g.cols||r.y<0||r.y+r.h>g.rows;
    const L=list.slice().sort((a,b)=>b.n-a.n).map(p=>{ const [x,y]=xy(p.la,p.lo), sz=(mode==="region"?(1+Math.sqrt(p.n)*.42)*u:(zoomed?1.4:1.6)+Math.sqrt(p.n)*(zoomed?.55:.8))*(sm?1.5:1); boxes.push({x:x-sz/2,y:y-sz/2,w:sz,h:sz}); return {p,x,y,sz}; });
    let pins="", lab=0; L.forEach(({p,x,y,sz})=>{ const mine=p.ppl.some(q=>q.me), t=(p.label+" "+p.n).toUpperCase(), w=t.length*fs*.62, h=fs*1.05, g6=.5*Math.max(1,u*.8);
      const opts=[{x:x+sz/2+g6,y:y-h/2,a:"start"},{x:x-sz/2-g6-w,y:y-h/2,a:"end"},{x:x-w/2,y:y-sz/2-g6-h,a:"middle"},{x:x-w/2,y:y+sz/2+g6,a:"middle"},{x:x+sz/2+g6,y:y-h*1.3,a:"start"},{x:x+sz/2+g6,y:y+h*.3,a:"start"},{x:x-sz/2-g6-w,y:y-h*1.3,a:"end"},{x:x-sz/2-g6-w,y:y+h*.3,a:"end"}];
      const ov=r=>boxes.reduce((t,b)=>t+Math.max(0,Math.min(r.x+w,b.x+b.w)-Math.max(r.x,b.x))*Math.max(0,Math.min(r.y+h,b.y+b.h)-Math.max(r.y,b.y)),0)+(r.x<0||r.x+w>g.cols||r.y<0||r.y+h>g.rows?w*h:0);
      const free=opts.find(r=>!hit({x:r.x,y:r.y,w,h})), o=free||opts.slice().sort((a,b)=>ov(a)-ov(b))[0];
      /* phones (Noa, Dec 24 2026): names only where they fit without touching another one, the biggest places first; tapping a square shows its name in the card */
      const show=!sm||(free&&lab<6)||p.id===sel||mine; if(show){ lab++; boxes.push({x:o.x,y:o.y,w,h}); }
      const tx=o.a==="start"?o.x:o.a==="end"?o.x+w:o.x+w/2;
      pins+=`<g class="mm-pin${p.id===sel?" sel":""}${mine?" me":""}" data-mm="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}: ${p.n} ${p.n===1?"person":"people"}${p.o?`, ${p.o} studying now`:""}">`+
        (p.o?`<rect class="mm-on" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}" style="stroke-width:${(sz*.14).toFixed(2)}"/>`:"")+`<rect class="mm-b" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}"/>`+
        (show?`<text x="${tx}" y="${o.y+h*.8}" text-anchor="${o.a}" style="font-size:${fs}px">${esc(p.label)} ${p.n}</text>`:"")+`</g>`; });
    const tot=ps.length, on=ps.filter(p=>p.on).length, p=all.find(x=>x.id===sel);
    const ppl=p?p.ppl.slice().sort((a,b)=>(b.me-a.me)||(b.on-a.on)||a.first.localeCompare(b.first)):[];
    const shown=ppl.slice(0,60), more=ppl.length-shown.length;   /* the list scrolls inside the side card on computers (Noa, Dec 21 2026: option C) */
    const side=p?`<p class="mm-k">${esc(p.label)}${mode!=="world"&&!p.far?" · "+esc(country(p.cc)):p.cty?" · city not set yet":""}</p><h3>${p.n} ${p.n===1?"person studies":"people study"} here</h3><p class="mm-sub">${p.o?`<b class="mm-g">${p.o} studying right now</b>`:"Nobody studying right now"}</p>`+
      `<ul class="mm-ppl">${shown.map(q=>`<li><span class="mm-av" aria-hidden="true">${esc((q.first||"?").charAt(0).toUpperCase())}</span><span>${esc(q.first)}${q.loc.n&&!q.loc.c&&(mode==="world"||p.far||q.loc.n!==p.name)?` <small>${esc(q.loc.n)}</small>`:""}</span>${q.on?'<i class="mm-dot" title="Studying now"></i>':""}</li>`).join("")}${more>0?`<li class="mm-more">+ ${more} more</li>`:""}</ul>`
      :`<h3>Nobody on the map yet</h3><p class="mm-sub">Members appear the next time they open Hibi.</p>`;
    const meL=myPlace(), me=get("ncs-mapme",null), byNoa=!(me&&me.n)&&okLoc(myRole().loc);
    const mine=window.__csGuest?"":editing?`<form class="mm-form" data-mmform><label for="mmCity">Your city</label><span class="mm-row"><input id="mmCity" type="text" autocomplete="address-level2" placeholder="e.g. Concepción" maxlength="60"><button type="submit" class="mm-btn">Search</button><button type="button" class="mm-btn" data-mmx>Cancel</button></span>${found==="busy"?'<p class="mm-sub">Searching…</p>':Array.isArray(found)?(found.length?`<p class="mm-sub">Which one?</p><span class="mm-res">${found.map((r,i)=>`<button type="button" class="mm-btn" data-mmpick="${i}">${esc(r.name)}${r.admin1&&r.admin1!==r.name?", "+esc(r.admin1):""} · ${esc(r.country||r.country_code)}</button>`).join("")}</span>`:'<p class="mm-sub">No city with that name. Try another spelling.</p>'):""}${me&&me.n?'<button type="button" class="linkish" data-mmtz>Use my time zone instead</button>':""}<p class="mm-sub">Only the city shows, never an address.</p></form>`
      :me&&me.off?`<p class="mm-me">🙈 You're hidden from the map. <button type="button" class="mm-btn" data-mmshow>Show me</button></p>`
      :`<p class="mm-me"><span>📍 You're on the map in <b>${meL?(meL.c?esc(country(meL.cc))+"</b> <small>(no city yet)</small><b>":esc(meL.n)+", "+esc(country(meL.cc))):"your city"}</b>${me&&me.n?".":byNoa?" <small>(Noa added it).</small>":" <small>(from your time zone).</small>"}</span> <span class="mm-acts"><button type="button" class="mm-btn" data-mmedit>${me&&me.n?"Change city":"Not right? Pick your city"}</button><button type="button" class="mm-btn" data-mmhide>Hide me</button></span></p>`;
    const hasCl=ps.some(q=>q.loc.cc==="CL"), wait=waiting();
    const tabs=[["world","🌎 Whole world"],["region","📍 Our part of the world"],...(hasCl?[["chile","🔍 Chile up close"]]:[])];   /* far away → close up (Noa, Dec 23 2026) */
    const FIG={world:"Fig. 01 · The whole world",region:"Fig. 02 · Our part of the world",chile:"Fig. 03 · Chile up close"};
    const chips=far.length?`<p class="mm-far"><span>${far.some(q=>!q.cty)?"Also on Hibi, further away:":"Also on Hibi:"}</span>${far.map(q=>`<button type="button" class="mm-chip${q.id===sel?" sel":""}" data-mm="${esc(q.id)}">${esc(q.name)} ${q.n}${q.o?' <i class="mm-dot"></i>':""}</button>`).join("")}</p>`:"";
    c.innerHTML=`<div class="mm-head"><h2 id="mmH">🗺️ Where Hibi studies from</h2><p class="mm-lede">Everyone on Hibi, by ${zoomed?"city":"country"}. Tap a square to see who's there${on?"; the green ones have someone studying right now":""}.</p>
      <div class="mm-bar" role="group" aria-label="Map view">${tabs.map(([k,t])=>`<button type="button" class="mm-btn" data-mmview="${k}" aria-pressed="${mode===k}">${t}</button>`).join("")}</div></div>
      <div class="mm-cols"><div class="mm-sheet"><div class="mm-fig"><span>${FIG[mode]}</span><span>${tot} on the map</span></div>
      <svg class="mm-svg" viewBox="0 0 ${g.cols} ${g.rows}" role="img" aria-label="Map of where Hibi members study from">${grid()}${pins}</svg>
      ${chips}<p class="mm-leg"><span><i class="mm-li"></i>people in a ${zoomed?"city":"country"} (bigger = more)</span><span><i class="mm-li mm-lg"></i>studying right now</span></p>${wait?`<p class="mm-wait">🕓 <b>${wait}</b> more ${wait===1?"member isn't":"members aren't"} on the map yet: ${wait===1?"they show":"they'll show"} up the next time they open Hibi.</p>`:""}</div>
      <aside class="mm-side" aria-live="polite">${side}<div class="mm-stats"><div><b>${tot}</b><span>on the map</span></div><div><b>${new Set(ps.map(q=>q.loc.cc)).size}</b><span>countries</span></div><div><b class="mm-g">${on}</b><span>studying now</span></div></div></aside></div>${mine}`;
    fit();
    if(editing){ const i=document.getElementById("mmCity"); if(i&&document.activeElement!==i&&!Array.isArray(found)) i.focus(); }
  }
  /* computers: the side card is never taller than the map next to it; its people list scrolls instead */
  function fit(){ const c=document.getElementById("mmCard"); if(!c) return; const sh=c.querySelector(".mm-sheet"), sd=c.querySelector(".mm-side"); if(!sh||!sd) return;
    const side=sd.getBoundingClientRect().left>sh.getBoundingClientRect().right-4; c.style.setProperty("--mmh",side?Math.round(sh.getBoundingClientRect().height)+"px":"none"); }
  addEventListener("resize",()=>{ clearTimeout(fit.t); fit.t=setTimeout(fit,150); });
  let t=0; const redraw=()=>{ clearTimeout(t); t=setTimeout(()=>{ const v=document.getElementById("v-park"); if(!v||v.hidden) return; load().then(d=>{ if(d) draw(); }); },120); };
  document.addEventListener("cs-parklist",redraw);
  document.addEventListener("cs-online",()=>{ if(document.getElementById("mmCard")&&!editing) redraw(); });
  const save=v=>{ put("ncs-mapme",v); editing=false; found=null; sel=null; if(window.__bdPubPark) window.__bdPubPark(); draw(); };
  document.addEventListener("click",e=>{ const c=e.target.closest&&e.target.closest("#mmCard"); if(!c) return;
    const pin=e.target.closest(".mm-pin,.mm-chip"); if(pin){ sel=pin.dataset.mm; draw(); return; }
    const vw=e.target.closest("[data-mmview]"); if(vw){ mode=vw.dataset.mmview; sel=null; draw(); return; }
    if(e.target.closest("[data-mmedit]")){ editing=true; found=null; draw(); return; }
    if(e.target.closest("[data-mmx]")){ editing=false; found=null; draw(); return; }
    if(e.target.closest("[data-mmhide]")){ save({off:1}); return; }
    if(e.target.closest("[data-mmshow]")||e.target.closest("[data-mmtz]")){ save(null); return; }
    const pk=e.target.closest("[data-mmpick]"); if(pk&&Array.isArray(found)){ const r=found[+pk.dataset.mmpick]; if(r) save({n:r.name,cc:r.country_code,la:r.latitude,lo:r.longitude}); return; } });
  document.addEventListener("keydown",e=>{ if(e.key!=="Enter"&&e.key!==" ") return; const pin=e.target.closest&&e.target.closest("#mmCard .mm-pin"); if(!pin) return; e.preventDefault(); sel=pin.dataset.mm; draw(); const n=document.querySelector(`#mmCard [data-mm="${CSS.escape(sel)}"]`); if(n) n.focus(); });
  document.addEventListener("submit",async e=>{ const f=e.target.closest&&e.target.closest("[data-mmform]"); if(!f) return; e.preventDefault(); const q=(document.getElementById("mmCity")||{}).value||""; if(q.trim().length<2) return;
    found="busy"; draw(); const keep=q;
    try{ const g=await (await fetch("https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&name="+encodeURIComponent(q.trim()))).json(); found=(g&&g.results||[]).filter(r=>r.country_code&&isFinite(r.latitude)); }catch(er){ found=[]; }
    draw(); const i=document.getElementById("mmCity"); if(i) i.value=keep; });
  /* asked once: confirm the place Hibi has for them, or pick one */
  let asking=false, askT=0;
  function askOnce(){ if(asking||window.__csGuest||!window.csDialog||!DATA) return; const u=myUid(); if(!u||u===NOA) return;
    if(document.documentElement.classList.contains("cs-simple")) return; try{ if(sessionStorage.getItem("cs-viewas")||localStorage.getItem("cs-viewas")) return; }catch(e){}
    const me=get("ncs-mapme",null); if(get("ncs-mapask",0)||(me&&(me.n||me.off))) return;
    const v=document.getElementById("v-park"); if(!v||v.hidden) return;
    /* never on top of another window (What's new, a tour…): try again a bit later */
    if(document.querySelector(".cs-dlg,.qa-backdrop:not([hidden]),.wl-backdrop:not([hidden]),#whatsnew:not([hidden])")){ clearTimeout(askT); askT=setTimeout(()=>{ try{ askOnce(); }catch(e){} },5000); return; }
    asking=true; const cur=where(window.__csMapLoc(),myRole()), cty=cur&&cur.c, byNoa=okLoc(myRole().loc);
    const done=()=>{ put("ncs-mapask",1); };
    const shown=cur?(cty?esc(country(cur.cc)):esc(cur.n)+", "+esc(country(cur.cc))):"";
    const body=cur&&!cty?`<h3 style="margin-top:0">📍 Is this where you study from?</h3><p>On the members map under the park you show up in <b>${shown}</b>${byNoa?" (Noa added it)":" (from your device's time zone)"}. Only the city shows, never an address.</p>
      <div class="mm-ask-acts"><button type="button" class="mm-btn" data-mmok data-autofocus>✅ Yes, that's right</button><button type="button" class="mm-btn" data-mmother>Pick another city</button><button type="button" class="mm-btn" data-mmoff>Hide me from the map</button></div>`
      :`<h3 style="margin-top:0">📍 Where do you study from?</h3><p>Under the park there's a map of where everyone on Hibi studies from.${cty?` Right now you show up as <b>${shown}</b>, with no city yet.`:""} Only the city shows, never an address.</p>
      <div class="mm-ask-acts">${cty?'<button type="button" class="mm-btn" data-mmok>Just show the country</button>':""}<button type="button" class="mm-btn" data-mmoff>Hide me from the map</button></div>`;
    const city=`<form class="mm-form mm-ask-f" data-mmaskf${cur&&!cty?" hidden":""}><label for="mmAskCity">Your city</label><span class="mm-row"><input id="mmAskCity" type="text" autocomplete="address-level2" placeholder="e.g. Concepción" maxlength="60"${cur&&!cty?"":" data-autofocus"}><button type="submit" class="mm-btn">Search</button></span><span class="mm-res" data-mmaskres></span></form>`;
    const D=window.csDialog(`<div class="mm-ask">${body}${city}</div>`,{onClose:()=>{ done(); asking=false; }}), el=D.el; let res=[];
    const fin=v=>{ if(v!==undefined) put("ncs-mapme",v); done(); editing=false; found=null; sel=null; if(window.__bdPubPark) window.__bdPubPark(); D.close(); draw(); };
    el.addEventListener("click",e=>{ const t=e.target;
      if(t.closest("[data-mmok]")){ fin(cur?{n:cur.n,cc:cur.cc,la:cur.la,lo:cur.lo,...(cur.c?{c:1}:{})}:undefined); return; }
      if(t.closest("[data-mmoff]")){ fin({off:1}); return; }
      if(t.closest("[data-mmother]")){ const f=el.querySelector("[data-mmaskf]"); f.hidden=false; const i=el.querySelector("#mmAskCity"); if(i) i.focus(); return; }
      const pk=t.closest("[data-mmaskpick]"); if(pk){ const r=res[+pk.dataset.mmaskpick]; if(r) fin({n:r.name,cc:r.country_code,la:r.latitude,lo:r.longitude}); } });
    el.addEventListener("submit",async e=>{ if(!e.target.closest("[data-mmaskf]")) return; e.preventDefault(); e.stopPropagation(); const q=(el.querySelector("#mmAskCity").value||"").trim(); if(q.length<2) return;
      const box=el.querySelector("[data-mmaskres]"); box.innerHTML='<span class="mm-sub">Searching…</span>';
      try{ const g=await (await fetch("https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&name="+encodeURIComponent(q))).json(); res=(g&&g.results||[]).filter(r=>r.country_code&&isFinite(r.latitude)); }catch(er){ res=[]; }
      box.innerHTML=res.length?res.map((r,i)=>`<button type="button" class="mm-btn" data-mmaskpick="${i}">${esc(r.name)}${r.admin1&&r.admin1!==r.name?", "+esc(r.admin1):""} · ${esc(r.country||r.country_code)}</button>`).join(""):'<span class="mm-sub">No city with that name. Try another spelling.</span>'; }); }
  document.addEventListener("cs-parklist",()=>setTimeout(()=>{ try{ askOnce(); }catch(e){} },1500));
  /* the card shows when the park opens (buddy.js renders the park, then hands over the list) */
  window.addEventListener("hashchange",()=>{ if(/^#park/.test(location.hash)) redraw(); });
  setTimeout(()=>{ try{ window.__csMapLoc(); }catch(e){} },9000);
})();
