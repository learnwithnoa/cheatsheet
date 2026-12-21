
/* Grammar notes ↔ Practice (Noa, Dec 16 2026, point 10 "c"): the notes stay quick references, and each one links to the
   Practice module that drills it ("📝 Practice this"); each module links back to its note ("📖 Quick reference"). */
(function(){
  const M={ /* module name (as in MODS) → slug used in #quiz/grammar/<slug> */
    ps:"Past simple", prs:"Present simple", pp:"Present perfect", fut:"Talking about the future",
    pcc:"Past continuous vs present perfect continuous", pspp:"Past simple vs present perfect", art:"Articles: a, an, the",
    iq:"Indirect questions", sa:"Short answers", wo:"Word order and object pronouns", ing:"Verb + -ing", cond:"Conditionals", prep:"Prepositions", cw:"Confused words",vex:"Everyday expressions",vph:"Everyday phrasal verbs",vtr:"Travel",vwk:"English at work",vpr:"More word pairs",vpt:"Pets and animals",vmt:"Meetings and workshops",vhl:"Health and medical words", prc:"Present continuous", mod:"Modal verbs", cmp:"Comparatives and superlatives", qty:"Some, any, much, many", pf:"Past perfect and telling stories", pas:"The passive", rel:"Relative clauses", rep:"Reported speech" };
  const NOTE={ tenses:["ps","prs","prc","pp","fut","pcc","pf"], perfect:["pspp","pp"], articles:["art"], questions:["iq","sa"],
    pronouns:["wo"], gerund:["ing"], conditionals:["cond"], time:["prep"], place:["prep"], tofor:["prep"], domake:["cw"], saytell:["cw"], modals:["mod"], compare:["cmp"], quantity:["qty"], passive:["pas"], relative:["rel"], reported:["rep"] };
  const NOTE_T={ tenses:"Verb tenses", perfect:"Present perfect vs past simple", articles:"Articles", questions:"Making questions",
    pronouns:"Pronouns", gerund:"-ing or to?", conditionals:"Conditionals", time:"Prepositions of time", place:"Prepositions of place", tofor:"to or for?", domake:"Do or make?", saytell:"Say or tell?", modals:"Modal verbs", compare:"Comparatives & superlatives", quantity:"Countable, uncountable & quantifiers", passive:"Passive voice", relative:"Relative clauses", reported:"Reported speech" };
  const slug=n=>String(n).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function notes(){
    Object.keys(NOTE).forEach(id=>{ const v=document.getElementById("v-"+id); if(!v||v.querySelector(".gl-prac")) return;
      const d=document.createElement("div"); d.className="gl-prac";
      d.innerHTML=`<b>📝 Practice this</b><span>${NOTE[id].map(k=>`<a href="#quiz/grammar/${slug(M[k])}">${esc(M[k])} →</a>`).join("")}</span>`;
      v.appendChild(d); });
  }
  function back(){
    const t=document.getElementById("psTitle"); if(!t) return; const name=t.textContent.trim().toLowerCase();
    const k=Object.keys(M).find(x=>M[x].toLowerCase()===name); let a=document.getElementById("glRef");
    const id=k&&Object.keys(NOTE).find(n=>NOTE[n].includes(k));
    if(!id){ if(a) a.hidden=true; return; }
    if(!a){ a=document.createElement("a"); a.id="glRef"; a.className="gl-ref"; const ld=t.nextElementSibling&&t.nextElementSibling.classList.contains("lede")?t.nextElementSibling:t; ld.insertAdjacentElement("afterend",a); }
    a.hidden=false; a.href="#"+id; a.dataset.go=id; a.textContent="📖 Quick reference: "+NOTE_T[id]+" →";
  }
  function go(){ notes(); back(); }
  setTimeout(go,800); window.addEventListener("hashchange",()=>setTimeout(back,80));
  const t=document.getElementById("psTitle"); if(t) try{ new MutationObserver(back).observe(t,{childList:true,subtree:true,characterData:true}); }catch(e){}
})();
