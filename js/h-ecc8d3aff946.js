/* Members map (Noa, Dec 21 2026: "everyone on Hibi"): a dotted world map under the Buddy park showing where members study from.
   - Each member's park doc carries loc {n city, cc country, la, lo}: the city they chose on this card (ncs-mapme), or their device's time zone city.
     City or country only, never an address. "Hide me" (ncs-mapme {off:1}) takes them off the map.
   - World view groups people by country; "Zoom to Chile" shows the cities. Anyone studying right now (075 presence) pulses green.
   - Everyone active in the last 30 days counts, minus Noa and hidden accounts. Grids + time zone table load from map.json only when the park opens. */
(function(){
  const NOA="J8D2tjQmBaaA2QN730tSfSrjfm73", AWAY=30*864e5;
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const get=(k,d)=>{ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch(e){ return d; } };
  const put=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); window.__csOnSet&&window.__csOnSet(k); }catch(e){} };
  const tzNow=()=>{ try{ return Intl.DateTimeFormat().resolvedOptions().timeZone||""; }catch(e){ return ""; } };
  const country=cc=>{ try{ return new Intl.DisplayNames(["en"],{type:"region"}).of(cc)||cc; }catch(e){ return cc; } };
  let DATA=null, loading=null;
  const load=()=>DATA?Promise.resolve(DATA):(loading||(loading=fetch("map.json?v=1").then(r=>r.json()).then(d=>(DATA=d)).catch(()=>{ loading=null; return null; })));
  function fromTz(tz){ if(!DATA||!tz) return null; let z=DATA.tz[tz], name=tz;
    if(!z){ const last=tz.split("/").pop(); const k=Object.keys(DATA.tz).find(x=>x.split("/").pop()===last); if(k){ z=DATA.tz[k]; name=k; } }
    if(!z) return null; return {n:name.split("/").pop().replace(/_/g," "),cc:z[0],la:z[1],lo:z[2]}; }
  /* what goes in my park doc: null = not on the map */
  window.__csMapLoc=function(){ const me=get("ncs-mapme",null); if(me&&me.off) return null;
    if(me&&me.n&&me.cc&&isFinite(me.la)&&isFinite(me.lo)) return {n:String(me.n).slice(0,40),cc:String(me.cc).slice(0,2),la:Math.round(me.la*10)/10,lo:Math.round(me.lo*10)/10};
    const tz=tzNow(), c=get("cs-maptz",null); if(c&&c.tz===tz) return c.loc||null;
    load().then(()=>{ const loc=fromTz(tz); put("cs-maptz",{tz,loc}); if(loc&&window.__bdPubPark) window.__bdPubPark(); });
    return null; };
  /* cs-maptz is device-only (a time zone belongs to the device) */

  const SAMPLE=[["Sam","Santiago","CL",-33.45,-70.67,1],["Alex","Santiago","CL",-33.45,-70.67,0],["Robin","Santiago","CL",-33.45,-70.67,0],["Vale","Valparaíso","CL",-33.05,-71.62,1],["Fer","Concepción","CL",-36.82,-73.05,0],["Dani","Antofagasta","CL",-23.65,-70.4,0],["Julián","Buenos Aires","AR",-34.6,-58.38,0],["Caro","Bogotá","CO",4.71,-74.07,0],["Gio","Madrid","ES",40.42,-3.7,0],["Nico","Berlin","DE",52.52,13.4,1]]
    .map((x,i)=>({uid:"s"+i,first:x[0]+" (sample)",loc:{n:x[1],cc:x[2],la:x[3],lo:x[4]},on:!!x[5]}));
  let zoomed=false, sel=null, editing=false, found=null;
  const onlineIds=()=>{ try{ return new Set((window.__csOnline?window.__csOnline.list():[]).map(x=>x.uid)); }catch(e){ return new Set(); } };
  const myUid=()=>{ try{ return window.__csPark&&window.__csPark.uid(); }catch(e){ return ""; } };
  const atMs=x=>x.at&&typeof x.at.toMillis==="function"?x.at.toMillis():(typeof x.at==="number"?x.at:0);
  function people(){ if(window.__csGuest) return SAMPLE; const L=window.__csParkList||[], ids=onlineIds(), u=myUid(), mine=window.__csMapLoc();
    const out=L.filter(x=>!x.me&&x.uid!==NOA&&x.loc&&x.loc.cc&&isFinite(x.loc.la)&&!(x.role&&x.role.hidden)&&(!atMs(x)||Date.now()-atMs(x)<AWAY)).map(x=>({uid:x.uid,first:x.first||"Someone",loc:x.loc,on:ids.has(x.uid)}));
    if(mine&&u!==NOA) out.push({uid:u,first:"You",loc:mine,on:false,me:true});
    return out; }
  const G=()=>zoomed?DATA.cl:DATA.world;
  const xy=(la,lo)=>zoomed?[(lo-DATA.cl.lon0)/DATA.cl.step,(DATA.cl.lat0-la)/DATA.cl.step]:[(lo+180)/DATA.world.step,(DATA.world.lat0-la)/DATA.world.step];
  function places(ps){ const by={};
    ps.forEach(p=>{ const k=zoomed?p.loc.cc+"|"+p.loc.n:p.loc.cc; const q=by[k]||(by[k]={id:k,name:zoomed?p.loc.n:country(p.loc.cc),cc:p.loc.cc,ppl:[],c:{}}); q.ppl.push(p); const ck=p.loc.n; q.c[ck]=q.c[ck]||{n:0,la:p.loc.la,lo:p.loc.lo}; q.c[ck].n++; });
    return Object.values(by).map(q=>{ const big=Object.values(q.c).sort((a,b)=>b.n-a.n)[0]; return Object.assign(q,{la:big.la,lo:big.lo,n:q.ppl.length,o:q.ppl.filter(p=>p.on).length}); })
      .filter(q=>{ if(!zoomed) return true; const [x,y]=xy(q.la,q.lo); return x>=0&&y>=0&&x<DATA.cl.cols&&y<DATA.cl.rows; }); }
  let GRID={};
  function grid(){ const g=G(), key=zoomed?"cl":"w"; if(GRID[key]) return GRID[key]; const rr=g.g.split("|"); let s="";
    for(let r=0;r<g.rows;r++){ const row=rr[r]; for(let c=0;c<g.cols;c++){ s+=row[c]==="1"?`<rect class="mm-land" x="${c+.18}" y="${r+.18}" width=".64" height=".64"/>`:(c%2===0&&r%2===0?`<rect class="mm-sea" x="${c+.4}" y="${r+.4}" width=".2" height=".2"/>`:""); } }
    return GRID[key]=s; }
  function card(){ const v=document.getElementById("v-park"); if(!v) return null; let c=document.getElementById("mmCard");
    if(!c){ c=document.createElement("section"); c.id="mmCard"; c.className="mm-card"; c.setAttribute("aria-labelledby","mmH");
      const after=document.getElementById("parkLegend")||document.getElementById("parkArea"); if(!after) return null; after.after(c); }
    return c; }
  function draw(){ const c=card(); if(!c||!DATA) return; const g=G(), ps=people(), list=places(ps);
    if(!list.some(p=>p.id===sel)){ const mine=list.find(p=>p.ppl.some(x=>x.me)); sel=(mine||list.slice().sort((a,b)=>b.n-a.n)[0]||{}).id||null; }
    /* labels: right of the square, else left, above or below, whichever doesn't bump into a square or an earlier label */
    const sm=innerWidth<640, fs=zoomed?(sm?2.6:1.6):(sm?4.4:2.3), boxes=[], hit=(r)=>boxes.some(o=>r.x<o.x+o.w&&r.x+r.w>o.x&&r.y<o.y+o.h&&r.y+r.h>o.y)||r.x<0||r.x+r.w>g.cols||r.y<0||r.y+r.h>g.rows;
    const L=list.slice().sort((a,b)=>b.n-a.n).map(p=>{ const [x,y]=xy(p.la,p.lo), sz=((zoomed?1.4:1.6)+Math.sqrt(p.n)*(zoomed?.55:.8))*(sm?1.5:1); boxes.push({x:x-sz/2,y:y-sz/2,w:sz,h:sz}); return {p,x,y,sz}; });
    let pins=""; L.forEach(({p,x,y,sz})=>{ const mine=p.ppl.some(q=>q.me), t=(p.name+" "+p.n).toUpperCase(), w=t.length*fs*.62, h=fs*1.05, g6=.5;
      const opts=[{x:x+sz/2+g6,y:y-h/2,a:"start"},{x:x-sz/2-g6-w,y:y-h/2,a:"end"},{x:x-w/2,y:y-sz/2-g6-h,a:"middle"},{x:x-w/2,y:y+sz/2+g6,a:"middle"}];
      const o=opts.find(r=>!hit({x:r.x,y:r.y,w,h}))||opts[x>g.cols*.72?1:0]; boxes.push({x:o.x,y:o.y,w,h});
      const tx=o.a==="start"?o.x:o.a==="end"?o.x+w:o.x+w/2;
      pins+=`<g class="mm-pin${p.id===sel?" sel":""}${mine?" me":""}" data-mm="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.name)}: ${p.n} ${p.n===1?"person":"people"}${p.o?`, ${p.o} studying now`:""}">`+
        (p.o?`<rect class="mm-on" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}"/>`:"")+`<rect class="mm-b" x="${x-sz/2}" y="${y-sz/2}" width="${sz}" height="${sz}"/>`+
        `<text x="${tx}" y="${o.y+h*.8}" text-anchor="${o.a}" style="font-size:${fs}px">${esc(p.name)} ${p.n}</text></g>`; });
    const tot=ps.length, on=ps.filter(p=>p.on).length, p=list.find(x=>x.id===sel);
    const ppl=p?p.ppl.slice().sort((a,b)=>(b.me-a.me)||(b.on-a.on)||a.first.localeCompare(b.first)):[];
    const shown=ppl.slice(0,12), more=ppl.length-shown.length;
    const side=p?`<p class="mm-k">${esc(p.name)}</p><h3>${p.n} ${p.n===1?"person studies":"people study"} here</h3><p class="mm-sub">${p.o?`<b class="mm-g">${p.o} studying right now</b>`:"Nobody studying right now"}</p>`+
      `<ul class="mm-ppl">${shown.map(q=>`<li><span class="mm-av" aria-hidden="true">${esc((q.first||"?").charAt(0).toUpperCase())}</span><span>${esc(q.first)}${!zoomed&&q.loc.n?` <small>${esc(q.loc.n)}</small>`:""}</span>${q.on?'<i class="mm-dot" title="Studying now"></i>':""}</li>`).join("")}${more>0?`<li class="mm-more">+ ${more} more</li>`:""}</ul>`
      :`<h3>Nobody on the map yet</h3><p class="mm-sub">Members appear here as soon as they open the Buddy park.</p>`;
    const meL=window.__csMapLoc(), me=get("ncs-mapme",null);
    const mine=window.__csGuest?"":editing?`<form class="mm-form" data-mmform><label for="mmCity">Your city</label><span class="mm-row"><input id="mmCity" type="text" autocomplete="address-level2" placeholder="e.g. Concepción" maxlength="60"><button type="submit" class="mm-btn">Search</button><button type="button" class="mm-btn" data-mmx>Cancel</button></span>${found==="busy"?'<p class="mm-sub">Searching…</p>':Array.isArray(found)?(found.length?`<p class="mm-sub">Which one?</p><span class="mm-res">${found.map((r,i)=>`<button type="button" class="mm-btn" data-mmpick="${i}">${esc(r.name)}${r.admin1&&r.admin1!==r.name?", "+esc(r.admin1):""} · ${esc(r.country||r.country_code)}</button>`).join("")}</span>`:'<p class="mm-sub">No city with that name. Try another spelling.</p>'):""}${me&&me.n?'<button type="button" class="linkish" data-mmtz>Use my time zone instead</button>':""}<p class="mm-sub">Only the city shows, never an address.</p></form>`
      :me&&me.off?`<p class="mm-me">🙈 You're hidden from the map. <button type="button" class="mm-btn" data-mmshow>Show me</button></p>`
      :`<p class="mm-me">📍 You're on the map in <b>${meL?esc(meL.n)+", "+esc(country(meL.cc)):"your city"}</b>${me&&me.n?".":" <small>(from your time zone).</small>"} <span class="mm-acts"><button type="button" class="mm-btn" data-mmedit>${me&&me.n?"Change city":"Not right? Pick your city"}</button><button type="button" class="mm-btn" data-mmhide>Hide me</button></span></p>`;
    const hasCl=ps.some(q=>q.loc.cc==="CL");
    c.innerHTML=`<div class="mm-head"><h2 id="mmH">🗺️ Where Hibi studies from</h2><p class="mm-lede">Everyone on Hibi, by ${zoomed?"city":"country"}. Tap a square to see who's there${on?"; the green ones have someone studying right now":""}.</p>
      <div class="mm-bar">${hasCl||zoomed?`<button type="button" class="mm-btn" data-mmzoom aria-pressed="${zoomed}">${zoomed?"🌎 Whole world":"🔍 Zoom to Chile"}</button>`:""}</div></div>
      <div class="mm-cols"><div class="mm-sheet"><div class="mm-fig"><span>${zoomed?"Fig. 02 · Chile up close":"Fig. 01 · Where Hibi studies"}</span><span>${tot} on the map</span></div>
      <svg class="mm-svg" viewBox="0 0 ${g.cols} ${g.rows}" role="img" aria-label="Map of where Hibi members study from">${grid()}${pins}</svg>
      <p class="mm-leg"><span><i class="mm-li"></i>people in a ${zoomed?"city":"country"} (bigger = more)</span><span><i class="mm-li mm-lg"></i>studying right now</span></p></div>
      <aside class="mm-side" aria-live="polite">${side}<div class="mm-stats"><div><b>${tot}</b><span>on the map</span></div><div><b>${list.length}</b><span>${zoomed?"cities":"countries"}</span></div><div><b class="mm-g">${on}</b><span>studying now</span></div></div></aside></div>${mine}`;
    if(editing){ const i=document.getElementById("mmCity"); if(i&&document.activeElement!==i&&!Array.isArray(found)) i.focus(); }
  }
  let t=0; const redraw=()=>{ clearTimeout(t); t=setTimeout(()=>{ const v=document.getElementById("v-park"); if(!v||v.hidden) return; load().then(d=>{ if(d) draw(); }); },120); };
  document.addEventListener("cs-parklist",redraw);
  document.addEventListener("cs-online",()=>{ if(document.getElementById("mmCard")&&!editing) redraw(); });
  const save=v=>{ put("ncs-mapme",v); editing=false; found=null; sel=null; if(window.__bdPubPark) window.__bdPubPark(); draw(); };
  document.addEventListener("click",e=>{ const c=e.target.closest&&e.target.closest("#mmCard"); if(!c) return;
    const pin=e.target.closest(".mm-pin"); if(pin){ sel=pin.dataset.mm; draw(); return; }
    if(e.target.closest("[data-mmzoom]")){ zoomed=!zoomed; sel=null; draw(); return; }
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
  /* the card shows when the park opens (buddy.js renders the park, then hands over the list) */
  window.addEventListener("hashchange",()=>{ if(/^#park/.test(location.hash)) redraw(); });
  setTimeout(()=>{ try{ window.__csMapLoc(); }catch(e){} },9000);
})();
