/* ---------------- today: word of the day + thought for today ---------------- */
(function(){
const WOTD=[
 ["figure out","entender, resolver","It took me a while to figure out how the app works."],
 ["look forward to","esperar con ganas","I'm really looking forward to the weekend."],
 ["get used to","acostumbrarse a","I'm getting used to speaking English at work."],
 ["catch up","ponerse al día","Let's grab a coffee and catch up."],
 ["run out of","quedarse sin","We ran out of time before the last question."],
 ["come up with","ocurrírsele, idear","She came up with a great idea for the project."],
 ["point out","señalar, hacer notar","He pointed out a small mistake in my email."],
 ["deal with","lidiar con, encargarse de","I'll deal with the client tomorrow morning."],
 ["give up","rendirse, dejar de","Don't give up, you're improving every week."],
 ["turn out","resultar","The meeting turned out to be really useful."],
 ["by the way","por cierto","By the way, did you finish the report?"],
 ["to be honest","la verdad, siendo honesto","To be honest, I didn't understand the question."],
 ["it depends","depende","It depends on how much time we have."],
 ["make sense","tener sentido","Does that make sense to you?"],
 ["on the other hand","por otro lado","It's cheap. On the other hand, it's very far."],
 ["worth it","vale la pena","The trip was long, but it was worth it."],
 ["a piece of cake","pan comido","The first exercise was a piece of cake."],
 ["take it easy","tómatelo con calma","Take it easy, we still have time."],
 ["keep in mind","tener en cuenta","Keep in mind that the store closes at six."],
 ["in the meantime","mientras tanto","The food will take a while. In the meantime, let's talk."],
 ["actually","en realidad (no \"actualmente\")","I thought it was hard, but it's actually easy."],
 ["eventually","finalmente, con el tiempo","Eventually, you'll stop translating in your head."],
 ["struggle","costarle a uno, tener dificultades","I struggle to understand fast speakers."],
 ["improve","mejorar","My listening has improved a lot this month."],
 ["be about to","estar a punto de","I was about to call you."],
 ["show up","aparecer, llegar","Only three people showed up to the meeting."],
 ["find out","averiguar, enterarse","I found out that the class was cancelled."],
 ["set up","organizar, configurar","Can you set up a meeting for Friday?"],
 ["put off","posponer","Stop putting off your homework!"],
 ["bring up","sacar un tema","She brought up an interesting point."],
 ["get along with","llevarse bien con","I get along really well with my coworkers."],
 ["hang out","juntarse, pasar el rato","We usually hang out on Saturdays."],
 ["work out","resultar bien / hacer ejercicio","Don't worry, everything will work out."],
 ["sort of","más o menos, como que","I sort of understand, but not completely."],
 ["no wonder","con razón","You didn't sleep? No wonder you're tired."],
 ["I'm into","me gusta, me interesa","I'm really into podcasts lately."],
 ["out of the blue","de la nada","He called me out of the blue."],
 ["on purpose","a propósito","Sorry, I didn't do it on purpose."],
 ["get the hang of","agarrarle la mano","You'll get the hang of it soon."],
 ["feel like","tener ganas de","I don't feel like cooking tonight."],
 ["mind","molestar, importar","Do you mind if I open the window?"],
 ["used to","solía","I used to be afraid of speaking English."]
];
const THOUGHTS=[
 "Mistakes are proof that you're trying. Make a few today.",
 "You don't need to be fluent to start. You need to start to be fluent.",
 "Slow progress is still progress. Look back a month, not a day.",
 "Speak before you feel ready. Ready usually shows up later.",
 "Notice one new word today. Just one. That's how a language grows.",
 "Take a breath before you answer. The words come easier when you're calm.",
 "Nobody is grading your accent in real conversations. They're listening to you.",
 "Compare yourself to who you were last month, not to anyone else.",
 "You control the effort, not the speed. Focus on what you control.",
 "Some days English feels easy, some days it doesn't. Both days count.",
 "Curiosity beats perfection. Ask the question, even with mistakes.",
 "Listening is a skill too. Today, listen like you're collecting words.",
 "Small daily practice beats one big weekend effort.",
 "When you get stuck, describe it with simpler words. That's real fluency.",
 "Be patient with yourself the way you'd be patient with a friend.",
 "Every conversation in English is practice, even the awkward ones.",
 "You've already learned harder things than this. You can do it again.",
 "The goal isn't zero mistakes. It's being understood.",
 "Rest is part of learning. Your brain keeps working while you sleep.",
 "Today, say one thing in English that you'd usually say in Spanish.",
 "Confidence isn't the start of speaking. It's the result of it.",
 "What you practice grows. Choose to practice speaking, not just studying.",
 "Feeling uncomfortable means you're learning something new.",
 "One podcast, one chapter, one conversation. That's enough for today.",
 "You don't have to understand every word to understand the message.",
 "Celebrate a small win today: a word you remembered, a sentence that flowed.",
 "Worry about what's in your control: your routine, your attention, your effort.",
 "A pause while you think is normal. Native speakers pause too.",
 "Learning a language is a long walk, not a race. Enjoy the view.",
 "Repeat out loud what you hear. Your mouth needs practice too.",
 "If it feels hard, that's where the growth is.",
 "Be present in this class. The next one can wait.",
 "Your future self will thank you for the five minutes you practice today.",
 "Write down one thing you learned this week. It's more than you think.",
 "Progress hides in routines. Keep showing up.",
 "Laugh at your mistakes. They make the best stories.",
 "Kindness to yourself is not laziness. It's how you keep going."
];
const SHEET="1GloP5CoJPf7T_tFnVV9lkIqLJvKnJ4bBPgnCtDrxKHc";
const now=new Date(), pad=n=>String(n).padStart(2,"0");
const today=now.getFullYear()+"-"+pad(now.getMonth()+1)+"-"+pad(now.getDate());
const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/864e5);
const box=document.getElementById("todayBox"); if(!box) return;
document.getElementById("tdDate").textContent=now.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
let cur=null;
function show(w,th){
  if(w&&w[0]){ cur=w; document.getElementById("twWord").textContent=w[0]; document.getElementById("twMean").textContent=w[1]||""; document.getElementById("twEx").textContent=w[2]?"“"+w[2]+"”":"";
    const wo=document.getElementById("twWatch"); wo.textContent=w[3]||""; wo.hidden=!w[3]; }
  if(th) document.getElementById("ttText").textContent=th;
}
// read today's row from Noa's Google Sheet (JSONP, so no CORS issues)
function sheetRow(tab,cols){
  return new Promise((res,rej)=>{
    const cb="__csDaily"+tab+Date.now(); const sc=document.createElement("script");
    const t=setTimeout(()=>{ cleanup(); rej(new Error("timeout")); },7000);
    function cleanup(){ clearTimeout(t); try{ delete window[cb]; }catch(e){ window[cb]=undefined; } sc.remove(); }
    window[cb]=r=>{ cleanup(); try{ const row=r&&r.status==="ok"&&r.table.rows[0]; if(!row) return rej(new Error("no row")); res(row.c.map(c=>c&&c.v!=null?String(c.v):"")); }catch(e){ rej(e); } };
    sc.onerror=()=>{ cleanup(); rej(new Error("load")); };
    sc.src="https://docs.google.com/spreadsheets/d/"+SHEET+"/gviz/tq?tqx=responseHandler:"+cb+"&headers=1&sheet="+tab+"&tq="+encodeURIComponent("select "+cols+" where A = '"+today+"'");
    document.head.appendChild(sc);
  });
}
const CK="csdaily-"+today;
/* Dec 14 2026: one word a day, no switching. Before, a word from the built-in list showed while the sheet loaded,
   then got replaced (Laura saw two words on the same day). Now: today's saved word from daily-bank.json first
   (same words as the sheet), the sheet only to catch Noa's later edits, the built-in list only if both fail. */
let cached=null; try{ cached=JSON.parse(localStorage.getItem(CK)||"null"); }catch(e){}
function keep(w,t){ try{ const o=JSON.parse(localStorage.getItem(CK)||"null")||{}; if(w) o.w=w; if(t) o.t=t;
  Object.keys(localStorage).filter(k=>k.startsWith("csdaily-")&&k!==CK).forEach(k=>localStorage.removeItem(k)); localStorage.setItem(CK,JSON.stringify(o)); }catch(e){} }
const same=(a,b)=>a&&b&&String(a[0]).trim().toLowerCase()===String(b[0]).trim().toLowerCase()&&(a[1]||"")===(b[1]||"")&&(a[2]||"")===(b[2]||"")&&(a[3]||"")===(b[3]||"");
if(cached&&cached.w&&cached.t){ show(cached.w,cached.t); }
else {
  if(cached) show(cached.w,cached.t);
  (async()=>{
    let w=cached&&cached.w||null,t=cached&&cached.t||null;
    if(!w||!t){ try{ const b=await (await fetch("daily-bank.json")).json(); window.__csDailyBank=b; w=w||b.w[today]||null; t=t||b.t[today]||null; }catch(e){} }
    if(w||t){ if(!box.classList.contains("tw-past")) show(w,t); keep(w,t); }
    let sw=null,st=null;
    try{ sw=await sheetRow("Words","B,C,D,E"); }catch(e){}
    try{ const r=await sheetRow("Thoughts","B"); st=r[0]; }catch(e){}
    if(sw&&sw[0]&&!same(sw,w)){ w=sw; if(!box.classList.contains("tw-past")) show(w,null); keep(w,null); }
    if(st&&st!==t){ t=st; show(null,t); keep(null,t); }
    if(!w) show(WOTD[day%WOTD.length],null);
    if(!t) show(null,THOUGHTS[day%THOUGHTS.length]);
  })();
}
const sb=document.getElementById("twSay");
if(typeof canSpeak!=="undefined" && canSpeak){ sb.addEventListener("click",()=>{ if(cur) say(cur[0]+". "+(cur[2]||""),sb); }); } else sb.hidden=true;
/* Nov 26 2026: the button says when today's word is already in My notebook */
const svb=document.getElementById("twSave");
function savedMark(){ let has=false; try{ const n=x=>String(x||"").toLowerCase().replace(/[^a-z0-9' ]/g,"").trim(); const ws=JSON.parse(localStorage.getItem("ncs-words")||"[]"); has=!!(cur&&Array.isArray(ws)&&ws.some(x=>x&&n(x.w)===n(cur[0]))); }catch(e){}
  svb.classList.toggle("is-saved",has); svb.textContent=has?"✓ Saved · see it in My notebook →":"+ Save to My notebook"; svb.setAttribute("aria-pressed",has?"true":"false"); }
svb.addEventListener("click",()=>{
  /* already saved: take them straight to that word in My notebook (Noa, Dec 1 2026) */
  if(cur&&svb.classList.contains("is-saved")){ try{ go("words",true); window.scrollTo({top:0}); wSearch.value=cur[0]; renderWords();
    setTimeout(()=>{ const c=document.querySelector("#v-words .wcard"); if(c){ c.scrollIntoView({block:"center",behavior:"smooth"}); if(typeof flash==="function") flash(c); } },120); }catch(e){} return; }
  if(cur) addWord(cur[0],cur[1],cur[2]); setTimeout(savedMark,50); });
savedMark(); setTimeout(savedMark,1500); setTimeout(savedMark,5000); setInterval(savedMark,15000);
window.addEventListener("storage",e=>{ if(e.key==="ncs-words") savedMark(); });
/* Dec 14 2026 (Noa): browse previous words of the day with ‹ › arrows on the card (like Coming up), last 30 days */
(function(){
  const bk=document.getElementById("twBack"), fw=document.getElementById("twFwd"), dl=document.getElementById("tdDate"); if(!bk||!fw||!dl) return;
  const MAX=30; let off=0, todayCur=null;
  /* Dec 14 2026 (Noa): arrows on the same line as the word, so there is no empty line above it */
  const row=document.querySelector("#todayBox .tw-row"), nav=bk.parentNode; if(row&&nav) row.appendChild(nav);
  const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  const dayAt=o=>{ const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-o,12); return d; };
  async function bankW(){ if(!window.__csDailyBank){ try{ window.__csDailyBank=await (await fetch("daily-bank.json")).json(); }catch(e){} } return window.__csDailyBank&&window.__csDailyBank.w||{}; }
  function label(){ const d=dayAt(off); dl.textContent=off===0?"Today · "+d.toLocaleDateString("en-US",{month:"short",day:"numeric"}):d.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"});
    fw.disabled=off===0; box.classList.toggle("tw-past",off>0); }
  async function go(o){
    if(off===0) todayCur=cur;
    const W=await bankW(); const d=iso(dayAt(o)); let w=o===0?todayCur:W[d];
    if(!w&&o>0){ bk.disabled=true; return; }
    off=o; if(w){ cur=null; show(w,null); } label();
    bk.disabled=off>=MAX||!W[iso(dayAt(off+1))];
    if(typeof savedMark==="function") savedMark();
  }
  bk.addEventListener("click",()=>go(off+1)); fw.addEventListener("click",()=>{ if(off>0) go(off-1); });
  label();
})();
})();

