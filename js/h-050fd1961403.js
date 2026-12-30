
(function(){
/* ---------------- data ---------------- */
const IRR = [
["arise","arose","arisen","surgir"],["awake","awoke","awoken","despertar(se)"],["be","was / were","been","ser, estar"],["bear","bore","born / borne","soportar; dar a luz"],
["beat","beat","beaten","golpear; vencer"],["become","became","become","convertirse en, llegar a ser"],["begin","began","begun","empezar"],["bend","bent","bent","doblar"],
["bet","bet","bet","apostar"],["bite","bit","bitten","morder"],["bleed","bled","bled","sangrar"],["blow","blew","blown","soplar"],["break","broke","broken","romper"],
["bring","brought","brought","traer"],["broadcast","broadcast","broadcast","transmitir"],["build","built","built","construir"],["burn","burned / burnt","burned / burnt","quemar"],
["burst","burst","burst","reventar"],["buy","bought","bought","comprar"],["catch","caught","caught","atrapar, pillar"],["choose","chose","chosen","elegir"],
["come","came","come","venir"],["cost","cost","cost","costar"],["cut","cut","cut","cortar"],["deal","dealt","dealt","lidiar con, tratar"],["dig","dug","dug","cavar"],
["do","did","done","hacer"],["draw","drew","drawn","dibujar"],["dream","dreamed / dreamt","dreamed / dreamt","soñar"],["drink","drank","drunk","beber, tomar"],
["drive","drove","driven","manejar"],["eat","ate","eaten","comer"],["fall","fell","fallen","caer"],["feed","fed","fed","alimentar"],["feel","felt","felt","sentir"],
["fight","fought","fought","pelear"],["find","found","found","encontrar"],["flee","fled","fled","huir"],["fly","flew","flown","volar"],["forbid","forbade","forbidden","prohibir"],
["forget","forgot","forgotten","olvidar"],["forgive","forgave","forgiven","perdonar"],["freeze","froze","frozen","congelar"],["get","got","gotten / got","conseguir, obtener, llegar"],
["give","gave","given","dar"],["go","went","gone","ir"],["grow","grew","grown","crecer"],["hang","hung","hung","colgar"],["have","had","had","tener"],["hear","heard","heard","oír"],
["hide","hid","hidden","esconder"],["hit","hit","hit","golpear"],["hold","held","held","sostener"],["hurt","hurt","hurt","doler, herir"],["keep","kept","kept","mantener, guardar"],
["know","knew","known","saber, conocer"],["lay","laid","laid","poner, colocar"],["lead","led","led","liderar, guiar"],["learn","learned / learnt","learned / learnt","aprender"],
["leave","left","left","irse, dejar"],["lend","lent","lent","prestar"],["let","let","let","dejar, permitir"],["lie","lay","lain","recostarse (lie = mentir es regular: lied)"],
["light","lit","lit","encender"],["lose","lost","lost","perder"],["make","made","made","hacer, fabricar"],["mean","meant","meant","significar, querer decir"],
["meet","met","met","conocer a alguien, juntarse"],["mistake","mistook","mistaken","confundir"],["overcome","overcame","overcome","superar"],["pay","paid","paid","pagar"],
["put","put","put","poner"],["quit","quit","quit","renunciar, dejar"],["read","read","read","leer (el pasado suena “red”)"],["ride","rode","ridden","andar en (bici, caballo)"],
["ring","rang","rung","sonar"],["rise","rose","risen","subir, levantarse"],["run","ran","run","correr"],["say","said","said","decir"],["see","saw","seen","ver"],
["seek","sought","sought","buscar"],["sell","sold","sold","vender"],["send","sent","sent","enviar"],["set","set","set","poner, establecer"],["shake","shook","shaken","sacudir"],
["shine","shone","shone","brillar"],["shoot","shot","shot","disparar"],["show","showed","shown","mostrar"],["shrink","shrank","shrunk","encoger"],["shut","shut","shut","cerrar"],
["sing","sang","sung","cantar"],["sink","sank","sunk","hundir(se)"],["sit","sat","sat","sentarse"],["sleep","slept","slept","dormir"],["slide","slid","slid","deslizar"],
["speak","spoke","spoken","hablar"],["spend","spent","spent","gastar; pasar (tiempo)"],["spill","spilled / spilt","spilled / spilt","derramar"],["spread","spread","spread","esparcir, untar"],
["stand","stood","stood","estar de pie"],["steal","stole","stolen","robar"],["stick","stuck","stuck","pegar"],["sting","stung","stung","picar"],["strike","struck","struck","golpear"],
["swear","swore","sworn","jurar; decir garabatos"],["sweep","swept","swept","barrer"],["swim","swam","swum","nadar"],["swing","swung","swung","columpiarse"],
["take","took","taken","tomar, llevar"],["teach","taught","taught","enseñar"],["tear","tore","torn","rasgar, romper"],["tell","told","told","decir, contar"],["think","thought","thought","pensar"],
["throw","threw","thrown","lanzar, tirar"],["understand","understood","understood","entender"],["upset","upset","upset","molestar"],["wake","woke","woken","despertar(se)"],
["wear","wore","worn","usar, llevar puesto"],["win","won","won","ganar"],["withdraw","withdrew","withdrawn","retirar"],["write","wrote","written","escribir"]
];
const IRRMAP = {}; IRR.forEach(r=>IRRMAP[r[0]]={past:r[1].split(" / ")[0],pp:r[2].split(" / ")[0]});

const TENSES = {
 present:[
  {k:"ps",n:"Present simple",f:"subject + verb (+s)",u:"Routines, facts, likes.",es:"camino",s:"always, usually, every day"},
  {k:"pc",n:"Present continuous",f:"am/is/are + verb-ing",u:"Right now, or plans you've arranged.",es:"estoy caminando",s:"now, right now, at the moment"},
  {k:"pp",n:"Present perfect",f:"have/has + participle",u:"Experiences and results, no specific time.",es:"he caminado",s:"ever, never, already, yet, just"},
  {k:"ppc",n:"Present perfect continuous",f:"have/has + been + verb-ing",u:"Started in the past and still happening.",es:"llevo caminando",s:"for, since, how long"}],
 past:[
  {k:"pas",n:"Past simple",f:"subject + past verb",u:"Finished actions at a specific time.",es:"caminé",s:"yesterday, last week, ago"},
  {k:"pac",n:"Past continuous",f:"was/were + verb-ing",u:"In progress in the past, often interrupted.",es:"estaba caminando",s:"while, when"},
  {k:"pap",n:"Past perfect",f:"had + participle",u:"Happened before another past moment.",es:"había caminado",s:"before, already, by the time"},
  {k:"papc",n:"Past perfect continuous",f:"had + been + verb-ing",u:"How long, up to a past moment.",es:"había estado caminando",s:"for, since, before"}],
 future:[
  {k:"fs",n:"Future simple",f:"will + verb",u:"Quick decisions, predictions, promises.",es:"caminaré",s:"tomorrow, next week, I think"},
  {k:"fc",n:"Future continuous",f:"will be + verb-ing",u:"In progress at a future moment.",es:"estaré caminando",s:"this time tomorrow"},
  {k:"fp",n:"Future perfect",f:"will have + participle",u:"Finished before a future moment.",es:"habré caminado",s:"by next year, by then"},
  {k:"fpc",n:"Future perfect continuous",f:"will have been + verb-ing",u:"How long, up to a future moment.",es:"habré estado caminando",s:"for … by then"}]
};

/* ---------------- conjugation ---------------- */
const MULTI_DOUBLE = new Set(["begin","prefer","refer","admit","occur","permit","regret","control","commit","forget","upset","transfer","omit","submit","quit","equip"]);
function doubles(v){
  if(MULTI_DOUBLE.has(v)) return true;
  return /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(v);
}
function ing(v){
  if(v==="be") return "being";
  if(/ie$/.test(v)) return v.slice(0,-2)+"ying";
  if(/[^eoy]e$/.test(v) && v!=="be") return v.slice(0,-1)+"ing";
  if(doubles(v)) return v+v.slice(-1)+"ing";
  return v+"ing";
}
function ed(v){
  if(/e$/.test(v)) return v+"d";
  if(/[^aeiou]y$/.test(v)) return v.slice(0,-1)+"ied";
  if(doubles(v)) return v+v.slice(-1)+"ed";
  return v+"ed";
}
function third(v){
  if(v==="have") return "has";
  if(v==="do") return "does";
  if(v==="go") return "goes";
  if(/(s|x|z|ch|sh|o)$/.test(v)) return v+"es";
  if(/[^aeiou]y$/.test(v)) return v.slice(0,-1)+"ies";
  return v+"s";
}
function past(v){ return IRRMAP[v]? IRRMAP[v].past : ed(v); }
function pp(v){ return IRRMAP[v]? IRRMAP[v].pp : ed(v); }

function conj(v, S){
  const t3 = ["he","she","it"].includes(S);
  const isI = S==="I";
  const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
  const s = S; const sq = S; // subject as written
  const B = x=>"<b>"+x+"</b>";
  const be = isI?"am":t3?"is":"are", beN = isI?"'m not":t3?" isn't":" aren't", was = (isI||t3)?"was":"were";
  const has = t3?"has":"have";
  const g = ing(v), p = pp(v);
  const o = {};
  if(v==="be"){
    o.ps=[cap(s)+" "+B(be), cap(s)+B(beN), B(cap(be))+" "+sq+"?"];
    o.pas=[cap(s)+" "+B(was), cap(s)+" "+B(was+"n't"), B(cap(was))+" "+sq+"?"];
  } else {
    o.ps=[cap(s)+" "+B(t3?third(v):v), cap(s)+" "+B(t3?"doesn't":"don't")+" "+B(v), B(t3?"Does":"Do")+" "+sq+" "+B(v)+"?"];
    o.pas=[cap(s)+" "+B(past(v)), cap(s)+" "+B("didn't")+" "+B(v), B("Did")+" "+sq+" "+B(v)+"?"];
  }
  o.pc=[cap(s)+" "+B(be+" "+g), cap(s)+B(beN)+" "+B(g), B(cap(be))+" "+sq+" "+B(g)+"?"];
  o.pp=[cap(s)+" "+B(has+" "+p), cap(s)+" "+B(has+"n't "+p), B(cap(has))+" "+sq+" "+B(p)+"?"];
  o.ppc=[cap(s)+" "+B(has+" been "+g), cap(s)+" "+B(has+"n't been "+g), B(cap(has))+" "+sq+" "+B("been "+g)+"?"];
  o.pac=[cap(s)+" "+B(was+" "+g), cap(s)+" "+B(was+"n't "+g), B(cap(was))+" "+sq+" "+B(g)+"?"];
  o.pap=[cap(s)+" "+B("had "+p), cap(s)+" "+B("hadn't "+p), B("Had")+" "+sq+" "+B(p)+"?"];
  o.papc=[cap(s)+" "+B("had been "+g), cap(s)+" "+B("hadn't been "+g), B("Had")+" "+sq+" "+B("been "+g)+"?"];
  o.fs=[cap(s)+" "+B("will "+v), cap(s)+" "+B("won't "+v), B("Will")+" "+sq+" "+B(v)+"?"];
  o.fc=[cap(s)+" "+B("will be "+g), cap(s)+" "+B("won't be "+g), B("Will")+" "+sq+" "+B("be "+g)+"?"];
  o.fp=[cap(s)+" "+B("will have "+p), cap(s)+" "+B("won't have "+p), B("Will")+" "+sq+" "+B("have "+p)+"?"];
  o.fpc=[cap(s)+" "+B("will have been "+g), cap(s)+" "+B("won't have been "+g), B("Will")+" "+sq+" "+B("have been "+g)+"?"];
  // I'm not fix: "I'm not" (no space before 'm)
  return o;
}

const verbIn=document.getElementById("verbIn"), subjIn=document.getElementById("subjIn"), board=document.getElementById("tenseBoard"), hint=document.getElementById("verbHint");
function esc(x){return x.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function renderTenses(){
  let v = verbIn.value.trim().toLowerCase().replace(/^to\s+/,"").replace(/[^a-z\s-]/g,"");
  if(!v) v="walk";
  v = v.split(/\s+/)[0];
  const S = subjIn.value;
  const o = conj(v,S);
  hint.innerHTML = IRRMAP[v] ? "<b>"+esc(v)+"</b> is irregular: "+esc(IRRMAP[v].past)+" · "+esc(IRRMAP[v].pp)
                             : (v==="be"?"":"<b>"+esc(v)+"</b> is treated as regular: "+esc(ed(v))+". Check the spelling if it looks odd.");
  let html="";
  for(const [time,list] of Object.entries(TENSES)){
    html+='<div class="time-row"><div class="time-label">'+time+'</div><div class="tense-grid">';
    for(const t of list){
      const L=o[t.k];
      html+='<article class="card tense"><h3>'+t.n+'</h3><div class="formula">'+t.f+'</div><div class="lines">'+
        '<div><i>+</i><span>'+L[0]+'.</span></div><div><i>−</i><span>'+L[1]+'.</span></div><div><i>?</i><span>'+L[2]+'</span></div></div>'+
        '<div class="use">'+t.u+' <span class="es">'+t.es+'</span></div><div class="signals">'+t.s+'</div></article>';
    }
    html+='</div></div>';
  }
  board.innerHTML=html;
  document.querySelectorAll("#quickVerbs .chip").forEach(c=>c.setAttribute("aria-pressed", c.dataset.v===v?"true":"false"));
}
const QV=["walk","be","have","go","study","eat","work","stop"];
document.getElementById("quickVerbs").innerHTML=QV.map(q=>'<button type="button" class="chip" data-v="'+q+'">'+q+'</button>').join("");
document.getElementById("quickVerbs").addEventListener("click",e=>{const b=e.target.closest(".chip"); if(!b)return; verbIn.value=b.dataset.v; renderTenses();});
verbIn.addEventListener("input",renderTenses); subjIn.addEventListener("change",renderTenses);
renderTenses();

/* ---------------- irregular verbs table ---------------- */
const tbody=document.querySelector("#verbTable tbody"), vs=document.getElementById("verbSearch"), vc=document.getElementById("verbCount"), ve=document.getElementById("verbEmpty");
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function renderVerbs(){
  const q=norm(vs.value.trim());
  const rows=IRR.filter(r=>!q || r.some(c=>norm(c).includes(q)));
  tbody.innerHTML=rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td><td><div class="rowbtns"><button class="rowbtn" type="button" data-v="'+r[0]+'">see tenses</button><button class="rowbtn save" type="button" data-save data-w="'+esc(r[0]+" · "+r[1]+" · "+r[2])+'" data-m="'+esc(r[3])+'" data-e="">+ Save</button></div></td></tr>').join("");
  ve.hidden = rows.length>0;
  vc.textContent = q ? rows.length+" of "+IRR.length+" verbs" : IRR.length+" verbs";
}
vs.addEventListener("input",renderVerbs);
tbody.addEventListener("click",e=>{const b=e.target.closest("[data-v]"); if(!b)return; verbIn.value=b.dataset.v; renderTenses(); go("tenses"); window.scrollTo({top:0});});
renderVerbs();

/* ---------------- frequency ---------------- */
const FREQ=[[100,"always","I always study after class."],[90,"usually","I usually walk to work."],[80,"normally / generally","I normally sleep 8 hours."],[70,"often / frequently","I often read in bed."],[50,"sometimes","I sometimes sing in the shower."],[30,"occasionally","I occasionally go to bed late."],[10,"seldom / rarely","I rarely eat fast food."],[5,"hardly ever","I hardly ever get angry."],[0,"never","Vegetarians never eat meat."]];
document.getElementById("freqScale").innerHTML=FREQ.map(f=>'<div><span class="mono">'+f[0]+'%</span><b>'+f[1]+'</b><span class="ex">'+f[2]+'</span></div>').join("");

/* ---------------- linking words ---------------- */
/* Dec 3 2026 (Noa): more words per group, an example for each, and a "careful" tip where Spanish speakers slip */
const LINK=[
 ["Add an idea","añadir",["and","also","too","as well","in addition","on top of that","plus","what's more","moreover","besides","not only… but also"],"The flat is small. <b>On top of that</b>, it's really noisy.","<b>also</b> goes before the verb (I <b>also</b> work), <b>too</b> and <b>as well</b> at the end (I work <b>too</b>)."],
 ["Contrast","contrastar",["but","however","although","even though","though","while","whereas","on the other hand","despite / in spite of","still","instead","anyway"],"<b>Although</b> it was raining, we went out. · <b>Despite</b> the rain, we went out.","<b>although</b> + sentence · <b>despite</b> + noun or -ing (despite <b>being</b> tired), never <i>despite of</i>."],
 ["Cause","causa",["because","since","as","because of","due to","thanks to","owing to","that's why"],"I stayed home <b>because</b> I was sick. · I stayed home <b>because of</b> the rain.","<b>because</b> + sentence · <b>because of</b> + noun."],
 ["Result","consecuencia",["so","that's why","therefore","as a result","consequently","so… that","such a… that"],"It was <b>so</b> cold <b>that</b> we stayed in. · It was <b>such a</b> long day!","<b>so</b> + adjective (so tired) · <b>such a</b> + adjective + noun (such a long day)."],
 ["Examples","ejemplos",["for example","for instance","such as","like","especially","in particular","e.g."],"I love outdoor sports, <b>such as</b> hiking and surfing.","<b>such as / like</b> + a list of things; <b>for example</b> can start a whole sentence."],
 ["Order and time","secuencia",["first","then","after that","next","finally","before","while","meanwhile","as soon as","once","eventually","until","by the time"],"<b>As soon as</b> I got home, I called you. · <b>Eventually</b>, I found a job.","<b>eventually</b> = al final, con el tiempo (not eventualmente). <b>at the end</b> = al final de algo (at the end of the movie); <b>in the end</b> = finalmente."],
 ["Condition","condición",["if","unless","as long as","in case","otherwise","provided that","even if"],"You can borrow my car <b>as long as</b> you're careful.","<b>unless</b> = if… not. <i>I'll go unless it rains</i> (no <i>unless it doesn't rain</i>)."],
 ["Purpose","propósito",["to","in order to","so that","so as not to"],"I'm saving money <b>to</b> travel. · Speak slowly <b>so that</b> everyone understands.","For purpose, use <b>to</b> + verb, never <i>for</i> + verb: <i>I came here <b>to</b> learn</i>."],
 ["Compare and agree","comparar",["similarly","in the same way","likewise","the same as","unlike","compared to"],"<b>Unlike</b> my brother, I hate coffee.","<b>the same as</b> (not <i>the same that</i>)."],
 ["Clarify","aclarar",["actually","in fact","I mean","in other words","basically","that is","to be honest"],"It's not expensive. <b>Actually</b>, it's quite cheap.","<b>actually</b> = en realidad (not actualmente)."],
 ["Change the topic","cambiar de tema",["by the way","anyway","speaking of","that reminds me","going back to"],"<b>By the way</b>, did you see the game?","In conversation, <b>anyway</b> brings you back to the main topic."],
 ["Wrap up","concluir",["in short","overall","to sum up","in conclusion","all in all","at the end of the day","long story short"],"<b>Long story short</b>, we missed the flight.","<b>in conclusion</b> is for writing; in conversation say <b>so, basically…</b> or <b>long story short</b>."]
];
document.getElementById("linkGrid").innerHTML=LINK.map(g=>'<div class="card"><h3>'+g[0]+' <span class="es" style="font-weight:600">'+g[1]+'</span></h3><p style="margin:0">'+g[2].map((w,i)=>i<2?'<b>'+w+'</b>':w).join(" · ")+'</p>'+(g[3]?'<p class="lk-ex" style="margin:10px 0 0"><i>'+g[3]+'</i></p>':'')+(g[4]?'<p class="lk-tip muted" style="margin:6px 0 0;font-size:.92em">💡 '+g[4]+'</p>':'')+'</div>').join("");

/* ---------------- false friends ---------------- */
const FF=[["actually","en realidad","actualmente","currently, nowadays"],["assist","ayudar","asistir (a algo)","attend"],["library","biblioteca","librería","bookstore"],["embarrassed","avergonzado/a","embarazada","pregnant"],["sensible","sensato/a","sensible","sensitive"],["realize","darse cuenta","realizar","do, carry out"],["carpet","alfombra","carpeta","folder"],["exit","salida","éxito","success"],["constipated","estreñido/a","resfriado","have a cold"],["discussion","conversación, debate","discusión (pelea)","argument"],["fabric","tela","fábrica","factory"],["career","carrera profesional","carrera (universidad)","degree, major"],["lecture","clase, charla","lectura","reading"],["eventually","finalmente, con el tiempo","eventualmente","possibly"],["intend","tener la intención","intentar","try"],["attend","asistir","atender","help, serve"],["notice","darse cuenta, notar","noticia","news"],["parents","padres","parientes","relatives"],
["success","éxito","suceso","event, incident"],["compromise","acuerdo, ceder","compromiso","commitment"],["molest","abusar (sexualmente)","molestar","bother, annoy"],["deception","engaño","decepción","disappointment"],
["casualty","víctima (de un accidente)","casualidad","coincidence"],["argument","pelea, discusión","argumento (de una película)","plot"],
["sympathetic","comprensivo/a","simpático/a","nice, friendly"],["college","universidad","colegio","school"],["record","grabar; registro","recordar","remember"],
["pretend","fingir","pretender","intend, aim to"],["support","apoyar","soportar","put up with, stand"],["costume","disfraz","costumbre","habit, custom"],
["quite","bastante","quitar","take away, remove"],["introduce","presentar (a alguien)","introducir","insert, put in"],["contest","concurso","contestar","answer, reply"],
["advice","consejo","aviso","notice, warning"],["topic","tema","tópico","cliché"]];
document.getElementById("ffBody").innerHTML=FF.map(r=>'<tr><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td class="no">'+r[2]+'</td><td class="ok">'+r[3]+'</td></tr>').join("");

/* ---------------- translator ---------------- */
let dir="es-en";
const trIn=document.getElementById("trIn"), lnkG=document.getElementById("lnkGoogle"), lnkD=document.getElementById("lnkDeepl"), lnkW=document.getElementById("lnkWR");
const trBtn=document.getElementById("trBtn"), trOut=document.getElementById("trOut"), outCard=document.getElementById("outCard");
function updateLinks(){
  const [sl,tl]=dir.split("-"); const t=trIn.value.trim();
  document.getElementById("fromLbl").textContent= sl==="es"?"Español":"English";
  document.getElementById("toLbl").textContent= tl==="es"?"Español":"English";
  trIn.placeholder = sl==="es" ? "Ej: Me cuesta entender cuando hablan rápido" : "E.g. I'm looking forward to it";
  lnkG.href="https://translate.google.com/?sl="+sl+"&tl="+tl+(t?"&text="+encodeURIComponent(t):"")+"&op=translate";
  lnkD.href="https://www.deepl.com/translator#"+sl+"/"+tl+"/"+(t?encodeURIComponent(t).replace(/%2F/g,"%5C%2F"):"");
  const single=/^[\p{L}'-]+$/u.test(t);
  lnkW.hidden=false;   /* Dec 3 2026: always next to Google and DeepL (best for single words, it still opens for a phrase) */
  lnkW.href = !t ? "https://www.wordreference.com/" : sl==="es" ? "https://www.wordreference.com/es/en/translation.asp?spen="+encodeURIComponent(t) : "https://www.wordreference.com/es/translation.asp?tranword="+encodeURIComponent(t);
}
trIn.addEventListener("input",updateLinks);
document.getElementById("swapBtn").addEventListener("click",()=>{dir= dir==="es-en"?"en-es":"es-en"; updateLinks();});
updateLinks();

let sample=null, ctrl=null;
function useCsSample(){ if(!sample && window.__csSample){ sample=window.__csSample; trBtn.hidden=false; outCard.hidden=false; } }
window.addEventListener("cs-sample-ready",useCsSample); useCsSample();
/* without the AI, the save button lives next to the links instead */
setTimeout(()=>{ if(!sample){ const s=document.getElementById("trSave"), l=document.querySelector("#v-translate .links"); if(s&&l){ s.className="linkbtn save-link"; l.appendChild(s); } } },4000);
document.getElementById("trSayBtn").addEventListener("click",()=>{ const t=trOut.dataset.en; if(t&&window.csSpeak) window.csSpeak(t); });
trBtn.addEventListener("click",async()=>{
  const t=trIn.value.trim(); if(!t||!sample) { trIn.focus(); return; }
  if(ctrl) ctrl.abort(); ctrl=new AbortController();
  trOut.classList.remove("placeholder"); trOut.textContent="Translating…"; trBtn.disabled=true; trOut.dataset.tr=""; trOut.dataset.en="";
  const tip=document.getElementById("trTip"), note=document.getElementById("trNote"); let force="";
  note.hidden=true; tip.hidden=true; document.getElementById("trSay").hidden=true;
  const bare=x=>String(x||"").toLowerCase().replace(/[\s.,;:!?¡¿"“”'’]+/g," ").trim();
  const prompt="You help a Spanish-speaking (Chilean) English learner. The text below is in Spanish or English. The learner chose "+(dir==="es-en"?"Spanish → English":"English → Spanish")+", but they may have written in the other language: detect the real language yourself.\n"+
    "Translate it into the other language: Spanish into natural, everyday English; English into natural Chilean Spanish.\n"+
    "Reply with ONLY a JSON object, no code fences:\n"+
    "{\"from\": \"es\" or \"en\", \"translation\": \"the translation\", \"also\": \"a more natural or common alternative, or an empty string\", \"say\": \"a learner-friendly American English pronunciation respelling of the ENGLISH text (the original if it is English, otherwise the translation), with the stressed syllable in CAPITALS and hyphens between syllables, like KUMF-ter-buhl for comfortable or ai-m LUK-ing FOR-werd tuh it. Use simple English spelling, no IPA. Empty string if the English text is longer than 10 words.\"}\n\nText:\n"+t;
  try{
    const r=await sample(prompt,{modelTier:"quick",signal:ctrl.signal});
    const read=x=>{ try{ return JSON.parse(String(x||"").replace(/^[^{]*/,"").replace(/[^}]*$/,"")); }catch(er){ return null; } };
    let j=read(r.text), same=false;
    if(!j||!j.translation){ trOut.textContent=r.text; trOut.dataset.tr=String(r.text||"").split("\n")[0]; tip.hidden=false; return; }
    let from=j.from==="en"?"en":"es";
    /* Dec 30 2026 (Noa): "seemed" came back as "seemed" because the AI guessed Spanish. The same word back = ask once more as the OTHER language
       (not the chosen direction: it starts on Spanish → English, so it's often the wrong one). Still the same = it really is the same word (hotel). */
    if(bare(j.translation)===bare(t)){
      trOut.textContent="Checking again…"; force=from==="en"?"es":"en";
      const r2=await sample(prompt.replace("The text below is in Spanish or English.","The text below is in "+(force==="en"?"English":"Spanish")+".").replace(/ The learner chose [^\n]*\n/,"\n")+"\n\n(Set \"from\" to \""+force+"\". Repeat the same word only if it is really spelled the same in both languages.)",{modelTier:"quick",signal:ctrl.signal});
      const k=read(r2.text); if(!k||!k.translation) throw new Error("no answer");
      same=bare(k.translation)===bare(t); if(!same){ j=k; from=force; }
    }
    tip.hidden=false;
    if(same){ note.hidden=false; note.textContent="It's the same word in both languages."; }
    else if((from==="en")!==(dir==="en-es")){ dir=from==="en"?"en-es":"es-en"; updateLinks(); const n=note; n.hidden=false; n.textContent=from==="en"?"✨ That looks like English, so I translated it into Spanish.":"✨ That looks like Spanish, so I translated it into English."; }
    trOut.innerHTML=esc(j.translation)+(j.also&&String(j.also).trim()?'<span class="tr-also">Also: '+esc(j.also)+'</span>':"");
    trOut.dataset.tr=j.translation; trOut.dataset.en= from==="en"? t : j.translation;
    if(j.say&&String(j.say).trim()){ document.getElementById("trSayP").textContent=j.say; document.getElementById("trSay").hidden=false; }
  }catch(e){
    if(window.csCheckUpdate) window.csCheckUpdate();
    if(!(e&&e.name==="AbortError")){
      let ok=false; if(force&&dir.slice(0,2)!==force){ dir=force==="en"?"en-es":"es-en"; updateLinks(); }
      try{ const r2=await fetch("https://api.mymemory.translated.net/get?q="+encodeURIComponent(t.slice(0,480))+"&langpair="+(dir==="es-en"?"es|en":"en|es"),{signal:ctrl.signal});
        const j2=await r2.json(); const tx=j2&&j2.responseData&&j2.responseData.translatedText;
        if(r2.ok&&tx&&!/MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(tx)){ const clean=String(tx).replace(/&#39;/g,"’").replace(/&quot;/g,'"').replace(/&amp;/g,"&");
          trOut.innerHTML=esc(clean)+'<span class="tr-also">Quick translation (the smart translator is busy). For more options, try Google Translate or DeepL below.</span>';
          trOut.dataset.tr=clean; trOut.dataset.en= dir==="es-en"? clean : t; tip.hidden=false; ok=true; } }catch(er){}
      if(!ok) trOut.textContent=(e&&e.code==="rate_limited")?"The translator is busy right now. Try again in a minute, or use Google Translate or DeepL below.":"That didn't work. Use Google Translate or DeepL below.";
    }
  }finally{ trBtn.disabled=false; }
});

/* ---------------- conditionals ---------------- */
const CPRE=[["it","rain","","I","stay","at home"],["I","have","more time","I","travel","more"],["you","study","every day","you","pass","the exam"],["I","be","rich","I","buy","a house in Chiloé"],["she","be","here","she","help","us"],["we","leave","earlier","we","catch","the bus"]];
const cIds=["c1s","c1v","c1r","c2s","c2v","c2r"].map(i=>document.getElementById(i));
document.getElementById("condPresets").innerHTML=CPRE.map((p,i)=>'<button type="button" class="chip" data-ci="'+i+'">if '+p[0]+' '+p[1]+(p[2]?' '+p[2]:'')+'…</button>').join("");
document.getElementById("condPresets").addEventListener("click",e=>{const b=e.target.closest("[data-ci]"); if(!b)return; CPRE[b.dataset.ci].forEach((v,i)=>cIds[i].value=v); renderCond();});
cIds.forEach(el=>el.addEventListener("input",renderCond));
function isThird(s){ return !["i","you","we","they"].includes(s.toLowerCase()); }
function presentOf(s,v){ if(v==="be") return s.toLowerCase()==="i"?"am":isThird(s)?"is":"are"; return isThird(s)?third(v):v; }
function cleanV(x){ return (x||"").trim().toLowerCase().replace(/^to\s+/,"").split(/\s+/)[0].replace(/[^a-z-]/g,""); }
function subj(x,first){ x=(x||"").trim(); if(!x) return "…"; if(x.toLowerCase()==="i") return "I"; return first? x.charAt(0).toUpperCase()+x.slice(1) : x.charAt(0).toLowerCase()+x.slice(1); }
function renderCond(){
  const s1=subj(cIds[0].value), v1=cleanV(cIds[1].value)||"…", r1=cIds[2].value.trim();
  const s2=subj(cIds[3].value), v2=cleanV(cIds[4].value)||"…", r2=cIds[5].value.trim();
  if(v1==="…"||v2==="…"){ document.getElementById("condOut").innerHTML='<div class="card">Write a verb in both parts to see the four conditionals.</div>'; return; }
  const R=r=>r?" "+esc(r):"";
  const B=x=>"<b>"+esc(x)+"</b>";
  const rows=[
    {n:"Zero conditional",use:"Facts and things that are always true.",es:"Si + presente, presente",f:"If + present, present",
     a:presentOf(s1,v1),b:presentOf(s2,v2)},
    {n:"First conditional",use:"A real possibility in the future.",es:"Si + presente, futuro",f:"If + present, will + verb",
     a:presentOf(s1,v1),b:"will "+v2},
    {n:"Second conditional",use:"Imaginary or unlikely, now or in the future.",es:"Si + lloviera, me quedaría",f:"If + past, would + verb",
     a:(v1==="be"?"were":past(v1)),b:"would "+v2},
    {n:"Third conditional",use:"Imaginary past. Regrets and “what if”.",es:"Si + hubiera…, habría…",f:"If + had + participle, would have + participle",
     a:"had "+pp(v1),b:"would have "+pp(v2)}
  ];
  document.getElementById("condOut").innerHTML=rows.map(r=>'<div class="card cond"><h3>'+r.n+'</h3><div class="formula">'+r.f+'</div>'+
    '<p class="sent">If '+esc(s1)+' '+B(r.a)+R(r1)+', '+esc(s2)+' '+B(r.b)+R(r2)+'.</p>'+
    '<div class="use">'+r.use+' <span class="es">'+r.es+'</span></div></div>').join("");
}
renderCond();

/* ---------------- searchable lists helper ---------------- */
function searchable(inputId,bodyId,countId,emptyId,data,rowFn,label){
  const inp=document.getElementById(inputId), body=document.getElementById(bodyId), cnt=document.getElementById(countId), emp=emptyId?document.getElementById(emptyId):null;
  function r(){
    const q=norm(inp.value.trim());
    const rows=data.filter(d=>!q||d.some(c=>norm(c).includes(q)));
    body.innerHTML=rows.map(rowFn).join("");
    cnt.textContent= q? rows.length+" of "+data.length+" "+label : data.length+" "+label;
    if(emp) emp.hidden=rows.length>0;
  }
  inp.addEventListener("input",r); r();
}

/* ---------------- gerund / infinitive ---------------- */
document.addEventListener("click",e=>{ const b=e.target.closest("[data-gomod]"); if(!b) return; const id=b.dataset.gomod;
  try{ sessionStorage.setItem("cs-mod",id); }catch(er){} window.__csNoPushUntil=Date.now()+1500; if(typeof go==="function") go("quiz",true); else location.hash="#quiz";
  setTimeout(()=>{ const g=document.querySelector('#v-quiz [data-pr="gram"]'); if(g) g.click(); setTimeout(()=>{ const t=document.querySelector('#v-quiz [data-modtile="'+id+'"]'); if(t) t.click(); },60); },180); });
const GER=[
["enjoy","-ing","I enjoy cooking.","disfrutar"],["avoid","-ing","Try to avoid eating late.","evitar"],["finish","-ing","I finished working at 7.","terminar"],
["mind","-ing","Do you mind waiting?","importar"],["consider","-ing","I'm considering moving.","considerar"],["suggest","-ing","She suggested going out.","sugerir"],
["keep","-ing","He keeps interrupting me.","seguir, no parar de"],["practice","-ing","Practice speaking every day.","practicar"],["miss","-ing","I miss living by the beach.","extrañar"],
["imagine","-ing","Imagine living in Japan.","imaginar"],["recommend","-ing","I recommend reading it.","recomendar"],["admit","-ing","He admitted making a mistake.","admitir"],
["deny","-ing","She denied taking it.","negar"],["can't stand","-ing","I can't stand waiting.","no soportar"],["don't mind","-ing","I don't mind driving.","no me molesta"],
["feel like","-ing","I feel like ordering pizza.","tener ganas de"],["look forward to","-ing","I'm looking forward to seeing you.","esperar con ganas"],
["give up","-ing","I gave up drinking soda.","dejar de"],["spend (time)","-ing","I spent the day studying.","pasar (tiempo)"],["it's worth","-ing","It's worth visiting.","vale la pena"],
["want","to","I want to learn.","querer"],["need","to","I need to rest.","necesitar"],["decide","to","She decided to quit.","decidir"],["plan","to","We plan to travel.","planear"],
["hope","to","I hope to see you soon.","esperar (ojalá)"],["learn","to","I'm learning to drive.","aprender"],["agree","to","He agreed to help.","aceptar"],
["promise","to","I promise to call.","prometer"],["manage","to","I managed to finish.","lograr"],["afford","to","I can't afford to buy it.","permitirse (pagar)"],
["offer","to","She offered to help.","ofrecerse"],["refuse","to","He refused to pay.","negarse"],["expect","to","I expect to finish soon.","esperar (prever)"],
["would like","to","I'd like to order.","me gustaría"],["seem","to","It seems to be broken.","parecer"],["tend","to","I tend to forget names.","tender a"],
["pretend","to","He pretended to be sick.","fingir"],["forget","both, different meaning","See the cards below.","olvidar"],
["like","both, same meaning","I like reading. / I like to read.","gustar"],["love","both, same meaning","I love dancing. / I love to dance.","encantar"],
["hate","both, same meaning","I hate waiting. / I hate to wait.","odiar"],["prefer","both, same meaning","I prefer walking. / I prefer to walk.","preferir"],
["start","both, same meaning","It started raining. / It started to rain.","empezar"],["begin","both, same meaning","She began working. / She began to work.","empezar"],
["continue","both, same meaning","He continued talking. / He continued to talk.","continuar"],
["stop","both, different meaning","See the cards below.","parar, dejar de"],["remember","both, different meaning","See the cards below.","recordar"],["try","both, different meaning","See the cards below.","intentar, probar"]
];
searchable("gerSearch","gerBody","gerCount",null,GER,r=>'<tr><td><b>'+r[0]+'</b></td><td>'+(r[1]==="-ing"?'<span class="tag">-ing</span>':r[1]==="to"?'<span class="tag" style="background:var(--green-soft);color:var(--green)">to + verb</span>':'<span class="count">'+r[1]+'</span>')+'</td><td>'+r[2]+'</td><td class="es">'+r[3]+'</td></tr>',"verbs");

/* ---------------- phrasal verbs ---------------- */
const PH=[
["get up","levantarse","I get up at 7."],["wake up","despertarse","I woke up late."],["give up","rendirse; dejar de","Don't give up!"],["look for","buscar","I'm looking for my keys."],
["look after","cuidar","She looks after her little brother."],["look up","buscar (información)","Look it up online."],["look forward to","esperar con ganas","I'm looking forward to the trip."],
["find out","averiguar, enterarse","I found out yesterday."],["figure out","entender, resolver","I can't figure it out."],["turn on","encender","Turn on the lights."],
["turn off","apagar","Turn off your camera."],["turn down","rechazar; bajar (volumen)","She turned down the job."],["turn up","subir (volumen); aparecer","Turn up the music!"],
["put on","ponerse (ropa)","Put on a jacket."],["take off","quitarse; despegar","Take off your shoes. / The plane took off."],["try on","probarse (ropa)","Can I try this on?"],
["pick up","recoger; contestar","I'll pick you up at 8. / Pick up the phone!"],["call back","devolver la llamada","I'll call you back."],["hang out","juntarse, pasar el rato","We hung out at the park."],
["go out","salir","Are you going out tonight?"],["come back","volver","When are you coming back?"],["get back","volver; recuperar","I got back home at 10."],
["get along (with)","llevarse bien","I get along with my boss."],["run into","toparse con","I ran into Pedro at the mall."],["run out of","quedarse sin","We ran out of milk."],
["set up","configurar, organizar","Can you set up the meeting?"],["show up","aparecer, llegar","He showed up late."],["work out","hacer ejercicio; resultar bien","I work out three times a week. / It worked out!"],
["check out","revisar, mirar","Check out this video."],["fill out","rellenar (formulario)","Fill out this form, please."],["carry on","continuar","Carry on, sorry!"],
["end up","terminar (haciendo algo)","We ended up staying home."],["break up","terminar (una relación)","They broke up last year."],["calm down","calmarse","Calm down, it's ok."],
["catch up","ponerse al día","Let's catch up soon!"],["come up with","ocurrírsele (una idea)","She came up with a great idea."],["deal with","lidiar con","I have to deal with a lot of emails."],
["get over","superar","I'm still getting over the flu."],["grow up","crecer, criarse","I grew up in Temuco."],["hold on","esperar un momento","Hold on a second."],
["keep up (with)","seguir el ritmo","It's hard to keep up with native speakers."],["let down","decepcionar","Don't let me down."],["make up","inventar; reconciliarse","He made up an excuse."],
["point out","señalar","She pointed out a mistake."],["put off","posponer","Stop putting it off!"],["sort out","solucionar, ordenar","I need to sort out my papers."],
["take care of","cuidar; encargarse","I'll take care of it."],["take up","empezar (un hobby)","I took up yoga."],["throw away","botar","Don't throw that away!"],
["go on","continuar; pasar","What's going on? / Go on, I'm listening."],["bring up","mencionar (un tema); criar","Don't bring up politics."],["cheer up","animar(se)","Cheer up! It's Friday."],
["give back","devolver","I'll give it back tomorrow."],["get in / get out (of)","subirse / bajarse (de un auto)","Get in the car! / She got out of the taxi."],["get on / get off","subirse / bajarse (bus, metro, avión)","Get off at the next stop."],
["go through","pasar por (algo difícil); revisar","She's going through a lot. / Let's go through the report."],["come across","encontrarse con; dar una impresión","I came across an old photo. / He comes across as shy."],["look into","investigar, averiguar","I'll look into it."],
["put up with","aguantar, soportar","I can't put up with the noise."],["get rid of","deshacerse de","I need to get rid of these old clothes."],["fall apart","desmoronarse","My shoes are falling apart."],
["back up","respaldar; hacer una copia","Back up your files. / My friends backed me up."],["slow down","ir más lento","Slow down, I can't follow you."],["speak up","hablar más fuerte; dar tu opinión","Can you speak up a little?"],
["move on","seguir adelante","It's time to move on."],["work on","trabajar en, mejorar","I'm working on my pronunciation."],["fit in","encajar","I didn't fit in at my old school."],
["drop by","pasar (de visita)","Drop by anytime!"],["log in / log out","iniciar / cerrar sesión","Log in with your Google account."],["sign up (for)","inscribirse","I signed up for the gym."],
["count on","contar con","You can count on me."],["think over","pensarlo bien","Let me think it over."]
];
searchable("phSearch","phBody","phCount","phEmpty",PH,r=>'<tr><td><b>'+r[0]+'</b></td><td class="es">'+r[1]+'</td><td>'+r[2]+'</td><td><button class="rowbtn save" type="button" data-save data-w="'+esc(r[0])+'" data-m="'+esc(r[1])+'" data-e="'+esc(r[2])+'">+ Save</button></td></tr>',"phrasal verbs");

/* ---------------- pronunciation ---------------- */
const canSpeak = "speechSynthesis" in window && typeof SpeechSynthesisUtterance!=="undefined";
let enVoice=null;
function pickVoice(){ if(!canSpeak) return; const vs=speechSynthesis.getVoices(); enVoice=vs.find(v=>/en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang))||null; }
if(canSpeak){ pickVoice(); try{ speechSynthesis.addEventListener("voiceschanged",pickVoice); }catch(e){} }
function say(text,btn){
  if(window.csUnlockAudio) window.csUnlockAudio(false);
  if(!canSpeak) return;
  if(window.csSpeak){ document.querySelectorAll(".say.playing").forEach(x=>x.classList.remove("playing")); if(btn) btn.classList.add("playing"); window.csSpeak(text,{rate:(window.csBeginnerOn&&window.csBeginnerOn())?.72:.85,onend:()=>{ if(btn) btn.classList.remove("playing"); }}); return; }
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text); u.lang="en-US"; u.rate=.85; if(enVoice) u.voice=enVoice;
    if(btn){ btn.classList.add("playing"); u.onend=u.onerror=()=>btn.classList.remove("playing"); }
    speechSynthesis.speak(u);
  }catch(e){}
}
const sayBtn=w=> canSpeak ? '<button class="say" type="button" data-say="'+esc(w)+'" aria-label="Hear '+esc(w)+'">🔊</button>' : '';
const TRICKY=[["comfortable","<b>KUMF</b>-ter-bl","3 syllables, not com-for-ta-ble"],["vegetable","<b>VEJ</b>-tuh-bl","3 syllables"],["Wednesday","<b>WENZ</b>-day","the first d is silent"],
["clothes","klohz","sounds like “close”"],["island","<b>EYE</b>-lund","silent s"],["receipt","rih-<b>SEET</b>","silent p"],["chocolate","<b>CHOK</b>-lit","2 syllables"],
["interesting","<b>IN</b>-truh-sting","stress at the start"],["different","<b>DIF</b>-rent","2 syllables"],["every","<b>EV</b>-ree","2 syllables"],
["school","skool","no “e” at the start (not “eschool”)"],["specific","spuh-<b>SIF</b>-ik","no “e” at the start"],["recipe","<b>RES</b>-uh-pee","3 syllables, the e is not silent"],
["women","<b>WIM</b>-in","sounds nothing like “woman”"],["busy","<b>BIZ</b>-ee","u sounds like i"],["develop","dih-<b>VEL</b>-up","stress in the middle"],
["hotel","hoh-<b>TEL</b>","stress at the end"],["photographer","fuh-<b>TOG</b>-ruh-fer","stress moves: PHO-to-graph → pho-TO-gra-pher"]];
document.getElementById("trickyGrid").innerHTML=TRICKY.map(t=>'<div class="card word">'+sayBtn(t[0])+'<div><div class="w">'+t[0]+'</div><div class="h">'+t[1]+' · '+t[2]+'</div></div></div>').join("");
const SILENT=[["<s>k</s>nife · <s>k</s>now","knife, know","silent k before n"],["<s>w</s>rite · <s>w</s>rong","write, wrong","silent w before r"],["lis<s>t</s>en · cas<s>t</s>le","listen, castle","silent t"],
["ha<s>l</s>f · ta<s>l</s>k · cou<s>l</s>d","half, talk, could","silent l"],["dou<s>b</s>t · clim<s>b</s>","doubt, climb","silent b"],["<s>h</s>our · <s>h</s>onest","hour, honest","silent h"],
["forei<s>g</s>n · si<s>g</s>n","foreign, sign","silent g"],["ans<s>w</s>er","answer","silent w"]];
document.getElementById("silentGrid").innerHTML=SILENT.map(t=>'<div class="card word">'+sayBtn(t[1])+'<div><div class="w">'+t[0]+'</div><div class="h">'+t[2]+'</div></div></div>').join("");
const PAIRS=[["ship / sheep","short i vs long ee"],["live / leave","short i vs long ee"],["full / fool","short u vs long oo"],["cap / cup","open a vs short u"],
["walk / work","aw vs er"],["three / tree","th vs t"],["thank / tank","th vs t"],["very / berry","v (teeth on lip) vs b"],["think / sink","th vs s"],
["they / day","th (voiced) vs d"],["yell / jell","y vs j (y is soft, like “ia”)"],["beach / bitch","long ee vs short i (careful!)"],["chair / share","ch vs sh"],["hat / hot","open a vs o"]];
document.getElementById("pairsGrid").innerHTML=PAIRS.map(t=>'<div class="card word">'+sayBtn(t[0].replace(" / ",". "))+'<div><div class="w">'+t[0]+'</div><div class="h">'+t[1]+'</div></div></div>').join("");
document.getElementById("v-pronunciation").addEventListener("click",e=>{const b=e.target.closest("[data-say]"); if(b) say(b.dataset.say,b);});
if(!canSpeak) document.getElementById("pronLede").innerHTML="Words that trick almost everyone. The <b>bold</b> part is the stressed syllable.";

/* ---------------- quiz ---------------- */
const COMMON=["be", "have", "do", "go", "get", "make", "say", "see", "know", "take", "come", "think", "give", "find", "tell", "become", "leave", "feel", "put", "bring", "begin", "keep", "hold", "write", "stand", "hear", "let", "mean", "meet", "run", "pay", "sit", "speak", "read", "lose", "grow", "fall", "send", "build", "understand", "spend", "buy", "eat", "drink", "sleep", "sell", "teach", "catch", "choose", "drive", "forget", "wear", "win", "break", "swim", "sing", "fly", "wake", "cut", "hurt"];
let qLevel="common", qCur=null, qChecked=false, qRight=0, qStreak=0, qLast="";
const qzPast=document.getElementById("qzPast"), qzPP=document.getElementById("qzPP"), qzFb=document.getElementById("qzFeedback");
function qPool(){ return qLevel==="common" ? IRR.filter(r=>COMMON.includes(r[0])) : IRR; }
function qNext(){
  const pool=qPool(); let r; do{ r=pool[Math.floor(Math.random()*pool.length)]; }while(pool.length>1 && r[0]===qLast);
  qCur=r; qLast=r[0]; qChecked=false;
  document.getElementById("qzVerb").textContent=r[0];
  document.getElementById("qzEs").textContent=r[3];
  qzPast.value=""; qzPP.value=""; qzPast.className=""; qzPP.className=""; qzFb.textContent="";
  document.getElementById("qzLevel").textContent= qLevel==="common"?"common verbs":"all verbs";
}
function okForm(input,answer){
  const opts=answer.toLowerCase().split(" / ").map(s=>s.trim());
  const parts=input.toLowerCase().split(/[\/,]| or /).map(s=>s.trim()).filter(Boolean);
  return parts.length>0 && parts.every(p=>opts.includes(p));
}
function qScore(){ document.getElementById("qzScore").textContent=qRight+" correct · streak "+qStreak; }
document.getElementById("qzForm").addEventListener("submit",e=>{
  e.preventDefault();
  if(qChecked){ qNext(); qzPast.focus(); return; }
  const a=okForm(qzPast.value,qCur[1]), b=okForm(qzPP.value,qCur[2]);
  qzPast.className=a?"right":"wrong"; qzPP.className=b?"right":"wrong";
  qChecked=true;
  if(a&&b){ qRight++; qStreak++; if(qRight%10===0){ document.dispatchEvent(new CustomEvent("cs-modround",{detail:{score:10,perfect:false,finished:false,irr:true}})); document.dispatchEvent(new CustomEvent("cs-irrround")); } qzFb.innerHTML='<span class="ok">Nice!</span> '+esc(qCur[0])+' · '+esc(qCur[1])+' · '+esc(qCur[2])+' <span class="count">(Enter for the next one)</span>'; }
  else { qStreak=0; qzFb.innerHTML='Almost. It\'s <b>'+esc(qCur[0])+' · '+esc(qCur[1])+' · '+esc(qCur[2])+'</b> <span class="count">(Enter for the next one)</span>'; }
  qScore();
});
document.getElementById("qzShow").addEventListener("click",()=>{ qzFb.innerHTML='<b>'+esc(qCur[0])+' · '+esc(qCur[1])+' · '+esc(qCur[2])+'</b>'; qStreak=0; qChecked=true; qScore(); });
document.getElementById("qzNext").addEventListener("click",()=>{ qNext(); qzPast.focus(); });
document.querySelectorAll("[data-ql]").forEach(b=>b.addEventListener("click",()=>{ qLevel=b.dataset.ql; document.querySelectorAll("[data-ql]").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false")); qNext(); }));
qNext();

/* ---------------- my notes ---------------- */
const PREVIEW=false;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));try{window.__csOnSet&&window.__csOnSet(k);}catch(_){}return true;}catch(e){return false;}}};
const SAMPLE=[
 {id:"s1",w:"figure out",m:"entender, resolver",e:"I couldn't figure out the answer.",t:Date.now()-86400000*1,sample:true},
 {id:"s2",w:"leverage (verb)",m:"hacer uso de, echar mano de",e:"He leveraged his marketing skills to get the job.",t:Date.now()-86400000*3,sample:true},
 {id:"s3",w:"to be on the fence",m:"estar indeciso",e:"I'm still on the fence about the trip.",t:Date.now()-86400000*9,sample:true}
];
let words=LS.get("ncs-words",[]);
let lastCopy=LS.get("ncs-lastcopy",0);
let editingId=null;
const showSamples=()=>PREVIEW && words.length===0;
const allWords=()=>showSamples()?SAMPLE:words;


const toastEl=document.getElementById("toast"); let toastT;
/* Dec 12 2026: the toast sat inside My notebook's page, so on every other page it was invisible. It lives on <body> now. */
if(toastEl&&toastEl.parentElement!==document.body) document.body.appendChild(toastEl);
function toast(msg){ toastEl.textContent=msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>toastEl.classList.remove("show"),2400); }

/* sheet link */
const sheetEmpty=document.getElementById("sheetEmpty"), sheetSet=document.getElementById("sheetSet"), sheetIn=document.getElementById("sheetIn"), sheetErr=document.getElementById("sheetErr"), sheetOpen=document.getElementById("sheetOpen");
function renderSheet(){
  const url=LS.get("ncs-sheet","");
  sheetEmpty.hidden=!!url; sheetSet.hidden=!url;
  if(url){
    sheetOpen.href=url;
    const isSheet=/docs\.google\.com\/spreadsheets\//i.test(url);
    let host=""; try{ host=new URL(url).hostname.replace(/^www\./,""); }catch(e){}
    document.getElementById("sheetTitle").textContent= isSheet?"My vocabulary sheet":"My vocabulary backup";
    document.getElementById("sheetSub").textContent= isSheet?"English Journey · your vocabulary tab":host;
    sheetOpen.textContent= isSheet?"Open my sheet ↗":"Open it ↗";
  }
}
document.getElementById("sheetForm").addEventListener("submit",e=>{
  e.preventDefault();
  const v=sheetIn.value.trim();
  let okUrl=false; try{ okUrl=new URL(v).protocol==="https:"; }catch(e){}
  if(!okUrl){ sheetErr.hidden=false; sheetIn.focus(); return; }
  sheetErr.hidden=true; LS.set("ncs-sheet",v); renderSheet(); toast("Sheet linked");
});
document.getElementById("sheetChange").addEventListener("click",()=>{ sheetIn.value=LS.get("ncs-sheet",""); try{localStorage.removeItem("ncs-sheet");}catch(e){} renderSheet(); sheetIn.focus(); sheetIn.select(); });
renderSheet();

/* words */
const wList=document.getElementById("wordList"), wSearch=document.getElementById("wSearch"), wCount=document.getElementById("wCount"), copyNewBtn=document.getElementById("copyNew");
const fmtDate=t=>{ const d=new Date(t); return d.toLocaleDateString("en-US",{month:"short",day:"numeric"}); };
let wSortMode="new"; try{ localStorage.removeItem("cs-wsort"); }catch(e){}   /* always starts at Newest first (Noa, Dec 2 2026) */
const wKey=x=>String(x.w||"").toLowerCase().replace(/^(to|a|an|the)\s+/,"").trim();
function sortWords(l){
  if(wSortMode==="old") return l.sort((a,b)=>(a.t||0)-(b.t||0));
  /* 🌈 by type of word, in rainbow order (noun, verb, phrasal verb, adjective, adverb, expression, slang, other); newest first inside each */
  if(wSortMode==="pos"){ const R=["noun","verb","phrasal","adj","adv","expr","slang","other"], k=x=>{ const v=window.__posKey?window.__posKey(x.pos||""):"other"; const i=R.indexOf(x.pos?v:"other"); return i<0?R.length:i; };
    return l.sort((a,b)=>k(a)-k(b)||(b.t||0)-(a.t||0)); }
  if(wSortMode==="az"||wSortMode==="za"){ l.sort((a,b)=>wKey(a).localeCompare(wKey(b),"en",{sensitivity:"base"})); return wSortMode==="za"?l.reverse():l; }
  return l.sort((a,b)=>(b.t||0)-(a.t||0));
}
let wSel=true, fcPick=LS.get("ncs-fcpick",[]); if(!Array.isArray(fcPick)) fcPick=[];
function renderSelBar(){
  const bar=document.getElementById("wSelBar"); bar.hidden=!fcPick.length;
  const btn=document.getElementById("wSelBtn"); btn.setAttribute("aria-pressed",String(wSel)); btn.textContent=wSel?"Done choosing":"Choose words";
  const n=fcPick.length; document.getElementById("wSelN").textContent=n+(n===1?" word":" words")+" chosen";
  document.getElementById("wSelGo").disabled=!n;
}
/* every word gets a number in the order it was added (#1 = the first word), so a student can say "look at #65" */
function wordNums(){ const m=new Map(); words.map((x,i)=>[x,i]).sort((a,b)=>((a[0].t||0)-(b[0].t||0))||(a[1]-b[1])).forEach(([x],i)=>m.set(x.id,i+1)); return m; }
window.__wNums=wordNums;
function renderWords(){
  const list=sortWords(allWords().slice()), nums=wordNums();
  if(typeof renderSelBar==="function") renderSelBar();
  const q=norm(wSearch.value.trim());
  const qn=(wSearch.value.trim().match(/^#\s*(\d+)$/)||[])[1];
  const shown=list.filter(x=>!q||(qn?nums.get(x.id)===+qn:[x.w,x.m,x.e,x.n,x.def,x.pos].some(s=>norm(s||"").includes(q))||String(nums.get(x.id))===q));
  const newCount=words.filter(isPending).length + (showSamples()?SAMPLE.length:0);
  wCount.textContent= list.length? "· "+list.length : "";
  document.getElementById("wNavCount").textContent= words.length? words.length : "";
  document.getElementById("delAll").hidden=!words.length;
  document.getElementById("wAllBtn").textContent= words.length? "All my words ("+words.length+") →" : "All my words →";
  renderNudge();
  if(typeof renderFlash==="function") renderFlash();
  copyNewBtn.textContent= newCount? "Copy new words ("+newCount+")" : "Copy new words";
  copyNewBtn.disabled = !newCount;
  if(!list.length){ wList.innerHTML='<div class="card empty-notes"><b>No words yet.</b><br>When you hear a new word in class, add it above. It takes five seconds.</div>'; return; }
  if(!shown.length){ wList.innerHTML='<div class="card empty-notes">No words match “'+esc(wSearch.value)+'”.</div>'; return; }
  let wLim=window.__wLim||60; if(editingId){ const ix=shown.findIndex(x=>x.id===editingId); if(ix>=wLim) wLim=window.__wLim=ix+1; }
  const wLeft=shown.length-wLim;
  wList.innerHTML=shown.slice(0,wLim).map(x=>{
    if(x.id===editingId) return '<form class="card wcard-edit" data-editform="'+x.id+'" autocomplete="off">'+
      '<div class="field"><label for="ed-w">English word / expression</label><input id="ed-w" type="text" value="'+esc(x.w)+'" spellcheck="false"></div>'+
      '<div class="field"><label for="ed-m">Spanish translation</label><input id="ed-m" type="text" value="'+esc(x.m||"")+'"></div>'+
      '<div class="field wide"><label for="ed-def">English meaning</label><input id="ed-def" type="text" value="'+esc(x.def||"")+'" placeholder="Leave empty and Hibi writes it for you"></div>'+
      (window.csBeginnerOn&&window.csBeginnerOn()?'':'<div class="field wide w-senses-f"><button class="swap" type="button" data-senses="'+x.id+'">🔀 Other uses</button><div id="ed-senses" aria-live="polite">'+(window.__wSensesOpen===x.id&&Array.isArray(x.senses)?sensesHTML(x):'')+'</div></div>')+
      '<div class="field wide"><label for="ed-e">Example sentence</label><input id="ed-e" type="text" value="'+esc(x.e||"")+'"></div>'+
      '<div class="field"><label for="ed-pr">🗣️ How to say it</label><input id="ed-pr" type="text" value="'+esc(x.pr||"")+'" placeholder="e.g. LEV-er-ij"></div>'+
      '<div class="field wide"><label for="ed-own">✍️ My own sentence</label><input id="ed-own" type="text" value="'+esc(x.own||"")+'" placeholder="Write a sentence of your own with this word"></div>'+
      '<div class="field wide"><label for="ed-n">Notes</label><input id="ed-n" type="text" value="'+esc(x.n||"")+'"></div>'+
      '<div class="note-actions"><button class="pill-btn" type="submit">Save changes</button><button class="swap" type="button" data-cancel>Cancel</button></div></form>';
    const isNew = x.sample || isPending(x);
    const picked=wSel&&fcPick.includes(x.id);
    /* Nov 29 2026: other uses of the word (pills on the top edge) and its word family */
    const beg=!!(window.csBeginnerOn&&window.csBeginnerOn()), us=!beg&&Array.isArray(x.senses)&&x.senses.length?x.senses:null, ui=us?Math.min(+((window.__wUse||{})[x.id])||0,us.length):0, cu=ui?us[ui-1]:null;
    return '<article class="card wcard'+(picked?' picked':'')+(us?' has-uses':'')+'">'+(us?usesBar(x,us,ui):'')+'<span class="w-lead">'+(x.sample?'':'<label class="w-chkw" title="Pick for flashcards"><input type="checkbox" class="w-chk" data-wpick="'+x.id+'" aria-label="Pick '+esc(x.w)+' for flashcards"'+(picked?' checked':'')+'></label>')+sayBtn((cu&&cu.w||x.w).replace(/\(.*?\)/g,""))+'</span>'+
      /* Nov 30 2026 (Noa): every use of a word is already part of the word bank: same card (pronunciation, Spanish, meaning, example,
         own sentence, word family) whichever pill is on, and no "Save as a new word" (it made duplicates, e.g. "fart" as a verb) */
      ((()=>{ const same=cu&&(!cu.w||norm(cu.w)===norm(x.w)), V=cu?{w:cu.w||x.w,pr:same?x.pr:(cu.pr||""),m:cu.es,def:cu.def,e:cu.ex}:x;
        return '<div><div class="w">'+esc(V.w)+(x.pos&&!us?' <span class="pos">'+esc(x.pos)+'</span>':'')+'</div>'+(V.pr?'<div class="wpr" title="How to say it (CAPITALS = the strong part)"><span aria-hidden="true">🗣️</span> '+esc(V.pr)+'</div>':'')+(V.m?'<div class="m">'+esc(V.m)+'</div>':'')+(V.def?'<div class="wdef">'+esc(V.def)+'</div>':'')+(V.e?'<div class="ex">'+esc(V.e)+'</div>':'')+
          (cu?ownUseHTML(x,ui-1,cu):((x.mix&&x.mix.w&&!beg?'<div class="wmix">💡 <b>Easy to mix up:</b> '+esc(x.mix.w)+(x.mix.es?' = '+esc(x.mix.es):'')+'</div>':'')+(x.own?'<div class="wown">✍️ '+esc(x.own)+'</div>':(x.sample?'':'<button class="wown-add" type="button" data-ownw="'+x.id+'">✍️ Write my own sentence</button>'))+(x.n?'<div class="wn">📝 '+esc(x.n)+'</div>':''))); })()+
      (x.sample||beg?'':'<button class="wfam-btn" type="button" data-fam="'+x.id+'" aria-expanded="'+(window.__wFamOpen===x.id)+'">🌳 Word family '+(window.__wFamOpen===x.id?'▴':'▾')+'</button>'))+
      '<div class="meta">'+(x.sample?'<span class="badge ex">example</span>':'<span class="badge wnum" title="Word number (in the order you added them)">#'+nums.get(x.id)+'</span>')+''+(x.imp?'<span class="badge ex">imported</span>':'')+'<span class="badge date">'+fmtDate(x.t)+'</span></div></div>'+
      (x.sample?'<span></span>':'<div class="wbtns"><button class="del edit" type="button" data-edit="'+x.id+'" aria-label="Edit '+esc(x.w)+'">Edit</button><button class="del" type="button" data-del="'+x.id+'" aria-label="Delete '+esc(x.w)+'">Delete</button></div>')+(!beg&&!x.sample&&window.__wFamOpen===x.id?famHTML(x):'')+'</article>';
  }).join("")+(wLeft>0?'<div class="w-more"><button class="pill-btn" type="button" id="wMore">Show more words <small>('+wLeft+' more)</small></button></div>':"");
  if(window.__wMoreWatch) window.__wMoreWatch();
  /* Dec 2 2026 (sweep): pill bars that don't fit fade on the side with more pills; the picked pill scrolls into view */
  const ro=window.__wuRO||(window.ResizeObserver?(window.__wuRO=new ResizeObserver(es=>es.forEach(e=>{ const u=e.target, on=u.querySelector(".wuse.on"); if(on&&!u.dataset.sc&&u.clientWidth){ u.dataset.sc=1; if(on.offsetLeft+on.offsetWidth>u.clientWidth) u.scrollLeft=on.offsetLeft-24; } wUsesFade(u); }))):null);
  wList.querySelectorAll(".wuses").forEach(u=>{ if(ro) ro.observe(u); else wUsesFade(u); });
}
function wUsesFade(u){ const m=u.scrollWidth-u.clientWidth; u.classList.toggle("more-r",m>2&&u.scrollLeft<m-2); u.classList.toggle("more-l",m>2&&u.scrollLeft>2); }
wList.addEventListener("scroll",e=>{ if(e.target.classList&&e.target.classList.contains("wuses")) wUsesFade(e.target); },true);
window.__wRender=renderWords;
function isPending(x){ return !x.imp && x.t>lastCopy; }
function sensesHTML(x){
  const L=x.senses||[]; if(!L.length) return '<p class="muted small">“'+esc(x.w)+'” has just one common use. 👍</p>';
  return '<div class="w-senses">'+L.map((s,i)=>'<div class="w-sense"><div><b>'+esc(s.def)+'</b>'+(s.pos?' <span class="pos">'+esc(s.pos)+'</span>':'')+'</div>'+(s.es?'<div class="m">'+esc(s.es)+'</div>':'')+(s.ex?'<div class="ex">'+esc(s.ex)+'</div>':'')+
    '<div class="note-actions"><button class="swap" type="button" data-sense-use="'+i+'">Use this one</button></div></div>').join("")+'</div>';
}
/* Nov 29 2026 (Noa): every word with other common uses gets pills on the top edge of its card: the saved use first, then the others;
   tapping one shows that use on the card (Nov 30 2026: as part of the same word, no "Save as a new word") */
function ownUseHTML(x,i,cu){ const k=x.id+'|'+i;
  if(window.__wOwnUse===k) return '<div class="wown-use"><input type="text" class="wown-in" data-owninp="'+k+'" maxlength="300" value="'+esc(cu.own||"")+'" placeholder="Write a sentence of your own with this use" aria-label="My own sentence"><button class="pill-btn" type="button" data-ownsave="'+k+'">Save</button><button class="swap" type="button" data-owncancel>Cancel</button></div>';
  return cu.own?'<button class="wown wown-btn" type="button" data-ownuse="'+k+'" title="Edit your sentence">✍️ '+esc(cu.own)+'</button>':'<button class="wown-add" type="button" data-ownuse="'+k+'">✍️ Write my own sentence</button>'; }
function saveOwnUse(k){ const [id,i]=k.split("|"), x=words.find(y=>y.id===id), sn=x&&x.senses&&x.senses[+i], inp=wList.querySelector('[data-owninp="'+k+'"]'); if(!sn||!inp) return;
  const v=inp.value.trim().slice(0,300); if(v) sn.own=v; else delete sn.own; LS.set("ncs-words",words); window.__wOwnUse=null; renderWords(); if(v) toast("Saved your sentence"); }
wList.addEventListener("keydown",e=>{ const inp=e.target.closest&&e.target.closest("[data-owninp]"); if(!inp) return; if(e.key==="Enter"){ e.preventDefault(); saveOwnUse(inp.dataset.owninp); } else if(e.key==="Escape"){ e.preventDefault(); window.__wOwnUse=null; renderWords(); } });
/* Dec 2 2026 (sweep): labels that can be told apart: "verb", "verb 2", "noun"… (was "other meaning" for every repeat); [0] = the saved use */
function useLabels(x,us){ const main=String(x.pos||"").trim(), n={}; if(main) n[main]=1;
  return [main].concat(us.map((s,k)=>{ const p=String(s&&s.pos||"").trim(); if(!p) return "use "+(k+2); n[p]=(n[p]||0)+1; return n[p]>1?p+" "+n[p]:p; })); }
function usesBar(x,us,ui){
  const lb=useLabels(x,us);
  const pills=[{l:lb[0]||"this word",i:0}].concat(us.map((s,k)=>({l:lb[k+1],i:k+1})));
  return '<div class="wuses" role="group" aria-label="Other uses of '+esc(x.w)+'">'+pills.map(p=>'<button type="button" class="wuse'+(p.i===ui?' on':'')+'" data-use="'+x.id+'|'+p.i+'" aria-pressed="'+(p.i===ui)+'">'+esc(p.l)+'</button>').join("")+'</div>';
}
/* 🌳 Word family (from Noa's reel idea): the word's other forms + common chunks, then "Try them all": one sentence, Hibi checks only the English */
const FAMROWS=[["noun","Noun"],["verb","Verb"],["adjective","Adjective"],["adverb","Adverb"],["opposite","Opposite"]];
function famHTML(x){
  const f=x.fam, st=(window.__wFamSt||{})[x.id]||"";
  if(!f) return '<div class="wfam" aria-live="polite"><p class="muted small">'+(st==="err"?'Couldn’t look that up right now. <button class="swap" type="button" data-fam-retry="'+x.id+'">Try again</button>':'Finding the word family…')+'</p></div>';
  const rows=FAMROWS.filter(r=>f[r[0]]&&f[r[0]].w).map(r=>'<div class="wfam-r"><span class="wfam-k">'+r[1]+'</span><span class="wfam-v"><b>'+esc(f[r[0]].w)+'</b>'+(f[r[0]].ex?'<i>'+esc(f[r[0]].ex)+'</i>':'')+'</span></div>').join("")+
    (f.register?'<div class="wfam-r"><span class="wfam-k">Register</span><span class="wfam-v"><b>'+esc(f.register)+'</b></span></div>':'');
  const have=c=>words.some(y=>norm(y.w)===norm(c));
  const chunks=(f.chunks||[]).length?'<div class="wfam-ch"><span class="wfam-k">Common chunks · tap to save</span><div>'+f.chunks.map(c=>have(c)?'<span class="wfam-c saved">✓ '+esc(c)+'</span>':'<button type="button" class="wfam-c" data-famchunk="'+esc(c)+'">+ '+esc(c)+'</button>').join("")+'</div></div>':'';
  const t=(window.__wTry||{})[x.id]||{}, res=t.res;
  const tryBox='<div class="wtry"><b class="wtry-h">Try them all</b><p class="muted small">Use two or more of these in one sentence. Say it or type it: Hibi only checks your English.</p>'+
    '<label class="sr-only" for="wtry-'+x.id+'">Your sentence</label><textarea id="wtry-'+x.id+'" rows="2" data-tryin="'+x.id+'" placeholder="Your sentence…">'+esc(t.text||"")+'</textarea>'+
    '<div class="wtry-b">'+((window.SpeechRecognition||window.webkitSpeechRecognition)?'<button class="swap" type="button" data-trymic="'+x.id+'" aria-label="Say it out loud">🎤</button>':'')+'<button class="pill-btn" type="button" data-trychk="'+x.id+'"'+(t.busy?' disabled':'')+'>'+(t.busy?'Checking…':'Check my English')+'</button></div>'+
    (res?'<div class="wtry-r" aria-live="polite">'+(res.err?'<p class="muted small">Couldn’t check it right now. Try again in a moment.</p>':
      '<span class="wtry-v'+(res.ok?' ok':'')+'">'+(res.ok?'✓ Natural English!':'Almost · '+res.fixes.length+' small fix'+(res.fixes.length===1?'':'es'))+'</span>'+
      res.fixes.map(z=>'<div class="wtry-fx"><s>'+esc(z.from)+'</s> → <b>'+esc(z.to)+'</b>'+(z.why?'<small>'+esc(z.why)+'</small>':'')+'</div>').join("")+
      (res.better&&!res.ok?'<div class="wtry-best"><small>Say it like this</small>'+esc(res.better)+'</div>':'')+
      (res.used&&res.used.length?'<small class="muted">You used: '+res.used.map(esc).join(" · ")+'</small>':'')+
      (x.own===(res.ok?t.checked:res.better)?'<span class="wtry-kept">✓ Saved as your own sentence</span>':'<button class="swap" type="button" data-trykeep="'+x.id+'">✍️ Keep as my own sentence</button>'))+'</div>':'')+'</div>';
  return '<div class="wfam">'+rows+chunks+tryBox+'</div>';
}
async function loadFam(id){
  const x=words.find(y=>y.id===id); if(!x||x.fam) return; window.__wFamSt=window.__wFamSt||{}; window.__wFamSt[id]="busy";
  try{
    if(!aiOK()) throw new Error("no AI");
    const p="A Spanish-speaking learner of English (from Chile) saved this in their vocabulary list:\n"+JSON.stringify({word:x.w,spanish:x.m||"",meaning:x.def||""})+
      "\nGive its WORD FAMILY as a learner would find useful. For each of noun, verb, adjective, adverb and opposite: {\"w\":\"the form (with its usual preposition or pattern, e.g. proud (of), pride yourself on (+ -ing))\",\"ex\":\"a short natural example, "+(csBeginner()?"A2, 4 to 8 words":"B1-B2, 6 to 12 words")+"\"}, or null when that form doesn't exist or nobody uses it. "+
      "register: one or two words (neutral, formal, informal, slang) and, if useful, max 6 more words on where to use it. chunks: 2 to 4 very common chunks, collocations or idioms with this word (not the word itself). Use American English. "+
      "Reply with ONLY JSON like {\"noun\":{\"w\":\"\",\"ex\":\"\"},\"verb\":null,\"adjective\":{...},\"adverb\":{...},\"opposite\":{...},\"register\":\"neutral\",\"chunks\":[\"...\"]}.";
    const r=await window.__csSample(p); const o=aiJSON(r&&r.text); if(!o||typeof o!=="object"||Array.isArray(o)) throw new Error("bad answer");
    const f={}; FAMROWS.forEach(([k])=>{ const v=o[k]; if(v&&typeof v==="object"&&v.w) f[k]={w:String(v.w).trim().slice(0,60),ex:String(v.ex||"").trim().slice(0,160)}; });
    if(o.register) f.register=String(o.register).trim().slice(0,60);
    f.chunks=(Array.isArray(o.chunks)?o.chunks:[]).map(c=>String(c||"").trim().slice(0,50)).filter(c=>c&&norm(c)!==norm(x.w)).slice(0,4);
    x.fam=f; delete window.__wFamSt[id]; LS.set("ncs-words",words);
  }catch(e){ window.__wFamSt[id]="err"; }
  if(window.__wFamOpen===id) renderWords();
}
async function checkTry(id){
  const x=words.find(y=>y.id===id); if(!x) return; window.__wTry=window.__wTry||{}; const t=window.__wTry[id]=window.__wTry[id]||{};
  const ta=document.getElementById("wtry-"+id); if(ta) t.text=ta.value; const s=String(t.text||"").trim(); if(!s){ if(ta) ta.focus(); return; }
  t.busy=true; t.res=null; renderWords();
  try{
    if(!aiOK()) throw new Error("no AI");
    const forms=[x.w].concat(FAMROWS.map(([k])=>x.fam&&x.fam[k]&&x.fam[k].w).filter(Boolean),(x.fam&&x.fam.chunks)||[]);
    const p="A Spanish-speaking learner of English (from Chile) wrote one sentence practising these forms: "+JSON.stringify(forms)+".\nTheir sentence: "+JSON.stringify(s.slice(0,400))+
      "\nCheck ONLY the English (grammar, word choice, prepositions, natural phrasing), not the content or opinions. Be kind and brief. Reply with ONLY JSON: {\"ok\":true or false (true when it's correct and natural),\"fixes\":[{\"from\":\"the exact wrong part\",\"to\":\"the fix\",\"why\":\"max 8 simple words\"}] (max 4, empty when ok),\"better\":\"the whole sentence corrected (same as theirs when ok)\",\"used\":[\"which of the forms they used\"]}.";
    const r=await window.__csSample(p); const o=aiJSON(r&&r.text); if(!o||typeof o!=="object") throw new Error("bad answer");
    const fixes=(Array.isArray(o.fixes)?o.fixes:[]).filter(z=>z&&z.from&&z.to).slice(0,4).map(z=>({from:String(z.from).slice(0,80),to:String(z.to).slice(0,80),why:String(z.why||"").slice(0,60)}));
    t.res={ok:!!o.ok&&!fixes.length,fixes,better:String(o.better||s).trim().slice(0,300),used:(Array.isArray(o.used)?o.used:[]).map(u=>String(u).slice(0,40)).slice(0,6)}; t.checked=s;
  }catch(e){ t.res={err:1}; }
  t.busy=false; renderWords();
}
async function showSenses(id){
  const x=words.find(y=>y.id===id), box=document.getElementById("ed-senses"); if(!x||!box) return;
  window.__wSensesOpen=id;   /* keeps the panel open if the list re-renders (e.g. a sync) */
  if(Array.isArray(x.senses)){ box.innerHTML=sensesHTML(x); return; }
  box.innerHTML='<p class="muted small">Looking up other uses…</p>';
  try{ x.senses=await window.__wSenses(Object.assign({},x,{w:(document.getElementById("ed-w")||{}).value||x.w,m:(document.getElementById("ed-m")||{}).value||x.m})); LS.set("ncs-words",words); const b=document.getElementById("ed-senses"); if(b) b.innerHTML=sensesHTML(x); }
  catch(e){ const b=document.getElementById("ed-senses"); if(b) b.innerHTML='<p class="muted small">Couldn’t look that up right now. Try again in a moment.</p>'; }
}
function addWord(w,m,e,n){
  w=(w||"").trim(); m=(m||"").trim(); e=(e||"").trim(); n=(n||"").trim();
  if(!w) return false;
  if(words.some(x=>norm(x.w)===norm(w))){ toast("“"+w+"” is already in your words"); return true; }
  if(window.csUse) window.csUse("word");
  words.push(Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),w,m,e,t:Date.now()},n?{n}:{}));
  const saved=LS.set("ncs-words",words);
  renderWords(); toast(saved?"Saved to your words":"Saved for now, but this browser blocks storage");
  return true;
}
document.getElementById("noteForm").addEventListener("submit",e=>{
  e.preventDefault();
  const w=document.getElementById("nWord"), m=document.getElementById("nMeaning"), ex=document.getElementById("nExample"), nn=document.getElementById("nNote");
  if(!w.value.trim()){ w.focus(); return; }
  addWord(w.value,m.value,ex.value,nn.value);
  w.value=""; m.value=""; ex.value=""; nn.value=""; w.focus();
});
wSearch.addEventListener("input",renderWords);
wList.addEventListener("input",e=>{ const ta=e.target.closest&&e.target.closest("[data-tryin]"); if(!ta) return; window.__wTry=window.__wTry||{}; (window.__wTry[ta.dataset.tryin]=window.__wTry[ta.dataset.tryin]||{}).text=ta.value; });
wList.addEventListener("submit",e=>{
  const f=e.target.closest("[data-editform]"); if(!f) return; e.preventDefault();
  const x=words.find(y=>y.id===f.dataset.editform); if(!x) return;
  const nw=document.getElementById("ed-w").value.trim(); if(!nw){ document.getElementById("ed-w").focus(); return; }
  /* Nov 27 2026 (Juan Manuel): changing the word or its Spanish translation (e.g. a word with several meanings) refreshes the English meaning and part of speech
     so they match the new sense, unless the student edited the English meaning by hand */
  const oldW=x.w, oldM=x.m||"", oldDef=x.def||"", oldPr=x.pr||""; const dIn=document.getElementById("ed-def"); const newDef=dIn?dIn.value.trim().slice(0,140):oldDef;
  x.w=nw; x.m=document.getElementById("ed-m").value.trim();
  let reFill=false;
  if(newDef!==oldDef){ if(newDef) x.def=newDef; else { delete x.def; reFill=true; } }
  else if(norm(nw)!==norm(oldW)||x.m!==oldM){ delete x.def; delete x.pos; reFill=true; }
  if(norm(nw)!==norm(oldW)){ delete x.pr; delete x.prTried; delete x.mix; delete x.senses; reFill=true; }
  else if(x.m!==oldM) delete x.senses;
  if(f.dataset.pos){ x.pos=f.dataset.pos; }   /* picked one of the 🔀 Other meanings */
  if(reFill){ delete x.ai; setTimeout(()=>{ try{ (window.queueEnrich||queueEnrich)([x.id]); }catch(e){} },0); }
  x.e=document.getElementById("ed-e").value.trim(); { const nv=document.getElementById("ed-n").value.trim(); if(nv) x.n=nv; else delete x.n; } { const ov=document.getElementById("ed-own").value.trim().slice(0,300); if(ov) x.own=ov; else delete x.own; } { const pi=document.getElementById("ed-pr"); if(pi){ const pv=pi.value.trim().slice(0,60); if(pv&&!(norm(nw)!==norm(oldW)&&pv===oldPr)) x.pr=pv; else if(norm(nw)!==norm(oldW)){ delete x.pr; delete x.prTried; } else { delete x.pr; x.prTried=1; } } }
  LS.set("ncs-words",words); editingId=null; renderWords(); toast("Changes saved");
});
wList.addEventListener("keydown",e=>{ if(e.key==="Escape" && editingId){ editingId=null; renderWords(); } });
function savePick(){ LS.set("ncs-fcpick",fcPick); renderWords(); }
wList.addEventListener("click",e=>{
  const pc=e.target.closest("[data-wpick]");
  if(pc){ const id=pc.dataset.wpick; fcPick=fcPick.includes(id)?fcPick.filter(i=>i!==id):fcPick.concat(id); savePick(); return; }
  const s=e.target.closest("[data-say]"); if(s){ say(s.dataset.say,s); return; }
  /* 🔀 Other uses (edit form): look up once, then "Use this one" fills the form */
  const sb=e.target.closest("[data-senses]"); if(sb){ showSenses(sb.dataset.senses); return; }
  const su=e.target.closest("[data-sense-use]"); if(su){ const x=words.find(y=>y.id===editingId), sn=x&&x.senses&&x.senses[+su.dataset.senseUse]; if(!sn) return;
    const set=(id,v)=>{ const i=document.getElementById(id); if(i) i.value=v||""; }; set("ed-m",sn.es); set("ed-def",sn.def); set("ed-e",sn.ex);
    const f=su.closest("[data-editform]"); if(f&&sn.pos) f.dataset.pos=sn.pos; toast("Swapped: tap Save changes"); return; }
  /* other uses (pills) and the word family */
  const ub=e.target.closest("[data-use]"); if(ub){ const [id,i]=ub.dataset.use.split("|"); window.__wUse=window.__wUse||{}; window.__wUse[id]=+i; renderWords(); const nb=wList.querySelector('[data-use="'+id+'|'+i+'"]'); if(nb) nb.focus({preventScroll:true}); return; }
  const ou=e.target.closest("[data-ownuse]"); if(ou){ window.__wOwnUse=ou.dataset.ownuse; renderWords(); const inp=wList.querySelector('[data-owninp="'+ou.dataset.ownuse+'"]'); if(inp){ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); } return; }
  const os=e.target.closest("[data-ownsave]"); if(os){ saveOwnUse(os.dataset.ownsave); return; }
  if(e.target.closest("[data-owncancel]")){ window.__wOwnUse=null; renderWords(); return; }
  const fb=e.target.closest("[data-fam]"); if(fb){ const id=fb.dataset.fam; window.__wFamOpen=window.__wFamOpen===id?null:id; renderWords(); if(window.__wFamOpen===id) loadFam(id); return; }
  const fr=e.target.closest("[data-fam-retry]"); if(fr){ const id=fr.dataset.famRetry; (window.__wFamSt||{})[id]=""; renderWords(); loadFam(id); return; }
  const fc=e.target.closest("[data-famchunk]"); if(fc){ const c=fc.dataset.famchunk; if(addWord(c,"","","")){ const keepOpen=window.__wFamOpen; window.__wFamOpen=keepOpen; renderWords(); } return; }
  const tc=e.target.closest("[data-trychk]"); if(tc){ checkTry(tc.dataset.trychk); return; }
  const tk=e.target.closest("[data-trykeep]"); if(tk){ const id=tk.dataset.trykeep, x=words.find(y=>y.id===id), t=(window.__wTry||{})[id]; if(!x||!t||!t.res) return; x.own=(t.res.ok?t.checked:t.res.better).slice(0,300); LS.set("ncs-words",words); renderWords(); toast("Saved as your own sentence"); return; }
  const tm=e.target.closest("[data-trymic]"); if(tm){ const id=tm.dataset.trymic, SRc=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SRc) return;
    if(window.__wTryRec){ try{ window.__wTryRec.stop(); }catch(_){} return; }
    const rec=new SRc(); rec.lang="en-US"; rec.interimResults=false; rec.maxAlternatives=1; window.__wTryRec=rec; tm.classList.add("on"); tm.textContent="⏺";
    rec.onresult=ev=>{ const said=Array.from(ev.results).map(r=>r[0].transcript).join(" ").trim(); if(!said) return; window.__wTry=window.__wTry||{}; const t=window.__wTry[id]=window.__wTry[id]||{}; const ta=document.getElementById("wtry-"+id); t.text=((ta?ta.value:t.text||"")+" "+said).trim(); if(ta) ta.value=t.text; };
    rec.onend=rec.onerror=()=>{ window.__wTryRec=null; const b=wList.querySelector('[data-trymic="'+id+'"]'); if(b){ b.classList.remove("on"); b.textContent="🎤"; } };
    try{ rec.start(); }catch(_){ window.__wTryRec=null; } return; }
  const ow=e.target.closest("[data-ownw]"); if(ow){ editingId=ow.dataset.ownw; renderWords(); const i=document.getElementById("ed-own"); if(i){ i.focus(); i.scrollIntoView({block:"center",behavior:"smooth"}); } return; }
  const ed=e.target.closest("[data-edit]"); if(ed){ editingId=ed.dataset.edit; renderWords(); const i=document.getElementById("ed-w"); if(i){ i.focus(); } return; }
  if(e.target.closest("[data-cancel]")){ editingId=null; renderWords(); return; }
  const d=e.target.closest("[data-del]"); if(!d) return;
  if(!d.classList.contains("confirm")){ d.classList.add("confirm"); d.textContent="Sure?"; setTimeout(()=>{ if(d.isConnected){ d.classList.remove("confirm"); d.textContent="Delete"; } },3000); return; }
  words=words.filter(x=>x.id!==d.dataset.del); LS.set("ncs-words",words); renderWords(); toast("Deleted");
});

/* copy */
const clean=s=>(s||"").replace(/[\t\r\n]+/g," ").trim();
async function copyText(text){
  try{ await navigator.clipboard.writeText(text); return true; }
  catch(e){
    const ta=document.getElementById("copyFallback"); ta.value=text; ta.select();
    try{ return document.execCommand("copy"); }catch(_){ return false; }
  }
}
async function doCopy(onlyNew){
  const list=allWords().filter(x=>!onlyNew || x.sample || isPending(x)).sort((a,b)=>a.t-b.t);
  if(!list.length){ toast("Nothing new to copy"); return; }
  const tsv=list.map(x=>[clean(x.w),clean(x.m),clean(x.e)].join("\t")).join("\n");
  const ok=await copyText(tsv);
  if(ok){
    if(!showSamples()){ lastCopy=Date.now(); LS.set("ncs-lastcopy",lastCopy); }
    renderWords();
    toast(list.length+(list.length===1?" word":" words")+" copied. Paste them anywhere you like.");
  } else toast("Your browser blocked copying. Select the words and copy them by hand.");
}
copyNewBtn.addEventListener("click",()=>doCopy(true));
document.getElementById("copyAll").addEventListener("click",()=>doCopy(false));


/* copy nudge */
function nudgeState(){
  return null; // copy-to-sheet reminder retired: words save to the Google account now
  const pending=showSamples()?SAMPLE:words.filter(isPending);
  if(!pending.length) return null;
  const oldest=Math.min(...pending.map(x=>x.t));
  const days=Math.floor((Date.now()-oldest)/86400000);
  if(pending.length>=10 || days>=7) return {n:pending.length,days};
  return null;
}
function renderNudge(){
  const st=nudgeState(), box=document.getElementById("nudge");
  const sz=LS.get("ncs-nudge-snooze",null);
  const snoozed= st && sz && st.n < sz.n+5 && (Date.now()-sz.t) < 3*86400000;
  box.hidden=!st || !!snoozed;
  if(st) document.getElementById("nudgeTxt").textContent="You have "+st.n+(st.n===1?" word that isn't":" words that aren't")+" in your sheet yet"+(st.days>=7?" (the oldest is from "+st.days+" days ago).":".");
  document.querySelectorAll(".notes-nav").forEach(b=>{
    let dot=b.querySelector(".nb-dot");
    if(st){ if(!dot){ dot=document.createElement("span"); dot.className="nb-dot"; b.appendChild(dot);} dot.textContent=st.n; dot.setAttribute("aria-label",st.n+" words to copy"); }
    else if(dot) dot.remove();
  });
}
document.getElementById("nudgeCopy").addEventListener("click",()=>doCopy(true));

/* quick add (floating + word) */
const fab=document.getElementById("fab"), qa=document.getElementById("qa"), qaBd=document.getElementById("qaBackdrop");
let qaReturn=null;
function openQA(w,m,e){
  qaReturn=document.activeElement;
  document.getElementById("qaWord").value=w||""; document.getElementById("qaMeaning").value=m||""; document.getElementById("qaExample").value=e||""; document.getElementById("qaNote").value="";
  qa.hidden=false; qaBd.hidden=false; fab.setAttribute("aria-expanded","true");
  const first=document.getElementById("qaWord").value?(document.getElementById("qaExample").value?document.getElementById("qaMeaning"):document.getElementById("qaMeaning")):document.getElementById("qaWord");
  setTimeout(()=>first.focus(),20);
}
function closeQA(){ qa.hidden=true; qaBd.hidden=true; fab.setAttribute("aria-expanded","false"); if(qaReturn&&qaReturn.focus) qaReturn.focus(); }
fab.addEventListener("click",()=>qa.hidden?openQA():closeQA());
document.getElementById("qaClose").addEventListener("click",closeQA);
qaBd.addEventListener("click",closeQA);
qa.addEventListener("keydown",e=>{ if(e.key==="Escape"){ e.preventDefault(); closeQA(); } });
qa.addEventListener("submit",e=>{
  e.preventDefault();
  const w=document.getElementById("qaWord");
  if(!w.value.trim()){ w.focus(); return; }
  addWord(w.value,document.getElementById("qaMeaning").value,document.getElementById("qaExample").value,document.getElementById("qaNote").value);
  closeQA();
});

/* + save buttons in lists */
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-save]"); if(!b) return;
  if(addWord(b.dataset.w,b.dataset.m,b.dataset.e)){ b.textContent="✓ Saved"; b.classList.add("done"); }
});

/* save from translator */
document.getElementById("trSave").addEventListener("click",()=>{
  const inp=trIn.value.trim();
  const out=(trOut.classList.contains("placeholder")?"":(trOut.dataset.tr||trOut.textContent.split("\n")[0].replace(/^Also:\s*/i,""))).trim();
  const okOut = out && !/^(Translating…|Too many|That didn't work)/.test(out) ? out : "";
  if(dir==="es-en") openQA(okOut,inp,""); else openQA(inp,okOut,"");
});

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

(function(){ const s=document.getElementById("wSort"); if(!s) return; s.value=wSortMode; s.addEventListener("change",()=>{ wSortMode=s.value; renderWords(); });
  /* the order goes back to Newest first whenever they leave My notebook (Noa, Dec 2 2026) */
  const reset=()=>{ if(wSortMode==="new") return; const v=document.getElementById("v-words"); if(v&&!v.hidden&&v.offsetParent) return; wSortMode="new"; s.value="new"; renderWords(); };
  addEventListener("hashchange",reset); document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest("[data-go]")) setTimeout(reset,60); });
})();
document.getElementById("wSelBtn").addEventListener("click",()=>{ wSel=!wSel; renderWords(); });
document.getElementById("wSelDone").addEventListener("click",()=>{ wSel=false; renderWords(); });
document.getElementById("wSelNone").addEventListener("click",()=>{ fcPick=[]; savePick(); });
document.getElementById("wSelAll").addEventListener("click",()=>{ const q=norm(wSearch.value.trim()); const ids=allWords().filter(x=>x.w&&!x.sample&&(!q||[x.w,x.m,x.e].some(s=>norm(s||"").includes(q)))).map(x=>x.id); fcPick=Array.from(new Set(fcPick.concat(ids))); savePick(); });
document.getElementById("wSelGo").addEventListener("click",()=>{ wSel=false; renderWords(); fcSetMode("pick"); go("quiz"); setTimeout(()=>{ try{ window.__prOpenPath&&window.__prOpenPath(["my-words","flashcards"]); }catch(_){} },0); });
(function(){
  const b=document.getElementById("ttLove"); if(!b) return;
  const day=()=>{ const d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
  const paint=()=>{ const on=LS.get("ncs-ttlove","")===day(); b.setAttribute("aria-pressed",String(on)); document.getElementById("ttLoveTxt").textContent=on?"Liked":"I like this"; };
  paint();
  b.addEventListener("click",()=>{
    const first=LS.get("ncs-ttlove","")!==day();
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    for(let i=0;i<8;i++){ const s=document.createElement("span"); s.className="tt-spark"; s.textContent=i%2?"✦":"✨"; const a=i/8*Math.PI*2; s.style.setProperty("--dx",Math.round(Math.cos(a)*38)+"px"); s.style.setProperty("--dy",Math.round(Math.sin(a)*30)+"px"); b.appendChild(s); setTimeout(()=>s.remove(),1000); }
    if(first){ LS.set("ncs-ttlove",day()); const lg=(LS.get("ncs-ttlove-log",[])||[]).filter(x=>x&&x.t>Date.now()-60*864e5); lg.push({t:Date.now(),tt:(document.getElementById("ttText")||{}).textContent||""}); LS.set("ncs-ttlove-log",lg.slice(-40)); paint(); if(window.csBuddy&&window.csBuddy.love) window.csBuddy.love(); }
  });
})();
/* flashcards: practice my words (missed cards come back sooner) */
let fcOrder=[], fcIdx=0, fcFlipped=false, fcSpanishFirst=false;
let fcStats=LS.get("ncs-fc",{});
/* Dec 3 2026 (Noa): spaced repetition. Each card has a level (0–5) and a day it's due again: knew it → next level, back in
   1, 3, 7, 14 or 30 days; didn't know → level 0, due now. ncs-fcsr {id:{l,d,t}} (t = last review; the newest review wins on sync).
   Due cards come first; when they're done you're "caught up" and can keep practicing the rest. ncs-fc keeps the level for older code. */
let fcSR=LS.get("ncs-fcsr",{})||{};
const FC_DAYS=[0,1,3,7,14,30];
const fcBoxOf=id=>(fcSR[id]&&typeof fcSR[id].l==="number")?fcSR[id].l:(fcStats[id]||0);
const fcDueAt=id=>fcSR[id]?(+fcSR[id].d||0):0;
const fcIsDue=id=>fcDueAt(id)<=Date.now();
function fcDayStart(){ const d=new Date(); d.setHours(4,0,0,0); if(d.getTime()>Date.now()) d.setDate(d.getDate()-1); return d.getTime(); }   /* a "day" starts at 4 am, so late-night practice counts for that day */
window.csFcDue=()=>{ try{ const ids=new Set(fcExpand(allWords().filter(x=>x&&x.w&&!x.sample)).map(x=>x.id)); return [...ids].filter(fcIsDue).length; }catch(e){ return 0; } };
let fcDueN=0, fcCaught=false;
const fcEmpty=document.getElementById("fcEmpty"), fcBox=document.getElementById("fcBox"), fcFront=document.getElementById("fcFront"), fcBack=document.getElementById("fcBack"), fcHint=document.getElementById("fcHint");
/* Dec 21 2026 (Noa): the default is "Today", a daily session = the cards due + up to FC_NEW new ones a day, instead of all the words at once.
   People who had "All" saved are moved to Today once (cs-fcset2); they can still pick All under More. */
let fcSet="session"; try{ const v=localStorage.getItem("cs-fcset"); fcSet=v||"session"; if(v==="all"&&!localStorage.getItem("cs-fcset2")){ fcSet="session"; localStorage.setItem("cs-fcset","session"); } localStorage.setItem("cs-fcset2","1"); }catch(e){}
const FC_NEW=10;
const fcSeen=id=>(id in fcSR)||(id in fcStats);
const fcNewToday=()=>{ const t0=fcDayStart(); return Object.values(fcSR).filter(v=>v&&(+v.f||0)>=t0).length; };
const fcDoneToday=()=>{ const t0=fcDayStart(); return Object.values(fcSR).filter(v=>v&&(+v.t||0)>=t0).length; };
function fcList(){
  const l=allWords().filter(x=>x.w);
  if(fcSet==="today"){ const t=new Set(todays5()); return l.filter(x=>t.has(x.id)); }
  if(fcSet==="new20") return l.slice().sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,20);
  if(fcSet==="week"){ const c=Date.now()-7*864e5; return l.filter(x=>(x.t||0)>=c); }
  if(fcSet==="hard") return l.filter(x=>(x.id in fcStats||x.id in fcSR) && fcBoxOf(x.id)<=1);
  if(fcSet==="pick"){ const p=new Set(fcPick); return l.filter(x=>p.has(x.id)); }
  return l;
}
/* Nov 30 2026 (Noa): every other use of a word (its pills in My notebook) is its own flashcard too; the card says which part of speech
   it tests, and the back can show the word's other uses. Card ids: the word's id, or id~1, id~2… for its other uses. */
function fcUsesOf(x){ return (!(window.csBeginnerOn&&window.csBeginnerOn())&&Array.isArray(x.senses))?x.senses.filter(s=>s&&s.def):[]; }
function fcPosOf(x,s,us){ if(!s) return String(x.pos||"").trim(); return useLabels(x,us)[us.indexOf(s)+1]||""; }
function fcExpand(l){ const out=[]; l.forEach(x=>{ const us=fcUsesOf(x); out.push(us.length?Object.assign({},x,{_base:x,_ui:0,_pos:fcPosOf(x,null,us)}):x);
  us.forEach((s,i)=>out.push({id:x.id+"~"+(i+1),w:s.w||x.w,m:s.es||"",def:s.def,e:s.ex||"",pr:s.pr||((s.w||x.w)===x.w?x.pr:""),t:x.t,_base:x,_ui:i+1,_pos:fcPosOf(x,s,us)})); }); return out; }
function fcCards(){ let c=fcExpand((fcSet==="hard"||fcSet==="session")?allWords().filter(x=>x.w):fcList()); if(fcSet==="hard") c=c.filter(y=>(y.id in fcStats||y.id in fcSR)&&fcBoxOf(y.id)<=1);
  if(fcSet==="session"){ const due=c.filter(y=>fcSeen(y.id)&&fcIsDue(y.id)), fresh=c.filter(y=>!fcSeen(y.id)).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,Math.max(0,FC_NEW-fcNewToday())); c=due.concat(fresh); }
  return c; }
/* the short front: a long Spanish meaning ("estar muerto de miedo, sentirse sumamente asustado") shows only its first part; the back has it all */
const fcShort=m=>{ const s=String(m||"").split(/\s*[;,]\s*/)[0].trim(); return s&&s.length<String(m||"").length?s:String(m||""); };
let fcUsesOpen=false;
function fcUsesHTML(x){ const b=x._base; if(!b) return ""; const us=fcUsesOf(b); if(!us.length) return "";
  const rows=[{pos:fcPosOf(b,null,us),w:b.w,m:b.m,def:b.def,i:0}].concat(us.map((s,i)=>({pos:fcPosOf(b,s,us),w:s.w||b.w,m:s.es,def:s.def,i:i+1}))).filter(r=>r.i!==x._ui);
  return '<span class="fc-uses"><span role="button" tabindex="0" class="fc-uses-btn" data-fcuses aria-expanded="'+fcUsesOpen+'">🔀 Other uses of “'+esc(b.w)+'” ('+rows.length+') '+(fcUsesOpen?'▴':'▾')+'</span>'+
    (fcUsesOpen?'<span class="fc-uses-l">'+rows.map(r=>'<span class="fc-use">'+(r.pos?'<span class="pos">'+esc(r.pos)+'</span> ':'')+'<b>'+esc(r.w)+'</b>'+(r.m?' · '+esc(r.m):'')+(r.def?'<small>'+esc(r.def)+'</small>':'')+'</span>').join("")+'</span>':'')+'</span>'; }
function fcSetMode(m){ fcSet=m; try{ localStorage.setItem("cs-fcset",m); }catch(e){} fcOrder=[]; fcShuffle(); renderFlash(); }
const FC_EMPTY={session:"🎉 <b>You're done for today!</b> The next cards come back tomorrow, right before you'd forget them. Want more? Practice all your words.",new20:"",week:"You haven't saved any words in the last 7 days. Add a few on your <b>Home</b> page, or practice a different set.",
  hard:"No hard words yet. Words you mark <b>✗ Didn't know</b> show up here, so you can practice just those.",
  pick:"You haven't picked any words yet. Go to <b>My notebook</b>, tap <b>Choose words</b>, tick the ones you want and press <b>Practice these</b>."};
function fcShuffle(){ const ids=fcCards().map(x=>x.id).sort(()=>Math.random()-.5);
  const due=ids.filter(fcIsDue).sort((a,b)=>fcBoxOf(a)-fcBoxOf(b)), later=ids.filter(i=>!fcIsDue(i)).sort((a,b)=>fcDueAt(a)-fcDueAt(b));
  fcOrder=due.concat(later); fcDueN=due.length; fcCaught=!due.length; fcIdx=0; fcFlipped=false; }
/* tap words on the back of a flashcard to save them (tap neighbours to make a phrase) */
let fcSel=[];
function fcToks(t){ return t.split(/(\s+)/).map(p=>/\S/.test(p)?'<span class="fc-tok" data-tok>'+p+'</span>':p).join(""); }
function fcClean(w){ return w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu,""); }
function fcPaintSel(){
  const toks=[...fcBack.querySelectorAll(".fc-tok")]; toks.forEach((t,i)=>t.classList.toggle("on",fcSel.includes(i)));
  const bar=document.getElementById("fcPickBar"); if(!bar) return;
  if(!fcSel.length){ bar.hidden=true; return; }
  const phrase=fcSel.slice().sort((a,b)=>a-b).map(i=>toks[i].textContent).join(" ");
  bar.hidden=false; bar.innerHTML='<span class="fc-pick-w">“'+esc(fcClean(phrase))+'”</span><span role="button" tabindex="0" class="fc-pick-add" data-fcadd>+ Save to My notebook</span><span role="button" tabindex="0" class="fc-pick-x" data-fcclear aria-label="Clear">×</span>';
}
fcBack.addEventListener("click",e=>{
  if(e.target.closest("[data-fcuses]")){ e.stopPropagation(); e.preventDefault(); fcUsesOpen=!fcUsesOpen; renderFlash(); return; }
  if(e.target.closest(".fc-uses-l")){ e.stopPropagation(); return; }
  const tok=e.target.closest("[data-tok]"), add=e.target.closest("[data-fcadd]"), clr=e.target.closest("[data-fcclear]");
  if(!tok&&!add&&!clr) return;
  e.stopPropagation(); e.preventDefault();
  if(clr){ fcSel=[]; fcPaintSel(); return; }
  const toks=[...fcBack.querySelectorAll(".fc-tok")];
  if(add){ const phrase=fcClean(fcSel.slice().sort((a,b)=>a-b).map(i=>toks[i].textContent).join(" ")); if(phrase){ const ctx=(toks[fcSel[0]].closest("i")||toks[fcSel[0]].closest("small")||{}).textContent||""; openQA(phrase,"",toks[fcSel[0]].closest("i")?ctx:""); } fcSel=[]; fcPaintSel(); return; }
  const i=toks.indexOf(tok);
  const sameLine=fcSel.length&&toks[fcSel[0]].parentNode===tok.parentNode;
  if(fcSel.includes(i)) fcSel=fcSel.filter(x=>x!==i);
  else if(sameLine&&(i===Math.min(...fcSel)-1||i===Math.max(...fcSel)+1)) fcSel.push(i);
  else fcSel=[i];
  fcPaintSel();
},true);
function renderFlash(){
  const all=allWords().filter(x=>x.w), list=fcCards();
  document.querySelectorAll("[data-fcset]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.fcset===fcSet)));
  const pn=new Set(all.map(x=>x.id)); document.getElementById("fcPickN").textContent=fcPick.filter(i=>pn.has(i)).length?"("+fcPick.filter(i=>pn.has(i)).length+")":"";
  document.querySelector(".fc-set").hidden=!all.length;
  fcEmpty.hidden=all.length>0;
  const se=document.getElementById("fcSetEmpty");
  se.hidden=!(all.length&&!list.length);
  if(all.length&&!list.length) se.innerHTML='<p style="margin:0 0 10px">'+(FC_EMPTY[fcSet]||"No words in this set.")+'</p><div class="note-actions">'+(fcSet==="pick"?'<button class="pill-btn pill-green" type="button" id="fcGoPick">Choose words</button>':'')+'<button class="swap" type="button" data-fcset="all">Practice all my words</button></div>';
  se.classList.toggle("fc-done-today",fcSet==="session");
  /* More ▾ opens by itself when the chosen set is one of its options */
  const moreSets=["all","today","new20","week"], mb=document.getElementById("fcMore"), mw=document.getElementById("fcSetMore");
  if(mb&&mw){ if(moreSets.includes(fcSet)) mw.hidden=false; mb.setAttribute("aria-expanded",String(!mw.hidden)); mb.classList.toggle("on",moreSets.includes(fcSet)); }
  fcBox.hidden=!list.length;
  if(!list.length) return;
  const ids=new Set(list.map(x=>x.id));
  fcOrder=fcOrder.filter(i=>ids.has(i)); list.forEach(x=>{ if(!fcOrder.includes(x.id)) fcOrder.push(x.id); });
  if(fcIdx>=fcOrder.length) fcIdx=0;
  const x=list.find(y=>y.id===fcOrder[fcIdx]);
  const fpos=x._pos||"", posTag=fpos?'<span class="fc-pos">'+esc(fpos)+'</span>':'';
  const sayB='<span role="button" tabindex="0" class="fc-say" data-fcsay aria-label="Listen" title="Listen">🔊</span>';
  const enB='<b>'+esc(x.w)+'</b>'+sayB, esFull=x.m||"(no translation yet)", esShort=fcShort(esFull), esB='<b>'+esc(esFull)+'</b>', en=enB+posTag, es='<b>'+esc(esShort)+'</b>'+posTag;
  const ex=(fcSpanishFirst&&esShort!==esFull?'<small class="fc-full">'+esc(esFull)+'</small>':'')+(x.def?'<small class="fc-def">'+(x.pos&&!x._base?'<span class="pos">'+esc(x.pos)+'</span> ':'')+esc(x.def)+'</small>':'')+(x.e?'<i>'+esc(x.e)+'</i>':'')+(x.n?'<small class="fc-note">📝 '+esc(x.n)+'</small>':'');
  fcFront.innerHTML= fcSpanishFirst? es : en;
  fcFront.classList.toggle("fc-long",(fcSpanishFirst?esShort:x.w).length>26);
  /* how to say it, like in My notebook (Noa, Dec 2 2026) */
  const fpr=x.pr||"", prB=fpr?'<span class="fc-pr" title="How to say it (CAPITALS = the strong part)"><span aria-hidden="true">🗣️</span> '+esc(fpr)+'</span>':'';
  fcBack.innerHTML= (fcSpanishFirst? enB : esB) + prB + ex.replace(/(<small class="fc-def">(?:<span class="pos">[^<]*<\/span> )?)([^<]*)(<\/small>)/,(m,a,b,c)=>a+fcToks(b)+c).replace(/<i>([^<]*)<\/i>/,(m,b)=>'<i>'+fcToks(b)+'</i>') + fcUsesHTML(x) + '<span class="fc-pickbar" id="fcPickBar" hidden></span>';
  fcSel=[];
  fcBack.hidden=!fcFlipped; fcHint.textContent= fcFlipped? "How well did you know it? · Tap any word to save it" : "Say it in your head first, then flip";
  document.getElementById("fcAnswer").hidden=!fcFlipped;
  document.getElementById("fcShowRow").hidden=fcFlipped;
  document.getElementById("fcCount").textContent=(fcIdx+1)+" of "+fcOrder.length;
  /* the day's session: how many are left, about how long, and a progress bar */
  const sess=document.getElementById("fcSess");
  if(sess){ sess.hidden=fcSet!=="session";
    if(fcSet==="session"){ const left=list.length, done=fcDoneToday(), mins=Math.max(1,Math.round(left*12/60));
      document.getElementById("fcSessT").innerHTML='<b>Today: '+left+' card'+(left===1?'':'s')+' left</b> · about '+mins+' min';
      document.getElementById("fcSessBar").style.width=Math.round(100*done/Math.max(1,done+left))+"%";
      document.getElementById("fcCount").textContent=""; } }
  const learned=list.filter(y=>fcBoxOf(y.id)>=3).length, learning=list.filter(y=>fcBoxOf(y.id)>0&&fcBoxOf(y.id)<3).length;
  const dueNow=list.filter(y=>fcIsDue(y.id)).length, nextAt=dueNow?0:Math.min(...list.map(y=>fcDueAt(y.id)));
  const nextTxt=n=>{ const d=Math.round((new Date(n).setHours(12,0,0,0)-new Date().setHours(12,0,0,0))/864e5); return d<=1?"tomorrow":"in "+d+" days"; };
  const dueTxt=dueNow?'<span class="fs-due">📅 '+dueNow+' to review today</span>':'<span class="fs-due fs-done">✅ All caught up · next review '+nextTxt(nextAt)+'</span>';
  if(fcSet==="session"){ const ac=fcExpand(all), L=ac.filter(y=>fcBoxOf(y.id)>=3).length, M=ac.filter(y=>fcBoxOf(y.id)>0&&fcBoxOf(y.id)<3).length;
    document.getElementById("fcStats").innerHTML='All your words: <span class="fs-l">'+L+' learned</span> · <span class="fs-m">'+M+' learning</span> · '+(ac.length-L-M)+' new'; }
  else document.getElementById("fcStats").innerHTML=dueTxt+'<br><span class="fs-l">'+learned+' learned</span> · <span class="fs-m">'+learning+' learning</span> · '+(list.length-learned-learning)+' new';
  if(!fcFlipped&&!fcIsDue(x.id)&&!dueNow) fcHint.textContent="Extra practice (not due yet) · Tap to flip";
  document.getElementById("fcDirTag").textContent= (fcSpanishFirst? "Español → English" : "English → Español")+" ⇄";
}
/* Dec 21 2026 (Noa): 4 answers instead of 2. grade 0 Missed (back in a few cards), 1 Hard (same level, about half the wait),
   2 Got it (next level), 3 Easy (two levels up). f = when the card was first practiced (counts the day's new cards). */
function fcAnswer(grade){
  if(grade===true) grade=2; if(grade===false) grade=0;
  const id=fcOrder[fcIdx]; if(!id) return; fcUsesOpen=false;
  const wasDue=fcIsDue(id), cur=fcBoxOf(id), first=(fcSR[id]&&fcSR[id].f)||(fcSeen(id)?0:Date.now()), now=Date.now();
  let l, d;
  if(grade===0){ l=0; d=0; }
  else if(grade===1){ l=Math.max(1,cur); d=fcDayStart()+Math.max(1,Math.round(FC_DAYS[l]/2))*864e5; }
  else { l=Math.min(5,cur+(grade===3?2:1)); d=fcDayStart()+FC_DAYS[l]*864e5; }
  fcStats[id]=l; fcSR[id]=Object.assign({l,d,t:now},first?{f:first}:{});
  LS.set("ncs-fc",fcStats); LS.set("ncs-fcsr",fcSR);
  if(grade===0){ fcOrder.splice(fcIdx,1); fcOrder.splice(Math.min(fcIdx+3,fcOrder.length),0,id); }
  else if(fcCards().some(y=>y.id===id)) fcIdx++;
  else fcOrder.splice(fcIdx,1);   /* it left today's session: the next card slides into its place */
  let justCaught=false;
  if(fcSet==="session"){
    if(!fcCards().length){ justCaught=true; toast("🎉 Done for today! See you tomorrow."); document.dispatchEvent(new CustomEvent("cs-fcround",{detail:{n:Math.max(5,fcDoneToday())}})); }
  } else if(grade>0&&wasDue&&!fcCaught&&!fcCards().some(y=>fcIsDue(y.id))){ fcCaught=true; justCaught=true; toast("🎉 All caught up for today! The next cards come back tomorrow. Keep going if you want."); }
  if(fcSet!=="session"&&fcIdx>=fcOrder.length){ const _n=fcOrder.length; fcShuffle(); if(!justCaught) toast("Round done! New round, hardest words first."); document.dispatchEvent(new CustomEvent("cs-fcround",{detail:{n:_n}})); }
  if(fcIdx>=fcOrder.length) fcIdx=0;
  fcFlipped=false; renderFlash();
}
function fcFlip(){ fcFlipped=!fcFlipped; renderFlash(); if(fcFlipped){ const k=document.getElementById("fcKnew"); if(k&&document.activeElement&&document.activeElement.id==="fcShow") k.focus({preventScroll:true}); } }
document.getElementById("fcCard").addEventListener("click",e=>{
  const s=e.target.closest("[data-fcsay]"); if(s){ e.preventDefault(); e.stopPropagation(); const id=fcOrder[fcIdx], x=fcCards().find(y=>y.id===id); if(x) say(x.w,s); return; }
  fcFlip(); });
document.getElementById("fcCard").addEventListener("keydown",e=>{ const s=e.target.closest&&e.target.closest("[data-fcsay]"); if(s&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); s.click(); } });
document.getElementById("fcShow").addEventListener("click",()=>{ fcFlipped=true; renderFlash(); const k=document.getElementById("fcKnew"); if(k) k.focus({preventScroll:true}); });
document.getElementById("fcMiss").addEventListener("click",()=>fcAnswer(0));
document.getElementById("fcHard").addEventListener("click",()=>fcAnswer(1));
document.getElementById("fcKnew").addEventListener("click",()=>fcAnswer(2));
document.getElementById("fcEasy").addEventListener("click",()=>fcAnswer(3));
document.getElementById("fcNext").addEventListener("click",()=>{ fcIdx=(fcIdx+1)%Math.max(fcOrder.length,1); fcFlipped=false; renderFlash(); });
document.getElementById("fcShuffle").addEventListener("click",()=>{ fcShuffle(); renderFlash(); toast("Shuffled, hardest words first"); });
document.getElementById("fcDirTag").addEventListener("click",()=>{ fcSpanishFirst=!fcSpanishFirst; fcFlipped=false; renderFlash(); });
/* ⋯ menu: Reset my progress, with an "are you sure?" step */
(function(){ const mb=document.getElementById("fcMenuB"), m=document.getElementById("fcMenu"), ask=document.getElementById("fcResetAsk"), c=document.getElementById("fcResetConfirm");
  const close=()=>{ m.hidden=true; c.hidden=true; ask.hidden=false; mb.setAttribute("aria-expanded","false"); };
  mb.addEventListener("click",e=>{ e.stopPropagation(); if(m.hidden){ m.hidden=false; mb.setAttribute("aria-expanded","true"); } else close(); });
  ask.addEventListener("click",e=>{ e.stopPropagation(); ask.hidden=true; c.hidden=false; document.getElementById("fcResetNo").focus(); });
  document.getElementById("fcResetNo").addEventListener("click",e=>{ e.stopPropagation(); close(); });
  document.getElementById("fcResetYes").addEventListener("click",e=>{ e.stopPropagation(); close(); fcStats={}; LS.set("ncs-fc",fcStats); fcSR={}; LS.set("ncs-fcsr",fcSR); fcShuffle(); renderFlash(); toast("Progress reset"); });
  document.addEventListener("click",e=>{ if(!m.hidden&&!e.target.closest(".fc-menu-w")) close(); });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&!m.hidden) close(); });
})();
document.getElementById("fcMore").addEventListener("click",()=>{ const w=document.getElementById("fcSetMore"), b=document.getElementById("fcMore"); w.hidden=!w.hidden; b.setAttribute("aria-expanded",String(!w.hidden)); });
/* keyboard (computers): Space or Enter flips, then 1 Missed · 2 Hard · 3 Got it · 4 Easy */
document.addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.defaultPrevented) return;
  const p=document.querySelector('.pr-panel[data-pp="flash"]'); if(!p||p.hidden||!p.offsetParent||fcBox.hidden) return;
  const t=e.target; if(t&&t.closest&&t.closest("input,textarea,select,[contenteditable],.qa-backdrop,.wl-backdrop,[role=dialog]")) return;
  if(document.querySelector(".qa-backdrop:not([hidden]),.wl-backdrop:not([hidden])")) return;
  if((e.key===" "||e.key==="Enter")&&!(t&&t.closest&&t.closest("button,a,[role=button]"))){ e.preventDefault(); fcFlip(); return; }
  if(fcFlipped&&/^[1-4]$/.test(e.key)){ e.preventDefault(); fcAnswer(+e.key-1); }
});
document.querySelector("#v-quiz").addEventListener("click",e=>{
  const b=e.target.closest("[data-fcset]"); if(b){ fcSetMode(b.dataset.fcset); return; }
  if(e.target.closest("#fcGoPick")){ wSel=true; go("words"); renderWords(); setTimeout(()=>{ const t=document.getElementById("wSelBar"); if(t) t.scrollIntoView({block:"center"}); },80); }
});
fcShuffle();


/* ---------- My notebook: class notes grouped by week, summarized by AI ---------- */
(function(){
  const box=document.getElementById("nbList"), monthBox=document.getElementById("nbMonth"), monthBtn=document.getElementById("nbMonthBtn"), aiMsg=document.getElementById("nbAiMsg");
  if(!box) return;
  const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const pad=n=>String(n).padStart(2,"0");
  const ymd=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  function weekStart(t){ const d=new Date(t); d.setHours(0,0,0,0); const wd=(d.getDay()+6)%7; d.setDate(d.getDate()-wd); return d; }
  function hash(s){ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; return String(h); }
  let sums=LS.get("ncs-nbsum",{}); if(!sums||typeof sums!=="object") sums={};
  const busy=new Set();
  const aiReady=()=>!!window.__csSample;
  const notes=()=>(LS.get("ncs-classnotes",[])||[]).filter(n=>n&&n.text&&String(n.text).trim());
  function groups(){
    const g={};
    notes().forEach(n=>{ const ws=weekStart(n.t||Date.now()), k=ymd(ws); (g[k]=g[k]||{key:k,start:ws,list:[]}).list.push(n); });
    return Object.values(g).sort((a,b)=>b.start-a.start).map(x=>{ x.list.sort((a,b)=>(a.t||0)-(b.t||0)); return x; });
  }
  const rangeTxt=ws=>{ const e=new Date(ws); e.setDate(e.getDate()+6); return ws.getMonth()===e.getMonth()? MON[ws.getMonth()]+" "+ws.getDate()+"–"+e.getDate() : MON[ws.getMonth()]+" "+ws.getDate()+" – "+MON[e.getMonth()]+" "+e.getDate(); };
  const dayTxt=t=>{ const d=new Date(t); return ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]+" "+MON[d.getMonth()]+" "+d.getDate(); };
  const notesText=list=>list.map(n=>"["+dayTxt(n.t)+"]\n"+String(n.text).trim()).join("\n\n");
  function prompt(label,list){
    return "You are helping a Spanish-speaking student of English "+((window.csBeginnerOn&&window.csBeginnerOn())?"who is a beginner (level A1 to A2; write in very simple English and add the Spanish meaning in brackets after hard words)":"(level B1 to B2)")+" review their own class notes from their English coach, Noa. "+
    "Below are the notes from "+label+". Write a short, clean study summary in English, speaking directly to the student (\"you\"). Use simple, friendly English. "+
    "Use exactly these sections, in this order, and skip a section if the notes have nothing for it:\n"+
    "## Main topics\n- (one short line per topic)\n## Corrections to remember\n- wrong → right (very short reason)\n## New words & expressions\n- expression — meaning in Spanish\n## Practice next\n- one or two small, practical suggestions\n\n"+
    "Rules: under 180 words. Only use information that is in the notes, never invent examples or facts. Fix spelling mistakes in the notes. If a correction is about the past simple (was/were, didn't + verb, Did…? questions, -ed endings or irregular past verbs), end its reason with \"(past simple)\". If it is about the present perfect (have/has + participle, for/since, ever/never/already/yet/just, or present perfect vs past simple), end its reason with \"(present perfect)\". No introduction, no closing sentence, no bold titles other than the ## headings.\n\nNOTES:\n"+notesText(list);
  }
  /* which past simple stage fits a correction line (0 = not past simple) */
  function ppStage(t){
    if(!/present perfect/i.test(t)) return 0; const l=t.toLowerCase();
    if(/\b(since|for)\b/.test(l)) return 5;
    if(/\b(ever|never|already|yet|just)\b/.test(l)) return 4;
    if(/\b(haven't|hasn't|have you|has (he|she|it)|have they)\b/.test(l)) return 3;
    if(/\b(yesterday|last|ago|past simple)\b/.test(l)) return 6;
    return 2;
  }
  function psStage(t){
    const ps=/past simple|past tense/i.test(t), l=t.toLowerCase();
    if(/\b(was|were|wasn't|weren't)\b/.test(l)&&(ps||/\bwas (go|went|eat|ate|have|had)\b/.test(l))) return 3;
    if(/\bdid(n't| not)\b/.test(l)) return 4;
    if(/\bdid (you|he|she|they|we|i|it)\b/.test(l)) return 5;
    if(!ps) return 0;
    if(/\b\w+(ed)\b/.test(l)&&/(ed\b|-ed|regular)/.test(l)&&!/irregular/.test(l)) return 1;
    if(/irregular/.test(l)) return 2;
    return 6;
  }
  function render(md){
    let html="", inList=false, sec="";
    const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
    String(md||"").split("\n").forEach(raw=>{
      const line=raw.trim(); if(!line) return;
      if(/^#{1,4}\s/.test(line)){ if(inList){ html+="</ul>"; inList=false; } sec=line.replace(/^#+\s*/,""); html+="<h4>"+inline(sec)+"</h4>"; return; }
      if(/^[-*•]\s+/.test(line)){
        const t=line.replace(/^[-*•]\s+/,"");
        if(!inList){ html+="<ul>"; inList=true; }
        let extra="";
        if(/words|expressions/i.test(sec)){ const m=t.split(/\s+[—–-]\s+/); if(m.length>=2&&m[0].length<60){ const w=m[0].replace(/\*\*/g,"").replace(/^["“]|["”]$/g,"").trim(), mean=m.slice(1).join(" - ").replace(/\*\*/g,"").trim(); extra=' <button class="nb-add" type="button" data-w="'+esc(w)+'" data-m="'+esc(mean)+'">+ Save</button>'; } }
        if(/correction/i.test(sec)){ const pp=ppStage(t); const st=pp?0:psStage(t); if(pp) extra+=' <button class="nb-prac" type="button" data-psgo="'+pp+'" data-psmod="pp" title="Practice the present perfect">Practice this →</button>'; else if(st) extra+=' <button class="nb-prac" type="button" data-psgo="'+st+'" title="Practice the past simple">Practice this →</button>'; }
        html+="<li>"+inline(t)+extra+"</li>"; return;
      }
      if(inList){ html+="</ul>"; inList=false; }
      html+="<p>"+inline(line)+"</p>";
    });
    if(inList) html+="</ul>";
    return html;
  }
  const errs={};
  async function summarize(key,label,list,auto){
    if(!aiReady()){ errs[key]="The AI isn't available right now. Refresh the page and try again."; paint(); return; }
    if(busy.has(key)) return;
    busy.add(key); delete errs[key]; paint();
    try{
      const r=await window.__csSample(prompt(label,list));
      const txt=(r&&r.text||"").trim();
      if(txt){ sums[key]={h:hash(notesText(list)),s:txt,at:Date.now()}; LS.set("ncs-nbsum",sums); }
      else errs[key]="The AI sent back an empty answer. Try again in a minute.";
    }catch(e){ console.warn("summary failed",e); errs[key]=(e&&e.code==="timeout")?"The AI took too long. Try again in a minute.":"Couldn't make the summary right now ("+String((e&&(e.code||e.message))||"error").slice(0,60)+"). Try again in a minute."; }
    busy.delete(key); paint();
  }
  function card(g,i){
    const key="w-"+g.key, s=sums[key], h=hash(notesText(g.list)), fresh=s&&s.h===h, label="the week of "+rangeTxt(g.start);
    const head='<div class="nb-head"><h3>'+(i===0&&weekStart(Date.now()).getTime()===g.start.getTime()?"This week · ":"")+rangeTxt(g.start)+'</h3><span class="count">'+g.list.length+(g.list.length===1?" note":" notes")+'</span></div>';
    let body;
    if(busy.has(key)) body='<div class="nb-sum nb-loading">✨ Writing your summary…</div>';
    else if(s) body='<div class="nb-sum">'+render(s.s)+'</div>'+(fresh?"":'<p class="nb-stale">You added or changed notes since this summary. <button class="foot-link" type="button" data-nbsum="'+key+'">Update summary</button></p>');
    else if(errs[key]) body='<p class="nb-err" role="alert">'+esc(errs[key])+'</p><button class="pill-btn" type="button" data-nbsum="'+key+'">Try again</button>';
    else body= aiReady()? '<button class="pill-btn pill-green" type="button" data-nbsum="'+key+'">✨ Summarize this week</button>' : '<p class="muted" style="margin:0">Summaries will appear here when the AI is available.</p>';
    const orig='<details class="nb-orig"><summary>My notes ('+g.list.length+')</summary>'+g.list.map(n=>'<div class="nb-note"><div class="nb-day">'+dayTxt(n.t)+'</div><div class="nb-txt">'+window.__rn.note(n)+'</div></div>').join("")+'</details>';
    return '<article class="card nb-week">'+head+body+orig+'</article>';
  }
  let G=[];
  function paint(){
    G=groups();
    aiMsg.hidden=aiReady();
    if(!G.length){ box.innerHTML='<div class="card empty-notes"><b>No class notes yet.</b><br>Write them in <b>✏️ Class notes</b> (during class too), and they\'ll show up here, grouped by week with a summary.</div>'; monthBtn.hidden=true; monthBox.innerHTML=""; return; }
    monthBtn.hidden=!aiReady();
    box.innerHTML=G.map(card).join("");
    const mk="m-30", ms=sums[mk];
    monthBox.innerHTML= busy.has(mk)? '<article class="card nb-week nb-monthcard"><div class="nb-sum nb-loading">✨ Writing a summary of your last 30 days… (this can take up to 20 seconds)</div></article>'
      : errs[mk]? '<p class="nb-err" role="alert">'+esc(errs[mk])+'</p>'
      : ms? '<article class="card nb-week nb-monthcard"><div class="nb-head"><h3>Your last 30 days</h3><button class="foot-link" type="button" id="nbMonthClose">hide</button></div><div class="nb-sum">'+render(ms.s)+'</div></article>' : "";
    monthBtn.textContent= ms? "✨ Update my 30-day summary" : "✨ Summarize my last 30 days";
  }
  function monthList(){ const c=Date.now()-30*864e5; return notes().filter(n=>(n.t||0)>=c).sort((a,b)=>(a.t||0)-(b.t||0)); }
  monthBtn.addEventListener("click",()=>{ const l=monthList(); if(!l.length){ errs["m-30"]="You don't have any class notes from the last 30 days yet."; paint(); return; } summarize("m-30","the last 30 days",l,false); });
  document.getElementById("v-notebook").addEventListener("click",e=>{
    const b=e.target.closest("[data-nbsum]"); if(b){ const k=b.dataset.nbsum, g=G.find(x=>"w-"+x.key===k); if(g) summarize(k,"the week of "+rangeTxt(g.start),g.list,false); return; }
    const a=e.target.closest(".nb-add"); if(a){ if(addWord(a.dataset.w,a.dataset.m)){ a.textContent="✓ Saved"; a.disabled=true; } return; }
    if(e.target.closest("#nbMonthClose")){ const mk="m-30"; delete sums[mk]; LS.set("ncs-nbsum",sums); paint(); }
  });
  function onOpen(){
    sums=LS.get("ncs-nbsum",{})||{}; paint();
    // write the newest week's summary automatically (one per visit, to keep it light)
    const g=G[0]; if(g&&aiReady()){ const k="w-"+g.key, s=sums[k]; if(!s||s.h!==hash(notesText(g.list))) summarize(k,"the week of "+rangeTxt(g.start),g.list,true); }
  }
  const v=document.getElementById("v-notebook");
  new MutationObserver(()=>{ if(!v.hidden) onOpen(); }).observe(v,{attributes:true,attributeFilter:["hidden"]});
  window.addEventListener("cs-sample-ready",()=>{ if(!v.hidden) onOpen(); });
  if(!v.hidden) onOpen();
})();

/* ---------- Use it in a sentence (AI feedback) ---------- */
(function(){
  const card=document.getElementById("snCard"); if(!card) return;
  const wEl=document.getElementById("snWord"), mEl=document.getElementById("snMean"), ta=document.getElementById("snText"), out=document.getElementById("snOut"), go=document.getElementById("snCheck"), nx=document.getElementById("snNext"), off=document.getElementById("snOff");
  let cur=null, lastId=null;
  function pool(){ let l=[]; try{ l=typeof fcList==="function"? fcList() : allWords(); }catch(e){ l=allWords(); } l=l.filter(x=>x&&x.w); if(!l.length) l=allWords().filter(x=>x&&x.w); return l; }
  function pick(){
    const l=pool(); if(!l.length){ cur=null; wEl.textContent="Save a few words first"; mEl.textContent=""; ta.disabled=true; go.disabled=true; return; }
    /* if the student writes their own examples, words without one come first */
    const bare=l.filter(y=>!y.e||y.aiEx); const from=(typeof window.csNoEx==="function"&&window.csNoEx()&&bare.length&&Math.random()<0.75)?bare:l;
    let x=from[Math.floor(Math.random()*from.length)]; if(from.length>1&&x.id===lastId) x=from.find(y=>y.id!==lastId);
    cur=x; lastId=x.id; wEl.textContent=x.w; mEl.textContent=x.m||""; ta.value=""; ta.disabled=false; out.innerHTML=""; out.hidden=true; paintBtn();
  }
  function paintBtn(){ const ok=!!window.__csSample; go.disabled=!cur||!ok; off.hidden=ok; }
  function parse(t){ const m=String(t||"").match(/\{[\s\S]*\}/); if(!m) return null; try{ return JSON.parse(m[0]); }catch(e){ return null; } }
  go.addEventListener("click",async()=>{
    const s=ta.value.trim(); if(!cur) return; if(s.split(/\s+/).length<3){ toast("Write a full sentence with “"+cur.w+"”"); ta.focus(); return; }
    go.disabled=true; go.textContent="Checking…"; out.hidden=false; out.innerHTML='<p class="muted" style="margin:0">✨ Reading your sentence…</p>';
    const L=typeof window.csLevel==="function"?window.csLevel():{lv:""}, LB=/^A/.test(L.lv||"")||(window.csBeginnerOn&&window.csBeginnerOn());
    const p="You are a kind, encouraging English coach for a Spanish-speaking learner "+(L.lv?"whose English level is "+L.lv+" (CEFR)":"(level not known: assume about B1)")+(LB?": use very simple, short English, and end the feedback with one short sentence in Spanish that repeats the main point":"")+". The student is practicing the word or expression \""+cur.w+"\""+(cur.m?" (meaning: "+cur.m+")":"")+".\n"+
      "Their sentence: \""+s+"\"\n\n"+
      "Check two things: 1) is \""+cur.w+"\" used with the right meaning and in a natural way, and 2) is the sentence grammatically correct? Focus on what matters for communication; don't nitpick tiny style choices.\n"+
      "Also rate how rich the sentence is FOR THIS STUDENT'S LEVEL, never in absolute terms: stars 1 = simple and clear, 2 = good for their level (some detail, a linking word, a less basic structure), 3 = ambitious for their level (an extra clause, a less common structure or precise vocabulary). A short sentence from a beginner can earn 3 if it stretches them; a C1 student needs more for 3. Be generous and never discouraging.\n"+
      "Reply with ONLY this JSON, no other text:\n{\"stars\":1 or 2 or 3,\"stretch\":\"one short tip (max 15 words) to make the next sentence a bit richer at their level, e.g. add because + a reason; empty string if stars is 3\",\"result\":\"great\" or \"almost\" or \"try_again\",\"feedback\":\"one or two short, friendly sentences in simple English, speaking to the student as you. Say what's good, and explain the main fix if there is one\",\"better\":\"a corrected or more natural version of THEIR sentence (keep their idea), or an empty string if it's already great\"}\n"+
      "Use \"try_again\" only if the word is used with the wrong meaning or the sentence is very hard to understand.";
    let r=null;
    try{ const res=await window.__csSample(p); r=parse(res&&res.text); }catch(e){ console.warn(e); }
    go.textContent="Check my sentence"; paintBtn();
    if(!r||!r.feedback){ out.innerHTML='<p style="margin:0">Couldn\'t check it right now. Try again in a minute.</p>'; return; }
    const res=String(r.result||"").toLowerCase(), tag= res==="great"?["🎉","Great!","sn-great"]: res==="almost"?["👍","Almost!","sn-almost"]:["💪","Try again","sn-try"];
    const ok=res==="great"||res==="almost", stars=ok?Math.max(1,Math.min(3,parseInt(r.stars,10)||1)):0, SL=["","Clear and correct","Good for your level","Ambitious for your level!"];
    const keep=ok?(res==="great"?s:String(r.better||"").trim()||s):"";
    out.innerHTML='<div class="sn-res '+tag[2]+'"><b>'+tag[0]+' '+tag[1]+'</b>'+(stars?'<span class="sn-stars" title="'+SL[stars]+'">'+"★".repeat(stars)+'<i>'+"★".repeat(3-stars)+'</i></span><span class="sn-sl">'+SL[stars]+'</span>':'')+'</div><p style="margin:6px 0 0">'+esc(r.feedback)+'</p>'+
      (stars&&stars<3&&r.stretch?'<p class="sn-stretch">🚀 <b>Level up:</b> '+esc(r.stretch)+'</p>':'')+
      (keep?'<div class="note-actions" style="margin-top:8px"><button class="swap" type="button" data-sn-keep>📌 Save as my example for “'+esc(cur.w)+'”</button></div>':'')+
      (r.better&&String(r.better).trim()&&res!=="great"?'<div class="sn-better"><span class="sn-lbl">Try it like this:</span> '+esc(r.better)+(canSpeak?' <button class="say" type="button" data-sn-say aria-label="Hear it">🔊</button>':'')+'</div>':'');
    const sb=out.querySelector("[data-sn-say]"); if(sb) sb.addEventListener("click",()=>say(r.better,sb));
    const kb=out.querySelector("[data-sn-keep]"); if(kb) kb.addEventListener("click",()=>{ try{ const w=words.find(y=>y.id===cur.id); if(w){ w.e=keep.slice(0,220); delete w.aiEx; w.ownEx=1; saveWordsNow(); kb.textContent="✓ Saved as your example"; kb.disabled=true; } }catch(e){ console.warn(e); } });
    if(ok) document.dispatchEvent(new CustomEvent("cs-sentence",{detail:{result:res,stars}}));
  });
  ta.addEventListener("keydown",e=>{ if(e.key==="Enter"&&(e.metaKey||e.ctrlKey)){ e.preventDefault(); go.click(); } });
  nx.addEventListener("click",pick);
  window.addEventListener("cs-sample-ready",paintBtn);
  const v=document.getElementById("v-quiz");
  new MutationObserver(()=>{ if(!v.hidden&&!cur) pick(); }).observe(v,{attributes:true,attributeFilter:["hidden"]});
  document.addEventListener("click",e=>{ if(e.target.closest("[data-fcset]")) setTimeout(pick,50); });
  pick();
})();

/* ---------- small dialog used by install + kudos ---------- */
function csDialog(html,opts){
  opts=opts||{};
  const bd=document.createElement("div"); bd.className="cs-dlg-bd";
  const d=document.createElement("div"); d.className="cs-dlg card"+(opts.cls?" "+opts.cls:""); d.setAttribute("role","dialog"); d.setAttribute("aria-modal","true");
  d.innerHTML='<button class="qa-x cs-dlg-x" type="button" aria-label="Close">×</button>'+html;
  const back=document.activeElement;
  const close=()=>{ bd.remove(); d.remove(); if(opts.onClose) opts.onClose(); if(back&&back.focus) try{ back.focus(); }catch(e){} };
  bd.addEventListener("click",close); d.querySelector(".cs-dlg-x").addEventListener("click",close);
  d.addEventListener("keydown",e=>{ if(e.key==="Escape"){ e.preventDefault(); close(); } });
  document.body.append(bd,d);
  setTimeout(()=>{ const f=d.querySelector("[data-autofocus]")||d.querySelector("button:not(.cs-dlg-x)"); if(f) f.focus({preventScroll:true}); else { d.tabIndex=-1; d.focus({preventScroll:true}); } },30);
  return {el:d,close};
}
window.csDialog=csDialog; /* buddy.js (duels) uses it too */

/* ---------- install as an app ---------- */
(function(){
  let deferred=null;
  const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===true;
  window.addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); deferred=e; });
  window.addEventListener("appinstalled",()=>{ deferred=null; toast("🎉 Installed! Find Hibi on your home screen."); });
  function how(){
    const ua=navigator.userAgent||"", ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1), android=/Android/i.test(ua), safariMac=/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Edg|Firefox/.test(ua);
    if(ios) return "<ol><li>Tap the <b>Share</b> button <span aria-hidden=\"true\">⬆︎</span> (at the bottom in Safari, or at the top in Chrome).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. That's it!</li></ol>";
    if(android) return "<ol><li>Tap your browser's menu <b>⋮</b> (top right).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b>.</li></ol>";
    if(safariMac) return "<ol><li>In the menu bar, click <b>File</b>.</li><li>Click <b>Add to Dock…</b></li></ol>";
    return "<ol><li>Look for the install icon <b>⊕</b> at the right end of the address bar and click it.</li><li>Or open the browser menu <b>⋮</b> and choose <b>Install Hibi</b> (in Edge: <b>Apps → Install this site as an app</b>).</li></ol>";
  }
  window.csInstall=async function(){
    if(standalone()){ csDialog('<h3 style="margin-top:0">📲 You\'re already in the app 🎉</h3><p>You opened Hibi from your home screen. Nothing else to do!</p>'); return; }
    if(deferred){ try{ deferred.prompt(); const r=await deferred.userChoice; deferred=null; if(r&&r.outcome==="accepted") return; }catch(e){} }
    csDialog('<h3 style="margin-top:0">📲 Get the Hibi app</h3><p>Add Hibi to your home screen. It opens like an app, full screen, with your words and notes right there.</p>'+how()+'<p class="muted" style="font-size:13.5px;margin-bottom:0">It\'s free and takes no space. Your words and notes stay synced with your account.</p>');
  };
  document.addEventListener("click",e=>{ if(e.target.closest("[data-install]")){ e.preventDefault(); window.csInstall(); } });
  // Settings panel: add an "Install the app" button
  function inject(){
    const p=document.getElementById("csPanel"); if(!p||document.getElementById("csInstallSec")) return;
    const secs=p.querySelectorAll(".cs-sec"), last=secs[secs.length-1]; if(!last) return;
    const sec=document.createElement("div"); sec.className="cs-sec"; sec.id="csInstallSec";
    sec.innerHTML='<h4>App</h4><button class="cs-reset" type="button" data-install style="text-align:left">📲 Install Hibi as an app</button><small style="color:var(--muted);font-size:12.5px">Opens from your home screen like a normal app.</small>';
    p.insertBefore(sec,last);
  }
  new MutationObserver(inject).observe(document.body,{childList:true,subtree:true}); inject();
})();

/* ---------- words to review today ---------- */
function todays5(){
  const day=new Date().toDateString();
  const saved=LS.get("cs-today5",null), all=allWords().filter(x=>x&&x.w&&!x.sample), ids=new Set(all.map(x=>x.id));
  if(saved&&saved.day===day&&saved.ids.every(i=>ids.has(i))&&saved.ids.length===Math.min(5,all.length)) return saved.ids;
  const st=LS.get("ncs-fc",{})||{};
  let seed=0; for(const ch of day) seed=(seed*31+ch.charCodeAt(0))>>>0;
  const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
  const score=x=>{ const b=(x.id in fcSR)?fcBoxOf(x.id):st[x.id]; const base= b===0?0 : b===1?1 : b===2?2 : b==null?3 : b===3?4 : 5; return base+(fcIsDue(x.id)?0:10)+rnd()*0.9; };   /* due cards first (spaced repetition) */
  const pick=all.slice().sort((a,b)=>score(a)-score(b)).slice(0,5).map(x=>x.id);
  LS.set("cs-today5",{day,ids:pick});
  return pick;
}
(function(){
  const box=document.getElementById("rvBox"); if(!box) return;
  function paint(){
    const all=allWords().filter(x=>x&&x.w&&!x.sample);
    if(all.length<3){ box.hidden=true; return; }
    box.hidden=false;
    const ids=todays5(), st=LS.get("ncs-fc",{})||{}, list=ids.map(i=>all.find(x=>x.id===i)).filter(Boolean);
    document.getElementById("rvList").innerHTML=list.map(x=>'<button class="rv-chip" type="button" aria-expanded="false" data-rv="'+esc(x.id)+'"><span class="rv-w">'+esc(x.w)+'</span><span class="rv-m">'+esc(x.m||"(no translation yet)")+'</span>'+(st[x.id]===0?'<span class="rv-tag">missed</span>':'')+'</button>').join("");
  }
  box.addEventListener("click",e=>{
    const c=e.target.closest("[data-rv]"); if(c){ c.setAttribute("aria-expanded",c.getAttribute("aria-expanded")==="true"?"false":"true"); return; }
    if(e.target.closest("#rvGo")){ if(typeof fcSetMode==="function") fcSetMode("today"); go("quiz"); setTimeout(()=>{ try{ window.__prOpenPath&&window.__prOpenPath(["my-words","flashcards"]); }catch(_){} },0); }
  });
  paint();
  window.addEventListener("storage",paint);
  const v=document.getElementById("v-notes"); if(v) new MutationObserver(()=>{ if(!v.hidden) paint(); }).observe(v,{attributes:true,attributeFilter:["hidden"]});
})();

/* ---------- say it out loud (speech recognition) ---------- */
(function(){
  const card=document.getElementById("spCard"); if(!card) return;
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const tgt=document.getElementById("spTarget"), mean=document.getElementById("spMean"), mic=document.getElementById("spMic"), out=document.getElementById("spOut"), modeB=document.getElementById("spMode"), nextB=document.getElementById("spNext"), hear=document.getElementById("spHear");
  if(!SR){ document.getElementById("spNo").hidden=false; mic.disabled=true; }
  let cur=null, lastId=null, useEx=false, rec=null, listening=false;
  const norm2=s=>String(s||"").toLowerCase().replace(/\(.*?\)/g," ").replace(/[’']/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim();
  function pool(){ let l=[]; try{ l=typeof fcList==="function"?fcList():allWords(); }catch(e){ l=allWords(); } l=l.filter(x=>x&&x.w); return l.length?l:allWords().filter(x=>x&&x.w); }
  function text(){ return useEx&&cur&&cur.e? cur.e : (cur? cur.w.replace(/\(.*?\)/g,"").trim() : ""); }
  function pick(){
    const l=pool(); if(!l.length){ cur=null; tgt.textContent="Save a few words first"; mean.textContent=""; mic.disabled=true; return; }
    let x=l[Math.floor(Math.random()*l.length)]; if(l.length>1&&x.id===lastId) x=l.find(y=>y.id!==lastId);
    cur=x; lastId=x.id; paint(); out.hidden=true; out.innerHTML="";
  }
  function paint(){
    if(!cur) return;
    tgt.textContent=text(); mean.textContent=useEx&&cur.e? "" : (cur.m||"");
    modeB.hidden=!cur.e; modeB.textContent=useEx?"Say the word instead":"Say the example sentence";
    mic.disabled=!SR;
  }
  function judge(alts){
    const t=norm2(text()), tw=t.split(" ").filter(Boolean);
    let best="", bestScore=0;
    alts.forEach(a=>{ const n=norm2(a); if(!n) return; let sc;
      if(n===t||(" "+n+" ").includes(" "+t+" ")) sc=1;
      else { const nw=n.split(" "); const hit=tw.filter(w=>nw.includes(w)).length; sc=hit/Math.max(tw.length,1); }
      if(sc>bestScore||!best){ bestScore=sc; best=a; } });
    return {heard:best,score:bestScore};
  }
  function show(r){
    out.hidden=false;
    const ok=r.score>=(useEx?0.8:1), close=!ok&&r.score>=0.5;
    out.innerHTML='<div class="sn-res '+(ok?"sn-great":close?"sn-almost":"sn-try")+'"><b>'+(ok?"🎉 Great, I understood you!":close?"👍 Almost!":"🤔 Not quite")+'</b></div>'+
      '<p style="margin:6px 0 0">I heard: <i>“'+esc(r.heard||"…")+'”</i></p>'+
      (ok?"":'<p class="muted" style="margin:4px 0 0;font-size:14px">Tap <b>🔊 Listen</b> to hear it, then try again. Speak a little slower and clearer than normal.</p>');
    if(ok) document.dispatchEvent(new CustomEvent("cs-said"));
  }
  function stop(){ listening=false; mic.classList.remove("on"); mic.innerHTML='🎤 <span>Tap and say it</span>'; }
  mic.addEventListener("click",()=>{
    if(!SR||!cur) return;
    if(listening){ try{ rec.stop(); }catch(e){} return; }
    rec=new SR(); rec.lang="en-US"; rec.interimResults=false; rec.maxAlternatives=5; rec.continuous=false;
    let got=false;
    rec.onresult=e=>{ got=true; const res=e.results[0]; const alts=[]; for(let i=0;i<res.length;i++) alts.push(res[i].transcript); show(judge(alts)); };
    rec.onerror=e=>{ stop(); out.hidden=false;
      out.innerHTML='<p style="margin:0">'+(e.error==="not-allowed"||e.error==="service-not-allowed"?"🎤 Your browser blocked the microphone. Allow it (the 🔒 or 🎤 icon in the address bar) and try again.":e.error==="no-speech"?"I didn't hear anything. Tap the mic and speak a bit louder.":e.error==="network"?"Speech recognition needs an internet connection. Try again in a moment.":"Something went wrong with the microphone. Try again.")+'</p>'; };
    rec.onend=()=>{ stop(); if(!got&&out.hidden){ out.hidden=false; out.innerHTML='<p style="margin:0">I didn\'t hear anything. Tap the mic and try again.</p>'; } };
    try{ rec.start(); listening=true; mic.classList.add("on"); mic.innerHTML='⏺ <span>Listening… tap to stop</span>'; out.hidden=true; }catch(e){ stop(); }
  });
  hear.addEventListener("click",()=>{ if(cur) say(text(),hear); });
  modeB.addEventListener("click",()=>{ useEx=!useEx; paint(); out.hidden=true; });
  nextB.addEventListener("click",()=>{ useEx=false; pick(); });
  if(!canSpeak) hear.hidden=true;
  const v=document.getElementById("v-quiz");
  new MutationObserver(()=>{ if(!v.hidden&&!cur) pick(); }).observe(v,{attributes:true,attributeFilter:["hidden"]});
  document.addEventListener("click",e=>{ if(e.target.closest("[data-fcset]")) setTimeout(()=>{ useEx=false; pick(); },60); });
  pick();
})();

/* ---------- kudos: messages from Noa ---------- */
(function(){
  const fmt=t=>{ try{ return new Date(t).toLocaleDateString("en-US",{month:"long",day:"numeric"}); }catch(e){ return ""; } };
  function confetti(el){
    if(document.documentElement.classList.contains("cs-calm")) return;
    const em=["🎉","✨","💛","🎊","⭐"];
    for(let i=0;i<14;i++){ const s=document.createElement("span"); s.className="kd-conf"; s.textContent=em[i%em.length]; s.style.left=(6+Math.random()*88)+"%"; s.style.animationDelay=(Math.random()*.5)+"s"; s.style.setProperty("--r",(Math.random()*80-40)+"deg"); el.appendChild(s); setTimeout(()=>s.remove(),2600); }
  }
  /* Nov 24 2026: messages lead somewhere. A message's own link (m.go), or the module it recommends ("Try the “Past simple” module") */
  function kdGoOf(m){ if(!m) return ""; if(m.go) return String(m.go); const q=String(m.text||"").match(/[“"]([^”"]+)[”"]/); if(q&&window.__modPathByName) return window.__modPathByName(q[1]); return ""; }
  function kdGoTo(g){ if(!g) return; if(String(g).includes("/")) location.hash="#"+g; else if(window.csGo) window.csGo(g); }
  window.__kdGoOf=kdGoOf; window.__kdGoTo=kdGoTo;
  function paintLink(){ const n=(LS.get("ncs-kudos",[])||[]).length, a=document.getElementById("kdLink"); if(a){ a.hidden=!n; a.textContent="💌 Messages from Noa ("+n+")"; } }
  window.csShowKudos=function(list,done){
    list=(list||[]).filter(m=>m&&m.text);
    if(!list.length) return;
    const hist=LS.get("ncs-kudos",[])||[];
    list.forEach(m=>{ if(!hist.some(h=>h.id===m.id)) hist.unshift({id:m.id,text:m.text,kind:m.kind||"",go:m.go||"",at:m.at||Date.now()}); });
    LS.set("ncs-kudos",hist.slice(0,60)); paintLink();
    let i=0;
    const next=()=>{
      if(i>=list.length) return;
      const m=list[i++];
      const title=m.kind==="welcome"?"👋 Welcome from Noa":m.kind==="kudos"?"🎉 Kudos from Noa":m.kind==="rec"?"⭐ Noa recommends":"💌 A message from Noa";
      const dl=csDialog('<div class="kd-top">'+title+'</div><p class="kd-text">'+esc(m.text).replace(/\n/g,"<br>")+'</p><div class="kd-date">'+fmt(m.at)+'</div><div class="note-actions" style="justify-content:flex-end;margin-top:14px">'+(m.go?'<button class="pill-btn pill-green" type="button" data-autofocus id="kdGo">Open it →</button><button class="swap" type="button" id="kdOk">Later</button>':'<button class="pill-btn pill-green" type="button" data-autofocus id="kdOk">Thanks, Noa! 💛</button>')+'</div>',{cls:"kd",onClose:()=>{ if(done) done(m.id); document.dispatchEvent(new CustomEvent("cs-kudos",{detail:{kind:m.kind}})); setTimeout(next,400); }});
      confetti(dl.el);
      dl.el.querySelector("#kdOk").addEventListener("click",dl.close);
      const g=dl.el.querySelector("#kdGo"); if(g) g.addEventListener("click",()=>{ dl.close(); if(String(m.go).includes("/")) location.hash="#"+m.go; else if(window.csGo) window.csGo(m.go); });
    };
    setTimeout(next,1200);
  };
  document.addEventListener("click",e=>{
    if(!e.target.closest("#kdLink")) return;
    const hist=LS.get("ncs-kudos",[])||[];
    const dl=csDialog('<h3 style="margin-top:0">💌 Messages from Noa</h3>'+(hist.length?hist.map((m,i)=>'<div class="kd-item"><div class="kd-date">'+fmt(m.at)+'</div><div>'+esc(m.text).replace(/\n/g,"<br>")+'</div>'+(kdGoOf(m)?'<button type="button" class="pill-btn pill-green kd-open" data-kdgi="'+i+'">Open it →</button>':"")+'</div>').join(""):'<p>No messages yet.</p>'));
    dl.el.addEventListener("click",ev=>{ const b=ev.target.closest("[data-kdgi]"); if(!b) return; const m=hist[+b.dataset.kdgi]; dl.close(); kdGoTo(kdGoOf(m)); });
  });
  paintLink();
})();

/* ---------- Vocabulary sets (drafted for Noa to review) ----------
   word | simple meaning | example with the word in [brackets] */
const VOC_SETS=[
 {id:"expr", ico:"💬", t:"Everyday expressions", sub:"feel like, no big deal, catch up…", w:`
feel like|to want to do something|I don't [feel like] cooking tonight.
make sense|to be easy to understand|Does this explanation [make sense]?
take your time|don't hurry|No rush, [take your time].
no big deal|not important or serious|Don't worry, it's [no big deal].
it depends|the answer changes in different situations|Do I like coffee? [It depends] on the day.
I'm in|I want to join|Pizza tonight? [I'm in]!
sounds good|I agree with that plan|Meet at 7? [Sounds good/~Sounds great].
hang out|to spend free time with someone|Do you want to [hang out/~meet up] this weekend?
catch up|to talk with someone after a long time|Let's get coffee and [catch up].
on my way|going there right now|I'm [on my way], see you in 10 minutes.
by the way|used to add a new topic|[By the way], did you see the game?
make up your mind|to decide|You need to [make up your mind] soon.
`},
 {id:"phrasal", ico:"🏃", t:"Everyday phrasal verbs", sub:"wake up, find out, give up…", w:`
wake up|to stop sleeping|I need to [wake up/~get up] early tomorrow.
get up|to get out of bed|On Sundays, I like to [get up/~wake up] late.
turn on|to start a machine or a light|Can you [turn on/switch on] the light, please?
turn off|to stop a machine or a light|Don't forget to [turn off/switch off] the TV.
look for|to try to find something|I have to [look for] my keys again.
find out|to discover information|I want to [find out/~discover] what happened.
give up|to stop trying|Don't [give up/~quit]! You're almost there.
pick up|to go and get someone or something|Can you [pick up/~get] the kids from school?
put on|to start wearing clothes|It's cold, so [put on/~wear] a jacket.
take off|to remove clothes or shoes|Please [take off/remove] your shoes at the door.
run out of|to have no more of something|We always [run out of] coffee on Mondays.
figure out|to understand or solve something|I can't [figure out/~solve] this math problem.
`},
 {id:"travel", ico:"✈️", t:"Travel", sub:"luggage, layover, check in…", w:`
book|to reserve a room, a ticket or a table|I want to [book/reserve] a hotel near the beach.
luggage|the bags you take on a trip|My [luggage/baggage] was too heavy.
boarding pass|the ticket you show to get on a plane|Please have your [boarding pass] ready.
check in|to arrive and register at a hotel or an airport|We can [check in] at the hotel after 3 p.m.
delayed|later than planned|Our flight was [delayed] by two hours.
sightseeing|visiting famous places as a tourist|We spent the whole day [sightseeing].
souvenir|something you buy to remember a place|I bought a [souvenir] for my mom.
round trip|a trip to a place and back again|A [round trip] ticket is usually cheaper.
layover|a short stop between two flights|We had a three-hour [layover] in Lima.
get lost|to not know where you are|It's easy to [get lost] in a big city.
local|from the place you are visiting|We ate at a [local] restaurant.
itinerary|a plan of the places you will visit|Our [itinerary] includes three cities.
`},
 {id:"work", ico:"💼", t:"English at work", sub:"deadline, feedback, follow up…", w:`
deadline|the last day or time to finish something|The [deadline] for the report is Friday.
meeting|when people get together to talk about work|I have a [meeting] with my boss at 10.
schedule|a plan of when things will happen|Let me check my [schedule] for next week.
feedback|comments about how well you did something|My manager gave me great [feedback].
colleague|a person you work with|My [colleague/coworker/co-worker] helped me with the project.
task|a piece of work you need to do|My first [task] today is answering emails.
follow up|to contact someone again about something|I'll [follow up] with the client tomorrow.
reach out|to contact someone to ask or offer something|Feel free to [reach out] if you have questions.
set up|to organize or prepare something|Can we [set up/~arrange/~organize] a call for Thursday?
on track|going as planned|Don't worry, the project is [on track].
skill|something you are good at because you practiced it|Communication is an important [skill].
update|new information about something|Can you give me an [update] on the project?
`},
 {id:"pairs", ico:"🔀", t:"Confusing word pairs", sub:"fun vs funny, say vs tell, borrow vs lend…", np:true, w:`
fun|enjoyable, a good time|We had a lot of [fun] at the beach.|funny,funnily,fan
funny|it makes you laugh|Why are you laughing? What's so [funny]?|fun,funnily,fan
say|to speak words (you say something)|What did she [say] about the trip?|tell,talk,speak
tell|to give information to a person (you tell someone something)|Can you [tell] me the time?|say,talk,speak
finish|to complete something you are doing|I need to [finish] my homework before dinner.|end,ended,ending
end|the last part of something|I cried at the [end] of the movie.|finish,final,finishing
grow|to get bigger, like a child or a plant|My daughter is [growing] so fast!|increasing,raising,rising
increase|to go up in number or amount|Prices [increased/~went up/~rose/~grew] by 10% last year.|raised,growed,increasing
bet|to risk money on what will happen (also: I bet = I'm sure)|I [bet] you can't eat ten tacos!|gamble,bets,betting
gamble|to play games of chance for money, like in a casino|He lost all his money because he loved to [gamble/~bet].|gambling,gambles,gambled
borrow|to take something and give it back later|Can I [borrow] your pen?|lend,lent,borrowing
lend|to give something to someone for a short time|Can you [lend] me 5,000 pesos?|borrow,borrowed,lending
remember|to keep something in your mind|I can't [remember] his name.|remind,reminded,remembering
remind|to make someone remember something|Please [remind] me to call my mom.|remember,remembered,reminding
lose|to not have something anymore, or to not win|Don't [lose] your keys again!|miss,loose,lost
miss|to be too late for something, or to feel sad someone isn't there|Hurry up or we'll [miss] the bus!|lose,loose,lost
make|to create or build something|Did you [make] a mistake?|do,done,making
do|to complete a task or an activity|I have to [do] my homework.|make,made,doing
hear|sounds come to your ears (no effort)|Can you [hear] me? The connection is bad.|listen,listening,listened
listen|to pay attention to sounds|I love to [listen] to podcasts.|hear,heard,listening
`},
 {id:"pets", ico:"🐶", t:"Pets and animals", sub:"fur, paw, leash, vet, groomer…", w:`
pet|an animal you keep at home|We can't have a [pet/~dog/~cat] in our apartment. It's not allowed.|pets,petting,fur
puppy|a baby dog|Our dog had six [puppies/~pups/~babies] last week!|kittens,puppy,puppys
kitten|a baby cat|My cat had four [kittens/~babies] this morning.|puppies,kitten,kittys
fur|the soft hair on an animal's body (for people, we say hair)|Look at that dog, he looks great with his fluffy [fur].|furry,feathers,scales
paw|an animal's foot, like a dog's or a cat's|"Good boy! Give me your [paw]," I said to my dog.|tail,fur,bark
tail|the long part at the back of an animal's body|My dog wags his [tail] when he's happy.|paw,fur,leash
bark|to make the loud sound a dog makes|Our neighbor's dog [barks] all night.|meows,purrs,barking
purr|to make the soft sound a happy cat makes|My cat [purrs] when I pet her.|barks,purr,purring
feed|to give food to an animal|Can you [feed] the cat while I'm on vacation?|food,fed,feeding
leash|a long strap you use to walk a dog|In the park, dogs must be on a [leash/lead].|collar,paw,bowl
collar|a band that an animal wears around its neck|My dog wears a red [collar] around his neck.|muzzle,bowl,tail
muzzle|a cover over a dog's mouth so it can't bite|He bites, so he has to wear a [muzzle] over his mouth.|collar,leash,fur
vet|an animal doctor|My dog is sick, so I'm taking him to the [vet/~veterinarian/~vet's].|veterinary,groom,collar
groomer|a person who washes a pet and cuts its fur|Every month, I take my dog to the [groomer/~groomer's/~dog groomer] for a bath and a haircut.|grooming,groom,leash
adopt|to take an animal from a shelter and give it a home|We [adopted/~got/~rescued] our cat from an animal shelter.|adapted,adopt,adoption
shelter|a place that takes care of animals with no home|There are many dogs at the [shelter] waiting for a family.|shelf,cage,collar
neuter|to do an operation so a male animal can't make babies|The vet [neutered/~castrated/~fixed] our male cat last week.|spayed,neutral,neutering
spay|to do an operation so a female animal can't have babies|We had our female dog [spayed/~fixed/~neutered] so she can't have puppies.|sprayed,spay,spaying
`},
 {id:"meet", ico:"📋", t:"Meetings and workshops", sub:"Sorry to interrupt, move on, wrap up…", w:`
agenda|the list of topics for a meeting|The first item on the [agenda] is the budget.|agent,agency,agended
Sorry to interrupt|a polite way to start talking while someone else is speaking|[Sorry to interrupt/Sorry for interrupting/~Excuse me], but can I add something?|Sorry to interrupting,Sorry for interrupt,Sorry to interrupted
jump in|to start speaking in a conversation|Can I just [jump in] here for a second?|jumping in,jump into,jumped in
go ahead|you can speak or continue|Sure, [go ahead/~go on], Maria. We're listening.|goes ahead,go head,went ahead
get back to|to return to a topic|OK, let's [get back to/~go back to/~return to] the main point.|get back,get back for,get backing to
off topic|not about the subject you are talking about|I think we're going [off topic]. Let's talk about the budget.|out of topic,off topical,of topic
move on|to go to the next topic|Great, let's [move on/~go on] to the next item.|move in,move off,moving on
keep it short|to speak for only a little time|We only have five minutes, so please [keep it short/~keep it brief].|keep it shortly,keep short it,keeping it short
running out of time|having almost no time left|We're [running out of time/~running short of time/~running short on time/~short on time], so let's be quick.|running out time,running of time,run out of time
hand over to|to give the turn to the next speaker|Now I'll [hand over to/~hand it over to/~pass it over to/~pass over to] Pablo for the next part.|hand over for,hand to over,handing over to
sum up|to say the main points again in a few words|To [sum up/~summarize/~summarise/~recap], we need more time and more money.|sums up,some up,summing up
Q&A|a time when people ask questions and the speaker answers|We'll have a short [Q&A] after the presentation.|QA,Q&Q,A&Q
take questions|to let people ask you questions and answer them|I'll [take questions/~answer questions/~take your questions] at the end of the talk.|take question,taking questions,make questions
on mute|with your microphone turned off|Sorry, I was [on mute/~muted]! Can you hear me now?|in mute,on muted,at mute
share your screen|to show what is on your computer to the others in an online meeting|Can you [share your screen] so we can see the slides?|share you screen,sharing your screen,shared your screen
you're breaking up|your voice keeps cutting out (bad connection)|Sorry, [you're breaking up/you are breaking up]. Can you say that again?|you're break up,you breaking up,you're breaked up
hybrid|some people are in the room and some are online|It's a [hybrid] meeting: half of us are in the office and half are at home.|hybride,hibrid,hybridly
breakout room|a small group inside a bigger online meeting|Now we'll split into [breakout rooms] for ten minutes.|breakouts room,breaking rooms,broke out rooms
action items|the tasks people must do after a meeting|Before we finish, let's go over the [action items/~next steps].|actions items,acting items,action itemes
wrap up|to finish a meeting or a talk|Let's [wrap up/~finish/~stop/~end] here. Thanks, everyone!|wrap off,wrap down,wrapping up
`},
 {id:"health", ico:"🩺", t:"Health and medical words", sub:"appointment, sore throat, prescription, ultrasound…", w:`
make an appointment|to book a time to see a doctor or dentist|I need to [make an appointment] with the dentist.|make an hour,do an appointment,take an hour
see a doctor|to go to the doctor|You should [see a doctor/~go to the doctor] about that cough.|visit a doctor,watch a doctor,look a doctor
check-up|a general medical exam|I go for a [check-up/checkup] once a year.|check-in,revision,checking
sick leave|time off work because you are sick|I'm on [sick leave] this week.|sick license,sick permission,sickness leave
headache|a pain in your head|I have a terrible [headache].|head pain,headhurt,head ache's
sore throat|a pain in your throat|I can't talk much, I have a [sore throat].|pain throat,sick throat,hurt throat
fever|a high body temperature|My son has a [fever/~temperature].|fiebre,hot,heat
dizzy|feeling that everything is spinning|I feel [dizzy] when I stand up.|mared,dizzied,seasick
take (medicine)|to swallow or use medicine|I'm [taking] cough syrup three times a day.|drinking,eating,doing
prescription|a doctor's paper that lets you buy a medicine|You need a [prescription] to buy this.|recipe,receipt,recept
over the counter|without a prescription|You can buy it [over the counter].|over the table,on the counter,over the desk
side effects|bad things a medicine can cause|This medicine can have [side effects].|side affects,side results,effects side
ultrasound|a medical exam with sound waves (ecografía)|I had an [ultrasound] yesterday.|ecography,ecografy,ultrasonic
blood test|an exam of your blood|I have a [blood test] on Monday.|blood exam's,sangre test,bloody test
stitches|thread to close a cut (puntos)|The cut needed five [stitches].|points,dots,sticks
under the weather|a little sick|I'm feeling a bit [under the weather].|under the rain,below the weather,under weather
`}
];
VOC_SETS.forEach(set=>{
  set.items=set.w.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); const alt=((p[2].match(/\[[^\]\/]+\/([^\]]*)\]/)||[])[1]||"").split("/").filter(Boolean); return {w:p[0], def:p[1], ex:p[2].replace(/\[([^\]\/]+)\/[^\]]*\]/,"[$1]"), alt, i, wr:p[3]?p[3].split(",").map(x=>x.trim()):null}; });   /* [turn on/switch on]: other right answers; ~ = right but not this word */ delete set.w;
  const n=set.items.length;
  set.qs=[];
  set.items.forEach((it,i)=>{
    const others=[1,2,3].map(k=>set.items[(i+k*3)%n]);
    set.qs.push({id:"v-"+set.id+"-"+i+"-m", st:0, mco:true, q:"“"+it.w+"” means ___.", a:[it.def], o:others.map(x=>x.def), why:"“"+it.w+"” = "+it.def+". Example: "+it.ex.replace(/[\[\]]/g,""), es:"", voc:set.id});
    const m=it.ex.match(/\[([^\]]+)\]/), ans=m?m[1]:it.w;
    set.qs.push({id:"v-"+set.id+"-"+i+"-c", st:0, q:it.ex.replace(/\[[^\]]+\]/,"___")+(set.np?"":" (= "+it.def+")"), a:[ans].concat(it.alt), o:it.wr||others.map(x=>{ const mm=x.ex.match(/\[([^\]]+)\]/); return /^[A-Z]/.test(ans)? x.w.charAt(0).toUpperCase()+x.w.slice(1) : x.w; }), why:"“"+it.w+"” = "+it.def+".", es:"", voc:set.id});
  });
});

/* ---------- lazy practice content (Dec 24 2026): the text of the ~4,000 questions loads a moment after the page (build/lazy.js, 000-lazy-pieces.js).
   Here: every stage and test with its real questions as empty objects (only their id), so progress, stars, My mistakes and the tiles work right away.
   csBanks() fills those same objects in; start(), renderMis() and Print wait for it. A new bank also goes in BANKS in build/lazy.js. ---------- */
const BANK_SK={"PS_STAGES":[{"n":1,"t":"Regular verbs","sub":"worked, stopped, studied","items":[["ps1-",0,42]]},{"n":2,"t":"Irregular verbs","sub":"went, had, saw, made","items":[["ps2-",0,44]]},{"n":3,"t":"Was / were","sub":"I was, they were","items":[["ps3-",0,42]]},{"n":4,"t":"Negatives","sub":"didn't go, didn't eat","items":[["ps4-",0,41]]},{"n":5,"t":"Questions","sub":"Did you…? Where did you…?","items":[["ps5-",0,42]]},{"n":6,"t":"Mix it up","sub":"everything together + fix the mistake","items":[["ps6-",0,42]]},{"n":7,"t":"Tell the story","sub":"real stories with 10 blanks","story":true,"stories":[{"title":"A weekend in Valparaíso","items":[0,1,2,3,4,5,6,7,8,9]},{"title":"My first job interview","items":[10,11,12,13,14,15,16,17,18,19]},{"title":"The lost dog","items":[20,21,22,23,24,25,26,27,28,29]},{"title":"A really bad day","items":[30,31,32,33,34,35,36,37,38,39]}],"items":[["ps7-",0,40]]},{"n":8,"adv":true,"t":"Advanced: used to, wishes & polite past","sub":"used to vs would, If I had…, I was wondering…","items":[["ps8-",0,12]]}],"PS_TEST":[["pst-",0,28]],"PP_STAGES":[{"n":1,"t":"Have / has + verb","sub":"I have worked, she has finished","items":[["pp1-",0,40]]},{"n":2,"t":"Irregular participles","sub":"seen, gone, eaten, done","items":[["pp2-",0,40]]},{"n":3,"t":"Negatives & questions","sub":"I haven't seen… Have you ever…?","items":[["pp3-",0,40]]},{"n":4,"t":"Ever, never, already, yet, just","sub":"Have you ever…? I've just…","items":[["pp4-",0,40]]},{"n":5,"t":"For & since","sub":"for two years, since 2020, How long…?","items":[["pp5-",0,40]]},{"n":6,"t":"Present perfect or past simple?","sub":"I've been… vs I went…","items":[["pp6-",0,40]]},{"n":7,"t":"Tell the story","sub":"real stories with 10 blanks","story":true,"stories":[{"title":"Moving to a new city","items":[0,1,2,3,4,5,6,7,8,9]},{"title":"Job interview prep","items":[10,11,12,13,14,15,16,17,18,19]},{"title":"My grandma's adventures","items":[20,21,22,23,24,25,26,27,28,29]},{"title":"A busy morning","items":[30,31,32,33,34,35,36,37,38,39]}],"items":[["pp7-",0,40]]},{"n":8,"adv":true,"t":"Advanced: been, gone & -ing","sub":"been vs gone, I've been waiting, the first time I've…","items":[["pp8-",0,13]]}],"PP_TEST":[["ppt-",0,28]],"ED_STAGES":[{"n":1,"t":"Extra syllable or not?","sub":"wanted vs worked","kind":"syl","items":[["ed1-",0,24]]},{"n":2,"t":"The /t/ sound","sub":"worked, stopped, laughed","items":[["ed2-",0,23]]},{"n":3,"t":"The /d/ sound","sub":"played, loved, cleaned","items":[["ed3-",0,23]]},{"n":4,"t":"Mix it up","sub":"/t/, /d/ or /ɪd/?","items":[["ed4-",0,24]]},{"n":5,"t":"Spelling tricks","sub":"fixed, closed, laughed","items":[["ed5-",0,24]]},{"n":6,"t":"Odd one out","sub":"which one sounds different?","kind":"odd","items":[["ed6-",0,14]]},{"n":7,"t":"Feelings: -ed adjectives","sub":"tired, excited, stressed","items":[["ed7-",0,22]]},{"n":8,"adv":true,"t":"Advanced: rule-breakers & used to","sub":"naked, beloved, crooked, used to","items":[["ed8-",0,12]]}],"ED_TEST":[["edt-",0,24]],"PRS_STAGES":[{"n":1,"t":"I, you, we, they","sub":"I work, they live","items":[["prs1-",0,16]]},{"n":2,"t":"He, she, it + -s","sub":"she works, it opens","items":[["prs2-",0,16]]},{"n":3,"t":"Spelling: -es, -ies, has","sub":"watches, studies, has, goes","items":[["prs3-",0,16]]},{"n":4,"t":"Negatives: don't / doesn't","sub":"I don't, she doesn't","items":[["prs4-",0,16]]},{"n":5,"t":"Questions: do / does","sub":"Do you…? Does she…?","items":[["prs5-",0,16]]},{"n":6,"t":"Mix it up","sub":"routines with always, never…","items":[["prs6-",0,16]]},{"n":7,"t":"Tell the story","sub":"a normal day, 10 blanks","story":true,"stories":[{"title":"Camila's normal day","items":[0,1,2,3,4,5,6,7,8,9]},{"title":"My weekend","items":[10,11,12,13,14,15,16,17,18,19]}],"items":[["prs7-",0,20]]},{"n":8,"adv":true,"t":"Advanced: future, states & emphasis","sub":"The train leaves at 8, when I get home, I do like it","items":[["prs8-",0,12]]}],"PRS_TEST":[["prst-",0,25]],"ING_STAGES":[{"n":1,"t":"Before, after, without + -ing","sub":"before leaving, after work","items":[["ing1-",0,16]]},{"n":2,"t":"Verbs that take -ing","sub":"enjoy cooking, avoid eating","items":[["ing2-",0,16]]},{"n":3,"t":"suggest, recommend, propose","sub":"I recommend going","items":[["ing3-",0,16]]},{"n":4,"t":"good at, interested in, look forward to","sub":"word + preposition + -ing","items":[["ing4-",0,16]]},{"n":5,"t":"-ing or to?","sub":"enjoy doing vs want to do","items":[["ing5-",0,16]]},{"n":6,"t":"Mix it up","sub":"all of it, mixed","items":[["ing6-",0,16]]},{"n":7,"t":"Tell the story","sub":"at work, 10 blanks","story":true,"stories":[{"title":"Marta's first week","items":[0,1,2,3,4,5,6,7,8,9]},{"title":"The team meeting","items":[10,11,12,13,14,15,16,17,18,19]}],"items":[["ing7-",0,20]]},{"n":8,"adv":true,"t":"Advanced: remember doing vs remember to do","sub":"stop, try, regret, be used to, it's worth","items":[["ing8-",0,13]]}],"ING_TEST":[["ingt-",0,25]],"COU_STAGES":[{"n":1,"t":"can, could, be able to","sub":"I can, I could, I'll be able to","items":[["cou1-",0,14]]},{"n":2,"t":"could: ability in general","sub":"when I was a kid, I could…","items":[["cou2-",0,14]]},{"n":3,"t":"was able to: one specific moment","sub":"I was able to fix it","items":[["cou3-",0,14]]},{"n":4,"t":"Negatives: couldn't","sub":"I couldn't open it","items":[["cou4-",0,14]]},{"n":5,"t":"Questions: Could you…? Were you able to…?","sub":"Were you able to fix it?","items":[["cou5-",0,14]]},{"n":6,"t":"will be able to, have been able to","sub":"other tenses: use be able to","items":[["cou6-",0,14]]},{"n":7,"t":"Tell the story","sub":"a hard day, 10 blanks","story":true,"stories":[{"title":"The job interview","items":[0,1,2,3,4,5,6,7,8,9]},{"title":"My grandma's village","items":[10,11,12,13,14,15,16,17,18,19]}],"items":[["cou7-",0,20]]},{"n":8,"adv":true,"t":"Advanced: managed to, could have…","sub":"I managed to, you could have called, it can't have been","items":[["cou8-",0,12]]}],"COU_TEST":[["cout-",0,25]],"IQ_STAGES":[{"n":1,"t":"Back to normal order","sub":"Do you know where the station is? · what he has done","items":[["iq1-",0,13]]},{"n":2,"t":"do, does, did disappear","sub":"where she lives · what time it starts · where he went","items":[["iq2-",0,13]]},{"n":3,"t":"Yes/no questions: if or whether","sub":"Do you know if it's open? · I wonder whether they'll remember","items":[["iq3-",0,13]]},{"n":4,"t":"Polite openers","sub":"I wonder… · Would you mind telling me… · I have no idea…","items":[["iq4-",0,13]]},{"n":5,"t":"The who / what trap","sub":"Do you know who called? · what happened?","items":[["iq5-",0,13]]},{"n":6,"t":"Real life mix","sub":"at a hotel, in an interview, in an email","items":[["iq6-",0,13]]},{"n":7,"adv":true,"t":"Advanced: reported questions & whether","sub":"She asked where I was going · I don't know what to say","items":[["iq7-",0,13]]}],"IQ_TEST":[["iqt-",0,25]],"FUT_STAGES":[{"n":1,"t":"will: decide now, offer, promise","sub":"I'll get it! · I'll help you · I won't tell anyone","items":[["fut1-",0,13]]},{"n":2,"t":"going to: plans you already made","sub":"I'm going to study Japanese · We're going to visit Paris","items":[["fut2-",0,12]]},{"n":3,"t":"Predictions: going to or will","sub":"Look at those clouds, it's going to rain · I think you'll love it","items":[["fut3-",0,12]]},{"n":4,"t":"Present continuous: arrangements","sub":"I'm meeting Ana tomorrow · What are you doing tonight?","items":[["fut4-",0,12]]},{"n":5,"t":"Present simple: timetables","sub":"The train leaves at 7 · What time does the movie start?","items":[["fut5-",0,12]]},{"n":6,"t":"Real life mix","sub":"at a restaurant, at work, with friends","items":[["fut6-",0,13]]},{"n":7,"adv":true,"t":"Advanced: future continuous, future perfect & more","sub":"This time tomorrow I'll be flying · By June I'll have finished","items":[["fut7-",0,12]]}],"FUT_TEST":[["futt-",0,24]],"PCC_STAGES":[{"n":1,"t":"Past continuous: was / were + -ing","sub":"At 8 last night I was cooking · They were playing","items":[["pcc1-",0,12]]},{"n":2,"t":"Interrupted: when and while","sub":"I was cooking when the phone rang · While I was walking, I saw Ana","items":[["pcc2-",0,12]]},{"n":3,"t":"Present perfect continuous: how long","sub":"I've been waiting for an hour · How long have you been living here?","items":[["pcc3-",0,12]]},{"n":4,"t":"You can see the result: Have you been running?","sub":"You're wet! Have you been swimming? · Her eyes are red, she's been crying","items":[["pcc4-",0,12]]},{"n":5,"t":"Then or up to now?","sub":"I was working at 6 · I've been working since 9","items":[["pcc5-",0,13]]},{"n":6,"t":"Real life mix","sub":"at work, with friends, at the doctor's","items":[["pcc6-",0,13]]},{"n":7,"adv":true,"t":"Advanced: past perfect continuous, know vs knowing & more","sub":"I'd been waiting for an hour when… · How long have you known her?","items":[["pcc7-",0,12]]}],"PCC_TEST":[["pcct-",0,24]],"GET_STAGES":[{"n":1,"t":"get = receive, buy, bring","sub":"I got your email · Can you get some bread? · I'll get you a coffee","items":[["get1-",0,12]]},{"n":2,"t":"get = become: get tired, get better","sub":"It's getting dark · I get nervous · They got married","items":[["get2-",0,12]]},{"n":3,"t":"get = arrive or move: get home, get up, get on","sub":"I got home at 11 · get up · get in the car · get off the bus","items":[["get3-",0,12]]},{"n":4,"t":"Phrasal verbs: get along, get over, get back","sub":"I get along with my sister · get over a breakup · I'll get back to you","items":[["get4-",0,12]]},{"n":5,"t":"Everyday expressions: get it, get ready","sub":"I don't get it · I'm getting ready · get the bus · get started","items":[["get5-",0,12]]},{"n":6,"t":"Real life mix","sub":"at work, with friends, traveling","items":[["get6-",0,12]]},{"n":7,"t":"Not get: reach, make, take","sub":"reach an agreement · make a decision · take advantage","items":[["get7-",0,12]]},{"n":8,"adv":true,"t":"Advanced: get it done, get used to, have got","sub":"I got my car fixed · I'm getting used to it · I've got a headache","items":[["get8-",0,12]]}],"GET_TEST":[["gett-",0,24]],"SA_STAGES":[{"n":1,"t":"Be: Yes, I am / No, I'm not","sub":"Are you tired? Yes, I am · Is she here? No, she isn't","items":[["sa1-",0,12]]},{"n":2,"t":"Present: Yes, I do / No, she doesn't","sub":"Do you like coffee? Yes, I do · Does he work here? No, he doesn't","items":[["sa2-",0,12]]},{"n":3,"t":"Past: Yes, I did / No, we didn't","sub":"Did you see the game? Yes, I did · Did it work? No, it didn't","items":[["sa3-",0,12]]},{"n":4,"t":"Have, can, will: Yes, I have / No, he can't","sub":"Have you been…? Yes, I have · Can you swim? Yes, I can · Will you come? Yes, I will","items":[["sa4-",0,12]]},{"n":5,"t":"Real life mix","sub":"at work, with friends, in class","items":[["sa5-",0,12]]},{"n":6,"t":"Question tags: It's cold, isn't it?","sub":"isn't it? · don't you? · didn't she? · can you?","items":[["sa6-",0,12]]},{"n":7,"adv":true,"t":"Advanced: So do I, Neither can I, I think so","sub":"So do I · Neither have I · I hope not","items":[["sa7-",0,12]]}],"SA_TEST":[["sat-",0,24]],"ART_STAGES":[{"n":1,"t":"a or an: it's about the sound","sub":"an hour · a university · an MBA · a European","items":[["art1-",0,12]]},{"n":2,"t":"a / an or the","sub":"I have a dog. The dog is called Max.","items":[["art2-",0,12]]},{"n":3,"t":"Things in general: no article","sub":"I love dogs · Coffee is expensive · Music makes me happy","items":[["art3-",0,12]]},{"n":4,"t":"Places: Chile, the US, at home, go to bed","sub":"in Chile · in the United States · at work · the Andes","items":[["art4-",0,12]]},{"n":5,"t":"Real life mix","sub":"at work, traveling, talking about people","items":[["art5-",0,12]]},{"n":6,"adv":true,"t":"Advanced: what a…, the rich, a few vs few","sub":"What a day! · twice a week · the rich · a few friends","items":[["art6-",0,12]]}],"ART_TEST":[["artt-",0,24]],"COND_STAGES":[{"n":1,"t":"Zero: if you heat ice, it melts","sub":"facts and habits: if + present, present","items":[["cond1-",0,12]]},{"n":2,"t":"First: if it rains, I'll stay home","sub":"real future: if + present, will","items":[["cond2-",0,12]]},{"n":3,"t":"Second: if I had money, I would travel","sub":"imaginary now: if + past, would","items":[["cond3-",0,12]]},{"n":4,"t":"Third: if I had studied, I would have passed","sub":"imaginary past: if + had done, would have done","items":[["cond4-",0,12]]},{"n":5,"t":"Real life mix: which one?","sub":"always true · possible · imaginary now · imaginary past","items":[["cond5-",0,12]]},{"n":6,"adv":true,"t":"Advanced: unless, I wish, mixed conditionals","sub":"unless you study · I wish I had · If I had taken that job, I'd be…","items":[["cond6-",0,12]]}],"COND_TEST":[["condt-",0,24]],"PSPP_STAGES":[{"n":1,"t":"Finished or not finished?","sub":"yesterday, last year, in 2019 · ever, so far, in my life","items":[["pspp1-",0,12]]},{"n":2,"t":"Experience → details","sub":"Have you ever been…? → When did you go?","items":[["pspp2-",0,12]]},{"n":3,"t":"Today, this week, this year","sub":"still going on → present perfect · already over → past simple","items":[["pspp3-",0,12]]},{"n":4,"t":"News and results: just, already, yet","sub":"I've lost my keys! · I lost them at the party","items":[["pspp4-",0,12]]},{"n":5,"t":"The Spanish trap: hace, desde, ya","sub":"Vivo aquí hace 2 años → I've lived here for 2 years","items":[["pspp5-",0,12]]},{"n":6,"adv":true,"t":"Advanced: since I moved, been vs gone & more","sub":"since + past simple · the best I've ever… · been vs gone","items":[["pspp6-",0,12]]}],"PSPP_TEST":[["psppt-",0,20]],"WO_STAGES":[{"n":1,"t":"Subject + verb + object","sub":"I drink coffee · She plays football · Where do you live?","items":[["wo1-",0,13]]},{"n":2,"t":"Never drop the subject: it and there","sub":"It's raining · It's important · There's a café","items":[["wo2-",0,13]]},{"n":3,"t":"Object pronouns: me, him, her, us, them","sub":"I call her · I saw him · Help me!","items":[["wo3-",0,13]]},{"n":4,"t":"Where the pronoun goes: after the verb","sub":"I saw him (not I him saw) · Call me tomorrow","items":[["wo4-",0,13]]},{"n":5,"t":"Two objects: give her the book / give it to her","sub":"Send her an email · Give it to me · Explain it to me","items":[["wo5-",0,13]]},{"n":6,"t":"Real life mix","sub":"Everything together, like in a real conversation","items":[["wo6-",0,13]]},{"n":7,"adv":true,"t":"⭐ Advanced (bonus, B2–C1)","sub":"turn it off · I find it hard to… · Never have I…","items":[["wo7-",0,13]]}],"WO_TEST":[["wot-",0,24]],"TH_STAGES":[{"n":1,"t":"There is / there are","sub":"there's a park, there are two cafés","items":[["th1-",0,14]]},{"n":2,"t":"Negatives: there isn't / there aren't","sub":"there isn't any milk","items":[["th2-",0,14]]},{"n":3,"t":"Questions: Is there…? Are there…?","sub":"Is there a bank near here?","items":[["th3-",0,14]]},{"n":4,"t":"Past: there was / there were","sub":"there was a party, there were 20 people","items":[["th4-",0,14]]},{"n":5,"t":"Future: there will be","sub":"there will be a meeting, there won't be time","items":[["th5-",0,14]]},{"n":6,"t":"Mix it up","sub":"now, before and later","items":[["th6-",0,14]]},{"n":7,"t":"Tell the story","sub":"my neighborhood, 10 blanks","story":true,"stories":[{"title":"My neighborhood","items":[0,1,2,3,4,5,6,7,8,9]},{"title":"The party","items":[10,11,12,13,14,15,16,17,18,19]}],"items":[["th7-",0,20]]},{"n":8,"adv":true,"t":"Advanced: there seems to be, there's been…","sub":"there must be, there used to be, there's no point","items":[["th8-",0,12]]}],"TH_TEST":[["tht-",0,25]],"INT_STAGES":[{"n":1,"t":"Tell me about yourself","sub":"I've been working as… · I'm responsible for… · I'm currently…","items":[["int1-",0,12]]},{"n":2,"t":"Your experience and results","sub":"I led a team · We increased sales by 20% · I've finished three projects","items":[["int2-",0,12]]},{"n":3,"t":"Telling a work story","sub":"At the time… · While I was working… · As a result…","items":[["int3-",0,12]]},{"n":4,"t":"Strengths and weaknesses","sub":"I'm detail-oriented · I work well under pressure · I tend to…","items":[["int4-",0,12]]},{"n":5,"t":"\"What would you do if…?\"","sub":"If a client was angry, I would… · If I were you, I'd…","items":[["int5-",0,12]]},{"n":6,"t":"Goals and the future","sub":"I'd like to… · I'm hoping to… · I see myself…","items":[["int6-",0,12]]},{"n":7,"t":"Buying time and staying calm","sub":"That's a great question · Could you rephrase that? · Just to make sure…","items":[["int7-",0,12]]},{"n":8,"t":"Your questions for them","sub":"Could you tell me what a typical day looks like?","items":[["int8-",0,12]]}],"INT_TEST":[["intt-",0,24]],"PREP_STAGES":[{"n":1,"t":"Time: at, on, in","sub":"at 8, on Monday, in July","items":[["prep1-",0,14]]},{"n":2,"t":"Time with no preposition","sub":"next week, last night, this morning, two days ago","items":[["prep2-",0,12]]},{"n":3,"t":"Place: in, on, at","sub":"in the box, on the table, at work, in Santiago","items":[["prep3-",0,14]]},{"n":4,"t":"Movement: to, into, arrive in / at","sub":"go to work, get into the car, arrive in Chile, go home","items":[["prep4-",0,13]]},{"n":5,"t":"How long and by when: for, since, during, until, by","sub":"for five years, since 2020, during the meeting, until 6, by Friday","items":[["prep5-",0,13]]},{"n":6,"t":"After adjectives: good at, afraid of","sub":"good at, interested in, afraid of, married to","items":[["prep6-",0,14]]},{"n":7,"t":"After verbs: depend on, wait for","sub":"depend on, wait for, listen to, look for, belong to","items":[["prep7-",0,14]]},{"n":8,"t":"The Spanish traps","sub":"married to, depend on, enter the room, discuss the plan","items":[["prep8-",0,12]]},{"n":9,"t":"Real life mix","sub":"time, place, movement and the classic pairs together","items":[["prep9-",0,12]]},{"n":10,"adv":true,"t":"Advanced: at the end of the question, in time vs on time","sub":"Who are you talking to? · in time / on time · in the end / at the end","items":[["prep10-",0,13]]}],"PREP_TEST":[["prept-",0,24]],"CW_STAGES":[{"n":1,"t":"Make or do?","sub":"make a cake, do homework","items":[["cw1-",0,14]]},{"n":2,"t":"Say, tell, speak, talk","sub":"say something, tell someone, speak English, talk to a friend","items":[["cw2-",0,13]]},{"n":3,"t":"Borrow / lend · bring / take","sub":"Can I borrow your pen? · Can you lend me $10? · bring it here, take it there","items":[["cw3-",0,12]]},{"n":4,"t":"Remember or remind?","sub":"I remember your name · Remind me to call her","items":[["cw4-",0,10]]},{"n":5,"t":"Look, see, watch · hear, listen","sub":"look at, see, watch TV · hear a noise, listen to music","items":[["cw5-",0,12]]},{"n":6,"t":"Win, earn · lose, miss","sub":"win a game, earn money · lose your keys, miss the bus","items":[["cw6-",0,12]]},{"n":7,"t":"Real life mix","sub":"all the pairs together","items":[["cw7-",0,12]]},{"n":8,"adv":true,"t":"Advanced: the tricky extras","sub":"rob/steal · raise/rise · lie/lay · actually · assist/attend · sensible/sensitive","items":[["cw8-",0,12]]}],"CW_TEST":[["cwt-",0,20]],"VEX_STAGES":[{"n":1,"t":"Making plans","sub":"feel like, I'm in, sounds good, hang out, catch up…","items":[["vex1-",0,10]]},{"n":2,"t":"Reacting in a conversation","sub":"no big deal, makes sense, it depends, by the way, never mind…","items":[["vex2-",0,10]]},{"n":3,"t":"Friendly and polite","sub":"no worries, my bad, how's it going, take care, keep in touch…","items":[["vex3-",0,10]]},{"n":4,"t":"Real life mix","sub":"all the expressions together","items":[["vex4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: sound more natural","sub":"I'm up for it, not my cup of tea, I'll pass, it slipped my mind, it's on me…","items":[["vex5-",0,10]]}],"VEX_TEST":[["vext-",0,15]],"VPH_STAGES":[{"n":1,"t":"From morning to night","sub":"wake up, get up, turn on, put on, take off, go out…","items":[["vph1-",0,10]]},{"n":2,"t":"Solving everyday problems","sub":"look for, find out, give up, pick up, run out of, figure out…","items":[["vph2-",0,10]]},{"n":3,"t":"Where does it go? turn it on","sub":"turn it off, pick her up, try them on… but look for them","items":[["vph3-",0,10]]},{"n":4,"t":"Real life mix","sub":"all the phrasal verbs together","items":[["vph4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: B2 phrasal verbs","sub":"put off, get over, come up with, turn down, put up with…","items":[["vph5-",0,10]]}],"VPH_TEST":[["vpht-",0,15]],"VTR_STAGES":[{"n":1,"t":"Before the trip","sub":"book, round trip, one-way, luggage, carry-on, pack…","items":[["vtr1-",0,10]]},{"n":2,"t":"At the airport","sub":"check in, boarding pass, gate, layover, delayed, customs…","items":[["vtr2-",0,10]]},{"n":3,"t":"At the hotel and in town","sub":"check out, reservation, double room, sightseeing, souvenir…","items":[["vtr3-",0,10]]},{"n":4,"t":"Trip, travel or journey?","sub":"How was your trip? · I love to travel · arrive in / at · miss a flight","items":[["vtr4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: travel like a pro","sub":"jet lag, off the beaten track, budget, upgrade, refund, ripped off…","items":[["vtr5-",0,10]]}],"VTR_TEST":[["vtrt-",0,15]],"VWK_STAGES":[{"n":1,"t":"Everyday office words","sub":"deadline, feedback, schedule, task, coworker, salary…","items":[["vwk1-",0,10]]},{"n":2,"t":"Getting things done","sub":"follow up, reach out, set up a meeting, handle, running late, get back to…","items":[["vwk2-",0,10]]},{"n":3,"t":"Polite emails","sub":"I hope this email finds you well, please find attached, let me know…","items":[["vwk3-",0,10]]},{"n":4,"t":"Work or job?","sub":"I have a new job · a lot of work · apply for · hire, fire, quit · attend a meeting","items":[["vwk4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: office talk","sub":"touch base, on the same page, heads-up, workload, on track, ASAP…","items":[["vwk5-",0,10]]}],"VWK_TEST":[["vwkt-",0,15]],"VPR_STAGES":[{"n":1,"t":"fun or funny? bored or boring?","sub":"fun / funny · -ed (how you feel) / -ing (the thing)","items":[["vpr1-",0,10]]},{"n":2,"t":"Wait, hope or expect? Finish or end?","sub":"esperar = wait / hope / expect · terminar = finish / end","items":[["vpr2-",0,10]]},{"n":3,"t":"Grow, increase, raise, rise · bet or gamble","sub":"my daughter grows · prices increase · they raise prices · the sun rises · I bet…","items":[["vpr3-",0,10]]},{"n":4,"t":"Real life mix","sub":"all the pairs together","items":[["vpr4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: false friends","sub":"affect / effect · folder / carpet · library / bookstore · exit / success · degree / career","items":[["vpr5-",0,10]]}],"VPR_TEST":[["vprt-",0,15]],"VPT_STAGES":[{"n":1,"t":"Pets and their bodies","sub":"pet, puppy, kitten, fur, paw, tail, whiskers…","items":[["vpt1-",0,10]]},{"n":2,"t":"Taking care of a pet","sub":"feed, walk, leash, collar, vet, groomer, bowl, treats…","items":[["vpt2-",0,10]]},{"n":3,"t":"Sounds and actions","sub":"bark, purr, meow, wag, bite, scratch, fetch, lick…","items":[["vpt3-",0,10]]},{"n":4,"t":"Adopting and health","sub":"adopt, shelter, neuter, spay, vaccinate, stray, breed, mutt…","items":[["vpt4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: animal idioms","sub":"raining cats and dogs, let the cat out of the bag, the elephant in the room…","items":[["vpt5-",0,10]]}],"VPT_TEST":[["vptt-",0,15]],"VMT_STAGES":[{"n":1,"t":"Running a meeting","sub":"agenda, let's get started, jump in, go ahead, move on, off topic…","items":[["vmt1-",0,10]]},{"n":2,"t":"Online meetings","sub":"on mute, share your screen, you're breaking up, breakout rooms, frozen…","items":[["vmt2-",0,10]]},{"n":3,"t":"Giving your opinion politely","sub":"in my opinion, I agree, I see your point, sorry to interrupt, what do you mean…","items":[["vmt3-",0,10]]},{"n":4,"t":"Wrapping up","sub":"sum up, action items, Q&A, hand over to, wrap up, next steps…","items":[["vmt4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: meeting diplomacy","sub":"I take your point, can I come in here?, let's park that, circle back…","items":[["vmt5-",0,10]]}],"VMT_TEST":[["vmtt-",0,15]],"VHL_STAGES":[{"n":1,"t":"At the doctor's","sub":"make an appointment, see a doctor, check-up, waiting room, sick leave…","items":[["vhl1-",0,10]]},{"n":2,"t":"How do you feel? Symptoms","sub":"headache, sore throat, fever, cough, dizzy, I feel sick…","items":[["vhl2-",0,10]]},{"n":3,"t":"Medicine and the pharmacy","sub":"take (not drink), pills, syrup, prescription, side effects, twice a day…","items":[["vhl3-",0,10]]},{"n":4,"t":"Tests and the hospital","sub":"ultrasound, blood test, X-ray, emergency room, stitches, surgery…","items":[["vhl4-",0,10]]},{"n":5,"adv":true,"t":"Advanced: talking about your health","sub":"under the weather, on the mend, get over, run down, sprain, flare-up…","items":[["vhl5-",0,10]]}],"VHL_TEST":[["vhlt-",0,15]],"PRC_STAGES":[{"n":1,"t":"am / is / are + -ing","sub":"I'm working · she's cooking · they're talking","items":[["prc1-",0,12]]},{"n":2,"t":"Spelling: -ing","sub":"making · running · studying · lying","items":[["prc2-",0,12]]},{"n":3,"t":"Negatives and questions","sub":"I'm not working · Are you coming? · What is she doing?","items":[["prc3-",0,12]]},{"n":4,"t":"Now or usually?","sub":"I usually walk, but today I'm taking the bus","items":[["prc4-",0,12]]},{"n":5,"t":"These days: temporary and changing","sub":"I'm living with my parents for now · Prices are going up","items":[["prc5-",0,12]]},{"n":6,"t":"Verbs that don't like -ing","sub":"I know · I want · I like · It costs","items":[["prc6-",0,12]]},{"n":7,"t":"Real life mix","sub":"messages, calls, work and home","items":[["prc7-",0,12]]},{"n":8,"adv":true,"t":"Advanced: always, being and having","sub":"She's always losing her keys · He's being rude · I'm having lunch","items":[["prc8-",0,10]]}],"PRC_TEST":[["prct-",0,12]],"MOD_STAGES":[{"n":1,"t":"can / can't","sub":"I can swim · Can I sit here? · You can't park here","items":[["mod1-",0,10]]},{"n":2,"t":"have to / don't have to","sub":"I have to work · She has to wake up early · You don't have to pay","items":[["mod2-",0,10]]},{"n":3,"t":"must / mustn't","sub":"You must wear a seatbelt · You mustn't smoke here","items":[["mod3-",0,10]]},{"n":4,"t":"should / shouldn't","sub":"You should rest · You shouldn't eat so late","items":[["mod4-",0,10]]},{"n":5,"t":"might, may, could: maybe","sub":"It might rain · I may be late · It could be true","items":[["mod5-",0,10]]},{"n":6,"t":"Polite requests and offers","sub":"Could you…? · Can I…? · Would you like…? · Shall I…?","items":[["mod6-",0,10]]},{"n":7,"t":"Real life mix","sub":"at work, traveling, with friends","items":[["mod7-",0,10]]},{"n":8,"adv":true,"t":"Advanced: must be, can't be, should have","sub":"She must be tired · That can't be true · You should have told me","items":[["mod8-",0,10]]}],"MOD_TEST":[["modt-",0,10]],"CMP_STAGES":[{"n":1,"t":"-er or more?","sub":"taller · cheaper · more expensive · more interesting","items":[["cmp1-",0,10]]},{"n":2,"t":"Spelling and the irregular ones","sub":"bigger · happier · better · worse · further","items":[["cmp2-",0,10]]},{"n":3,"t":"than, as … as, not as … as","sub":"taller than me · as tall as you · not as expensive as","items":[["cmp3-",0,10]]},{"n":4,"t":"Superlatives: the biggest, the most…","sub":"the tallest · the most expensive · the best","items":[["cmp4-",0,10]]},{"n":5,"t":"How much bigger?","sub":"much bigger · a bit cheaper · one of the best · in / of","items":[["cmp5-",0,10]]},{"n":6,"t":"Real life mix","sub":"shopping, travel, talking about people","items":[["cmp6-",0,10]]},{"n":7,"adv":true,"t":"Advanced: the more…, the better · bigger and bigger","sub":"The more you practice, the better you get · It's getting colder and colder","items":[["cmp7-",0,10]]}],"CMP_TEST":[["cmpt-",0,10]],"QTY_STAGES":[{"n":1,"t":"Can you count it?","sub":"an apple, two apples · water, money, advice","items":[["qty1-",0,10]]},{"n":2,"t":"some or any?","sub":"I have some · Do you have any? · I don't have any","items":[["qty2-",0,10]]},{"n":3,"t":"much, many, a lot of","sub":"many people · much time · a lot of everything","items":[["qty3-",0,10]]},{"n":4,"t":"How much? How many?","sub":"How many people? · How much money? · How much is it?","items":[["qty4-",0,10]]},{"n":5,"t":"a few, a little","sub":"a few friends · a little time","items":[["qty5-",0,10]]},{"n":6,"t":"too much, too many, enough","sub":"too much sugar · too many people · enough chairs · old enough","items":[["qty6-",0,10]]},{"n":7,"t":"Real life mix","sub":"shopping, cooking, at work","items":[["qty7-",0,10]]},{"n":8,"adv":true,"t":"Advanced: few vs a few, plenty, none","sub":"a few vs few · plenty of · none · hardly any","items":[["qty8-",0,10]]}],"QTY_TEST":[["qtyt-",0,10]],"PF_STAGES":[{"n":1,"t":"had + participle","sub":"I had eaten · she'd left · they had already gone","items":[["pf1-",0,10]]},{"n":2,"t":"Which happened first?","sub":"When I arrived, the class had started · When I arrived, the class started","items":[["pf2-",0,10]]},{"n":3,"t":"Negatives and questions","sub":"I hadn't seen it · Had you been there before?","items":[["pf3-",0,10]]},{"n":4,"t":"already, just, by the time","sub":"had already left · had just arrived · by the time I got there","items":[["pf4-",0,10]]},{"n":5,"t":"Telling a story","sub":"I was walking… · suddenly I saw… · I had forgotten…","items":[["pf5-",0,10]]},{"n":6,"t":"Real life mix","sub":"at work, trips, stories with friends","items":[["pf6-",0,10]]},{"n":7,"adv":true,"t":"Advanced: it was the first time, I wish I had…","sub":"It was the first time I'd flown · I wish I had known · She said she had…","items":[["pf7-",0,10]]}],"PF_TEST":[["pft-",0,10]],"PAS_STAGES":[{"n":1,"t":"is / are + participle","sub":"English is spoken here · The rooms are cleaned every day","items":[["pas1-",0,10]]},{"n":2,"t":"was / were + participle","sub":"It was built in 1990 · We were told to wait","items":[["pas2-",0,10]]},{"n":3,"t":"Active or passive?","sub":"Someone stole my bike → My bike was stolen","items":[["pas3-",0,10]]},{"n":4,"t":"by, negatives and questions","sub":"It was painted by Frida · It wasn't finished · Was it made by hand?","items":[["pas4-",0,10]]},{"n":5,"t":"Other tenses: has been, will be, can be","sub":"It has been sold · It will be fixed · It can be done","items":[["pas5-",0,10]]},{"n":6,"t":"Real life mix","sub":"at work, the news, how things are made","items":[["pas6-",0,10]]},{"n":7,"adv":true,"t":"Advanced: It is said that…, have it done","sub":"It is said that… · I had my hair cut · He's believed to be…","items":[["pas7-",0,10]]}],"PAS_TEST":[["past-",0,10]],"REL_STAGES":[{"n":1,"t":"who and which","sub":"the woman who lives next door · the bus which goes downtown","items":[["rel1-",0,10]]},{"n":2,"t":"that","sub":"the movie that we saw · the people that work here","items":[["rel2-",0,10]]},{"n":3,"t":"where, when, whose","sub":"the café where we met · the day when · the girl whose dad is…","items":[["rel3-",0,10]]},{"n":4,"t":"Extra information: commas","sub":"My brother, who lives in Spain, … · Santiago, which is the capital, …","items":[["rel4-",0,10]]},{"n":5,"t":"Prepositions at the end","sub":"the person I talked to · the house I grew up in","items":[["rel5-",0,10]]},{"n":6,"t":"Real life mix","sub":"describing people, places, things at work","items":[["rel6-",0,10]]},{"n":7,"adv":true,"t":"Advanced: whom, what, all of which","sub":"to whom it may concern · what I need is… · most of whom","items":[["rel7-",0,10]]}],"REL_TEST":[["relt-",0,10]],"REP_STAGES":[{"n":1,"t":"say and tell","sub":"She said (that)… · She told me (that)…","items":[["rep1-",0,10]]},{"n":2,"t":"Present → past","sub":"“I'm tired” → She said she was tired","items":[["rep2-",0,10]]},{"n":3,"t":"will, can, past → one step back","sub":"will → would · can → could · went → had gone","items":[["rep3-",0,10]]},{"n":4,"t":"Reported questions","sub":"She asked where I lived · He asked if I was OK","items":[["rep4-",0,10]]},{"n":5,"t":"Asking and telling people to do things","sub":"She told me to wait · He asked me not to call","items":[["rep5-",0,10]]},{"n":6,"t":"Real life mix","sub":"tomorrow → the next day · here → there · messages from work","items":[["rep6-",0,10]]},{"n":7,"adv":true,"t":"Advanced: suggest, promise, apologize…","sub":"She suggested going · He promised to call · I apologized for being late","items":[["rep7-",0,10]]}],"REP_TEST":[["rept-",0,10]]};
{ const un=l=>{ const o=[]; l.forEach(x=>{ if(Array.isArray(x)) for(let i=0;i<x[2];i++) o.push({id:x[0]+(x[1]+i)}); else o.push({id:x}); }); return o; };
  Object.keys(BANK_SK).forEach(n=>{ if(/_TEST$/.test(n)){ BANK_SK[n]=un(BANK_SK[n]); return; }
    BANK_SK[n].forEach(st=>{ st.items=un(st.items); if(st.stories) st.stories.forEach(x=>{ x.items=x.items.map(i=>st.items[i]); }); }); }); }
const {PS_STAGES,PS_TEST,PP_STAGES,PP_TEST,ED_STAGES,ED_TEST,PRS_STAGES,PRS_TEST,ING_STAGES,ING_TEST,COU_STAGES,COU_TEST,IQ_STAGES,IQ_TEST,FUT_STAGES,FUT_TEST,PCC_STAGES,PCC_TEST,GET_STAGES,GET_TEST,SA_STAGES,SA_TEST,ART_STAGES,ART_TEST,COND_STAGES,COND_TEST,PSPP_STAGES,PSPP_TEST,WO_STAGES,WO_TEST,TH_STAGES,TH_TEST,INT_STAGES,INT_TEST,PREP_STAGES,PREP_TEST,CW_STAGES,CW_TEST,VEX_STAGES,VEX_TEST,VPH_STAGES,VPH_TEST,VTR_STAGES,VTR_TEST,VWK_STAGES,VWK_TEST,VPR_STAGES,VPR_TEST,VPT_STAGES,VPT_TEST,VMT_STAGES,VMT_TEST,VHL_STAGES,VHL_TEST,PRC_STAGES,PRC_TEST,MOD_STAGES,MOD_TEST,CMP_STAGES,CMP_TEST,QTY_STAGES,QTY_TEST,PF_STAGES,PF_TEST,PAS_STAGES,PAS_TEST,REL_STAGES,REL_TEST,REP_STAGES,REP_TEST}=BANK_SK;
const csBanks=window.__csBanks=()=>window.__lz("banks").then(full=>{ if(csBanks.ok) return;
  Object.keys(BANK_SK).forEach(n=>{ const a=BANK_SK[n], b=full[n];
    if(/_TEST$/.test(n)) a.forEach((q,i)=>Object.assign(q,b[i]));
    else a.forEach((st,i)=>{ st.items.forEach((q,j)=>Object.assign(q,b[i].items[j])); st.why=b[i].why; st.es=b[i].es; }); });
  csBanks.ok=true; });
/* ---------- Practice home page, grammar modules, My mistakes, weekly goal ---------- */
(function(){
  const view=document.getElementById("v-quiz"), hub=document.getElementById("prHub"); if(!view||!hub) return;
  const panels=[...view.querySelectorAll(".pr-panel")];
  const $=id=>document.getElementById(id);
  const beg=()=>typeof csBeginner==="function"&&csBeginner();
  const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const MODS={
    ps:{id:"ps",name:"Past simple",lname:"past simple",stages:PS_STAGES,test:PS_TEST,toy:"⏳ Magic hourglass",toyName:"Magic hourglass",ico:"⏪"},
    pp:{id:"pp",name:"Present perfect",lname:"present perfect",stages:PP_STAGES,test:PP_TEST,toy:"🌍 Little globe",toyName:"Little globe",ico:"🌍"},
    prs:{id:"prs",name:"Present simple",lname:"present simple",stages:PRS_STAGES,test:PRS_TEST,toy:"☕ Coffee mug",toyName:"Coffee mug",ico:"☀️"},
    ing:{id:"ing",name:"Verb + -ing",lname:"verb + -ing",stages:ING_STAGES,test:ING_TEST,toy:"🛹 Skateboard",toyName:"Skateboard",ico:"🏃"},
    th:{id:"th",name:"There is / there are",lname:"“there is / there are”",the:"",stages:TH_STAGES,test:TH_TEST,toy:"🏠 Little house",toyName:"Little house",ico:"🏠"},
    cou:{id:"cou",name:"Could vs was able to",lname:"“could vs was able to”",the:"",stages:COU_STAGES,test:COU_TEST,toy:"🔑 Golden key",toyName:"Golden key",ico:"💪"},
    iq:{id:"iq",name:"Indirect questions",lname:"indirect questions",the:"",stages:IQ_STAGES,test:IQ_TEST,toy:"🧭 Compass",toyName:"Compass",ico:"❓"},
    fut:{id:"fut",name:"Talking about the future",lname:"future",the:"the ",stages:FUT_STAGES,test:FUT_TEST,toy:"🔮 Crystal ball",toyName:"Crystal ball",ico:"🔮"},
    pcc:{id:"pcc",name:"Past continuous vs present perfect continuous",lname:"past continuous vs present perfect continuous",the:"",stages:PCC_STAGES,test:PCC_TEST,toy:"☂️ Umbrella",toyName:"Umbrella",ico:"🌧️"},
    get:{id:"get",name:"The verb get",lname:"the verb “get”",the:"",stages:GET_STAGES,test:GET_TEST,toy:"🎈 Balloon",toyName:"Balloon",ico:"🎁"},
    wo:{id:"wo",name:"Word order and object pronouns",lname:"word order and object pronouns",the:"",stages:WO_STAGES,test:WO_TEST,toy:"🧱 Building blocks",toyName:"Building blocks",ico:"🧱"},
    sa:{id:"sa",name:"Short answers",lname:"short answers",the:"",stages:SA_STAGES,test:SA_TEST,toy:"🪀 Yo-yo",toyName:"Yo-yo",ico:"🙋"},
    art:{id:"art",name:"Articles: a, an, the",lname:"articles",the:"",stages:ART_STAGES,test:ART_TEST,toy:"🧸 Teddy bear",toyName:"Teddy bear",ico:"🅰️"},
    cond:{id:"cond",name:"Conditionals",lname:"conditionals",the:"",stages:COND_STAGES,test:COND_TEST,toy:"🪄 Magic wand",toyName:"Magic wand",ico:"🔀"},
    pspp:{id:"pspp",name:"Past simple vs present perfect",lname:"past simple vs present perfect",the:"",stages:PSPP_STAGES,test:PSPP_TEST,toy:"📔 Photo album",toyName:"Photo album",ico:"🔁"},
    prc:{id:"prc",name:"Present continuous",lname:"present continuous",the:"the ",stages:PRC_STAGES,test:PRC_TEST,toy:"🛼 Roller skates",toyName:"Roller skates",ico:"🎬"},
    mod:{id:"mod",name:"Modal verbs",lname:"modal verbs",the:"",stages:MOD_STAGES,test:MOD_TEST,toy:"🚦 Traffic light",toyName:"Traffic light",ico:"🚦"},
    cmp:{id:"cmp",name:"Comparatives and superlatives",lname:"comparatives and superlatives",the:"",stages:CMP_STAGES,test:CMP_TEST,toy:"📏 Ruler",toyName:"Ruler",ico:"📏"},
    qty:{id:"qty",name:"Some, any, much, many",lname:"some, any, much, many",the:"",stages:QTY_STAGES,test:QTY_TEST,toy:"🫙 Cookie jar",toyName:"Cookie jar",ico:"🫙"},
    pf:{id:"pf",name:"Past perfect and telling stories",lname:"past perfect and telling stories",the:"",stages:PF_STAGES,test:PF_TEST,toy:"📜 Old scroll",toyName:"Old scroll",ico:"📜"},
    pas:{id:"pas",name:"The passive",lname:"the passive",the:"",stages:PAS_STAGES,test:PAS_TEST,toy:"🔨 Little hammer",toyName:"Little hammer",ico:"🏗️"},
    rel:{id:"rel",name:"Relative clauses",lname:"relative clauses",the:"",stages:REL_STAGES,test:REL_TEST,toy:"🧶 Ball of yarn",toyName:"Ball of yarn",ico:"🔗"},
    rep:{id:"rep",name:"Reported speech",lname:"reported speech",the:"",stages:REP_STAGES,test:REP_TEST,toy:"☎️ Old telephone",toyName:"Old telephone",ico:"💬"},
    prep:{id:"prep",name:"Prepositions",lname:"prepositions",the:"",stages:PREP_STAGES,test:PREP_TEST,toy:"🧳 Travel suitcase",toyName:"Travel suitcase",ico:"📍"},
    cw:{id:"cw",name:"Confused words",lname:"confused words",the:"",stages:CW_STAGES,test:CW_TEST,toy:"🪞 Hand mirror",toyName:"Hand mirror",ico:"⚖️",vp:true},
    /* word packs as stage modules (Noa, Dec 21 2026); their tiles sit with Confused words in Practice → Word packs */
    vex:{id:"vex",name:"Everyday expressions",lname:"everyday expressions",the:"",stages:VEX_STAGES,test:VEX_TEST,toy:"🗨️ Speech bubble",toyName:"Speech bubble",ico:"💬",vp:true},
    vph:{id:"vph",name:"Everyday phrasal verbs",lname:"everyday phrasal verbs",the:"",stages:VPH_STAGES,test:VPH_TEST,toy:"🧲 Magnet",toyName:"Magnet",ico:"🏃",vp:true},
    vtr:{id:"vtr",name:"Travel",lname:"travel English",the:"",stages:VTR_STAGES,test:VTR_TEST,toy:"🎒 Backpack",toyName:"Backpack",ico:"✈️",vp:true},
    vwk:{id:"vwk",name:"English at work",lname:"English at work",the:"",stages:VWK_STAGES,test:VWK_TEST,toy:"💼 Briefcase",toyName:"Briefcase",ico:"💼",vp:true},
    vpr:{id:"vpr",name:"More word pairs",lname:"more word pairs",the:"",stages:VPR_STAGES,test:VPR_TEST,toy:"🧦 Pair of socks",toyName:"Pair of socks",ico:"🔀",vp:true},
    vpt:{id:"vpt",name:"Pets and animals",lname:"pets and animals",the:"",stages:VPT_STAGES,test:VPT_TEST,toy:"🦴 Dog bone",toyName:"Dog bone",ico:"🐶",vp:true},
    vmt:{id:"vmt",name:"Meetings and workshops",lname:"meeting English",the:"",stages:VMT_STAGES,test:VMT_TEST,toy:"📋 Clipboard",toyName:"Clipboard",ico:"📋",vp:true},
    vhl:{id:"vhl",name:"Health and medical words",lname:"health English",the:"",stages:VHL_STAGES,test:VHL_TEST,toy:"🩹 First-aid kit",toyName:"First-aid kit",ico:"🩺",vp:true},
    ed:{id:"ed",name:"-ed endings",lname:"-ed endings",stages:ED_STAGES,test:ED_TEST,toy:"🔔 Little bell",toyName:"Little bell",ico:"🔊"},
    /* English for Specific Purposes (Nov 21 2026): same stages engine, no buddy toy, lives in its own Practice section */
    int:{id:"int",name:"Job interviews",lname:"job interview English",the:"",stages:INT_STAGES,test:INT_TEST,esp:true,noToy:true,ico:"👔"}
  };
  let M="ps"; const MD=()=>MODS[M];
  /* grammar totals and buddy toys only count the grammar / pronunciation modules */
  window.__csModInfo=()=>Object.values(MODS).filter(md=>!md.noToy).map(md=>[md.id,md.stages.filter(st=>!st.adv).length]);
  window.__csModAdv=()=>{ const o={}; Object.values(MODS).filter(md=>!md.noToy).forEach(md=>{ const a=md.stages.find(st=>st.adv); if(a) o[md.id]=a.n; }); return o; };
  const ITEM={}; Object.values(MODS).forEach(md=>md.stages.forEach(st=>st.items.forEach(q=>{ q.mod=md.id; ITEM[q.id]=q; }))); VOC_SETS.forEach(v=>v.qs.forEach(q=>ITEM[q.id]=q));
  const VSET={}; VOC_SETS.forEach(v=>VSET[v.id]=v);
  const vprog=()=>{ const v=LS.get("ncs-vocab",{}); return v&&typeof v==="object"?v:{}; };
  let GOAL=(()=>{ const g=+LS.get("ncs-wkgoal",3); return [3,5,8].includes(g)?g:3; })(); const PASS=7, TOPASS=15;
  const GOALS={3:{k:"Easy",r:5},5:{k:"Steady",r:8},8:{k:"Strong",r:12}};

  /* ---- saved progress ---- */
  const mods=()=>{ const m=LS.get("ncs-mods",{}); return m&&typeof m==="object"?m:{}; };
  const ps=(id)=>{ const m=mods(); const p=m[id||M]||{}; p.b=p.b||{}; p.s=p.s||{}; p.r=p.r|0; return p; };
  const rec=()=>{ const r=LS.get("ncs-modrec",{}); return r&&typeof r==="object"?r:{}; };
  const hist=(p,e)=>{ e.t=Date.now(); p.h=Array.isArray(p.h)?p.h:[]; p.h.unshift(e); p.h=p.h.slice(0,20); };
  const relD=t=>{ const d=new Date(t); if(isNaN(d)) return ""; const a=new Date(); a.setHours(0,0,0,0); const b=new Date(d); b.setHours(0,0,0,0); const n=Math.round((a-b)/864e5); return n<=0?"today":n===1?"yesterday":n<7?n+" days ago":"on "+d.toLocaleDateString("en-US",{month:"short",day:"numeric"}); };
  const todT=s=>{ const m=String(s||"").match(/^(\d+)-(\d+)-(\d+)$/); return m?new Date(+m[1],+m[2]-1,+m[3],12).getTime():0; };
  const triedTxt=(p,n,best)=>{ const tr=(p.tr||{})[n]|0, ls=(p.ls||{})[n]; return "best "+best+"/10"+(tr>1?" · "+tr+" tries":"")+(ls&&ls.t?" · last "+relD(ls.t)+(ls.sc!==best?" ("+ls.sc+"/10)":""):""); };
  const stBtn=(p,n,best,open)=>{ if(!open) return ""; const pz=p.pause&&p.pause.n===n?p.pause:null;
    if(pz) return '<small class="ps-pz">⏸ '+pz.i+'/'+pz.ids.length+' done</small><button class="pill-btn pill-green" type="button" data-pscont="'+n+'">Continue</button><button class="ps-over" type="button" data-psstart="'+n+'">Start over</button>';
    return '<button class="pill-btn'+(best==null||best<PASS?" pill-green":"")+'" type="button" data-psstart="'+n+'">'+(best==null?"Start":best<PASS?"Try again":"Practice")+'</button>'; };
  const lastTest=p=>{ if(p.lt&&p.lt.t) return "Last try: <b>"+p.lt.sc+"/15</b> "+relD(p.lt.t)+(p.lt.at?" (stopped after "+p.lt.at+" questions)":p.lt.sc<TOPASS?" · "+(TOPASS-p.lt.sc)+" more to pass":""); const t=todT(p.tod); return t?"Last try: "+relD(t)+" (no score saved for that one)":""; };
  const histHTML=(p,md)=>{ const h=Array.isArray(p.h)?p.h:[]; if(!h.length) return "";
    const nm=n=>{ const st=md.stages.find(x=>x.n===n); return st?(st.adv?"⭐ Advanced":"Stage "+n):"Stage "+n; };
    return '<details class="ps-hist"><summary>📜 Your tries ('+h.length+')</summary><ul>'+h.map(e=>'<li><span class="ps-hd">'+new Date(e.t).toLocaleDateString("en-US",{month:"short",day:"numeric"})+' · '+new Date(e.t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})+'</span><span>'+
      (e.k==="to"?"🎓 Test out: <b>"+e.sc+"/15</b>"+(e.at?" (stopped after "+e.at+" questions)":e.sc>=TOPASS?" · passed 🎉":""):e.k==="stop"?"⏸ "+nm(e.n)+": stopped after "+e.at+" questions ("+e.sc+" right)":nm(e.n)+": <b>"+e.sc+"/10</b> "+stars(starsFor(e.sc)))+'</span></li>').join("")+'</ul></details>'; };
  const starsFor=sc=>sc>=10?3:sc>=9?2:sc>=PASS?1:0;
  const testedOut=(id)=>{ const p=ps(id); return !!(p.to&&p.to.sc>=TOPASS); };
  const today=()=>{ const d=new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
  const unlocked=n=>{ const p=ps(); return n===1||testedOut()||(p.b[n-1]|0)>=PASS||rec()[M]===n; };
  const core=(id)=>MODS[id||M].stages.filter(st=>!st.adv);
  const totalStars=(id)=>{ const p=ps(id); return core(id).reduce((t,st)=>t+(p.s[st.n]|0),0); };
  const allDone=(id)=>{ const p=ps(id); return testedOut(id)||core(id).every(st=>(p.b[st.n]|0)>=PASS); };
  const mis=()=>{ const m=LS.get("ncs-mymis",{}); return m&&typeof m==="object"?m:{}; };
  const misList=()=>{ const m=mis(); return Object.keys(m).filter(id=>ITEM[id]).sort((a,b)=>(m[b].n-m[a].n)||(m[b].t-m[a].t)); };
  function noteAnswer(id,ok){
    const m=mis();
    if(ok){ if(m[id]){ m[id].ok=(m[id].ok|0)+1; if(m[id].ok>=2) delete m[id]; } else return; }
    else { m[id]=m[id]||{n:0,ok:0,t:0}; m[id].n++; m[id].ok=0; m[id].t=Date.now(); }
    LS.set("ncs-mymis",m);
  }
  const weekKey=()=>{ const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-((d.getDay()+6)%7)); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
  const week=()=>{ const w=LS.get("ncs-wk",null); return w&&w.w===weekKey()?w:{w:weekKey(),n:0,got:false}; };
  const prevWeekKey=()=>{ const d=new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate()-((d.getDay()+6)%7)-7); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); };
  const streak=()=>{ const s=LS.get("ncs-wkstreak",null)||{last:"",n:0,best:0}; if(s.last!==weekKey()&&s.last!==prevWeekKey()) s.n=0; return s; };
  function award(w){
    w.got=true; LS.set("ncs-wk",w);
    const s=LS.get("ncs-wkstreak",null)||{last:"",n:0,best:0}; if(s.last!==weekKey()){ s.n=s.last===prevWeekKey()?(s.n|0)+1:1; s.last=weekKey(); } const was=s.best|0; s.best=Math.max(was,s.n); LS.set("ncs-wkstreak",s);
    const r=(GOALS[GOAL]||GOALS[3]).r;
    document.dispatchEvent(new CustomEvent("cs-weekgoal",{detail:{t:r,f:r,streak:s.n,campfire:was<4&&s.best>=4}}));
    setTimeout(()=>toast(was<4&&s.best>=4?"🔥 4 weeks in a row! Your buddy got a campfire.":"🎯 Weekly goal done! Your buddy got +"+r+" 🍪 and +"+r+" friendship."+(s.n>1?" 🔥 "+s.n+" weeks in a row.":"")),1200);
  }
  function bumpWeek(){
    const w=week(); w.n++; LS.set("ncs-wk",w);
    if(w.n>=GOAL&&!w.got) award(w);
    renderHub();
  }
  window.__prBumpWeek=bumpWeek;
  window.__prGoalSet=n=>{ if(![3,5,8].includes(n)) return; GOAL=n; LS.set("ncs-wkgoal",n); const w=week(); if(w.n>=GOAL&&!w.got) award(w); renderHub(); };
  /* more things count: practising out loud (every 5 phrases you say right) and reading a "Learn it first" lesson (once per module a week) */
  document.addEventListener("cs-said",()=>{ const w=week(); w.say=(w.say|0)+1; LS.set("ncs-wk",w); if(w.say%5===0) bumpWeek(); });
  let lesT=null;
  document.addEventListener("toggle",e=>{ const d=e.target; if(!d||!d.matches||!d.matches(".ps-lesson")) return; clearTimeout(lesT); if(!d.open) return;
    lesT=setTimeout(()=>{ if(!d.open||!d.isConnected||document.hidden) return; const w=week(), id=d.dataset.plid; w.les=w.les||[]; if(w.les.includes(id)) return; w.les.push(id); LS.set("ncs-wk",w); bumpWeek(); toast("📖 Lesson read: it counts for your weekly goal"); },40000); },true);
  document.addEventListener("cs-fcround",e=>{ if(!(e.detail&&e.detail.n<5)) bumpWeek(); }); document.addEventListener("cs-irrround",bumpWeek);

  document.addEventListener("click",e=>{ const b=e.target.closest("[data-goalfold]"); if(!b) return; const g=$("prGoal"), body=$("prGoalBody"); if(!g||!body) return;
    const fold=!body.hidden; body.hidden=fold; g.classList.toggle("pr-folded",fold); b.setAttribute("aria-expanded",String(!fold)); const ch=b.querySelector(".pr-gchev"); if(ch) ch.textContent=fold?"▸":"▾";
    try{ localStorage.setItem("ncs-goal-open",fold?"0":"1"); }catch(er){} });
  /* ---- home page ---- */
  function renderHub(){
    const w=week(), g=$("prGoal");
    const sk=streak(), rw=(GOALS[GOAL]||GOALS[3]).r;
    /* Dec 16 2026 (Noa): one line ("This week: 0/3 rounds ▸") that opens on tap; closed by default, opening is remembered (ncs-goal-open) */
    const fold=(()=>{ try{ return localStorage.getItem("ncs-goal-open")!=="1"; }catch(e){ return true; } })();
    if(g) g.classList.toggle("pr-folded",fold);
    if(g) g.innerHTML='<button type="button" class="pr-goal-top pr-gfold" data-goalfold aria-expanded="'+(!fold)+'" aria-controls="prGoalBody"><b>🎯 This week: '+Math.min(w.n,GOAL)+'/'+GOAL+' rounds</b><span>'+(w.got?'Done 🎉':'')+'<i class="pr-gchev" aria-hidden="true">'+(fold?"▸":"▾")+'</i></span></button><div id="prGoalBody"'+(fold?' hidden':'')+'>'+
      '<div class="pr-dots" aria-hidden="true">'+Array.from({length:GOAL},(_,i)=>'<i class="'+(i<w.n?"on":"")+'"></i>').join("")+'</div>'+
      '<p>'+(w.got?"Done for this week! 🎉 Your buddy got its reward. Keep going if you want, a new goal starts on Monday.":"Finish "+GOAL+" rounds this week: grammar, flashcards, word packs, pronunciation, job interview practice, reading a lesson or saying phrases out loud. Your buddy gets <b>+"+rw+" 🍪</b> and <b>+"+rw+" friendship</b>.")+'</p>'+
      '<div class="pr-gsize" role="group" aria-label="Goal size"><span class="muted">Goal:</span>'+[3,5,8].map(n=>'<button type="button" class="pr-gs" data-wkgoal="'+n+'" aria-pressed="'+(GOAL===n)+'">'+GOALS[n].k+' · '+n+'</button>').join("")+'</div>'+
      '<p class="pr-streak">'+(sk.n>=1?"🔥 <b>"+sk.n+(sk.n===1?" week":" weeks")+"</b> in a row. ":"")+((sk.best|0)>=4?"Your buddy has the 🔥 campfire.":"Do your goal 4 weeks in a row to unlock a 🔥 <b>campfire</b> for your buddy.")+'</p>'+
      '<p class="esb">Meta semanal: termina '+GOAL+' rondas esta semana. Elige el tamaño de tu meta: más rondas, más premio.</p></div>';
    view.querySelectorAll("[data-modtile]").forEach(ts=>{ const id=ts.dataset.modtile, md=MODS[id], t=totalStars(id), r=rec()[id], tot=md.stages.filter(st=>!st.adv).length*3; const pp=ps(id); ts.querySelector(".pr-sub").innerHTML=(testedOut(id)?"🎓 ":"")+t+" / "+tot+" ★"+(!t&&(pp.r||pp.tod||pp.pause)?" · started":"")+((pp.last||todT(pp.tod))?' · <span class="pr-when">practiced '+relD(pp.last||todT(pp.tod))+'</span>':"")+(r?'<span class="pr-rec pr-recl">⭐ Noa recommends '+(r==="all"?"this module":"stage "+r)+'</span>':""); ts.querySelector(".pr-bar i").style.width=Math.round(t/tot*100)+"%"; });
    /* Nov 24 2026: everything Noa recommended, in one place at the top of Practice (Belén couldn't find hers inside the Verb tenses folder) */
    const rb=$("prRecs"); if(rb){ const R=rec(), ids=Object.keys(R).filter(id=>MODS[id]);
      rb.hidden=!ids.length;
      if(ids.length) rb.innerHTML='<div class="pr-recs-top"><b>⭐ Noa recommends for you</b><span class="muted">'+ids.length+(ids.length===1?" module":" modules")+'</span></div><ul class="pr-recs-l">'+ids.map(id=>{ const md=MODS[id], r=R[id], t=totalStars(id), tot=md.stages.filter(st=>!st.adv).length*3, st=r!=="all"?md.stages.find(x=>String(x.n)===String(r)):null, sg=st?(ps(id).s||{})[st.n]|0:0;
        return '<li><a class="pr-recs-a" href="'+esc(hashFor(id))+'"><span class="pr-recs-n"><b>'+esc(md.name)+'</b><small>'+(st?"Stage "+st.n+" · "+esc(st.t)+" · "+(sg?"★".repeat(sg)+" done":"not started"):t+" / "+tot+" ★ · whole module")+'</small></span><span class="pr-recs-go">Open →</span></a></li>'; }).join("")+'</ul>'; }
    const sc=$("prShortCount"); if(sc){ sc.textContent=Math.min(w.n,GOAL)+"/"+GOAL; sc.parentElement.classList.toggle("done",!!w.got); }
    const tm=$("prMisTile"); if(tm){ const n=misList().length; tm.querySelector(".pr-sub").textContent=n?n+(n===1?" question to review":" questions to review"):"Nothing to review yet"; }
  }
  let cur=null;
  function setMod(id){ if(!MODS[id]) return; M=id; const h=$("psTitle"); if(h) h.innerHTML="<em>"+esc(MODS[id].name)+"</em>"; try{ sessionStorage.setItem("cs-mod",id); }catch(e){} }
  try{ const sm=sessionStorage.getItem("cs-mod"); if(MODS[sm]) M=sm; }catch(e){}
  const PARENT={ps:"gram",mis:"gram",irr:"gram",flash:"words",sent:"words",say:"words",vset:"vocab",intv:"esp"};
  const par=c=>c==="ps"&&M==="ed"?"pron":c==="ps"&&MODS[M]&&MODS[M].esp?"esp":c==="ps"&&MODS[M]&&MODS[M].vp?"vocab":PARENT[c];
  const PNAME={gram:"Grammar",words:"Your words",vocab:"Word packs",pron:"Pronunciation",esp:"Specific purposes"};
  const PSLUG={gram:"grammar",words:"my-words",vocab:"word-packs",pron:"pronunciation",mis:"my-mistakes",irr:"irregular-verbs",flash:"flashcards",sent:"sentences",say:"say-it",level:"level-check",esp:"specific-purposes",intv:"practice-interview"};
  const mslug=id=>String(MODS[id].name).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  function hashFor(c){ if(!c) return "#quiz"; if(c==="vset") c="vocab"; const p=par(c), me=c==="ps"?mslug(M):PSLUG[c]; return "#quiz/"+(p&&PSLUG[p]?PSLUG[p]+"/":"")+(me||""); }
  window.__prHash=()=>hashFor(cur);
  window.__prModFull=()=>MODS[M];   /* 🖨️ print (062-print-module.js) reads the current module's stages and test */
  /* Nov 24 2026: where a module lives, by its name (messages from Noa that recommend a module open it) */
  window.__modPathByName=nm=>{ const id=Object.keys(MODS).find(k=>MODS[k].name.toLowerCase()===String(nm||"").trim().toLowerCase()); return id?hashFor(id).slice(1):""; };
  window.__prMod=()=>({id:M,name:MODS[M].name,stages:MODS[M].stages.map(st=>({n:st.n,t:st.t,adv:!!st.adv})),path:hashFor("ps").slice(1)});
  window.__csDeep=window.__csDeep||{}; window.__csDeep.quiz={hash:()=>hashFor(cur),open:p=>window.__prOpenPath(p)};
  function syncUrl(){ try{ if(view.hidden) return; const h=hashFor(cur); if(location.hash!==h) history.replaceState(Object.assign({},history.state||{cs:1,v:"quiz"},{pp:cur,m:M}),"",h); }catch(e){} }
  window.__prOpenPath=parts=>{ parts=(parts||[]).filter(Boolean); if(!parts.length){ round=null; show(null,true); syncUrl(); return; }
    const inv={}; Object.keys(PSLUG).forEach(k=>inv[PSLUG[k]]=k);
    const last=parts[parts.length-1], mod=Object.keys(MODS).find(id=>mslug(id)===last);
    round=null; if(mod){ setMod(mod); show("ps",true); } else if(inv[last]) show(inv[last],true); else if(inv[parts[0]]) show(inv[parts[0]],true); else show(null,true);
    syncUrl(); };
  function show(p,fromPop){
    cur=p||null; if(!csBanks.ok&&!view.hidden) csBanks().catch(()=>{});
    /* Dec 3 2026 (Noa): a "go straight to this module" link (Noa recommends…) opens Practice → Grammar → the module in one go:
       those in-between steps replace each other, so the browser's Back returns to where you were (e.g. My coaching), not to the Grammar list */
    if(!fromPop&&!view.hidden){ try{ const st=history.state||{}; if(st.cs&&st.v==="quiz"&&(st.pp||null)!==cur){ if((window.__csNoPushUntil||0)>Date.now()) history.replaceState({cs:1,v:"quiz",pp:cur,m:M,n:st.n|0},"",hashFor(cur)); else history.pushState({cs:1,v:"quiz",pp:cur,m:M,n:(st.n|0)+1},"",hashFor(cur)); } }catch(e){} }
    view.querySelectorAll(".pr-back-t").forEach(t=>t.textContent=PNAME[par(cur)]||"All practice");
    hub.hidden=!!cur; panels.forEach(x=>x.hidden=x.dataset.pp!==cur);
    if(cur==="ps"&&!round) renderStages();
    if(cur==="mis"&&!round) renderMis();
    if(cur==="vocab") renderVocab();
    if(cur==="vset"&&!round) renderSet();
    if(cur==="intv"&&window.__intvRender) window.__intvRender();
    if(cur==="esp") renderHub();
    if(!cur) renderHub();
    window.scrollTo({top:0});
    syncUrl();
  }
  view.addEventListener("click",e=>{
    const t=e.target.closest("[data-pr]"); if(t){ round=null; if(t.dataset.modtile) setMod(t.dataset.modtile); show(t.dataset.pr); return; }
    if(e.target.closest("[data-prback]")){ round=null; show(par(cur)||null); }
  });
  document.addEventListener("click",e=>{ const b=e.target.closest('[data-go="quiz"]'); if(b&&!b.closest("#v-quiz")){ round=null; setTimeout(()=>show(null),0); } });

  /* ---- past simple: stage list ---- */
  const stars=n=>'<span class="ps-stars" aria-label="'+n+' of 3 stars">'+"★★★".slice(0,n)+'<s>'+"★★★".slice(0,3-n)+'</s></span>';
  let LEDE0=null;
  function psLede(test){ const l=document.querySelector('#v-quiz [data-pp="ps"] .lede'); if(!l) return; if(LEDE0===null) LEDE0=l.innerHTML;
    l.innerHTML=test?'🎓 <b>Test out:</b> 15 questions, no multiple choice, and you see your results at the end. Get <b>all 15 right</b> and you pass the whole module, with all the rewards. One try a day.<span class="esb">Examen: 15 preguntas sin alternativas. Si aciertas las 15, pasas todo el módulo. Un intento al día.</span>':LEDE0; }
  function renderStages(){ psLede(false);
    const box=$("psArea"); if(!box) return; const p=ps(), r=rec()[M], md=MD(); setMod(M);
    const to=p.to, triedToday=p.tod===today();
    const toCard=testedOut()?'<div class="card ps-to done"><b>🎓 You tested out of '+(md.the!=null?md.the:"the ")+esc(md.lname)+'</b><span>'+to.sc+'/15 on '+new Date(to.t).toLocaleDateString("en-US",{month:"long",day:"numeric"})+'. You can still practice any stage.</span></div>'
      :allDone()?"":'<div class="card ps-to"><div><b>🎓 Already good at '+(md.the!=null?md.the:"the ")+esc(md.lname)+'?</b><span>Take the <b>test out</b> exam: 15 tricky questions, no multiple choice. Get <b>all 15 right</b> and you pass the whole module, with all the rewards. One try a day.</span><span class="esb">Examen para eximirte: 15 preguntas difíciles. Con las 15 correctas apruebas todo el módulo.</span>'+(lastTest(p)?'<span class="ps-last">'+lastTest(p)+'</span>':"")+'</div>'+
        (triedToday?'<button class="pill-btn" type="button" disabled>Try again tomorrow</button>':'<button class="pill-btn pill-green" type="button" data-tostart>Take the test</button>')+'</div>';
    box.innerHTML=(window.__psLesson?window.__psLesson(M):"")+'<p class="ps-legend">Stars: ★ 7/10 · ★★ 9/10 · ★★★ 10/10. Below 7, your best score and tries are still saved.</p>'+
      (p.pause&&md.stages.find(x=>x.n===p.pause.n)?'<div class="card ps-pause"><span>⏸ You stopped <b>Stage '+p.pause.n+'</b> after '+p.pause.i+' of '+p.pause.ids.length+' questions ('+p.pause.score+' right) '+relD(p.pause.t)+'. Pick up where you left off:</span><button class="pill-btn pill-green" type="button" data-pscont="'+p.pause.n+'">Continue</button></div>':"")+'<div class="ps-cols'+(toCard?"":" one")+'"><div class="ps-main"><div class="ps-list">'+md.stages.map(st=>{
      const open=unlocked(st.n), best=p.b[st.n];
      if(st.adv) return '<div class="ps-advhd"><b>⭐ Advanced</b><span>B2–C1 · a bonus stage. You don’t need it to finish the module.'+((window.__bdAdvToy&&window.__bdAdvToy(M))?' Pass it to unlock the '+window.__bdAdvToy(M).ico+' <b>'+esc(window.__bdAdvToy(M).name)+'</b> for your study buddy.':"")+'</span></div><div class="card ps-stage ps-adv'+(open?"":" locked")+(r===st.n?" rec":"")+'"><div class="ps-num">'+(open?"⭐":"🔒")+'</div><div class="ps-info"><b>Stage '+st.n+' · '+esc(st.t)+'</b><span>'+esc(st.sub)+'</span>'+
        (r===st.n?'<span class="pr-rec">⭐ Noa recommends this one</span>':"")+'</div><div class="ps-side">'+stars(p.s[st.n]|0)+'<small>'+(best!=null?triedTxt(p,st.n,best):open?(p.pause&&p.pause.n===st.n?"":"not tried yet"):"pass stage "+(st.n-1)+" or test out")+'</small>'+
        stBtn(p,st.n,best,open)+'</div></div>';
      return '<div class="card ps-stage'+(open?"":" locked")+(r===st.n?" rec":"")+'"><div class="ps-num">'+(open?st.n:"🔒")+'</div><div class="ps-info"><b>Stage '+st.n+' · '+esc(st.t)+'</b><span>'+esc(st.sub)+'</span>'+
        (r===st.n?'<span class="pr-rec">⭐ Noa recommends this one</span>':"")+'</div><div class="ps-side">'+stars(p.s[st.n]|0)+'<small>'+(best!=null?triedTxt(p,st.n,best):testedOut()?"🎓 tested out":open?(p.pause&&p.pause.n===st.n?"":"not tried yet"):"get "+PASS+"/10 in stage "+(st.n-1))+'</small>'+
        stBtn(p,st.n,best,open)+'</div></div>';
    }).join("")+'</div>'+
    (md.noToy?'<p class="ps-goal">'+(allDone()?"🎉 You finished every stage!":"Get "+PASS+"/10 or more in each stage to finish the module.")+'</p>':
    '<p class="ps-goal">'+(allDone()?md.toy.split(" ")[0]+" You finished every stage! Your buddy has the <b>"+md.toyName+"</b>.":"Finish all "+md.stages.filter(st=>!st.adv).length+" stages ("+PASS+"/10 or more) to unlock the "+md.toy.split(" ")[0]+" <b>"+md.toyName+"</b> for your buddy.")+'</p>')+
    (M==="int"?'<div class="card ps-to intv-cta"><div><b>🎤 Practice interview</b><span>Answer real interview questions in writing and Hibi checks your <b>English</b>: grammar, more professional words, stronger verbs. Not the content: that depends on your job.</span><span class="esb">Responde preguntas reales de entrevista y Hibi revisa tu inglés (no el contenido).</span></div><button class="pill-btn pill-green" type="button" data-pr="intv">Start a practice interview</button></div>':"")+
    histHTML(p,md)+'</div>'+(toCard?'<aside class="ps-aside">'+toCard+'</aside>':"")+'</div>';
  }

  /* ---- a round ---- */
  let round=null;
  const nrm=s=>String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.?!,]+$/g,"").replace(/\bdidn't\b/g,"did not").replace(/\bwasn't\b/g,"was not").replace(/\bweren't\b/g,"were not").replace(/\bhaven't\b/g,"have not").replace(/\bhasn't\b/g,"has not").replace(/\s+/g," ").trim();
  /* the questions' text may still be on its way (only in the first seconds after opening Hibi, or offline) */
  let bankT=0;
  function needBanks(k,cb){ if(csBanks.ok) return true; const me=++bankT, el=$(k==="mis"?"misArea":"psArea"), here=()=>me===bankT&&cur===k&&!round;
    if(el) el.innerHTML='<div class="card"><p class="muted" style="margin:0" aria-live="polite">Getting your questions ready…</p></div>';
    csBanks().then(()=>{ if(here()) cb(); },()=>{ if(!here()||!el) return; el.innerHTML='<div class="card"><p style="margin:0 0 12px"><b>The questions couldn\'t load.</b> Check your internet and try again. If it keeps happening, refresh the page.</p><button class="pill-btn pill-green" type="button" data-bankretry>Try again</button></div>'; el.querySelector("[data-bankretry]").onclick=()=>needBanks(k,cb); });
    return false; }
  function start(kind,stage){
    if(kind!=="voc"&&!csBanks.ok){ const k=kind==="mis"?"mis":"ps"; round=null; if(cur!==k) show(k); if(!needBanks(k,()=>start(kind,stage))) return; }
    let pool, title;
    let story=null;
    if(kind==="ps"){ const st=MD().stages[stage-1]; { const m0=mods(), p0=ps(); if(p0.pause&&p0.pause.n===stage){ delete p0.pause; m0[M]=p0; LS.set("ncs-mods",m0); } }
      if(st.story){ let last=""; try{ last=sessionStorage.getItem("cs-"+M+"-story")||""; }catch(e){} const opts=st.stories.filter(x=>x.title!==last); story=opts[Math.floor(Math.random()*opts.length)]||st.stories[0]; try{ sessionStorage.setItem("cs-"+M+"-story",story.title); }catch(e){} pool=story.items.slice(); }
      else pool=shuffle(st.items).slice(0,10);
      title="Stage "+st.n+" · "+st.t; }
    else if(kind==="test"){ if(ps().tod===today()) { renderStages(); return; } pool=shuffle(MD().test).slice(0,15); title="🎓 Test out"; round={kind,stage:0,title,list:pool.map(q=>({q,mc:false})),i:0,score:0,missed:[],retry:false,answered:false,test:true}; const p=ps(), m=mods(); p.tod=today(); m[M]=p; LS.set("ncs-mods",m); show("ps"); paintQ(); return; }
    else if(kind==="voc"){ const v=VSET[stage]; vsCur=v.id; const mq=shuffle(v.qs.filter(q=>q.mco)).slice(0,5), cq=shuffle(v.qs.filter(q=>!q.mco)).slice(0,5); pool=mq.concat(cq); title=v.ico+" "+v.t; }
    else { const ids=misList().slice(0,10); if(!ids.length){ renderMis(); return; } pool=shuffle(ids.map(id=>ITEM[id])); title="My mistakes"; }
    const half=Math.ceil(pool.length/2);
    round={kind,stage,title,list:pool.map((q,i)=>({q,mc:!!q.mco||i<half})),i:0,score:0,missed:[],retry:false,answered:false,story};
    show(kind==="ps"?"ps":kind==="voc"?"vset":"mis"); paintQ();
  }
  const area=()=>$(round&&round.kind==="voc"?"vsetArea":round&&round.kind!=="mis"?"psArea":"misArea");
  function sentence(q,inner){ return esc(q.q).replace("___",inner); }
  function paintQ(){ psLede(!!(round&&round.test));
    const R=round, it=R.list[R.i], q=it.q, n=R.list.length, box=area(); if(!box) return;
    R.answered=false;
    const blank=it.mc?'<span class="ps-blank">___</span>':'<input class="ps-in" id="psIn" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer">';
    box.innerHTML='<div class="card ps-q"><div class="quiz-top"><span class="tag">'+esc(R.title)+'</span><span class="count">'+(R.retry?"Try again · "+(R.i+1)+" / "+n:(R.i+1)+" / "+n)+'</span></div>'+
      '<div class="ps-bar" aria-hidden="true"><i style="width:'+Math.round(R.i/n*100)+'%"></i></div>'+
      '<p class="ps-kind">'+(it.mc?"Choose the right answer":M==="ed"&&R.test?"Write t, d or id":"Write the missing words")+(R.test?" · you'll see your results at the end":"")+'</p>'+
      (R.story&&!R.retry?'<div class="ps-story"><b>📖 '+esc(R.story.title)+'</b>'+(R.i?'<p>'+R.list.slice(0,R.i).map(x=>esc(x.q.q.replace(/\s*\([^)]*\)\s*$/,"")).replace("___","<span>"+esc(x.q.a[0])+"</span>")).join(" ")+'</p>':'<p class="muted">The story starts here…</p>')+'</div>':"")+
      '<p class="ps-sent">'+sentence(q,blank)+'</p>'+(q.say&&window.csSpeak?'<p class="ps-say"><button class="swap" type="button" data-vsay="'+esc(q.say)+'" aria-label="Listen">🔊 Listen</button></p>':"")+
      (it.mc?'<div class="ps-opts">'+shuffle([q.a[0]].concat(q.o.slice(0,3))).map(o=>'<button type="button" class="ps-opt" data-psopt="'+esc(o)+'">'+esc(o)+'</button>').join("")+'</div>'
            :'<div class="note-actions"><button class="pill-btn" type="button" id="psCheck">'+(R.test?"Next →":"Check")+'</button><button class="swap" type="button" id="psDunno">'+(R.test?"Skip":"I don\'t know")+'</button></div>')+
      '<div class="ps-fb" id="psFb" aria-live="polite"></div></div>'+
      '<p class="ps-quit"><button class="foot-link" type="button" data-psquit>Stop this round</button></p>';
    const inp=$("psIn"); if(inp){ inp.focus({preventScroll:true}); inp.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); if(R.answered) next(); else check(inp.value); } }); }
  }
  function check(val,btn){
    const R=round; if(!R||R.answered) return; const it=R.list[R.i], q=it.q;
    if(!it.mc&&!String(val||"").trim()&&val!==null) { const i=$("psIn"); if(i) i.focus(); return; }
    R.answered=true;
    const also=!it.mc&&val!==null&&!q.a.some(a=>a[0]!=="~"&&nrm(a)===nrm(val))&&q.a.some(a=>a[0]==="~"&&nrm(a.slice(1))===nrm(val));
    if(also){ R.answered=false; const f0=$("psFb"); if(f0){ f0.className="ps-fb also"; f0.innerHTML='<b>👍 That\'s also correct English!</b><p>But this exercise practices a different form'+(R.kind==="ps"&&R.title?' (<b>'+esc(R.title)+'</b>)':'')+'. Look at the hint in brackets and try once more.</p><p class="es">También está bien, pero aquí practicamos otra forma. Mira la pista entre paréntesis.</p>'; } const i0=$("psIn"); if(i0){ i0.focus(); i0.select(); } return; }
    const ok=val!==null&&q.a.some(a=>a[0]!=="~"&&nrm(a)===nrm(val));
    if(R.test){ if(ok) R.score++; else R.missed.push({q,val}); R.i++; if(R.i<R.list.length) paintQ(); else finishTest(); return; }
    if(!R.retry){ if(ok) R.score++; else R.missed.push(it); noteAnswer(q.id,ok); }
    else if(ok) noteAnswer(q.id,true);
    const box=area();
    if(it.mc){ box.querySelectorAll(".ps-opt").forEach(b=>{ b.disabled=true; if(nrm(b.dataset.psopt)===nrm(q.a[0])) b.classList.add("right"); }); if(btn&&!ok) btn.classList.add("wrong"); }
    else { const i=$("psIn"); if(i){ i.readOnly=true; i.classList.add(ok?"right":"wrong"); } const c=$("psCheck"), d=$("psDunno"); if(c) c.remove(); if(d) d.remove(); }
    const fb=$("psFb");
    fb.className="ps-fb "+(ok?"ok":"no");
    fb.innerHTML=(ok?'<b>✓ '+["Correct!","Nice!","That's it!","Exactly!"][Math.floor(Math.random()*4)]+'</b>':'<b>✗ The answer is: '+esc(q.a[0])+'</b>')+
      '<p>'+esc(q.why)+'</p>'+(q.es&&(beg()||!ok)&&String(q.es).toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g,"")!==String(q.why||"").toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g,"")?'<p class="es">'+esc(q.es)+'</p>':"")+
      '<button class="pill-btn pill-green" type="button" id="psNext">'+(R.i+1<R.list.length?"Next →":R.retry||!R.missed.length?"See my results":"Next →")+'</button>';
    const nb=$("psNext"); if(nb) nb.focus({preventScroll:true});
  }
  function next(){
    const R=round; if(!R) return;
    R.i++;
    if(R.i<R.list.length){ paintQ(); return; }
    if(!R.retry&&R.missed.length){ R.retry=true; R.list=R.missed.map(x=>({q:x.q,mc:x.mc})); R.i=0; const box=area(); box.innerHTML='<div class="card ps-q ps-mid"><p class="ps-sent">Let\'s try the '+(R.list.length===1?"one you missed":R.list.length+" you missed")+' one more time 💪</p><p class="muted">This part doesn\'t change your score.</p><button class="pill-btn pill-green" type="button" id="psGo">Let\'s go</button></div>'; $("psGo").focus({preventScroll:true}); return; }
    finish();
  }
  function finish(){
    const R=round, n=R.list.length; let html="";
    const perfect=!R.missed.length;
    if(R.kind==="voc"){
      const vp=vprog(), id=R.stage, o=vp[id]||{}; if(o.b==null||R.score>o.b) o.b=R.score; o.s=Math.max(o.s|0,starsFor(R.score)); o.r=(o.r|0)+1; o.last=Date.now(); vp[id]=o; LS.set("ncs-vocab",vp);
      html='<div class="card ps-res"><div class="ps-big">'+R.score+' / 10</div>'+stars(starsFor(R.score))+'<p class="ps-sent">'+(R.score===10?"Perfect! 🎉":R.score>=PASS?"Well done! 👍":"Good practice! Look at the words again and try once more 💪")+'</p>'+
        (R.missed.length?'<p class="muted">The ones you missed are saved in <b>My mistakes</b>.</p>':"")+
        '<div class="note-actions" style="justify-content:center"><button class="pill-btn pill-green" type="button" data-vqstart="'+id+'">Try again</button><button class="swap" type="button" data-vlearn="'+id+'">See the words</button></div></div>';
      document.dispatchEvent(new CustomEvent("cs-modround",{detail:{score:R.score,perfect,finished:false}}));
    } else if(R.kind==="ps"){
      const m=mods(), p=ps(), md=MD(), st=R.stage, oldBest=p.b[st], wasDone=allDone(), wasOpen=md.stages[st]?unlocked(st+1):true;
      if(oldBest==null||R.score>oldBest) p.b[st]=R.score;
      p.s[st]=Math.max(p.s[st]|0,starsFor(R.score)); p.tr=p.tr||{}; p.tr[st]=(p.tr[st]|0)+1; p.ls=p.ls||{}; p.ls[st]={sc:R.score,t:Date.now()}; if(p.pause&&p.pause.n===st) delete p.pause; hist(p,{k:"st",n:st,sc:R.score}); p.r++; p.last=Date.now(); m[M]=p; LS.set("ncs-mods",m);
      const nowOpen=md.stages[st]?unlocked(st+1):false, finishedAll=!wasDone&&allDone();
      const sg=starsFor(R.score);
      html='<div class="card ps-res"><div class="ps-big">'+R.score+' / 10</div>'+stars(sg)+
        '<p class="ps-sent">'+(R.score===10?"Perfect round! 🎉":R.score>=9?"Excellent! 🌟":R.score>=PASS?"Well done! You passed this stage. 👍":"Good practice! Get "+PASS+"/10 to pass this stage. You can do it 💪")+'</p>'+
        (nowOpen&&!wasOpen?'<p class="ps-unlock">🔓 Stage '+(st+1)+' is open!</p>':"")+
        (finishedAll?(md.noToy?'<p class="ps-unlock">🎉 You finished the whole '+esc(md.name)+' module!</p>':'<p class="ps-unlock">'+md.toy.split(" ")[0]+' You finished the whole '+esc(md.lname)+' module! Your buddy got the <b>'+md.toyName+'</b>.</p>'):"")+
        ((()=>{ const sa=md.stages.find(x=>x.n===st&&x.adv), ty=sa&&window.__bdAdvToy&&window.__bdAdvToy(M); return ty&&R.score>=PASS&&!(oldBest>=PASS)?'<p class="ps-unlock">'+ty.ico+' You passed the Advanced stage! Your buddy got the <b>'+esc(ty.name)+'</b>.</p>':""; })())+
        (R.missed.length?'<p class="muted">The questions you missed are saved in <b>My mistakes</b>, so you can review them later.</p>':"")+
        '<div class="note-actions" style="justify-content:center">'+(nowOpen&&md.stages[st]?'<button class="pill-btn pill-green" type="button" data-psstart="'+(st+1)+'">Next stage →</button>':"")+
        '<button class="pill-btn'+(nowOpen?"":" pill-green")+'" type="button" data-psstart="'+st+'">Try again</button><button class="swap" type="button" data-psall>All stages</button></div></div>';
      document.dispatchEvent(new CustomEvent("cs-modround",{detail:{score:R.score,perfect,finished:finishedAll&&!md.noToy,mod:M,toy:md.toy}}));
    } else {
      const left=misList().length;
      html='<div class="card ps-res"><div class="ps-big">'+R.score+' / '+n+'</div><p class="ps-sent">'+(perfect?"All correct! 🎉":"Good review! 👍")+'</p><p class="muted">'+(left?left+(left===1?" question is":" questions are")+" still on your list. A question leaves the list when you get it right twice in a row.":"Your list is empty. Nothing left to review! 🎉")+'</p>'+
        '<div class="note-actions" style="justify-content:center">'+(left?'<button class="pill-btn pill-green" type="button" data-misstart>Review again</button>':"")+'<button class="swap" type="button" data-prback>All practice</button></div></div>';
      document.dispatchEvent(new CustomEvent("cs-modround",{detail:{score:R.score,perfect:perfect&&n>=5,finished:false}}));
    }
    const box=area(); round=null; box.innerHTML=html; bumpWeek();
  }
  view.addEventListener("click",e=>{
    const o=e.target.closest("[data-psopt]"); if(o&&round){ check(o.dataset.psopt,o); return; }
    if(e.target.closest("#psCheck")){ const i=$("psIn"); check(i?i.value:""); return; }
    if(e.target.closest("#psDunno")){ check(null); return; }
    if(e.target.closest("#psNext")||e.target.closest("#psGo")){ if(e.target.closest("#psGo")) paintQ(); else next(); return; }
    const s=e.target.closest("[data-psstart]"); if(s){ start("ps",+s.dataset.psstart); return; }
    if(e.target.closest("[data-misstart]")){ start("mis"); return; }
    if(e.target.closest("[data-tostart]")){ start("test"); return; }
    if(e.target.closest("[data-psall]")){ round=null; renderStages(); window.scrollTo({top:0}); return; }
    if(e.target.closest("[data-psquit]")&&round&&(round.kind==="ps"||round.kind==="test")){ const R=round, at=R.answered?R.i+1:R.i;
      if(R.kind==="test"){ if(at>0){ const m=mods(), p=ps(); p.lt={sc:R.score,t:Date.now(),at:at}; hist(p,{k:"to",sc:R.score,at}); p.last=Date.now(); m[M]=p; LS.set("ncs-mods",m); } round=null; renderStages(); return; }
      if(R.retry||at>=R.list.length){ finish(); return; }
      if(at>0&&!R.story&&R.list.every(x=>x.q&&ITEM[x.q.id])){ const m=mods(), p=ps(); p.pause={n:R.stage,ids:R.list.map(x=>x.q.id),mc:R.list.map(x=>!!x.mc),i:at,score:R.score,missed:R.missed.map(x=>x.q.id),t:Date.now()}; const h0=(p.h||[])[0]; if(!(h0&&h0.k==="stop"&&h0.n===R.stage&&h0.at===at)) hist(p,{k:"stop",n:R.stage,sc:R.score,at}); p.last=Date.now(); m[M]=p; LS.set("ncs-mods",m); }
      round=null; renderStages(); return; }
    const pc=e.target.closest("[data-pscont]"); if(pc){ if(!csBanks.ok){ needBanks("ps",()=>{ renderStages(); const b=$("psArea").querySelector("[data-pscont]"); if(b) b.click(); }); return; } const p=ps(), pz=p.pause, st=pz&&MD().stages.find(x=>x.n===pz.n);
      if(!pz||!st||!pz.ids.every(id=>ITEM[id])){ if(pz){ const m=mods(); delete p.pause; m[M]=p; LS.set("ncs-mods",m); } renderStages(); return; }
      const list=pz.ids.map((id,j)=>({q:ITEM[id],mc:!!pz.mc[j]}));
      round={kind:"ps",stage:pz.n,title:"Stage "+st.n+" · "+st.t,list,i:pz.i,score:pz.score|0,missed:(pz.missed||[]).map(id=>list.find(x=>x.q.id===id)).filter(Boolean),retry:false,answered:false,story:null};
      show("ps"); paintQ(); return; }
    if(e.target.closest("[data-psquit]")){ const k=round&&round.kind; round=null; if(k==="mis") renderMis(); else if(k==="voc") renderSet(); else renderStages(); return; }
    const vs=e.target.closest("[data-vset]"); if(vs){ round=null; vsCur=vs.dataset.vset; vsMode="list"; show("vset"); return; }
    const vq=e.target.closest("[data-vqstart]"); if(vq){ start("voc",vq.dataset.vqstart); return; }
    const vl=e.target.closest("[data-vlearn]"); if(vl){ round=null; vsCur=vl.dataset.vlearn; vsMode="cards"; vsI=0; vsFlip=false; renderSet(); return; }
    if(e.target.closest("[data-vflip]")){ vsFlip=!vsFlip; renderSet(); return; }
    const vn=e.target.closest("[data-vnav]"); if(vn){ const n=VSET[vsCur].items.length; vsI=(vsI+(+vn.dataset.vnav)+n)%n; vsFlip=false; renderSet(); return; }
    if(e.target.closest("[data-vlist]")){ vsMode="list"; renderSet(); return; }
    const sv=e.target.closest("[data-vsave]"); if(sv){ const it=VSET[vsCur].items[+sv.dataset.vsave]; if(typeof addWord==="function"&&addWord(it.w,it.def,it.ex.replace(/[\[\]]/g,""))){ sv.textContent="✓ Saved"; sv.disabled=true; } return; }
    const sp=e.target.closest("[data-vsay]"); if(sp){ if(window.csSpeak) window.csSpeak(sp.dataset.vsay); return; }
  });

  function finishTest(){
    const R=round, sc=R.score, pass=sc>=TOPASS, m=mods(), p=ps(), md=MD(), wasDone=allDone();
    if(pass){ if(!p.to||sc>p.to.sc) p.to={sc,t:Date.now()}; md.stages.forEach(st=>{ if(!st.adv) p.s[st.n]=Math.max(p.s[st.n]|0,3); }); }
    p.lt={sc,t:Date.now()}; hist(p,{k:"to",sc}); p.r++; p.last=Date.now(); m[M]=p; LS.set("ncs-mods",m);
    const finished=pass&&!wasDone;
    const box=area(); round=null;
    box.innerHTML='<div class="card ps-res"><div class="ps-big">'+sc+' / 15</div>'+(pass?stars(3):"")+
      '<p class="ps-sent">'+(pass?"Perfect! 🎓 You tested out of "+(md.the!=null?md.the:"the ")+md.lname+".":sc>=13?"So close! You need 15/15 to test out. 💪":"Good try! You need 15/15 to test out. 💪")+'</p>'+
      (finished?(md.noToy?'<p class="ps-unlock">🎉 Every stage is done!</p>':'<p class="ps-unlock">'+md.toy.split(" ")[0]+' Every stage is done, and your buddy got the <b>'+md.toyName+'</b>!</p>'):"")+
      (pass?"":'<p class="muted">You can try the test again tomorrow, or practice the stages to get there step by step.</p>')+
      (R.missed.length?'<div class="ps-miss"><b>'+(R.missed.length===1?"The one you missed":"The ones you missed")+'</b><ul>'+R.missed.map(x=>'<li>'+esc(x.q.q).replace("___","<b>"+esc(x.q.a[0])+"</b>")+(x.val?' <small>(you wrote: '+esc(x.val)+')</small>':"")+'<br><span class="muted">'+esc(x.q.why)+'</span></li>').join("")+'</ul></div>':"")+
      '<div class="note-actions" style="justify-content:center"><button class="pill-btn pill-green" type="button" data-psall>See the stages</button></div></div>';
    document.dispatchEvent(new CustomEvent("cs-modround",{detail:{score:sc,perfect:sc===15,finished:finished&&!md.noToy,mod:M,toy:md.toy}}));
    bumpWeek();
  }
  /* ---- Vocabulary ---- */
  let vsCur=null, vsMode="list", vsI=0, vsFlip=false;
  const haveW=()=>{ try{ return new Set((LS.get("ncs-words",[])||[]).map(x=>String(x.w||"").toLowerCase().trim())); }catch(e){ return new Set(); } };
  function renderVocab(){
    const box=$("vocArea"); if(!box) return; const vp=vprog();
    /* Dec 21 2026: the packs are stage modules now (tiles above); the plain word lists with flashcards stay here, folded */
    box.innerHTML='<details class="vp-lists"'+(vsCur?" open":"")+'><summary>📋 Just the word lists, with flashcards</summary><p class="muted">The same words as the packs above, as a simple list you can read, hear and save to My notebook.</p><div class="pr-tiles">'+VOC_SETS.map(v=>{ const o=vp[v.id]||{}; return '<button class="pr-tile" type="button" data-vset="'+v.id+'"><span class="pr-ico" aria-hidden="true">'+v.ico+'</span><b>'+esc(v.t)+'</b><span class="pr-sub">'+esc(v.sub)+'</span><span class="pr-sub">'+v.items.length+' words · '+stars(o.s|0)+'</span></button>'; }).join("")+'</div></details>'+'<p class="vp-irr">Looking for irregular verbs? <button type="button" class="linkish" onclick="window.__irrGo&&window.__irrGo(\'cards\')">They\'re in Grammar → 🔁 Irregular verbs</button></p>';
  }
  function renderSet(){
    const box=$("vsetArea"), v=VSET[vsCur]; if(!box||!v) return; const o=vprog()[v.id]||{}, have=haveW();
    const ttl=$("vsetTitle"); if(ttl) ttl.innerHTML=v.ico+" <em>"+esc(v.t)+"</em>";
    const saveBtn=i=>{ const it=v.items[i], on=have.has(it.w.toLowerCase()); return '<button class="swap" type="button" data-vsave="'+i+'"'+(on?" disabled":"")+'>'+(on?"✓ In My notebook":"+ Save to My notebook")+'</button>'; };
    const top='<div class="card vs-top"><div><b>'+v.items.length+' words</b> · '+stars(o.s|0)+(o.b!=null?' <span class="muted">best '+o.b+'/10</span>':"")+'</div><div class="note-actions"><button class="pill-btn pill-green" type="button" data-vqstart="'+v.id+'">✏️ Quiz · 10 questions</button>'+(vsMode==="cards"?'<button class="swap" type="button" data-vlist>☰ See the list</button>':'<button class="swap" type="button" data-vlearn="'+v.id+'">🗂️ Flashcards</button>')+'</div></div>';
    if(vsMode==="cards"){
      const it=v.items[vsI];
      box.innerHTML=top+'<div class="card vs-card"><div class="quiz-top"><span class="tag">Flashcards</span><span class="count">'+(vsI+1)+' / '+v.items.length+'</span></div>'+
        '<button class="vs-face" type="button" data-vflip aria-label="Flip the card"><span class="vs-w">'+esc(it.w)+'</span>'+(vsFlip?'<span class="vs-def">'+esc(it.def)+'</span><span class="vs-ex">'+esc(it.ex).replace(/\[([^\]]+)\]/,"<b>$1</b>")+'</span>':'<span class="muted">Tap to see the meaning</span>')+'</button>'+
        '<div class="note-actions" style="justify-content:space-between"><button class="swap" type="button" data-vnav="-1">← Back</button><span class="note-actions"><button class="swap" type="button" data-vsay="'+esc(it.w+". "+it.ex.replace(/[\[\]]/g,""))+'" aria-label="Listen">🔊</button>'+saveBtn(vsI)+'</span><button class="pill-btn" type="button" data-vnav="1">Next →</button></div></div>';
      return;
    }
    box.innerHTML=top+'<div class="vs-list">'+v.items.map((it,i)=>'<div class="card vs-item"><div class="vs-item-top"><b>'+esc(it.w)+'</b><span class="note-actions"><button class="swap" type="button" data-vsay="'+esc(it.w+". "+it.ex.replace(/[\[\]]/g,""))+'" aria-label="Listen to '+esc(it.w)+'">🔊</button>'+saveBtn(i)+'</span></div><p>'+esc(it.def)+'</p><p class="vs-ex">'+esc(it.ex).replace(/\[([^\]]+)\]/,"<b>$1</b>")+'</p></div>').join("")+'</div>';
  }
  /* ---- My mistakes ---- */
  function renderMis(){
    const box=$("misArea"); if(!box) return; const ids=misList(), m=mis();
    if(!ids.length){ box.innerHTML='<div class="card"><p style="margin:0 0 10px"><b>Nothing to review yet 🎉</b></p><p class="muted" style="margin:0 0 12px">When you miss a question in a grammar stage, it shows up here so you can practice it again later.</p><button class="pill-btn" type="button" data-pr="gram">Go to Grammar</button></div>'; return; }
    if(!needBanks("mis",renderMis)) return;
    box.innerHTML='<div class="card"><p style="margin:0 0 12px">You have <b>'+ids.length+'</b> '+(ids.length===1?"question":"questions")+' to review. Get one right twice in a row and it leaves the list.</p>'+
      '<ul class="mis-list">'+ids.slice(0,8).map(id=>'<li>'+esc(ITEM[id].q).replace("___","<b>"+esc(ITEM[id].a[0])+"</b>")+(m[id].n>1?' <small>missed '+m[id].n+'×</small>':"")+'</li>').join("")+(ids.length>8?'<li class="muted">…and '+(ids.length-8)+' more</li>':"")+'</ul>'+
      '<button class="pill-btn pill-green" type="button" data-misstart>Review '+Math.min(10,ids.length)+(ids.length===1?" question":" questions")+'</button></div>';
  }

  /* ---- open from elsewhere (notebook "Practice this") ---- */
  window.__prShow=(p,fromPop,m)=>{ round=null; if(m&&MODS[m]) setMod(m); show(p,fromPop); };
  /* a direct link to a module draws its stages before the lessons' script has run: draw them again with the lesson on top (042-lesson-present-perfect.js) */
  window.__prLessons=()=>{ if(cur==="ps"&&!round&&!view.hidden) renderStages(); };
  window.csVocSet=function(id){ if(!VSET[id]) return; go("quiz",true); round=null; vsCur=id; vsMode="list"; show("vset"); window.scrollTo({top:0}); };
  window.csPractice=function(p,stage,mod){ go("quiz",true); round=null; if(mod) setMod(mod); if(p==="ps"&&stage){ start("ps",stage); } else show(p); };
  document.addEventListener("click",e=>{ const b=e.target.closest("[data-psgo]"); if(!b) return; e.preventDefault(); window.csPractice("ps",+b.dataset.psgo||0,b.dataset.psmod||"ps"); });
  renderHub();
})();

/* ---------- account stats in the profile panel + approximate practice time ---------- */
(function(){
  /* practice time: count 30-second blocks while the tab is visible and you did something in the last 2 minutes */
  let lastAct=Date.now();
  ["pointerdown","keydown","scroll","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{ lastAct=Date.now(); },{passive:true,capture:true}));
  setInterval(()=>{ if(document.hidden||Date.now()-lastAct>120000) return; const t=LS.get("ncs-ptime",null)||{s:0,since:Date.now()}; t.s=(t.s|0)+30; LS.set("ncs-ptime",t); },30000);
  if(!LS.get("ncs-ptime",null)) LS.set("ncs-ptime",{s:0,since:Date.now()});
  const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const fmtD=t=>{ const d=new Date(t); return MON[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear(); };
  const fmtT=s=>{ const h=Math.floor(s/3600), m=Math.round((s%3600)/60); return h? h+" h "+(m?m+" min":"") : (m||0)+" min"; };
  function fill(){
    const box=document.getElementById("authStats"); if(!box) return;
    const ws=(LS.get("ncs-words",[])||[]).filter(w=>w&&w.w), ns=(LS.get("ncs-classnotes",[])||[]).filter(n=>n&&n.text);
    const fc=LS.get("ncs-fc",{})||{}, learned=Object.keys(fc).filter(k=>!k.includes("~")&&fc[k]>=3).length;   /* words, not cards: other uses (id~1…) are extra cards of the same word */
    const bd=LS.get("ncs-buddy",{})||{}, days=Array.isArray(bd.gd)?bd.gd.length:0;
    const mods=LS.get("ncs-mods",{})||{}, ps=mods.ps||{}, MI=window.__csModInfo?window.__csModInfo():[["ps",7],["pp",7]], MK=MI.map(x=>x[0]), STT=MI.reduce((t,x)=>t+x[1]*3,0), st=MK.reduce((t,k)=>t+Object.values((mods[k]||{}).s||{}).reduce((a,b)=>a+(b|0),0),0), outs=MK.filter(k=>mods[k]&&mods[k].to&&mods[k].to.sc>=15).length;
    const pt=LS.get("ncs-ptime",null)||{s:0,since:Date.now()};
    const times=[...ws.map(w=>w.t),...ns.map(n=>n.t),LS.get("ncs-joined",0),pt.since].filter(t=>t>1e12);
    const joined=times.length?Math.min(...times):Date.now();
    let buddy="";
    try{ if(window.csBuddy&&bd.on===true) buddy='<div class="as-row"><span>💛 Buddy friendship</span><b>Level '+window.csBuddy.level()+'</b></div>'; }catch(e){}
    const row=(i,l,v)=>'<div class="as-row"><span>'+i+' '+l+'</span><b>'+v+'</b></div>';
    box.innerHTML='<h4>Hibi</h4>'+
      row("📅","Here since",fmtD(joined))+
      row("⏱️","Practice time","≈ "+fmtT(pt.s|0)+'<small>since '+fmtD(pt.since)+'</small>')+
      row("🌱","Study days",days)+

      row("✅","Words learned",learned)+
      row("📝","Class notes",ns.length)+
      row("🧩","Grammar stars",st+" / "+STT+" ★"+(outs?" 🎓":""))+
      buddy+
      '<div class="note-actions" style="margin-top:8px"><button class="swap" type="button" data-recap="now">📸 My monthly recap</button></div>';
  }
  const btn=document.getElementById("authBtn"); if(btn) btn.addEventListener("click",()=>setTimeout(fill,0));
  fill();
})();

/* ---------- shareable monthly recap ---------- */
(function(){
  const MON=["January","February","March","April","May","June","July","August","September","October","November","December"];
  const mkey=d=>d.getFullYear()+"-"+(d.getMonth()+1);
  function bump(){ const m=LS.get("ncs-mst",{})||{}, k=mkey(new Date()); m[k]=(m[k]|0)+1; LS.set("ncs-mst",m); }
  document.addEventListener("cs-modround",bump);
  document.addEventListener("cs-fcround",e=>{ if(!(e.detail&&e.detail.n<5)) bump(); });
  function stats(off){
    const d=new Date(); d.setDate(1); d.setMonth(d.getMonth()+off);
    const y=d.getFullYear(), m=d.getMonth(), k=y+"-"+(m+1), kk=y+"-"+String(m+1).padStart(2,"0");
    const inM=t=>{ if(!t) return false; const x=new Date(t); return x.getFullYear()===y&&x.getMonth()===m; };
    const ws=(LS.get("ncs-words",[])||[]).filter(w=>w&&w.w&&!w.sample);
    const bd=LS.get("ncs-buddy",{})||{};
    const gd=(Array.isArray(bd.gd)?bd.gd:[]).map(String).filter(g=>g.startsWith(k+"-")||g.startsWith(kk+"-"));
    const dayN=[...new Set(gd.map(g=>+g.split("-")[2]))].sort((a,b)=>a-b); let streak=0,run=0,prev=-9; dayN.forEach(n=>{ run=n===prev+1?run+1:1; prev=n; streak=Math.max(streak,run); });
    const fc=LS.get("ncs-fc",{})||{}, learned=Object.values(fc).filter(v=>v>=3).length;
    const md=LS.get("ncs-mods",{})||{}, stars=["ps","pp"].reduce((t,k)=>t+Object.values((md[k]||{}).s||{}).reduce((a,b)=>a+(b|0),0),0);
    const notes=(LS.get("ncs-classnotes",[])||[]).filter(n=>n&&inM(n.t)).length;
    const mw=ws.filter(w=>inM(w.t)).sort((a,b)=>(b.t||0)-(a.t||0));
    const on=window.csBuddy&&bd.on===true;
    return {month:MON[m], y, words:mw.length, newest:mw[0]?mw[0].w:"", total:ws.length, days:dayN.length, streak, rounds:(LS.get("ncs-mst",{})||{})[k]|0, learned, stars, notes,
      dw:bd.dw|0, dplay:bd.dplay|0, lvl:on?window.csBuddy.level():0, bname:on?window.csBuddy.name():"", room:on};
  }
  /* only things they actually did: no zeros */
  function modules(st){
    const L=[];
    const add=(ico,n,one,many)=>{ if(n>0) L.push({ico,n:String(n),t:n===1?one:many}); };
    add("📚",st.words,"new word","new words");
    add("🌱",st.days,"study day","study days");
    if(st.streak>=2) add("🔥",st.streak,"","days in a row");
    add("🎯",st.rounds,"practice round","practice rounds");
    add("✅",st.learned,"word learned","words learned");
    add("🧩",st.stars,"grammar star","grammar stars");
    add("📝",st.notes,"class note","class notes");
    add("⚔️",st.dw,"duel win","duel wins");
    if(!st.words) add("🗂️",st.total,"word in my collection","words in my collection");
    return L.slice(0,6);
  }
  const BG={night:["#0B1226","#16235A","#3A1F5C"],sunset:["#2B1055","#B8336A","#F29A3E"],ocean:["#03203C","#0E5E8A","#1FA2B5"],forest:["#0A2618","#1E5631","#5E8C3E"],candy:["#4B2378","#B02A6B","#E88AB4"]};
  const BGS=[["room","🏠","My buddy's room"],["night","🌌","Night"],["sunset","🌅","Sunset"],["ocean","🌊","Ocean"],["forest","🌲","Forest"],["candy","🍬","Candy"]];
  function rr(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
  const svgImg=async(svg,w,h)=>{ const img=new Image(); img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" ')); await new Promise((ok,no)=>{ img.onload=ok; img.onerror=no; }); return img; };
  /* Tech Grunge recap (redesign, Dec 1 2026): paper or ink, the member's pop color, Saira + Space Mono, grain, square cards with hard shadows */
  const RD=()=>document.documentElement.classList.contains("rd");
  const BGS_RD=[["room","🏠","My buddy's room"],["paper","▢","Paper"],["ink","■","Ink"]];
  async function drawRd(st,bg){
    const W=1080,H=1920, cv=document.createElement("canvas"); cv.width=W; cv.height=H; const c=cv.getContext("2d");
    const cs=getComputedStyle(document.documentElement), pop=(cs.getPropertyValue("--pop")||"#F2D21B").trim()||"#F2D21B", popInk=(cs.getPropertyValue("--pop-ink")||"#1A1A1A").trim()||"#1A1A1A";
    const dark=bg==="ink", PAPER=dark?"#141414":"#E8E6DF", CARD=dark?"#1E1E1E":"#F3F1EA", INK=dark?"#ECECE4":"#1A1A1A", MUT=dark?"#ABA9A0":"#55524A";
    const D='"Saira","Lexend",system-ui,sans-serif', M='"Space Mono",ui-monospace,Menlo,monospace';
    try{ await Promise.all(["300 150px Saira","700 64px Saira","400 28px \"Space Mono\"","700 28px \"Space Mono\""].map(f=>document.fonts.load(f))); }catch(e){}
    c.fillStyle=PAPER; c.fillRect(0,0,W,H);
    /* grain */
    for(let i=0;i<46000;i++){ c.fillStyle=(Math.random()<.5?(dark?"rgba(255,255,255,":"rgba(0,0,0,"):(dark?"rgba(0,0,0,":"rgba(255,255,255,"))+(Math.random()*.12+.03)+")"; c.fillRect(Math.random()*W,Math.random()*H,2,2); }
    const box=(x,y,w,h,fill,sh)=>{ if(sh){ c.fillStyle=dark?"rgba(0,0,0,.6)":"rgba(26,26,26,.85)"; c.fillRect(x+12,y+14,w,h); } c.fillStyle=fill; c.fillRect(x,y,w,h); c.lineWidth=4; c.strokeStyle=INK; c.strokeRect(x,y,w,h); };
    const L=72; c.textAlign="left"; c.textBaseline="alphabetic";
    /* header: logo block + meta line */
    c.font="300 64px "+D; const lw=c.measureText("HIBI").width+40; c.fillStyle=pop; c.fillRect(L,70,lw,86); c.fillStyle=popInk; c.fillText("HIBI",L+20,138);
    c.fillStyle=INK; c.font="700 44px "+D; c.fillText("日々",L+lw+18,134);
    c.textAlign="right"; c.font="400 26px "+M; c.fillStyle=MUT; c.fillText("DAY BY DAY",W-L,104); c.fillText("/ MONTHLY RECAP",W-L,140); c.textAlign="left";
    c.fillStyle=INK; c.fillRect(L,190,W-2*L,4);
    c.font="400 28px "+M; c.fillStyle=MUT; c.fillText("MY",L,262);
    c.font="300 150px "+D; c.fillStyle=INK; let mt=st.month.toUpperCase(); while(c.measureText(mt).width>W-2*L&&parseInt(c.font)>80) c.font=(parseInt(c.font)-8)+"px "+D; c.fillText(mt,L,396);
    const yw=c.measureText(mt).width; c.fillStyle=pop; c.fillRect(L,410,Math.min(yw,W-2*L),22);
    c.font="700 30px "+M; c.fillStyle=INK; c.fillText(String(st.y)+" · ON HIBI",L,480);
    let by=530;
    const useRoom=bg==="room"&&st.room&&window.csBuddy&&window.csBuddy.scene;
    if(useRoom||(st.lvl&&window.csBuddy)){
      const sh=useRoom?400:380, sw=useRoom?Math.round(sh*40/26):380, sx=L;
      box(sx,by,sw,sh,CARD,true);
      try{ c.imageSmoothingEnabled=false; if(useRoom) c.drawImage(await svgImg(window.csBuddy.scene(),sw,sh),sx,by,sw,sh); else c.drawImage(await svgImg(window.csBuddy.portrait(),300,330),sx+40,by+24,300,330); }catch(e){}
      c.lineWidth=4; c.strokeStyle=INK; c.strokeRect(sx,by,sw,sh);
      const tx=useRoom?L:sx+sw+40, ty=useRoom?by+sh+70:by+120;
      c.fillStyle=INK; c.font="700 54px "+D; c.fillText(String(st.bname).toUpperCase().slice(0,14),tx,ty);
      c.font="400 28px "+M; c.fillStyle=MUT; c.fillText("FRIENDSHIP",tx,ty+52);
      c.font="700 30px "+M; const lt="LEVEL "+st.lvl, ltw=c.measureText(lt).width+28; c.fillStyle=pop; c.fillRect(tx,ty+72,ltw,50); c.fillStyle=popInk; c.fillText(lt,tx+14,ty+108);
      by=useRoom?ty+150:by+sh+50;
    }
    let ms=modules(st); const gx=36, cw=(W-2*L-gx)/2, gy=36, MINH=170;
    const fits=(n,extra)=>{ const rows=Math.ceil(n/2); return H-200-(by+extra)-gy*rows>=rows*MINH; };
    let showNew=!!st.newest&&fits(ms.length,150);
    while(ms.length>2&&!fits(ms.length,showNew?150:0)) ms=ms.slice(0,ms.length-(ms.length%2?1:2));
    if(showNew){ c.font="400 26px "+M; c.fillStyle=MUT; c.fillText("NEWEST WORD",L,by+30); c.font="700 64px "+D; c.fillStyle=INK; const nw="“"+String(st.newest).slice(0,24)+"”"; const ww=Math.min(c.measureText(nw).width,W-2*L);
      c.fillStyle=pop; c.fillRect(L,by+98,ww,14); c.fillStyle=INK; c.fillText(nw,L,by+92,W-2*L); by+=160; }
    const avail=H-200-by, rows=Math.ceil(ms.length/2), chh=Math.max(MINH,Math.min(rows>2?230:300,Math.floor((avail-gy*rows)/Math.max(1,rows))));
    ms.forEach((k,i)=>{ const last=i===ms.length-1&&ms.length%2===1, w=last?W-2*L:cw, x=last?L:L+(i%2)*(cw+gx), y=by+Math.floor(i/2)*(chh+gy);
      box(x,y,w,chh,i===0?pop:CARD,true);
      c.fillStyle=i===0?popInk:INK; c.font="400 26px "+M; c.fillText("0"+(i+1)+" /",x+26,y+48);
      c.font="700 "+Math.round(chh*.42)+"px "+D; c.fillText(k.n,x+26,y+chh*.66);
      c.font="700 26px "+M; c.fillText(String(k.t).toUpperCase(),x+26,y+chh-28,w-52); });
    if(!ms.length){ c.fillStyle=INK; c.font="700 64px "+D; c.fillText("A FRESH START.",L,by+120); c.font="400 30px "+M; c.fillStyle=MUT; c.fillText("NEXT MONTH IS YOURS",L,by+176); }
    /* footer: rule, barcode, credit */
    c.fillStyle=INK; c.fillRect(L,H-170,W-2*L,4);
    let bx=L; for(let i=0;i<34;i++){ const bw=[3,6,9][i%3*((i*7)%3)%3]||4; c.fillRect(bx,H-136,bw,70); bx+=bw+5+(i%4); }
    c.textAlign="right"; c.font="700 32px "+M; c.fillText("HIBI 日々 BY NOA",W-L,H-104); c.font="400 28px "+M; c.fillStyle=MUT; c.fillText("@LEARNWITHNOA",W-L,H-66); c.textAlign="left";
    return cv;
  }
  async function draw(st,bg){
    if(RD()&&bg!=="night"&&!BG[bg]) return drawRd(st,bg);
    const W=1080,H=1920, cv=document.createElement("canvas"); cv.width=W; cv.height=H; const c=cv.getContext("2d");
    const useRoom=bg==="room"&&st.room&&window.csBuddy&&window.csBuddy.scene;
    const cols=BG[useRoom?"night":bg]||BG.night;
    const g=c.createLinearGradient(0,0,W,H); g.addColorStop(0,cols[0]); g.addColorStop(.55,cols[1]); g.addColorStop(1,cols[2]); c.fillStyle=g; c.fillRect(0,0,W,H);
    for(let i=0;i<60;i++){ c.fillStyle="rgba(255,255,255,"+(Math.random()*.45+.12)+")"; const s=Math.random()*4+1; c.fillRect(Math.random()*W,Math.random()*H*.5,s,s); }
    const F='system-ui,-apple-system,"Segoe UI",Roboto,"Hiragino Sans","Noto Sans JP",sans-serif';
    c.textAlign="center"; c.fillStyle="rgba(255,255,255,.75)"; c.font="700 40px "+F; c.fillText("MY "+st.month.toUpperCase()+" "+st.y,W/2,160);
    c.fillStyle="#FFFFFF"; c.font="800 96px "+F; c.fillText("on Hibi 日々",W/2,270);
    let by=330;
    if(useRoom){
      const sh=460, sw=Math.round(sh*40/26), sx=(W-sw)/2;
      try{ c.save(); rr(c,sx,by,sw,sh,40); c.clip(); c.imageSmoothingEnabled=false; c.drawImage(await svgImg(window.csBuddy.scene(),sw,sh),sx,by,sw,sh); c.restore(); rr(c,sx,by,sw,sh,40); c.strokeStyle="rgba(255,255,255,.35)"; c.lineWidth=4; c.stroke(); }catch(e){}
      by+=sh+66; c.fillStyle="#FFFFFF"; c.font="800 50px "+F; c.fillText(st.bname+"  ·  💛 Level "+st.lvl,W/2,by); by+=50;
    } else if(st.lvl&&window.csBuddy){
      rr(c,270,by,540,470,48); c.fillStyle="rgba(255,255,255,.1)"; c.fill();
      try{ c.imageSmoothingEnabled=false; c.drawImage(await svgImg(window.csBuddy.portrait(),400,440),370,by+24,340,374); }catch(e){}
      c.fillStyle="#FFFFFF"; c.font="800 50px "+F; c.fillText(st.bname,W/2,by+440); by+=470;
      c.fillStyle="#FFD86B"; c.font="700 40px "+F; c.fillText("💛 Friendship level "+st.lvl,W/2,by+66); by+=96;
    } else by+=20;
    let ms=modules(st); const cw=440, ch=200, gx=50, gy=28, x0=(W-cw*2-gx)/2, MINH=190;
    const fits=(n,extra)=>{ const rows=Math.ceil(n/2); return H-180-(by+extra)-gy*rows-20>=rows*MINH; };
    let showNew=!!st.newest&&fits(ms.length,128);
    while(ms.length>2&&!fits(ms.length,showNew?128:0)) ms=ms.slice(0,ms.length-(ms.length%2?1:2));
    if(showNew){ const y=by+20; rr(c,x0,y,cw*2+gx,120,36); c.fillStyle="rgba(255,255,255,.14)"; c.fill(); c.fillStyle="rgba(255,255,255,.7)"; c.font="600 30px "+F; c.fillText("Newest word this month",W/2,y+46); c.fillStyle="#FFFFFF"; c.font="800 48px "+F; c.fillText("“"+String(st.newest).slice(0,28)+"”",W/2,y+98); by=y+120+8; }
    const avail=H-180-by-20, rows=Math.ceil(ms.length/2), chh=Math.max(MINH,Math.min(ch,Math.floor((avail-gy*rows)/Math.max(1,rows))));
    ms.forEach((k,i)=>{ const last=i===ms.length-1&&ms.length%2===1, x=last?(W-cw)/2:x0+(i%2)*(cw+gx), y=by+20+Math.floor(i/2)*(chh+gy);
      rr(c,x,y,cw,chh,36); c.fillStyle="rgba(255,255,255,.12)"; c.fill();
      c.fillStyle="#FFFFFF"; c.font="50px "+F; c.fillText(k.ico,x+cw/2,y+chh*.33); c.font="800 64px "+F; c.fillText(k.n,x+cw/2,y+chh*.66); c.fillStyle="rgba(255,255,255,.75)"; c.font="600 29px "+F; c.fillText(k.t,x+cw/2,y+chh*.87); });
    if(!ms.length){ c.fillStyle="#FFFFFF"; c.font="700 46px "+F; c.fillText("A fresh start.",W/2,by+120); c.fillStyle="rgba(255,255,255,.75)"; c.font="600 36px "+F; c.fillText("Next month is yours 💪",W/2,by+176); }
    c.fillStyle="#FFFFFF"; c.font="700 40px "+F; c.fillText("Hibi 日々 by Noa",W/2,H-110); c.fillStyle="rgba(255,255,255,.7)"; c.font="600 34px "+F; c.fillText("@learnwithnoa",W/2,H-62);
    return cv;
  }
  async function open(off){
    const st=stats(off), rd=RD(), LIST=rd?BGS_RD:BGS; let bg=localStorage.getItem(rd?"ncs-recap-bg-rd":"ncs-recap-bg")||(st.room?"room":rd?"paper":"night"); if(bg==="room"&&!st.room) bg=rd?"paper":"night"; if(!LIST.some(b=>b[0]===bg)) bg=rd?"paper":"night";
    const fname="hibi-"+st.month.toLowerCase()+"-"+st.y+".png", canShare=!!(navigator.canShare&&window.File);
    const dl=csDialog('<h3 style="margin:0 0 10px">📸 Your '+esc(st.month)+' recap</h3><img id="rcImg" alt="Your '+esc(st.month)+' recap" style="width:100%;max-width:300px;aspect-ratio:9/16;display:block;margin:0 auto 12px;border-radius:14px;background:#16235A">'+
      '<div class="rc-bgs" role="group" aria-label="Background">'+LIST.filter(b=>b[0]!=="room"||st.room).map(b=>'<button type="button" class="rc-bg" data-rcbg="'+b[0]+'" aria-pressed="'+(b[0]===bg)+'" title="'+b[2]+'"><span aria-hidden="true">'+b[1]+'</span> '+b[2]+'</button>').join("")+'</div>'+
      '<p class="muted" style="margin:10px 0 12px;font-size:14px">Share it in your Instagram stories and tag <b>@learnwithnoa</b>! 💛</p>'+
      '<div class="note-actions" style="justify-content:center">'+(canShare?'<button class="pill-btn pill-green" type="button" data-rcshare>Share</button>':"")+'<a class="pill-btn'+(canShare?"":" pill-green")+'" id="rcDl" download="'+fname+'" style="text-decoration:none">Download</a>'+(off===0?'<button class="swap" type="button" data-rcprev>Last month</button>':'')+'</div>',{cls:"rc-dlg"});
    let url="";
    const paint=async()=>{ url=(await draw(st,bg)).toDataURL("image/png"); const im=dl.el.querySelector("#rcImg"); if(im) im.src=url; const a=dl.el.querySelector("#rcDl"); if(a) a.href=url; };
    await paint();
    dl.el.addEventListener("click",async e=>{
      const b=e.target.closest("[data-rcbg]"); if(b){ bg=b.dataset.rcbg; try{ localStorage.setItem(rd?"ncs-recap-bg-rd":"ncs-recap-bg",bg); }catch(er){} dl.el.querySelectorAll("[data-rcbg]").forEach(x=>x.setAttribute("aria-pressed",x===b)); await paint(); return; }
      if(e.target.closest("[data-rcprev]")){ dl.close(); open(-1); return; }
      if(!e.target.closest("[data-rcshare]")) return;
      try{ const blob=await (await fetch(url)).blob(); const f=new File([blob],fname,{type:"image/png"}); if(navigator.canShare({files:[f]})) await navigator.share({files:[f],title:"My "+st.month+" on Hibi"}); else { const a=document.createElement("a"); a.href=url; a.download=fname; a.click(); } }catch(er){}
    });
  }
  window.csRecap=open;
  document.addEventListener("click",e=>{ const b=e.target.closest("[data-recap]"); if(!b) return; e.preventDefault(); open(b.dataset.recap==="prev"?-1:0); });
  /* at the start of a month, the buddy offers last month's recap (once) */
  setTimeout(()=>{ try{
    const d=new Date(); if(d.getDate()>7) return;
    const p=new Date(); p.setDate(1); p.setMonth(p.getMonth()-1); const pk=mkey(p);
    if(localStorage.getItem("cs-recap-offer")===pk) return;
    const st=stats(-1); if(!st.words&&!st.days&&!st.rounds) return;
    localStorage.setItem("cs-recap-offer",pk);
    if(window.csBuddy&&window.csBuddy.say) window.csBuddy.say("📸 Your <b>"+st.month+"</b> recap is ready! Want to see it?",'<button class="bd-b go" type="button" data-recap="prev">See my recap</button>',12000);
  }catch(e){} },7000);
})();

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

/* offline support */
if("serviceWorker" in navigator&&location.protocol==="https:"){ window.addEventListener("load",()=>{ navigator.serviceWorker.register("sw.js").catch(()=>{}); }); }
window.addEventListener("offline",()=>toast("You're offline. Your saved words and notes still work, and everything syncs when you're back online."));
/* ---------- look up any word: double-click (computer) or press and hold (phone) ---------- */
(function(){
  const on=()=>{ try{ return !window.csComfort||window.csComfort.get().lookup!==false; }catch(e){ return true; } };
  const fine=matchMedia("(pointer:fine)").matches;
  const cache={};
  let box=null, cur="";
  function skip(el){ return !el||!!el.closest("input,textarea,select,button,a,[contenteditable=true],.lk-box,.cs-panel,.music-panel,.bd-modal,.bd-bub,.qa,#welcome,#whatsnew,.cs-dlg,.flashcard,.park-b,nav.side,header.top"); }
  function pickText(){
    const sel=window.getSelection(); if(!sel||sel.isCollapsed) return null;
    /* snap to whole words, so "Looking forwar" becomes "Looking forward" */
    let raw=String(sel.toString());
    try{ const rg=sel.getRangeAt(0).cloneRange(), L=/[\p{L}'’-]/u;
      if(rg.startContainer.nodeType===3){ const tx=rg.startContainer.nodeValue; let i=rg.startOffset; while(i>0&&L.test(tx[i-1])) i--; rg.setStart(rg.startContainer,i); }
      if(rg.endContainer.nodeType===3){ const tx=rg.endContainer.nodeValue; let j=rg.endOffset; while(j<tx.length&&L.test(tx[j])) j++; rg.setEnd(rg.endContainer,j); }
      raw=rg.toString(); }catch(e){}
    const t=raw.replace(/\s+/g," ").trim().replace(/^[^\p{L}']+|[^\p{L}']+$/gu,"");
    if(!t||t.length>40||t.split(" ").length>4||!/\p{L}/u.test(t)) return null;
    const node=sel.anchorNode&&(sel.anchorNode.nodeType===1?sel.anchorNode:sel.anchorNode.parentElement);
    if(skip(node)) return null;
    let r=null; try{ r=sel.getRangeAt(0).getBoundingClientRect(); }catch(e){}
    const ctx=(node&&node.closest("p,li,td,.ps-sent,.vs-ex,div")||{}).textContent||"";
    return {t, r, ctx:ctx.replace(/\s+/g," ").trim().slice(0,220)};
  }
  let chip=null;
  function closeChip(){ if(chip){ chip.remove(); chip=null; } }
  function close(){ closeChip(); if(box){ box.remove(); box=null; cur=""; } }
  /* drag across a few words: offer a small "Look up" button (it doesn't open by itself, so copying still works) */
  function offer(p){
    closeChip(); if(!on()) return;
    chip=document.createElement("button"); chip.type="button"; chip.className="lk-chip"; chip.innerHTML="🔎 Look up <b>"+esc(p.t.length>24?p.t.slice(0,22)+"…":p.t)+"</b>";
    document.body.appendChild(chip);
    const r=p.r, w=chip.offsetWidth; chip.style.left=Math.max(8,Math.min(innerWidth-w-8,(r?r.left+r.width/2:innerWidth/2)-w/2))+"px"; chip.style.top=Math.max(8,(r?r.top:100)-chip.offsetHeight-8)+"px";
    chip.addEventListener("mousedown",e=>e.preventDefault());
    chip.addEventListener("click",e=>{ e.stopPropagation(); closeChip(); open(p); });
  }
  function place(r){
    if(!box) return; const w=Math.min(320,innerWidth-24); box.style.width=w+"px";
    let x=r?Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2)):(innerWidth-w)/2, y=r?r.bottom+10:120;
    box.style.left=x+"px"; box.style.top=y+"px";
    requestAnimationFrame(()=>{ if(!box) return; const h=box.offsetHeight; if(y+h>innerHeight-12&&r) box.style.top=Math.max(12,r.top-h-10)+"px"; });
  }
  function paint(d){
    if(!box) return;
    const have=(LS.get("ncs-words",[])||[]).some(x=>norm(x.w)===norm(d.w||cur));
    box.innerHTML='<button class="lk-x" type="button" aria-label="Close" data-lkx>×</button><div class="lk-w">'+esc(d.w||cur)+(d.pos?' <span class="pos">'+esc(d.pos)+'</span>':"")+'</div>'+
      (d.loading?'<p class="muted lk-p">Looking it up…</p>':
       d.err?'<p class="muted lk-p">'+esc(d.err)+'</p>':
       (d.meaning?'<p class="lk-p">'+esc(d.meaning)+'</p>':"")+(d.es?'<p class="lk-es">🇪🇸 '+esc(d.es)+'</p>':"")+(d.ex?'<p class="lk-ex">“'+esc(d.ex)+'”</p>':""))+
      '<div class="lk-acts">'+(have?'<span class="lk-have">✓ In My notebook</span>':'<button class="pill-btn pill-green" type="button" data-lksave>+ Save to My notebook</button>')+
      (window.csSpeak?'<button class="swap" type="button" data-lksay aria-label="Listen">🔊</button>':"")+
      '<a class="swap" href="https://www.wordreference.com/es/translation.asp?tranword='+encodeURIComponent(d.w||cur)+'" target="_blank" rel="noopener">WordReference ↗</a></div>';
    box._d=d;
  }
  async function open(p){
    if(!on()) return;
    close(); cur=p.t;
    box=document.createElement("div"); box.className="lk-box card"; box.setAttribute("role","dialog"); box.setAttribute("aria-label","Word lookup");
    document.body.appendChild(box); place(p.r);
    if(window.csUse) csUse("lookup");
    const key=p.t.toLowerCase();
    if(cache[key]){ paint(cache[key]); place(p.r); return; }
    if(!window.__csSample){ paint({w:p.t, err:"The dictionary needs internet right now. You can still save the word."}); place(p.r); return; }
    paint({w:p.t, loading:true}); place(p.r);
    const prompt="A Spanish-speaking (Chilean) English learner selected this word or expression on an English learning website: \""+p.t+"\". The sentence around it: \""+p.ctx+"\".\n"+
      "If it's English, explain it as used in that sentence. IMPORTANT: if the selected word is part of a phrasal verb, idiom or fixed expression in that sentence (for example \"figure\" in \"I can't figure out the answer\", or \"look\" in \"I'm looking forward to it\"), explain the WHOLE expression (\"figure out\", \"look forward to\") and use it as w. If it's Spanish, give the English for it.\n"+
      "Reply with ONLY a JSON object, no code fences: {\"w\": \"the English word or expression in its dictionary form (e.g. 'go' for 'went')\", \"pos\": \"noun, verb, adjective, phrasal verb, expression…\", \"meaning\": \"a short, simple English definition (A2-B1 level, max 15 words)\", \"es\": \"a natural Spanish translation\", \"ex\": \"a short, natural example sentence\"}";
    try{
      const r=await window.__csSample(prompt,{modelTier:"quick"});
      let j=null; try{ j=JSON.parse(String(r.text||"").replace(/^[^{]*/,"").replace(/[^}]*$/,"")); }catch(e){}
      if(!j||!j.meaning) throw new Error("bad");
      j.w=String(j.w||p.t).trim(); cache[key]=j; if(cur===p.t){ paint(j); place(p.r); }
    }catch(e){ if(cur===p.t){ paint({w:p.t, err:"Couldn't look it up right now. Try again in a moment."}); } }
  }
  if(fine){
    document.addEventListener("dblclick",e=>{ if(skip(e.target)) return; closeChip(); setTimeout(()=>{ const p=pickText(); if(p) open(p); },10); });
    document.addEventListener("mouseup",e=>{ if(e.detail>1||skip(e.target)||e.target.closest(".lk-chip")) return; setTimeout(()=>{ const p=pickText(); if(p&&p.t.includes(" ")) offer(p); else closeChip(); },10); });
  } else {
    let st=null;
    document.addEventListener("selectionchange",()=>{ clearTimeout(st); st=setTimeout(()=>{ const p=pickText(); if(p&&p.t!==cur) open(p); },700); });
  }
  document.addEventListener("click",e=>{
    if(chip&&!e.target.closest(".lk-chip")){ const sel=window.getSelection(); if(!sel||sel.isCollapsed) closeChip(); }
    if(!box) return;
    if(e.target.closest("[data-lkx]")){ close(); return; }
    if(e.target.closest("[data-lksay]")){ const d=box._d||{}; if(window.csSpeak) csSpeak(d.w||cur); return; }
    if(e.target.closest("[data-lksave]")){ const d=box._d||{}; if(typeof addWord==="function"&&addWord(d.w||cur,d.es||"",d.ex||"")){ paint(d); } return; }
    if(!e.target.closest(".lk-box")) close();
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&box) close(); });
  window.addEventListener("scroll",()=>{ if((box||chip)&&fine) close(); },{passive:true});
})();

document.getElementById("wGoFlash").addEventListener("click",()=>{ if(window.csPractice) window.csPractice("flash"); });
/* ---------------- import words ---------------- */
const impCard=document.getElementById("importCard"), impOpen=document.getElementById("impOpen"), impText=document.getElementById("impText"), impPrev=document.getElementById("impPreview");
function parseCSV(text,delim){
  const rows=[]; let row=[], cell="", q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){ cell+='"'; i++; } else q=false; } else cell+=c; }
    else if(c==='"' && cell==="") q=true;
    else if(c===delim){ row.push(cell); cell=""; }
    else if(c==="\n"){ row.push(cell); rows.push(row); row=[]; cell=""; }
    else if(c!=="\r") cell+=c;
  }
  row.push(cell); rows.push(row); return rows;
}
function parseImport(text){
  text=(text||"").replace(/\r\n?/g,"\n");
  let rows;
  if(text.includes("\t")) rows=parseCSV(text,"\t");
  else {
    const lines=text.split("\n").filter(l=>l.trim());
    const csvLike=lines.length && lines.filter(l=>/[,;]/.test(l)).length===lines.length && lines.every(l=>!/ = | - /.test(l));
    if(csvLike){ const semi=(text.match(/;/g)||[]).length, com=(text.match(/,/g)||[]).length; rows=parseCSV(text, semi>com?";":","); }
    else rows=lines.map(l=>{ const m=l.match(/^(.+?)\s+(?:=|-|–|:)\s+(.+)$/); return m?[m[1],m[2]]:[l]; });
  }
  const out=[];
  rows.forEach(r=>{
    const c=r.map(x=>(x||"").replace(/\s+/g," ").trim().slice(0,240));
    const w=c[0]||""; if(!w) return;
    if(/^(english( word)?|word|words|english word \/ expression|spanish translation|be careful)/i.test(w) && /translation|spanish|español|meaning|example|^$/i.test((c[1]||"")+" ")) return;
    if(/^(english word|english word \/ expression)$/i.test(w)) return;
    out.push({w,m:c[1]||"",e:c[2]||""});
  });
  return out;
}
function impSummary(){
  const list=parseImport(impText.value);
  if(!impText.value.trim()){ impPrev.textContent=""; return list; }
  const have=new Set(words.map(x=>norm(x.w))); const seen=new Set();
  let fresh=0, dup=0; list.forEach(x=>{ const k=norm(x.w); if(have.has(k)||seen.has(k)) dup++; else { fresh++; seen.add(k); } });
  impPrev.innerHTML= list.length ? "Exactly as pasted: <b>"+fresh+"</b> new "+(fresh===1?"word":"words")+(dup?" · "+dup+" already in your list (skipped)":"")+"." : "Nothing to import yet. Check that each word is on its own line.";
  return list;
}
function toggleImport(open){ impCard.hidden=!open; impOpen.setAttribute("aria-expanded",open?"true":"false"); if(open) setTimeout(()=>impText.focus(),20); }
impOpen.addEventListener("click",()=>toggleImport(impCard.hidden));
document.getElementById("impClose").addEventListener("click",()=>toggleImport(false));
impText.addEventListener("input",impSummary);
document.getElementById("impFile").addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0]; if(!f) return;
  const rd=new FileReader(); rd.onload=()=>{ impText.value=String(rd.result||""); impSummary(); }; rd.onerror=()=>toast("Couldn't read that file. Try copying and pasting instead."); rd.readAsText(f); e.target.value="";
});
document.getElementById("impBtn").addEventListener("click",()=>{
  const list=parseImport(impText.value);
  if(!list.length){ impPrev.textContent="Paste your words first."; impText.focus(); return; }
  const have=new Set(words.map(x=>norm(x.w))); let n=0; const base=Date.now();
  const newIds=[]; list.forEach((x,i)=>{ const k=norm(x.w); if(have.has(k)) return; have.add(k); const id=(base+i).toString(36)+Math.random().toString(36).slice(2,6); newIds.push(id); words.push({id,w:x.w,m:x.m,e:x.e,t:base-(list.length-i),imp:true}); n++; }); setTimeout(()=>{ if(window.queueEnrich) window.queueEnrich(newIds); },50);
  const ok=LS.set("ncs-words",words);
  impText.value=""; renderWords(); fcShuffle(); renderFlash();
  impPrev.innerHTML= n ? "✓ Imported <b>"+n+"</b> "+(n===1?"word":"words")+(ok?"":" (but this browser blocks storage, so they won't be kept)")+'. <button class="foot-link" type="button" data-go="quiz">Practice them with flashcards →</button>' : "All of those words were already in your list.";
  toast(n? "Imported "+n+(n===1?" word":" words") : "Nothing new to import");
});


/* ---------- level: beginner mode (more Spanish, simpler examples) ---------- */
const csBeginner=()=>LS.get("ncs-level","normal")==="beginner";
function applyLevel(){ document.documentElement.classList.toggle("cs-beginner",csBeginner()); }
applyLevel();
if(csBeginner()){ try{ fcSpanishFirst=true; }catch(e){} }
window.csSetLevel=function(on){
  LS.set("ncs-level",on?"beginner":"normal"); applyLevel();
  try{ fcSpanishFirst=!!on; fcFlipped=false; renderFlash(); }catch(e){}
  toast(on?"🌱 Modo principiante activado · Beginner mode on":"Beginner mode off");
  try{ document.dispatchEvent(new Event("cs-level")); }catch(e){}
};

/* ---------- AI helpers ---------- */
const aiOK=()=>typeof window.__csSample==="function";
function aiJSON(t){
  t=String(t||"").replace(/```(?:json)?/gi,"");
  const a=t.indexOf("["), o=t.indexOf("{");
  const s= a>=0&&(o<0||a<o) ? t.slice(a,t.lastIndexOf("]")+1) : t.slice(o,t.lastIndexOf("}")+1);
  try{ return JSON.parse(s); }catch(e){ return null; }
}
const POS_LIST=["noun","verb","adjective","adverb","phrasal verb","idiom","expression","collocation","preposition","conjunction","pronoun","interjection"];
const exampleRule=()=>csBeginner()
  ? "Example sentences: very short and simple, A1 to A2 level, 4 to 8 words, everyday topics."
  : "Example sentences: natural and useful, B1 to B2 level, 8 to 15 words.";
/* students can write their own example sentences: then the AI leaves them empty */
const noEx=()=>LS.get("ncs-noex",false)===true;
window.csNoEx=noEx;
const FILLF=["m","def","pos","e","pr"];
/* pronunciation only for single words, phrasal verbs and short expressions */
const isShort=x=>{ const w=String(x&&x.w||"").trim(); return !!w&&w.length<=32&&w.split(/\s+/).length<=3&&!/[.?!]$/.test(w); };
const fillF=()=>{ const v=LS.get("ncs-fillf",null); if(!Array.isArray(v)) return FILLF.filter(f=>f!=="e"||!noEx()); const o=v.filter(f=>FILLF.includes(f)); if(LS.get("ncs-fillf-v",0)<2&&!o.includes("pr")) o.push("pr"); return o; };
const missF=(x,fs)=>x&&x.w&&!x.sample&&fs.some(f=>f==="pr"?(isShort(x)&&!x.pr&&!x.prTried):!x[f]);
const PR_RULE="an easy pronunciation guide for a Spanish speaker: split the syllables with hyphens, write the STRESSED syllable in CAPITALS, use plain letters read the English way (no IPA symbols), keep phrasal verbs as separate words. Examples: leverage → LEV-er-ij, drawback → DRAW-bak, give up → giv UP, thought → thawt, comfortable → KUMF-ter-bul, schedule → SKEJ-ool";
const cleanPos=p=>{ p=String(p||"").toLowerCase().trim(); return POS_LIST.includes(p)?p:(p.includes("phrasal")?"phrasal verb":p.slice(0,20)); };
function saveWordsNow(){ LS.set("ncs-words",words); try{ renderWords(); fcShuffle(); renderFlash(); }catch(e){} updFill(); }
/* "✨ Fill in missing details" shows only when some words (not the ones auto-fill is still working on) miss something */
function updFill(){ const b=document.getElementById("wTidy"); if(!b) return; let n=0; try{ const fs=fillF(), now=Date.now(); n=fs.length?words.filter(x=>missF(x,fs)&&(x.ai||now-(+x.t||0)>90000)).length:0; }catch(e){} const c=b.querySelector(".aif-n"); if(c){ c.textContent=n?String(n):""; c.title=n?n+(n===1?" word is":" words are")+" missing details":""; } }
setInterval(()=>{ const v=document.getElementById("v-words"); if(v&&!v.hidden) updFill(); },5000);

/* ---------- fill in the details of each word (part of speech, meaning, translation, example) ---------- */
async function enrichBatch(list,fs){
  fs=fs||fillF(); const want=f=>fs.includes(f);
  const items=list.map(x=>({id:x.id,word:x.w,spanish:x.m||"",example:x.e||"",short:isShort(x)}));
  const p="You help a Spanish-speaking learner of English (from Chile) build their vocabulary list. For EACH item return:\n"+
    (want("pos")?"- pos: the part of speech, one of: "+POS_LIST.join(", ")+"\n":"- pos: always an empty string\n")+
    (want("def")?"- def: a very short, simple English meaning (max 10 words, no quotes). If \"spanish\" is not empty, give the meaning that matches that Spanish translation (many words have several meanings)\n":"- def: always an empty string\n")+
    (want("m")?"- es: a natural Spanish translation ONLY if \"spanish\" is empty, otherwise an empty string\n":"- es: always an empty string\n")+
    (!want("e")?"- ex: always an empty string (the student writes their own examples)\n":"- ex: an example sentence using the word ONLY if \"example\" is empty, otherwise an empty string. "+exampleRule()+"\n")+
    (want("pr")?"- pr: ONLY if \"short\" is true, "+PR_RULE+". If \"short\" is false: an empty string\n":"- pr: always an empty string\n")+
    (want("def")?"- mix: ONLY when Spanish speakers very often confuse this word with a similar-looking English word or expression (e.g. catch on / catch up, borrow / lend, embarrassed / pregnant): {\"w\":\"the look-alike\",\"es\":\"its Spanish meaning, 2-5 words\"}. Otherwise null. Most words get null.\n":"- mix: always null\n")+
    (want("def")?"- uses: the OTHER common uses of exactly this word or expression (another part of speech, e.g. run → a run; a different common meaning, e.g. fine → a fine; or a very common phrasal verb or idiom built on it, e.g. run → run out of), NOT the one in def. Max 3, most useful first, skip rare or technical ones; most words get an empty list. Each: {\"pos\":\"one of the parts of speech above\",\"w\":\"how it looks in that use, e.g. a run, run out of\",\"def\":\"max 10 words\",\"es\":\"Spanish, 1-5 words\",\"ex\":\"a natural example, "+(csBeginner()?"A2, 4 to 8 words":"B1-B2, 8 to 15 words")+"\"}\n":"")+
    "Use American English. Never change the student's word. Reply with ONLY a JSON array like [{\"id\":\"...\",\"pos\":\"...\",\"def\":\"...\",\"es\":\"...\",\"ex\":\"...\",\"pr\":\"...\",\"mix\":null"+(want("def")?",\"uses\":[]":"")+"}].\n\nITEMS:\n"+JSON.stringify(items);
  const r=await window.__csSample(p);
  const arr=aiJSON(r&&r.text); if(!Array.isArray(arr)) throw new Error("The AI's answer didn't make sense");
  let n=0;
  arr.forEach(a=>{ const x=words.find(w=>w.id===a.id); if(!x) return;
    if(want("pos")&&a.pos&&!x.pos) x.pos=cleanPos(a.pos);
    if(want("def")&&a.def&&!x.def) x.def=String(a.def).trim().slice(0,140);
    if(want("m")&&!x.m&&a.es) x.m=String(a.es).trim().slice(0,140);
    if(want("e")&&!x.e&&a.ex){ x.e=String(a.ex).trim().slice(0,220); x.aiEx=1; }
    if(want("pr")&&isShort(x)&&!x.pr){ const v=String(a.pr||"").replace(/[\/\[\]]/g,"").trim().slice(0,60); if(v) x.pr=v; else x.prTried=1; }
    if(want("def")&&Array.isArray(a.uses)&&!Array.isArray(x.senses)) x.senses=cleanUses(a.uses,x);
    if(want("def")){ const mx=a.mix&&typeof a.mix==="object"&&a.mix.w?{w:String(a.mix.w).trim().slice(0,40),es:String(a.mix.es||"").trim().slice(0,60)}:null; if(mx&&norm(mx.w)!==norm(x.w)) x.mix=mx; else delete x.mix; }
    if(!(fs.length===1&&fs[0]==="pr")) x.ai=1; n++; });
  saveWordsNow();
  return n;
}
/* Nov 27 2026: 🔀 Other meanings (in a word's edit form): the other common meanings of a word, looked up once and kept on the word (x.senses) */
window.__wSenses=async function(x){
  if(!aiOK()) throw new Error("no AI");
  const p="A Spanish-speaking learner of English (from Chile) saved this word in their vocabulary list:\n"+JSON.stringify({word:x.w,spanish:x.m||"",meaning:x.def||""})+
    "\nList the OTHER common meanings or uses of exactly this word or expression (a different meaning, or the same word as another part of speech), NOT the one that matches their Spanish translation. Max 3, the most useful first; skip rare or technical ones. For each: pos (one of: "+POS_LIST.join(", ")+"), def (a very short, simple English meaning, max 10 words), es (natural Spanish translation, 1-5 words), ex (a natural example sentence, "+(csBeginner()?"A2 level, 4 to 8 words":"B1 to B2 level, 8 to 15 words")+"). If the word really has only one common meaning, return an empty list. Use American English. Reply with ONLY a JSON array like [{\"pos\":\"...\",\"def\":\"...\",\"es\":\"...\",\"ex\":\"...\"}].";
  const r=await window.__csSample(p);
  const arr=aiJSON(r&&r.text); if(!Array.isArray(arr)) throw new Error("The AI's answer didn't make sense");
  return cleanUses(arr,x);
};
function cleanUses(arr,x){ return (arr||[]).filter(s=>s&&typeof s==="object"&&s.def).slice(0,3).map(s=>Object.assign({pos:cleanPos(s.pos),def:String(s.def).trim().slice(0,140),es:String(s.es||"").trim().slice(0,140),ex:String(s.ex||"").trim().slice(0,220)},
  s.w&&norm(s.w)!==norm(x.w)?{w:String(s.w).trim().slice(0,50)}:{})); }
/* Nov 29 2026: words saved before the pills existed get their other uses quietly, 15 at a time (a few batches each time Hibi opens) */
let usRuns=0, usBusy=false;
async function usesBackfill(){ if(usBusy||usRuns>=4||!aiOK()||window.__csViewAsMode||window.__csPreview) return; if(window.csBeginnerOn&&window.csBeginnerOn()) return;
  const list=words.filter(x=>x&&x.w&&!x.sample&&!Array.isArray(x.senses)&&(x.m||x.def)).slice(-15); if(!list.length) return;
  usBusy=true; usRuns++;
  try{
    const items=list.map(x=>({id:x.id,word:x.w,spanish:x.m||"",meaning:x.def||""}));
    const p="A Spanish-speaking learner of English (from Chile) has these words in their vocabulary list. For EACH, list the OTHER common uses of exactly this word or expression (another part of speech, e.g. run → a run; a different common meaning, e.g. fine → a fine; or a very common phrasal verb or idiom built on it, e.g. run → run out of), NOT the one that matches their Spanish and meaning. Max 3 per word, most useful first, skip rare or technical ones; most words get an empty list. Each use: {\"pos\":\"one of: "+POS_LIST.join(", ")+"\",\"w\":\"how it looks in that use\",\"def\":\"max 10 words\",\"es\":\"Spanish, 1-5 words\",\"ex\":\"a natural example, "+(csBeginner()?"A2, 4 to 8 words":"B1-B2, 8 to 15 words")+"\"}. Use American English. Reply with ONLY a JSON array like [{\"id\":\"...\",\"uses\":[]}].\n\nITEMS:\n"+JSON.stringify(items);
    const r=await window.__csSample(p); const arr=aiJSON(r&&r.text); if(!Array.isArray(arr)) throw new Error("bad answer");
    arr.forEach(a=>{ const x=words.find(w=>w&&a&&w.id===a.id); if(x&&!Array.isArray(x.senses)) x.senses=cleanUses(Array.isArray(a.uses)?a.uses:[],x); });
    LS.set("ncs-words",words); renderWords();
  }catch(e){ console.warn("other uses",e); }
  usBusy=false; if(usRuns<4) setTimeout(usesBackfill,5000); }
setTimeout(()=>{ if(aiOK()) usesBackfill(); },15000);
window.addEventListener("cs-sample-ready",()=>setTimeout(usesBackfill,8000));
/* auto-fill follows the student's ⚙️ Auto-fill choices (Nov 20 2026) */
const needsInfo=x=>x&&x.w&&!x.sample&&!x.ai&&missF(x,fillF());
let enrQ=new Set(), enrT=null, enrBusy=false;
function queueEnrich(ids){ ids.forEach(i=>enrQ.add(i)); clearTimeout(enrT); enrT=setTimeout(runEnrich,2200); }
async function runEnrich(){
  if(enrBusy) return; if(!aiOK()){ return; }
  const list=[...enrQ].map(i=>words.find(w=>w.id===i)).filter(needsInfo); enrQ.clear(); if(!list.length) return;
  enrBusy=true;
  try{ for(let i=0;i<list.length;i+=20) await enrichBatch(list.slice(i,i+20)); }catch(e){ console.warn("word details",e); }
  enrBusy=false;
}
window.addEventListener("cs-sample-ready",()=>{ if(enrQ.size) runEnrich(); prBackfill(); });
/* Nov 23 2026: words whose auto-fill failed (AI busy or couldn't connect) try again once each time Hibi opens (newest 20, last 30 days) */
setTimeout(()=>{ if(window.__csViewAsMode||window.__csPreview) return; try{ const ids=words.filter(x=>needsInfo(x)&&Date.now()-(+x.t||0)<30*864e5&&Date.now()-(+x.t||0)>90000).slice(-20).map(x=>x.id); if(ids.length) queueEnrich(ids); }catch(e){} },9000);
/* words saved before pronunciation existed get it quietly, a few at a time */
let prRuns=0, prBusy=false;
async function prBackfill(){ if(prBusy||prRuns>=3||!aiOK()) return; const fs=fillF(); if(!fs.includes("pr")) return;
  const list=words.filter(x=>x&&!x.sample&&isShort(x)&&!x.pr&&!x.prTried).slice(0,25); if(!list.length) return;
  prBusy=true; prRuns++; try{ await enrichBatch(list,["pr"]); }catch(e){ console.warn("pronunciation",e); } prBusy=false; if(prRuns<3) setTimeout(prBackfill,4000); }
setTimeout(()=>{ if(aiOK()) prBackfill(); },6000);
/* every word added from now on gets its details */
const _addWordPlain=addWord;
addWord=function(){ const before=words.length, r=_addWordPlain.apply(this,arguments); if(words.length>before) queueEnrich([words[words.length-1].id]); return r; };
window.csAddWord=function(){ return addWord.apply(this,arguments); };
/* is this word already in My notebook? (club/podcast word lists show "✓ In your notebook"; Laura, Dec 3 2026) */
window.csHasWord=w=>{ const k=norm(String(w||"").trim()); return !!k&&words.some(x=>norm(x.w)===k); };
/* for "Save all" + Undo on live boards: which words exist, and take back the ones just added */
window.csWordIds=()=>words.map(x=>x.id);
window.csWordById=id=>words.find(x=>x.id===id)||null;
window.csRemoveWords=ids=>{ const s=new Set(ids); let n=0; for(let i=words.length-1;i>=0;i--) if(s.has(words[i].id)){ words.splice(i,1); n++; } if(n){ LS.set("ncs-words",words); renderWords(); } return n; };

/* ---------- safety net for the AI tools: explain first, then keep an undo copy ---------- */
const UNDO_KEY="cs-words-undo";
function wordsSnapshot(what){ try{ localStorage.setItem(UNDO_KEY,JSON.stringify({t:Date.now(),what,words})); }catch(e){} showUndo(); }
function undoInfo(){ try{ const u=JSON.parse(localStorage.getItem(UNDO_KEY)||"null"); if(u&&Array.isArray(u.words)&&Date.now()-u.t<7*864e5) return u; }catch(e){} return null; }
function showUndo(){
  let b=document.getElementById("aiUndo"); const u=undoInfo(), anchor=document.getElementById("wTidy");
  if(!anchor) return;
  if(!b){ b=document.createElement("button"); b.className="swap"; b.type="button"; b.id="aiUndo"; anchor.insertAdjacentElement("afterend",b); }
  b.hidden=!u; if(u) { b.textContent="↩ Undo tidy up"; b.title="Put your words back the way they were before 🧹 Tidy up my words ("+new Date(u.t).toLocaleString()+")"; }
}
function undoWords(){
  const u=undoInfo(); if(!u){ toast("Nothing to undo"); return; }
  const d=csDialog('<h3 style="margin-top:0">↩ Undo?</h3><p>Your words go back to how they were on <b>'+esc(new Date(u.t).toLocaleString())+'</b>, before '+(u.what==="clean"?"🧹 <b>Clean up my words</b>":"✨ <b>Complete my words</b>")+'.</p><p class="muted" style="font-size:13.5px">Words you added after that stay in your list.</p><div class="note-actions"><button class="pill-btn pill-green" type="button" data-u="y">Yes, undo</button><button class="swap" type="button" data-u="n">Cancel</button></div>');
  d.el.addEventListener("click",e=>{ const b=e.target.closest("[data-u]"); if(!b) return; d.close(); if(b.dataset.u!=="y") return;
    const old=new Set(u.words.map(x=>x.id)), added=words.filter(x=>!old.has(x.id));
    words=u.words.concat(added); saveWordsNow(); try{ localStorage.removeItem(UNDO_KEY); }catch(er){} showUndo();
    const st=document.getElementById("aiStatus"); if(st){ st.hidden=false; st.textContent="↩ Undone. Your words are back the way they were."; } toast("Undone ↩"); });
}
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="aiNoEx"){ LS.set("ncs-noex",!!e.target.checked); const t=document.getElementById("aiExTxt"); if(t) t.hidden=!!e.target.checked; toast(e.target.checked?"✍️ The AI won't write example sentences for you":"The AI will add example sentences again"); } });
function askFirst(title,html,go,label){
  const d=csDialog('<h3 style="margin-top:0">'+title+'</h3>'+html+'<p class="muted" style="font-size:13.5px">If you don\'t like the result, you can undo it afterwards with <b>↩ Undo</b>.</p><div class="note-actions"><button class="pill-btn pill-green" type="button" data-a="y">'+label+'</button><button class="swap" type="button" data-a="n">Cancel</button></div>');
  d.el.addEventListener("click",e=>{ const b=e.target.closest("[data-a]"); if(!b) return; const el=d.el; if(b.dataset.a==="y"&&el.querySelector("[data-opt]")&&!el.querySelector("[data-opt]:checked")){ toast("Tick at least one thing first"); return; } d.close(); if(b.dataset.a==="y") go(el); });
}
/* checklists in the AI dialogs: "Select all" + live count */
document.addEventListener("change",e=>{
  const t=e.target; if(!t||!t.closest) return; const box=t.closest(".ai-opts"); if(!box) return;
  const opts=[...box.querySelectorAll("[data-opt]")], all=box.querySelector("[data-selall]");
  if(t.hasAttribute("data-selall")) opts.forEach(o=>o.checked=t.checked);
  if(all){ const n=opts.filter(o=>o.checked).length; all.checked=n===opts.length; all.indeterminate=n>0&&n<opts.length; }
  if(box.dataset.kind==="fill"){ const fs=opts.filter(o=>o.checked).map(o=>o.value), n=words.filter(x=>missF(x,fs)).length, c=document.getElementById("aiFillN"); if(c) c.textContent=n+(n===1?" word":" words"); }
});
const optList=(kind,items,on)=>'<div class="ai-opts" data-kind="'+kind+'"><label class="cs-chk ai-all"><input type="checkbox" data-selall'+(items.every(i=>on.includes(i[0]))?' checked':'')+'> <span><b>Select all</b></span></label>'+items.map(i=>'<label class="cs-chk"><input type="checkbox" data-opt value="'+i[0]+'"'+(on.includes(i[0])?' checked':'')+'> <span><b>'+i[1]+'</b>'+(i[2]?'<small>'+i[2]+'</small>':'')+'</span></label>').join("")+'</div>';
const AUTOF=[["m","Spanish translation"],["def","Simple meaning","A short, easy English meaning"],["pos","Word type","noun, verb, phrasal verb…"],["pr","Pronunciation","How to say it, like LEV-er-ij (single words and short expressions)"],["e","Example sentence","Untick it if you like writing your own"]];
const readOpts=el=>[...el.querySelectorAll("[data-opt]:checked")].map(o=>o.value);
const CLEANF=[["spell","Spelling","English and Spanish typos"],["caps","Capital letters & punctuation",""],["es","Wrong Spanish meanings",""],["gram","Grammar in example sentences","Sentences you wrote yourself are only suggested, never changed unless you tick them"],["miss","Missing translations & examples",""],["dups","Repeated words","The same word saved twice: keep one and combine their details"]];
const cleanF=()=>{ const v=LS.get("ncs-cleanf",null); return Array.isArray(v)?v:CLEANF.map(c=>c[0]); };
setTimeout(showUndo,0); setTimeout(updFill,0);

/* "Complete my words": fill in everything that's missing, in small batches */
async function completeAll(btn,fs,only){
  fs=fs||fillF();
  const list=words.filter(x=>missF(x,fs)&&(!only||only.has(x.id)));
  const st=document.getElementById("aiStatus");
  if(!list.length){ st.hidden=false; st.textContent="✓ All your words already have their details."; return; }
  if(!aiOK()){ st.hidden=false; st.textContent="The AI is still loading. Try again in a few seconds."; return; }
  btn.disabled=true; st.hidden=false; let done=0; wordsSnapshot("complete");
  try{
    for(let i=0;i<list.length;i+=20){ st.textContent="✨ Filling in your words… "+Math.min(i,list.length)+" of "+list.length; done+=await enrichBatch(list.slice(i,i+20),fs); }
    const nm={m:"Spanish translation",def:"simple meaning",pos:"word type",e:"example sentence",pr:"pronunciation"}, li=fs.map(f=>nm[f]);
    st.textContent="✓ Done! Filled in "+(li.length>1?li.slice(0,-1).join(", ")+" and "+li[li.length-1]:li[0])+" for "+done+(done===1?" word":" words")+". Anything you wrote yourself stayed the same.";
  }catch(e){ console.warn(e);
    /* Nov 23 2026: say clearly that it didn't work (a student thought "nothing happened") */
    st.innerHTML=(done?"✓ Filled in "+done+(done===1?" word":" words")+", then ":"")+"⚠️ "+(done?"the":"The")+" AI helper couldn't connect right now, so "+(done?"the rest weren't":"nothing was")+" filled in. <b>Reload the page and try again in a few minutes.</b> Words that still miss something also fill in by themselves the next time you open Hibi.";
    toast("⚠️ The AI helper couldn't connect. Try again in a few minutes."); }
  btn.disabled=false;
}

/* ---------- add many words: paste anything ---------- */
let impFound=[];
async function aiImport(){
  const txt=(impText.value||"").trim(), pick=document.getElementById("impPick");
  if(!txt){ impPrev.textContent="Paste your words first."; impText.focus(); return; }
  if(!aiOK()){ impPrev.innerHTML="The AI isn't ready yet. Use <b>Import exactly as pasted</b> below, or try again in a few seconds."; return; }
  const b=document.getElementById("impAI"); b.disabled=true; b.textContent="✨ Reading your list…"; pick.innerHTML=""; impPrev.textContent="";
  const p="A Spanish-speaking learner of English pasted this text to add words to their vocabulary list. It can be in any format: a list, a sheet, a chat message, notes.\n"+
    "Find every English word or expression they want to learn (single words, phrasal verbs, idioms, expressions). Rules:\n"+
    "- w: the English item, lowercase unless it's a name. Fix obvious typos. If they only wrote a Spanish word, translate it to English.\n"+
    "- m: the Spanish meaning: use theirs if they wrote one, otherwise translate.\n"+
    "- e: their example sentence if they wrote one, otherwise an empty string.\n"+
    "- Skip greetings, chit-chat and headings. Don't add items that aren't in the text.\n"+
    "Reply with ONLY a JSON array like [{\"w\":\"...\",\"m\":\"...\",\"e\":\"...\"}].\n\nTEXT:\n"+txt.slice(0,8000);
  let arr=null;
  let aiErr=null;
  try{ const r=await window.__csSample(p); arr=aiJSON(r&&r.text); }catch(e){ console.warn(e); aiErr=e; }
  b.disabled=false; b.textContent="✨ Find my words";
  if(!Array.isArray(arr)){ impPrev.innerHTML=window.__csAiWhy(aiErr)+" For now, you can use <b>Import exactly as pasted</b> below."; return; }
  const have=new Set(words.map(x=>norm(x.w))), seen=new Set();
  impFound=arr.filter(x=>x&&x.w&&String(x.w).trim()).map(x=>{ const w=String(x.w).trim().slice(0,120), k=norm(w); const dup=have.has(k)||seen.has(k); seen.add(k); return {w,m:String(x.m||"").trim().slice(0,140),e:String(x.e||"").trim().slice(0,220),dup}; });
  if(!impFound.length){ impPrev.textContent="I couldn't find any English words in that. Check what you pasted."; return; }
  renderImpPick();
}
function renderImpPick(){
  const pick=document.getElementById("impPick"), fresh=impFound.filter(x=>!x.dup).length;
  pick.innerHTML='<p class="imp-found">Found <b>'+impFound.length+'</b> '+(impFound.length===1?"word":"words")+(fresh<impFound.length?" · "+(impFound.length-fresh)+" already in your list":"")+'. Untick anything you don\'t want:</p>'+
    '<div class="imp-list">'+impFound.map((x,i)=>'<label class="imp-row'+(x.dup?" dup":"")+'"><input type="checkbox" data-imp="'+i+'"'+(x.dup?" disabled":" checked")+'><span><b>'+esc(x.w)+'</b>'+(x.m?' · '+esc(x.m):'')+(x.e?'<small>'+esc(x.e)+'</small>':'')+(x.dup?'<small>Already in your list</small>':'')+'</span></label>').join("")+'</div>'+
    '<div class="note-actions"><button class="pill-btn pill-green" type="button" id="impAdd">Add '+fresh+' '+(fresh===1?"word":"words")+'</button><button class="swap" type="button" id="impCancel">Cancel</button></div>';
}
document.getElementById("impAI").addEventListener("click",aiImport);
document.getElementById("impPick").addEventListener("change",()=>{ const n=[...document.querySelectorAll("#impPick [data-imp]:checked")].length, b=document.getElementById("impAdd"); if(b) b.textContent="Add "+n+" "+(n===1?"word":"words"); });
document.getElementById("impPick").addEventListener("click",e=>{
  if(e.target.closest("#impCancel")){ document.getElementById("impPick").innerHTML=""; impFound=[]; return; }
  if(!e.target.closest("#impAdd")) return;
  const idx=[...document.querySelectorAll("#impPick [data-imp]:checked")].map(c=>+c.dataset.imp);
  const have=new Set(words.map(x=>norm(x.w))), base=Date.now(), ids=[];
  idx.forEach((i,k)=>{ const x=impFound[i]; if(!x||have.has(norm(x.w))) return; have.add(norm(x.w)); const id=(base+k).toString(36)+Math.random().toString(36).slice(2,6); words.push({id,w:x.w,m:x.m,e:x.e,t:base-(idx.length-k),imp:true}); ids.push(id); });
  saveWordsNow(); impText.value=""; impFound=[]; document.getElementById("impPick").innerHTML="";
  impPrev.innerHTML= ids.length? "✓ Saved <b>"+ids.length+"</b> "+(ids.length===1?"word":"words")+". ✨ Their meanings and examples are being filled in. <button class=\"foot-link\" type=\"button\" data-go=\"quiz\">Practice them →</button>" : "Nothing new to add.";
  toast(ids.length?"Saved "+ids.length+(ids.length===1?" word":" words"):"Nothing new to save");
  if(ids.length) queueEnrich(ids);
});

/* ---------- words found in class notes ---------- */
window.csSuggestWords=async function(text,box,manual){
  box=box||document.getElementById("cnSuggest"); if(!box||!text||text.trim().length<12){ if(manual&&box){ box.hidden=false; box.innerHTML='<p class="muted" style="margin:0">This note is too short to find words in.</p>'; } return; }
  if(!aiOK()){ if(manual){ box.hidden=false; box.innerHTML='<p class="muted" style="margin:0">The AI is still loading. Try again in a few seconds.</p>'; } return; }
  box.hidden=false; box.innerHTML='<p class="muted" style="margin:0">✨ Looking for new words in your note…</p>';
  const p="These are class notes written by a Spanish-speaking learner of English (they can mix English and Spanish).\n"+
    "List the useful English vocabulary in them worth saving for study: words, phrasal verbs, idioms, collocations and expressions the student is learning or was corrected on.\n"+
    "Skip very basic words (like house, go, good, days of the week), names, and grammar labels (like 'present perfect'). Maximum 12 items. For each item:\n"+
    "w (the English word or expression, lowercase unless it's a name), m (Spanish meaning), pos (one of: "+POS_LIST.join(", ")+"), def (very short English meaning, max 10 words), e (an example from the notes if there is one, otherwise a new one. "+exampleRule()+"),\n"+
    "mn (the meaning or translation the STUDENT wrote for it in the notes, copied exactly, or \"\"), en (the example sentence the STUDENT wrote with it in the notes, copied exactly, or \"\"), bad (true only if the student's own meaning or example has a real mistake: wrong meaning or a clear grammar error; then m and e must be the corrected versions)\n"+
    "Reply with ONLY a JSON array. If there's nothing worth saving, reply [].\n\nNOTES:\n"+text.slice(0,6000);
  let arr=null;
  let aiErr=null;
  try{ const r=await window.__csSample(p); arr=aiJSON(r&&r.text); }catch(e){ console.warn(e); aiErr=e; }
  if(!Array.isArray(arr)){ if(manual){ box.innerHTML='<p class="muted" style="margin:0">'+window.__csAiWhy(aiErr)+'</p>'; } else box.hidden=true; return; }
  const have=new Set(words.map(x=>norm(x.w)));
  const list=arr.filter(x=>x&&x.w&&!have.has(norm(x.w))).slice(0,12);
  if(!list.length){ if(manual){ box.innerHTML='<div class="cn-sug-top"><span>✓ No new words in this note. You already have them all!</span><button class="tip-x" type="button" data-sug="x" aria-label="Close">×</button></div>'; } else box.hidden=true; return; }
  box._list=list;
  const own=list.filter(x=>(x.mn&&String(x.mn).trim())||(x.en&&String(x.en).trim())).length;
  box.innerHTML='<div class="cn-sug-top"><b>✨ I found '+list.length+' new '+(list.length===1?"word":"words")+' in your note</b><button class="tip-x" type="button" data-sug="x" aria-label="Close">×</button></div>'+
    (own?'<label class="cs-chk" style="margin:6px 0 8px"><input type="checkbox" data-sugown checked> <span><b>Keep what I wrote in my notes</b><small>Your own meanings and examples stay as you wrote them ('+own+(own===1?' word':' words')+'). If one has a mistake, you get the corrected version instead.</small></span></label>':'')+
    '<div class="imp-list">'+list.map((x,i)=>{ const mine=(x.mn&&String(x.mn).trim())||(x.en&&String(x.en).trim()), shownM=(!x.bad&&x.mn&&String(x.mn).trim())?x.mn:x.m; return '<label class="imp-row"><input type="checkbox" data-sugi="'+i+'" checked><span><b>'+esc(x.w)+'</b>'+(x.pos?' <span class="pos">'+esc(cleanPos(x.pos))+'</span>':'')+(shownM?' · '+esc(shownM):'')+(x.def?'<small>'+esc(x.def)+'</small>':'')+(mine?'<small class="sug-own">'+(x.bad?'✏️ Your note had a small mistake, so the corrected version will be saved':'📝 Your own '+(x.mn&&x.en?'meaning and example':x.mn?'meaning':'example')+' will be kept')+'</small>':'')+'</span></label>'; }).join("")+'</div>'+
    '<div class="note-actions"><button class="pill-btn pill-green" type="button" data-sug="add">Save to My notebook</button><button class="swap" type="button" data-sug="x">No thanks</button></div>';
};
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-sug]"); if(!b) return;
  const box=b.closest(".cn-sug")||document.getElementById("cnSuggest");
  if(b.dataset.sug==="x"){ box.hidden=true; box.innerHTML=""; return; }
  const idx=[...box.querySelectorAll("[data-sugi]:checked")].map(c=>+c.dataset.sugi), base=Date.now(), have=new Set(words.map(x=>norm(x.w))); let n=0;
  const ownBox=box.querySelector("[data-sugown]"), keepOwn=!ownBox||ownBox.checked;
  idx.forEach((i,k)=>{ const x=box._list[i]; if(!x||have.has(norm(x.w))) return; have.add(norm(x.w));
    const mn=String(x.mn||"").trim(), en=String(x.en||"").trim(), useOwn=keepOwn&&!x.bad;
    const m=(useOwn&&mn?mn:String(x.m||"").trim()).slice(0,140), ex=(useOwn&&en?en:(noEx()&&!en?"":String(x.e||"").trim())).slice(0,220);
    words.push(Object.assign({id:(base+k).toString(36)+Math.random().toString(36).slice(2,6),w:String(x.w).trim().slice(0,120),m,e:ex,pos:cleanPos(x.pos),def:String(x.def||"").trim().slice(0,140),t:base+k,ai:1,fromNote:1},useOwn&&en?{ownEx:1}:{})); n++; });
  const added=idx.map(i=>box._list[i]).filter(Boolean).map(x=>String(x.w).trim()).slice(0,n);
  saveWordsNow(); box.hidden=true; box.innerHTML="";
  if(!n){ toast("Nothing new to add"); return; }
  if(window.csUse) try{ window.csUse("word"); }catch(er){}
  const d=csDialog('<h3 style="margin-top:0">✅ Saved to My notebook</h3><p>'+n+(n===1?' new word is':' new words are')+' now in <b>My notebook</b>:</p><ul class="cs-added">'+added.map(w=>'<li>'+esc(w)+'</li>').join("")+'</ul><div class="note-actions"><button class="pill-btn pill-green" type="button" data-a="go">See my words</button><button class="swap" type="button" data-a="ok">OK</button></div>');
  d.el.addEventListener("click",ev=>{ const b2=ev.target.closest("[data-a]"); if(!b2) return; d.close(); if(b2.dataset.a==="go"&&typeof go==="function") go("words",true); });
  try{ document.dispatchEvent(new CustomEvent("cs-wordsadded",{detail:{n}})); }catch(er){}
});

/* ---------- clean up my words ---------- */
const dupKey=w=>norm(String(w||"").toLowerCase().replace(/\(.*?\)/g,"").replace(/^to\s+/,"").replace(/[^\p{L}\p{N}' ]+/gu," ").replace(/\s+/g," ").trim());
async function cleanUp(btn,co,only){
  co=co||cleanF(); const has=k=>co.includes(k);
  const list=words.filter(x=>x&&x.w&&!x.sample&&(!only||only.has(x.id)));
  if(!list.length){ toast("You don't have any words yet"); return; }
  const dlg=csDialog('<h3 style="margin-top:0">🧹 Tidy up my words</h3><div id="cuBody"><p>Checking your <b>'+list.length+'</b> words for spelling, punctuation, capital letters, missing translations and repeated words…</p><p class="muted" id="cuProg">Starting…</p></div>',{cls:"cu-dlg"});
  const body=dlg.el.querySelector("#cuBody"), prog=()=>dlg.el.querySelector("#cuProg");
  // 1) repeated words (done here, no AI needed)
  const groups={}; if(has("dups")) list.forEach(x=>{ const k=dupKey(x.w); if(k) (groups[k]=groups[k]||[]).push(x); });
  const dups=Object.values(groups).filter(g=>g.length>1).map(g=>{ const score=x=>["m","e","n","pos","def"].filter(f=>x[f]).length; const keep=g.slice().sort((a,b)=>score(b)-score(a)||(a.t||0)-(b.t||0))[0]; return {keep,drop:g.filter(x=>x!==keep)}; });
  // 2) fixes from the AI, 40 words at a time
  const fixes=[]; let failed=false;
  const aiRules=[has("spell")&&"- spelling mistakes (English or Spanish)",has("caps")&&"- capital letters: w lowercase unless it's a name or 'I'; example sentences start with a capital letter\n- punctuation: example sentences end with . ? or !; no stray symbols",has("es")&&"- a wrong Spanish meaning",has("gram")&&"- grammar mistakes in the example",has("miss")&&"- missing m: add the Spanish meaning",has("miss")&&!noEx()&&"- missing e: add a short example. "+exampleRule()].filter(Boolean);
  if(!aiRules.length){}
  else if(aiOK()){
    for(let i=0;i<list.length;i+=40){
      if(!document.body.contains(dlg.el)) return;
      const p2=prog(); if(p2) p2.textContent="✨ Checking words "+(i+1)+"–"+Math.min(i+40,list.length)+" of "+list.length+"…";
      const chunk=list.slice(i,i+40).map(x=>({id:x.id,w:x.w,m:x.m||"",e:x.e||"",own:!!(x.e&&!x.aiEx)}));
      const p="You are checking a Spanish-speaking learner's English vocabulary list. For each item: w = English word/expression, m = Spanish meaning, e = example sentence.\n"+
        "Find ONLY these kinds of problems and suggest fixes (ignore every other kind):\n"+aiRules.join("\n")+"\n"+
        "Example sentences the student wrote themselves (own=true) are theirs: only touch them if they have a clear mistake (wrong word, broken grammar, nonsense). Never rewrite them just to sound nicer.\n"+
        "Do NOT rewrite things that are already correct, and don't change the meaning. Reply with ONLY a JSON array of changes like [{\"id\":\"...\",\"field\":\"w\" or \"m\" or \"e\",\"to\":\"the corrected text\",\"why\":\"very short reason, max 6 words\"}]. If nothing needs fixing, reply [].\n\nWORDS:\n"+JSON.stringify(chunk);
      try{ const r=await window.__csSample(p); const arr=aiJSON(r&&r.text); if(Array.isArray(arr)) arr.forEach(c=>{ const x=words.find(w=>w.id===c.id); if(!x||!["w","m","e"].includes(c.field)) return; const from=String(x[c.field]||""), to=String(c.to||"").trim(); if(!to||to===from) return; fixes.push({id:c.id,field:c.field,from,to:to.slice(0,220),why:String(c.why||"").slice(0,60),own:c.field==="e"&&!!from&&!x.aiEx}); }); else failed=true; }
      catch(e){ console.warn(e); failed=true; }
    }
  } else failed=true;
  if(!document.body.contains(dlg.el)) return;
  if(!fixes.length&&!dups.length){ body.innerHTML='<p>✨ Your word list looks great. Nothing to fix!</p>'+(failed?'<p class="muted">(The AI couldn\'t check everything right now. Try again later for spelling checks.)</p>':''); return; }
  const fieldName={w:"word",m:"Spanish",e:"example"};
  const wName=id=>{ const x=words.find(w=>w.id===id); return x?x.w:""; };
  body.innerHTML='<p>Here\'s what I\'d change. <b>Nothing changes until you press Apply.</b> Untick anything you want to keep as it is.</p>'+
    (fixes.some(f=>!f.own)?'<h4>✏️ Fixes ('+fixes.filter(f=>!f.own).length+')</h4><div class="cu-list">'+fixes.map((f,i)=>f.own?'':'<label class="cu-row"><input type="checkbox" data-fx="'+i+'" checked><span><b>'+esc(wName(f.id))+'</b> · '+fieldName[f.field]+(f.why?' <small>('+esc(f.why)+')</small>':'')+'<br>'+(f.from?'<del>'+esc(f.from)+'</del> → ':'<i>missing</i> → ')+'<ins>'+esc(f.to)+'</ins></span></label>').join("")+'</div>':'')+
    (fixes.some(f=>f.own)?'<h4>✍️ Your own sentences ('+fixes.filter(f=>f.own).length+')</h4><p class="muted" style="font-size:13.5px;margin-top:0">These are sentences you wrote, and it looks like they have a mistake. <b>They stay exactly as you wrote them</b> unless you tick one.</p><div class="cu-list">'+fixes.map((f,i)=>!f.own?'':'<label class="cu-row"><input type="checkbox" data-fx="'+i+'"><span><b>'+esc(wName(f.id))+'</b>'+(f.why?' <small>('+esc(f.why)+')</small>':'')+'<br><del>'+esc(f.from)+'</del> → <ins>'+esc(f.to)+'</ins></span></label>').join("")+'</div>':'')+
    (dups.length?'<h4>🗂 Repeated words ('+dups.length+')</h4><div class="cu-list">'+dups.map((d,i)=>'<label class="cu-row"><input type="checkbox" data-dp="'+i+'" checked><span><b>'+esc(d.keep.w)+'</b> is in your list '+(d.drop.length+1)+' times. Keep one and combine their details.</span></label>').join("")+'</div>':'')+
    (failed?'<p class="muted" style="font-size:13px">The AI couldn\'t check every word right now, so some spelling fixes may be missing.</p>':'')+
    '<div class="note-actions" style="margin-top:12px"><button class="pill-btn pill-green" type="button" id="cuApply">Apply changes</button><button class="swap" type="button" id="cuNo">Cancel</button></div>';
  body.querySelector("#cuNo").addEventListener("click",dlg.close);
  body.querySelector("#cuApply").addEventListener("click",()=>{
    wordsSnapshot("clean");
    let nf=0, nd=0;
    body.querySelectorAll("[data-fx]:checked").forEach(c=>{ const f=fixes[+c.dataset.fx], x=words.find(w=>w.id===f.id); if(x){ x[f.field]=f.to; if(f.field==="w"){ delete x.pos; delete x.def; delete x.ai; } nf++; } });
    const drop=new Set();
    body.querySelectorAll("[data-dp]:checked").forEach(c=>{ const d=dups[+c.dataset.dp]; d.drop.forEach(o=>{ ["m","e","n","pos","def"].forEach(f=>{ if(!d.keep[f]&&o[f]) d.keep[f]=o[f]; }); drop.add(o.id); }); nd+=d.drop.length; });
    words=words.filter(x=>!drop.has(x.id));
    saveWordsNow(); dlg.close();
    const st=document.getElementById("aiStatus"); st.hidden=false;
    st.innerHTML="✓ Cleaned up: "+nf+(nf===1?" fix":" fixes")+(nd?" · "+nd+" repeated "+(nd===1?"word":"words")+" removed":"")+'. Changed your mind? Tap <b>↩ Undo clean up</b>.';
    toast("Your words are cleaned up ✨");
  });
}
/* 🧹 Tidy up my words (Noa, Dec 2 2026): ONE button, ONE checklist.
   Which words (the ones you picked, or all) → what to fill in where it's missing → what mistakes to fix → keep filling in new words by themselves.
   It runs "fill in" first, then shows the fixes to approve (nothing changes until Apply), and one ↩ Undo covers it. */
const FIXF=CLEANF.filter(c=>c[0]!=="miss");
document.addEventListener("click",e=>{
  const tb=e.target.closest("#wTidy"); if(!tb) return;
  const all=words.filter(x=>x&&x.w&&!x.sample); if(!all.length){ toast("You don't have any words yet"); return; }
  const picked=all.filter(x=>fcPick.includes(x.id)), fs0=fillF(), fx0=cleanF().filter(k=>k!=="miss");
  /* "Fill in what's missing" shows only when some words really miss something (Noa, Dec 2 2026): new words fill in by themselves */
  const missIn=l=>fs0.length?l.filter(x=>missF(x,fs0)):[];
  const nm={m:"Spanish",def:"simple meaning",pos:"word type",pr:"pronunciation",e:"example"};
  const d=csDialog('<div class="td-dlg"><h3 style="margin-top:0">🧹 Tidy up my words</h3>'+
    '<p class="td-note">Tick what you want Hibi to do. Anything you wrote yourself stays the same, and you see every fix before it changes.</p>'+
    (picked.length?'<h4>Which words?</h4><div class="td-scope"><label class="cs-chk"><input type="radio" name="tdS" value="p" checked> <span><b>The '+picked.length+' '+(picked.length===1?"word":"words")+' I picked</b><small>the ones with a ✓ in My notebook</small></span></label>'+
      '<label class="cs-chk"><input type="radio" name="tdS" value="a"> <span><b>All my words ('+all.length+')</b></span></label></div>':'')+
    '<div id="tdFill"></div>'+
    '<h4>🔍 Fix mistakes</h4><div data-tdg="fix">'+optList("fix",FIXF,fx0)+'</div>'+
    '<details class="td-auto"><summary>⚙️ What Hibi fills in by itself when you save a word</summary><div data-tdg="auto">'+optList("auto",AUTOF,fs0)+'</div></details>'+
    '<div class="note-actions" style="margin-top:14px"><button class="pill-btn pill-green" type="button" data-td="y">Tidy up</button><button class="swap" type="button" data-td="n">Cancel</button></div>'+
    '<p class="muted" style="font-size:13px">Changed your mind afterwards? Tap <b>↩ Undo tidy up</b>.</p></div>',{cls:"td-wrap"});
  const scopeList=()=>((d.el.querySelector('[name="tdS"]:checked')||{}).value==="p")?picked:all;
  const drawFill=()=>{ const box=d.el.querySelector("#tdFill"), m=missIn(scopeList());
    if(!m.length){ box.innerHTML=""; return; }
    const have=AUTOF.filter(f=>fs0.includes(f[0])&&m.some(x=>missF(x,[f[0]])));
    box.innerHTML='<h4>✨ '+m.length+(m.length===1?" word is":" words are")+' missing details</h4><div data-tdg="fill">'+optList("fill",have.map(f=>[f[0],f[1],m.filter(x=>missF(x,[f[0]])).length+" missing"]),have.map(f=>f[0]))+'</div>'; };
  drawFill(); d.el.addEventListener("change",ev=>{ if(ev.target.name==="tdS") drawFill(); });
  d.el.addEventListener("click",async ev=>{ const b=ev.target.closest("[data-td]"); if(!b) return; if(b.dataset.td!=="y"){ d.close(); return; }
    const pick=g=>[...d.el.querySelectorAll('[data-tdg="'+g+'"] [data-opt]:checked')].map(o=>o.value);
    const fs=pick("fill"), co=pick("fix"), au=pick("auto"), auChanged=au.join()!==fs0.join();
    if(auChanged){ LS.set("ncs-fillf",au); LS.set("ncs-fillf-v",2); LS.set("ncs-noex",!au.includes("e")); }
    if(!fs.length&&!co.length){ if(auChanged){ d.close(); updFill(); toast(au.length?"✓ Saved. New words get "+au.length+(au.length===1?" thing":" things")+" filled in":"✓ Saved. Nothing fills in by itself now"); } else toast("Tick at least one thing first"); return; }
    const only=scopeList()===picked&&picked.length?new Set(picked.map(x=>x.id)):null;
    LS.set("ncs-cleanf",co.concat(fs.length?["miss"]:[]));
    d.close();
    if(fs.length) await completeAll(tb,fs,only);
    if(co.length) cleanUp(tb,co,only);
    updFill();
  });
});
document.addEventListener("click",e=>{
  const f=e.target.closest("#aiFill"), c=e.target.closest("#aiClean");
  if(f){ const fs0=fillF(), n0=words.filter(x=>missF(x,fs0)).length, nm={m:"the Spanish",def:"a simple meaning",pos:"the word type",pr:"how to say it",e:"an example sentence"}, li=fs0.map(k=>nm[k]);
    if(!n0){ updFill(); const st=document.getElementById("aiStatus"); st.hidden=false; st.textContent="✓ All your words already have their details."; return; }
    askFirst("✨ Fill in missing details",'<p><b>'+n0+(n0===1?" word is":" words are")+'</b> missing something. Hibi fills in '+esc(li.length>1?li.slice(0,-1).join(", ")+" and "+li[li.length-1]:li[0])+' where it\'s missing, and <b>never changes anything you already wrote</b>.</p><p class="muted" style="font-size:13.5px">To change what gets filled in, use <b>⚙️ Auto-fill</b>.</p>',
      ()=>completeAll(f,fs0),"Fill them in"); }
  else if(e.target.closest("#aiAuto")){ const fs0=fillF();
    const d=csDialog('<h3 style="margin-top:0">⚙️ Auto-fill</h3><p>When you save a word, Hibi fills in these by itself. It never changes anything you wrote.</p>'+
      optList("auto",AUTOF,fs0)+'<div class="note-actions"><button class="pill-btn pill-green" type="button" data-af="y">Save</button><button class="swap" type="button" data-af="n">Cancel</button></div>');
    d.el.addEventListener("click",ev=>{ const b=ev.target.closest("[data-af]"); if(!b) return; const fs=readOpts(d.el); d.close(); if(b.dataset.af!=="y") return;
      LS.set("ncs-fillf",fs); LS.set("ncs-fillf-v",2); LS.set("ncs-noex",!fs.includes("e")); updFill();
      toast(fs.length?"✓ Saved. New words get "+fs.length+(fs.length===1?" thing":" things")+" filled in":"✓ Saved. Auto-fill is off"); }); }
  else if(c) askFirst("🧹 Clean up my words",'<p>Choose what the AI checks. It shows you every change first, and <b>nothing changes until you press Apply</b>. Your own sentences (✍️) are never touched.</p>'+optList("clean",CLEANF,cleanF()),
      el=>{ const co=readOpts(el); LS.set("ncs-cleanf",co); cleanUp(c,co); },"Check my words");
  else if(e.target.closest("#aiUndo")) undoWords();
});

window.queueEnrich=queueEnrich; window.csBeginnerOn=csBeginner;
/* ---------- beginner mode: small Spanish helper lines, level badges, Spanish "In short" ---------- */
(function(){
  // [selector, Spanish text, where]  where: "after" = new line under it, "in" = inside (buttons/labels)
  const ES=[
    ['label[for="nWord"]',"Palabra o expresión en inglés","in"],
    ['label[for="nMeaning"]',"Traducción al español","in"],
    ['label[for="nExample"]',"Oración de ejemplo","in"],
    ['label[for="nNote"]',"Notas","in"],
    ["#cnSave","Guardar nota","in"],
    ["#fcShow","Ver respuesta","in"],
    ["#fcMiss","No me la sabía","in"],
    ["#fcHard","Me costó","in"],
    ["#fcKnew","Me la sabía","in"],
    ["#fcEasy","Muy fácil","in"],
    ["#fcNext","Saltar","in"],
    ["#snCheck","Revisar mi oración","in"],
    ["#spMic","Toca y dilo","in"],
    ["#rvGo","Practicar estas 5","in"],
    ["#impOpen","Agregar muchas palabras","in"],
    ["#wTidy","Ordenar mis palabras","in"],
    ["#ttLove","Mandar cariño","in"],
    [".today-word .td-tag","Palabra del día","in"],
    [".today-thought .td-tag2","Pensamiento del día","in"],
    ["#rvBox .td-tag","Palabras para repasar hoy","in"]
  ];
  const H2=[["Use it in a sentence","Úsala en una oración: escribe una oración con tu palabra y recibe comentarios."],["Say it out loud","Dila en voz alta para practicar tu pronunciación."],["Irregular verbs","Verbos irregulares"]];
  function addHints(){
    ES.forEach(([sel,txt,where])=>{ document.querySelectorAll(sel).forEach(el=>{ if(el.dataset.esb) return; el.dataset.esb="1"; const s=document.createElement("span"); s.className="esb"+(where==="in"?" esb-in":""); s.lang="es"; s.textContent=txt; if(where==="in") el.appendChild(s); else el.insertAdjacentElement("afterend",s); }); });
    document.querySelectorAll("#v-quiz h2").forEach(h=>{ const m=H2.find(([en])=>h.textContent.trim().startsWith(en)); if(!m||h.dataset.esb) return; h.dataset.esb="1"; const s=document.createElement("span"); s.className="esb"; s.lang="es"; s.textContent=m[1]; h.insertAdjacentElement("afterend",s); });
  }
  addHints();
  /* beginner mode: each page's description in Spanish (the English one hides) */
  const LEDE_ES={"articles": "Los artículos son chiquitos, pero son uno de los errores más comunes. Casi siempre, donde el español usa <i>el / la / los / las</i>, el inglés no usa <b>nada</b>.", "questions": "En español puedes preguntar solo con la voz. En inglés necesitas un <b>verbo auxiliar</b> antes del sujeto, casi siempre.", "relative": "Sirven para unir dos ideas y decir <b>a qué persona o cosa</b> te refieres. En español casi siempre es <i>que</i>; en inglés depende.", "wish": "Usa <b>wish</b> para hablar de cosas que te gustaría que fueran distintas, ahora o en el pasado. El truco: el verbo va <b>un paso atrás</b> en el tiempo.", "saytell": "Cuatro verbos para <i>decir</i> y <i>hablar</i>. La diferencia está sobre todo en <b>lo que viene después</b>.", "causative": "Cuatro formas de decir que alguien obliga, deja o pide que otra persona haga algo. Ojo: algunos llevan <b>to</b> y otros no.", "edjing": "La misma palabra con dos terminaciones y significados muy distintos. <i>I'm boring</i> no es lo que quieres decir.", "club":"Las clases de esta semana, tus links de Zoom y las semanas anteriores. Solo los miembros del club ven esta página.", "tenses": "Escribe cualquier verbo y elige un sujeto. Los 12 tiempos se actualizan solos, en afirmativo (+), negativo (−) y pregunta (?).", "verbs": "Busca en inglés o en español. Toca <span class=\"mono\">see tenses</span> para ver un verbo en los 12 tiempos.", "notes": "Tu palabra del día, una idea para hoy<span class=\"hm-clubonly\"> y lo nuevo en el club</span>.", "feedback": "¿Falta algo, algo es confuso o no funciona? Cuéntame. Leo todos los mensajes y los uso para mejorar esta página. Escribirlo en inglés es buena práctica, pero en español también está bien.", "words": "Todas las palabras que guardas, las más nuevas primero. Practícalas con tarjetas o agrega una lista que ya tengas.", "classnotes": "Escribe aquí o en tu página de inicio los apuntes de hoy. Cada nota que guardas aparece abajo, la más nueva primero.", "notebook": "Tus mismos apuntes, agrupados por semana, con un resumen corto de cada semana: los temas, las correcciones para recordar y las expresiones nuevas. Toca <b>+ Save</b> para agregar una expresión a tus palabras.", "park": "Las mascotas de estudio de todos, juntas. Toca una para ver de quién es y mandarle cariño: gana <b>+2 de amistad</b> (una vez al día por mascota). Usa <b>− / +</b> para alejar o acercar.", "coaching": "Tus clases privadas con Noa: tu próxima clase, la tarea, tus metas, guías y tu pack. Noa lo actualiza después de cada clase.", "translate": "Escribe una palabra o frase en español <i>o</i> en inglés y toca <b>Translate here</b>. Reconoce el idioma solo y te muestra cómo se pronuncia el inglés. También puedes abrirlo en Google Translate o DeepL.", "mistakes": "Los errores más comunes de quienes hablan español, y cómo corregirlos. Todos los cometemos, así que tranquilo: solo intenta darte cuenta.", "place": "Para lugares, piensa en <b>in</b> como dentro de un espacio, <b>on</b> como sobre una superficie o una línea, y <b>at</b> como un punto en el mapa. Para movimiento, la preposición muestra la dirección.", "usedto": "Se ven casi iguales, pero significan tres cosas distintas. El truco: después de <b>be used to</b> y <b>get used to</b> va un sustantivo o un verbo + -ing.", "passive": "Usa la voz pasiva cuando la acción importa más que quién la hizo, o cuando no sabes quién fue. <b>Estructura: be + participio.</b> Solo el verbo <i>be</i> cambia de tiempo.", "reported": "Cómo contarle a alguien lo que dijo otra persona. Normalmente el verbo da un paso atrás en el pasado.", "backup": "¿No has iniciado sesión? Tus palabras, apuntes y secciones favoritas viven solo en este navegador. Usa esta página para guardar una copia o pasar todo a otro computador, navegador o a tu teléfono. O simplemente inicia sesión con Google y todo se sincroniza solo.", "changelog": "Todo lo que se ha agregado a Hibi, lo más nuevo primero.", "be": "Un verbo con dos significados en español: <b>ser</b> y <b>estar</b>. Se usa para identidad, sentimientos, lugar, edad y descripciones.", "modals": "Modal + verbo base. Sin <b>to</b>, sin <b>-s</b>, sin <b>-ed</b>: <span class=\"ok\">she can swim</span> · <span class=\"no\">she cans swim</span> · <span class=\"no\">she can to swim</span>", "domake": "Los dos significan <b>hacer</b>. La regla rápida: <b>do</b> es para actividades y tareas; <b>make</b> es para crear o producir algo. Después hay combinaciones que simplemente se aprenden.", "time": "Piénsalo de grande a pequeño. <b>In</b> para periodos largos, <b>on</b> para días, <b>at</b> para momentos exactos.", "tofor": "Los dos pueden ser <b>para</b> o <b>a</b> en español, por eso confunden. Aquí ves cuándo se usa cada uno.", "pronouns": "Lee cada fila de izquierda a derecha: la misma persona, con distinta función en la oración.", "quantity": "Primero pregúntate: ¿se puede contar? <i>One apple, two apples</i> = contable. <i>Water, information, advice, money</i> = incontable (siempre en singular).", "frequency": "¿Con qué frecuencia lo haces?", "conversation": "Una conversación no es una entrevista de trabajo. Responde, agrega algo más y haz una pregunta de vuelta. Conectar es más importante que responder perfecto.", "linking": "Los conectores que de verdad vas a usar, agrupados por lo que hacen. Empieza con los dos primeros de cada grupo.", "false": "Parecen palabras en español, pero no lo son.", "basics": "El inglés es estricto con el orden de las palabras. En español puedes moverlas; en inglés casi no.", "summary": "Úsalo cuando me cuentes del podcast, video o historia que escuchaste o leíste. Sigue este orden y no te vas a perder.", "stuck": "No te cambies al español. Usa una de estas frases y sigue. Quedarse pegado es normal; lo importante es salir en inglés.", "opinions": "Formas de decir lo que piensas, estar de acuerdo y no estarlo, sin sonar mal educado.", "conditionals": "Elige un ejemplo o escribe el tuyo. Los cuatro condicionales se actualizan abajo para que los compares lado a lado.", "perfect": "La pregunta clave: <b>¿digo (o sé) cuándo pasó?</b> Si la respuesta es sí, past simple. Si hablas de tu vida hasta ahora, present perfect.", "gerund": "Cuando un verbo va después de otro, el segundo toma una de dos formas: el <b>gerundio</b> (verbo + -ing) o el <b>infinitivo</b> (to + verbo). Depende del primer verbo.", "phrasal": "Verbo + una palabrita = un significado nuevo. Estos son los que vas a escuchar todos los días. Busca en inglés o en español.", "compare": "Comparativo = comparar dos cosas (<i>bigger than</i>). Superlativo = el que más de un grupo (<i>the biggest</i>).", "pronunciation": "Palabras que confunden a casi todos. Toca 🔊 para escucharlas. La parte en <b>negrita</b> es la sílaba acentuada.", "numbers": "El inglés usa el punto y la coma al revés que en Chile. Esto confunde a mucha gente en reuniones.", "email": "Frases listas para copiar y pegar en el trabajo. Neutras y profesionales, sin sonar rígidas.", "interview": "Las preguntas que casi siempre te van a hacer, cómo empezar tus respuestas y frases para ganar unos segundos para pensar.", "quiz": "Elige qué quieres practicar hoy. Cada ronda que terminas ayuda a tu mascota y a tu meta de la semana."};
  document.querySelectorAll("section.view").forEach(v=>{ const id=v.id.replace(/^v-/,""), t=LEDE_ES[id], l=v.querySelector("p.lede:not(.lede-es)"); if(!t||!l||v.querySelector(".lede-es")) return;
    const p=document.createElement("p"); p.className="lede lede-es"; p.lang="es"; p.innerHTML=t; l.insertAdjacentElement("afterend",p); });
  /* Thought for today, in Spanish too (translated once, then remembered) */
  (function(){ const el=document.getElementById("ttText"); if(!el) return; let busy=false;
    const paint=async()=>{ if(!csBeginner()) return; const en=(el.textContent||"").trim(); if(!en) return; let out=document.getElementById("ttEs"); if(!out){ out=document.createElement("p"); out.id="ttEs"; out.className="tt-es"; out.lang="es"; el.insertAdjacentElement("afterend",out); }
      let c={}; try{ c=JSON.parse(localStorage.getItem("cs-tt-es")||"{}")||{}; }catch(e){}
      if(c[en]){ out.textContent=c[en]; return; } if(busy||typeof window.__csSample!=="function") return; busy=true;
      try{ const r=await window.__csSample("Translate this short motivational sentence into natural, simple Latin American Spanish (Chile). Reply with ONLY the translation.\n\n"+en); const t=(r&&r.text||"").trim().replace(/^["“]|["”]$/g,""); if(t){ c[en]=t; try{ localStorage.setItem("cs-tt-es",JSON.stringify(c)); }catch(e){} out.textContent=t; } }catch(e){} busy=false; };
    new MutationObserver(paint).observe(el,{childList:true,characterData:true,subtree:true}); window.addEventListener("cs-sample-ready",paint); setTimeout(paint,1500); paint(); })();
  // level of each lesson page (shown on the page; in the menu only in beginner mode)
  const LV={interview:"B1",basics:"A1",be:"A1",time:"A1",place:"A1",pronouns:"A1",frequency:"A1",numbers:"A1",tenses:"A2",verbs:"A2",mistakes:"A2",stuck:"A2",conversation:"A2",modals:"A2",compare:"A2",usedto:"A2",domake:"A2",tofor:"A2",quantity:"A2",pronunciation:"A2",false:"A2",summary:"B1",opinions:"B1",linking:"B1",conditionals:"B1",perfect:"B1",gerund:"B1",phrasal:"B1",passive:"B1",email:"B1",reported:"B2",articles:"A2",questions:"A2",edjing:"A2",saytell:"A2",wish:"B1",relative:"B1",causative:"B1"};
  Object.keys(LV).forEach(id=>{
    const v=document.getElementById("v-"+id), h=v&&v.querySelector("h1");
    if(h&&!h.querySelector(".lvl-chip")){ const c=document.createElement("span"); c.className="lvl-chip lvl-"+LV[id].toLowerCase(); c.textContent=LV[id]; c.title="Level "+LV[id]; h.appendChild(c); }
    document.querySelectorAll('nav.side .navbtn[data-go="'+id+'"]').forEach(b=>{ if(b.querySelector(".nav-lvl")) return; const c=document.createElement("span"); c.className="nav-lvl lvl-"+LV[id].toLowerCase(); c.setAttribute("aria-hidden","true"); c.textContent=LV[id]; b.appendChild(c); });
  });
  // "In short" boxes: Spanish version on request (beginner mode)
  let isCache=LS.get("cs-is-es",{})||{};
  /* written Spanish versions, shown right away in beginner mode */
  const IS_ES={"articles": "<b>a / an</b> = uno, cualquiera, la primera vez que lo mencionas · <b>the</b> = el que los dos conocemos · <b>nada</b> = cosas en general: <i>I love dogs</i>, <i>Life is short</i>.", "questions": "<b>(Palabra de pregunta) + auxiliar + sujeto + verbo</b>: <i>Where do you live?</i> · Con <b>be</b>, solo das vuelta el orden: <i>Are you ok?</i> · Si la palabra de pregunta es el sujeto, sin auxiliar: <i>Who called?</i>", "relative": "<b>who</b> = personas · <b>which</b> = cosas · <b>that</b> = personas o cosas (lo más común al hablar) · <b>where</b> = lugares · <b>whose</b> = cuyo.", "wish": "<b>wish + pasado</b> = ahora (ojalá tuviera) · <b>wish + had + participio</b> = arrepentimientos del pasado (ojalá hubiera) · <b>wish + would</b> = quieres que otra persona cambie.", "saytell": "<b>say</b> + palabras (say hi) · <b>tell</b> + una persona (tell me) · <b>speak</b> = un idioma, más formal · <b>talk</b> = conversar (talk to / about).", "causative": "<b>make</b> = obligar · <b>let</b> = dejar · <b>have</b> = mandar a hacer · <b>get … to</b> = convencer. Solo <b>get</b> lleva <b>to</b>.", "edjing": "<b>-ed</b> = cómo te <b>sientes</b> (I'm bored = estoy aburrido) · <b>-ing</b> = lo que <b>causa</b> el sentimiento (the class is boring = es aburrida).", "tenses":"<b>Simple</b> = hechos y hábitos · <b>continuous</b> (be + -ing) = algo en progreso · <b>perfect</b> (have + participio) = conectado con un momento posterior.", "verbs": "La mayoría de los verbos solo agregan <b>-ed</b>. Los irregulares cambian: go → <b>went</b> → <b>gone</b>. La columna 2 es el pasado (I went); la columna 3 va después de have (I've gone).", "mistakes": "Los más importantes: <b>I'm 30</b> (no \"I have 30\"), <b>I agree</b> (no \"I'm agree\"), <b>explain to me</b> (no \"explain me\"). Fíjate en ellos, sin estrés.", "place": "<b>in</b> = dentro de un espacio · <b>on</b> = sobre una superficie o una línea · <b>at</b> = un punto, o donde pasa algo.", "usedto": "<b>used to + verbo</b> = un hábito del pasado (solía) · <b>be used to + -ing</b> = estar acostumbrado · <b>get used to + -ing</b> = acostumbrarse.", "passive": "<b>be + participio</b>. Úsala cuando la acción importa más que quién la hizo: <i>My phone was stolen.</i> (Me robaron el teléfono.)", "reported": "Mueve el verbo un paso hacia atrás: \"I <b>am</b> tired\" → She said she <b>was</b> tired. <b>Say</b> algo · <b>tell</b> algo a alguien.", "be": "<b>be</b> = ser y estar. También se usa para la edad y las sensaciones: <b>I'm 30</b>, <b>I'm hungry</b> (no \"I have\").", "modals": "Modal + verbo base, sin <i>to</i>, sin <i>-s</i> y sin <i>-ed</i>: <b>She can swim.</b> can = poder/saber · should = consejo · must = obligación · might = quizás.", "domake": "<b>do</b> = actividades y tareas (do homework) · <b>make</b> = crear o producir algo (make dinner, make a decision).", "time": "<b>in</b> = periodos largos (in May) · <b>on</b> = días y fechas (on Monday) · <b>at</b> = horas exactas (at 3:00). Nada antes de next, last, this o every.", "tofor": "<b>to</b> = destino, quién lo recibe, propósito + verbo (I'm here <b>to learn</b>) · <b>for</b> = beneficio, duración, propósito + sustantivo (<b>for dinner</b>).", "pronouns": "La misma persona, distinta función: <b>I · me · my · mine · myself</b>. No confundas your/you're, its/it's, their/they're.", "quantity": "¿Se puede contar? <b>Contable</b> → many, a few. <b>Incontable</b> (water, advice, money) → much, a little. <b>A lot of</b> sirve para los dos.", "frequency": "always, usually, often y never van <b>antes del verbo principal</b> pero <b>después de be</b>: I always study · He is always late.", "conversation": "<b>Responde</b>, <b>agrega un poquito más</b> y <b>haz una pregunta de vuelta</b>. Ese es todo el truco.", "linking": "Aprende uno o dos de cada grupo y úsalos de verdad. Con <b>however</b> o <b>therefore</b>: punto o punto y coma antes, coma después.", "false": "Se parecen al español pero significan otra cosa: <b>actually</b> ≠ actualmente (= en realidad) · <b>embarrassed</b> ≠ embarazada (= avergonzado) · <b>library</b> ≠ librería (= biblioteca).", "basics": "En inglés siempre necesitas un sujeto, y el orden es <b>Sujeto + Verbo + Objeto</b>: <i>It's raining · She reads a book.</i>", "summary": "<b>Qué era</b> → <b>idea principal</b> → <b>2 o 3 detalles</b> → <b>tu opinión</b> → <b>lo que no entendiste</b>.", "stuck": "Quédate en inglés: <b>descríbelo</b> (It's a kind of…), <b>gana tiempo</b> (Let me think…) o <b>pregunta</b> (How do you say…?).", "opinions": "<b>I think…</b> · <b>I see your point, but…</b> · <b>I'm not sure about that.</b> No estés de acuerdo con la idea, no con la persona.", "conditionals": "<b>If + presente, will</b> = futuro real · <b>If + pasado, would</b> = imaginario · <b>If + had done, would have</b> = un pasado que no pasó. Nunca uses <i>will</i> ni <i>would</i> en la parte del if.", "perfect": "¿Dices <b>cuándo</b>? → past simple (I went <b>last year</b>). Tu vida hasta ahora, sin decir cuándo → present perfect (I've been there <b>twice</b>).", "gerund": "<b>-ing</b> después de preposiciones y de verbos como enjoy, avoid, finish · <b>to + verbo</b> después de want, need, decide, hope.", "phrasal": "Verbo + palabrita = un significado nuevo. Apréndelos como una sola palabra: <b>look for</b> = buscar · <b>find out</b> = averiguar.", "compare": "Adjetivos cortos: <b>-er / the -est</b> (cheaper, the cheapest). Largos: <b>more / the most</b>. good → better → the best.", "pronunciation": "La <b>sílaba acentuada</b> es la que suena más fuerte. Si aciertas con el acento, te entienden, aunque tengas acento.", "numbers": "En inglés se usa <b>punto</b> para los decimales y <b>coma</b> para los miles: 1.5 = one point five · 10,000 = ten thousand.", "email": "Empieza amable, di <b>por qué escribes</b>, pide algo <b>con claridad</b> y cierra con un <b>próximo paso</b>.", "interview": "<b>Responde</b> la pregunta, da <b>un ejemplo real</b> y <b>conéctalo</b> con el trabajo. Corto y concreto es mejor que largo y perfecto."};
  document.querySelectorAll(".in-short").forEach(b=>{
    if(b.querySelector(".is-es,.is-es-pre")) return;
    const sec=b.closest("section.view"), id=sec&&sec.id.replace(/^v-/,"");
    if(id&&IS_ES[id]){ const box=b.querySelector(":scope > div")||b; if(!box.querySelector(":scope > .is-en")){ const en=document.createElement("span"); en.className="is-en"; while(box.firstChild) en.appendChild(box.firstChild); box.appendChild(en); } const d=document.createElement("div"); d.className="is-es-pre"; d.lang="es"; d.innerHTML=IS_ES[id]; box.appendChild(d); return; }
    const btn=document.createElement("button"); btn.type="button"; btn.className="is-es"; btn.textContent="Ver en español";
    const out=document.createElement("div"); out.className="is-es-txt"; out.lang="es"; out.hidden=true;
    b.appendChild(btn); b.appendChild(out);
    btn.addEventListener("click",async()=>{
      if(!out.hidden){ out.hidden=true; btn.textContent="Ver en español"; return; }
      const en=(b.querySelector("div")||b).textContent.trim(), k=String(en.length)+en.slice(0,40);
      if(isCache[k]){ out.textContent=isCache[k]; out.hidden=false; btn.textContent="Ocultar español"; return; }
      if(typeof window.__csSample!=="function"){ toast("La traducción no está disponible ahora. Inténtalo en un momento."); return; }
      btn.textContent="Traduciendo…"; btn.disabled=true;
      try{ const r=await window.__csSample("Translate this short English grammar explanation into natural, simple Latin American Spanish (Chile) for a beginner student. Keep English examples in English. Reply with ONLY the translation.\n\n"+en); const t=(r&&r.text||"").trim(); if(t){ isCache[k]=t; LS.set("cs-is-es",isCache); out.textContent=t; out.hidden=false; btn.textContent="Ocultar español"; } else btn.textContent="Ver en español"; }
      catch(e){ btn.textContent="Ver en español"; toast("No se pudo traducir ahora. Inténtalo de nuevo."); }
      btn.disabled=false;
    });
  });
  // Settings: beginner mode switch
  function inject(){
    const p=document.getElementById("csPanel"); if(!p||document.getElementById("csLevelSec")) return;
    const first=p.querySelector(".cs-sec"); if(!first) return;
    const sec=document.createElement("div"); sec.className="cs-sec"; sec.id="csLevelSec";
    sec.innerHTML='<h4>Your level</h4><label class="cs-tog"><input type="checkbox" id="csBeginnerT"><span><b>🌱 Beginner mode · Modo principiante</b><small>Más ayuda en español, ejemplos más simples, tarjetas que empiezan en español y una voz más lenta. More Spanish help, simpler examples and a slower voice.</small></span></label>';
    p.insertBefore(sec,first);
    const t=document.getElementById("csBeginnerT"); t.checked=csBeginner();
    t.addEventListener("change",()=>window.csSetLevel(t.checked));
  }
  new MutationObserver(inject).observe(document.body,{childList:true,subtree:true}); inject();
})();

/* ---------------- delete all words ---------------- */
const delBar=document.getElementById("delAllBar");
document.getElementById("delAll").addEventListener("click",()=>{
  if(!words.length){ toast("You don't have any words yet"); return; }
  document.getElementById("delAllTxt").innerHTML='<b>Delete all '+words.length+(words.length===1?' word':' words')+'?</b> This can\'t be undone. If you want to keep them, copy them first.';
  delBar.hidden=false; document.getElementById("delAllNo").focus();
});
document.getElementById("delAllNo").addEventListener("click",()=>{ delBar.hidden=true; });
document.getElementById("delAllCopy").addEventListener("click",()=>doCopy(false));
document.getElementById("delAllYes").addEventListener("click",()=>{
  const n=words.length; words=[]; LS.set("ncs-words",words); fcStats={}; LS.set("ncs-fc",fcStats);
  delBar.hidden=true; editingId=null; renderWords(); fcShuffle(); renderFlash(); toast(n+(n===1?" word":" words")+" deleted");
});
delBar.addEventListener("keydown",e=>{ if(e.key==="Escape") delBar.hidden=true; });

/* ---------------- common mistakes ---------------- */
const MIS=[
["I have 30 years.","I'm 30 (years old).","Age uses be, not have. Tengo 30 → I'm 30."],
["I am agree.","I agree.","Agree is a verb, so no am."],
["People is very friendly.","People are very friendly.","People is plural."],
["Explain me, please.","Explain it to me, please.","explain something to someone"],
["Say me the answer.","Tell me the answer.","tell + person, say + what"],
["It depends of the price.","It depends on the price.","depend on"],
["She's married with a doctor.","She's married to a doctor.","married to"],
["Is raining.","It's raining.","English always needs a subject."],
["The life is hard.","Life is hard.","No the when you talk in general."],
["I like the dogs.","I like dogs.","No the for things in general."],
["I'm boring in class.","I'm bored in class.","bored = how you feel (aburrido); boring = what causes it (aburridor)"],
["Can I make a question?","Can I ask a question?","ask a question"],
["We discussed about the project.","We discussed the project.","discuss has no about"],
["I want that you come.","I want you to come.","want + person + to"],
["It's more better.","It's better.","-er or more, never both"],
["I live here since 3 years.","I've lived here for 3 years.","for + time period, with the present perfect"],
["I need an advice.","I need some advice.","advice is uncountable"],
["Thanks for the informations.","Thanks for the information.","information is uncountable"],
["Actually I work in a bank.","Currently I work in a bank.","actually = en realidad; actualmente = currently"],
["I assisted to the meeting.","I attended the meeting.","attend = asistir; assist = ayudar"],
["We arrived to Lima.","We arrived in Lima.","arrive in (city) / at (building)"],
["I'm going to home.","I'm going home.","No to before home"],
["How is it called?","What is it called?","What … called?"],
["Did you went?","Did you go?","After did, use the base verb."],
["He don't like it.","He doesn't like it.","he / she / it → doesn't"],
["I lost the bus.","I missed the bus.","miss a bus, a class, a call"],
["Can you borrow me your pen?","Can you lend me your pen?","lend = prestar (dar); borrow = pedir prestado"],
["Remember me to call her.","Remind me to call her.","remind someone = recordarle a alguien"],
["It's depends.","It depends.","Just one verb: it depends."],
["I like very much English.","I like English very much.","very much goes at the end"],
["Open the light, please.","Turn on the light, please.","turn on / turn off"],
["My English is very bad, sorry.","I'm still learning, so bear with me.","Be kind to yourself! (and it sounds better)"],
["I didn't knew.","I didn't know.","After didn't, use the base verb."],
["She has 3 brothers and she is the most young.","She's the youngest.","short adjectives: -est"],
["I'm interesting in music.","I'm interested in music.","interested = what you feel"],
["Make a party","Have / throw a party","have a party · throw a party"],
["I win 1 million pesos per month.","I earn 1 million pesos per month.","earn = ganar (trabajando); win = ganar (un premio)"],
["I have a doubt.","I have a question.","doubt = dudar de algo; for class, say question"],
["She is a engineer.","She's an engineer.","an before a vowel sound: an engineer, an hour"],
["I'm engineer.","I'm an engineer.","Jobs need a / an: I'm a teacher."],
["Where you live?","Where do you live?","Questions need a helper: do / does / did"],
["Do you know where is the bank?","Do you know where the bank is?","Inside a question, normal order: where the bank is"],
["I want that you come.","I want you to come.","want + person + to + verb"],
["The people who I work is nice.","The people I work with are nice.","Keep the preposition at the end: work with"],
["I wish I can go.","I wish I could go.","wish + past: I wish I could, I wish I had"],
["He made me to laugh.","He made me laugh.","make / let + person + verb (no to)"],
["Since 3 years.","For 3 years.","for + amount of time · since + starting point (since 2020)"],
["I'm living here since 2020.","I've lived here since 2020.","since / for with the present perfect"],
["Yesterday I have seen her.","Yesterday I saw her.","Finished time (yesterday) → past simple"],
["The informations are wrong.","The information is wrong.","information, advice, news are uncountable"],
["Tell to him.","Tell him.","tell + person, no to"],
["I go to the bed at 11.","I go to bed at 11.","go to bed, go to school, go to work (no the)"],
["Actually I live in Santiago.","Right now I live in Santiago.","actually = en realidad; actualmente = right now / currently"],
["Make a photo.","Take a photo.","take a photo, take a shower, take a break"],
["Nobody don't know.","Nobody knows.","One negative only: nobody knows / I don't know anybody"]
];
searchable("misSearch","misBody","misCount","misEmpty",MIS,r=>'<tr><td class="no">'+esc(r[0])+'</td><td class="ok">'+esc(r[1])+'</td><td class="mis-why">'+esc(r[2])+'</td></tr>',"mistakes");

/* ---------------- backup & move ---------------- */
/* the old "Back up & move" page (for people who weren't signed in) was removed in the Nov 22 2026 sweep: signing in is required and everything syncs */
window.__csListsReload=function(){ words=LS.get("ncs-words",[])||[]; cnotes=LS.get("ncs-classnotes",[])||[]; stars=LS.get("ncs-stars",[])||[];
  renderStars(); renderSheet(); renderWords(); renderCN(); fcShuffle(); renderFlash(); return true; };
if(location.hash==="#backup") setTimeout(()=>{ const h=document.querySelector('[data-go="notes"]'); if(h) h.click(); },0);

/* class notes: draft on Home, saved notes list sorted by date */
const freeNotes=document.getElementById("freeNotes"), freeSaved=document.getElementById("freeSaved"); let freeT;
let cnotes=LS.get("ncs-classnotes",[]), cnEditing=null;
const cnList=document.getElementById("cnList"), cnSearch=document.getElementById("cnSearch");
const fmtLong=t=>new Date(t).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
const fmtTime=t=>new Date(t).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
const fmtMonth=t=>new Date(t).toLocaleDateString("en-US",{month:"long",year:"numeric"});
document.getElementById("cnToday").textContent="Today · "+new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
freeNotes.value=LS.get("ncs-freenotes","");
/* Dec 29 2026 (Noa): formatting (078-note-format.js). ncs-freenotes = the plain text, as always; ncs-freenotes-h {t,h} = the formatted copy, used only if t is still the same text */
const fnRN=window.__rn.mount(freeNotes,(()=>{ const f=LS.get("ncs-freenotes-h",null); return f&&f.t===freeNotes.value?f.h:""; })());
const saveDraft=()=>{ const h=fnRN.html(); if(h||LS.get("ncs-freenotes-h",null)) LS.set("ncs-freenotes-h",h?{t:freeNotes.value,h}:null); return LS.set("ncs-freenotes",freeNotes.value); };
freeNotes.addEventListener("input",()=>{ clearTimeout(freeT); freeT=setTimeout(()=>{ freeSaved.textContent= saveDraft()?"Draft saved as you type ✓":"This browser blocks storage, so notes won't be kept"; },500); });
document.getElementById("cnDraft").addEventListener("click",()=>{ clearTimeout(freeT); const ok=saveDraft(); freeSaved.textContent=ok?"Draft saved ✓ "+new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"}):"This browser blocks storage, so notes won't be kept"; toast(ok?"💾 Draft saved. It stays here until you move it to your notes.":"This browser blocks storage"); });
document.getElementById("cnSave").addEventListener("click",()=>{
  const text=freeNotes.value.trim();
  if(!text){ toast("Write something first"); freeNotes.focus(); return; }
  clearTimeout(freeT); const h=fnRN.html();
  cnotes.push(Object.assign({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text,t:Date.now()},h?{h}:{}));
  setTimeout(()=>{ if(window.csSuggestWords) window.csSuggestWords(text); },400);
  const ok=LS.set("ncs-classnotes",cnotes);
  fnRN.set("",""); saveDraft(); freeSaved.textContent="Your draft is saved as you type";
  renderCN(); toast(ok?"📥 Moved to your class notes in My notebook":"Saved for now, but this browser blocks storage");
});
function renderCN(){
  const n=cnotes.length;
  document.getElementById("cnAllBtn").textContent= n? "All my class notes ("+n+") →" : "All my class notes →";
  document.getElementById("cnNavCount").textContent= n? n : "";
  document.getElementById("cnCount").textContent= n? "· "+n : "";
  const q=norm(cnSearch.value.trim());
  const list=cnotes.slice().sort((a,b)=>b.t-a.t).filter(x=>!q||norm(x.text).includes(q));
  if(!n){ cnList.innerHTML='<div class="card empty-notes"><b>No class notes yet.</b><br>Write your notes in the box above during class and press <b>Save draft</b> as often as you like. When the class is over, press <b>Move to my notes</b> and they\'ll show up here, sorted by date.</div>'; return; }
  if(!list.length){ cnList.innerHTML='<div class="card empty-notes">No notes match “'+esc(cnSearch.value)+'”.</div>'; return; }
  let html="", month="";
  list.forEach(x=>{
    const m=fmtMonth(x.t);
    if(m!==month){ html+='<h3 class="cn-month">'+m+'</h3>'; month=m; }
    if(x.id===cnEditing){
      html+='<form class="card cn-card" data-cnform="'+x.id+'"><div class="cn-head"><span class="cn-day">'+fmtLong(x.t)+'</span></div><label for="cnEdit" class="sr">Edit note</label><textarea id="cnEdit">'+esc(x.text)+'</textarea><div class="note-actions"><button class="pill-btn" type="submit">Save changes</button><button class="swap" type="button" data-cncancel>Cancel</button></div></form>';
    } else {
      html+='<article class="card cn-card"><div class="cn-head"><span class="cn-day">'+fmtLong(x.t)+'</span><span class="cn-time">'+fmtTime(x.t)+'</span><div class="wbtns"><button class="del edit" type="button" data-cnwords="'+x.id+'" title="Find new words and expressions in this note">✨ Find words</button><button class="del edit" type="button" data-cncopy="'+x.id+'">📋 Copy</button><button class="del edit" type="button" data-cnedit="'+x.id+'">✏️ Edit</button><button class="del cn-delb" type="button" data-cndel="'+x.id+'">🗑️ Delete</button></div></div><div class="cn-text" data-cnt="'+x.id+'">'+window.__rn.note(x)+'</div></article>';
    }
  });
  cnList.innerHTML=html;
  { const t=document.getElementById("cnEdit"), x=t&&cnotes.find(y=>y.id===cnEditing); if(x) window.__rn.mount(t,x.h||""); }
}
const cnHead=x=>fmtLong(x.t);
const noteToText=x=>fmtLong(x.t)+"\n"+x.text;
cnList.addEventListener("click",async e=>{
  /* tick a checklist in a saved note */
  const li=e.target.closest(".cn-text .ck>li"); if(li&&e.clientX-li.getBoundingClientRect().left<28){ const w=li.closest("[data-cnt]"), x=cnotes.find(y=>y.id===w.dataset.cnt); if(x&&window.__rn.tick(x,[...w.querySelectorAll(".ck>li")].indexOf(li))){ LS.set("ncs-classnotes",cnotes); li.classList.toggle("on"); } return; }
  const fw=e.target.closest("[data-cnwords]"); if(fw){ const x=cnotes.find(y=>y.id===fw.dataset.cnwords); const card=fw.closest(".cn-card"); if(!x||!card) return; let box=card.querySelector(".cn-sug"); if(!box){ box=document.createElement("div"); box.className="cn-sug"; box.setAttribute("aria-live","polite"); const hd=card.querySelector(".cn-head"); if(hd) hd.after(box); else card.appendChild(box); } if(window.csSuggestWords) window.csSuggestWords(x.text,box,true); return; }
  const c=e.target.closest("[data-cncopy]"); if(c){ const x=cnotes.find(y=>y.id===c.dataset.cncopy); if(x) toast((await window.__rn.copy([x],cnHead))||(await copyText(noteToText(x)))?"Note copied":"Your browser blocked copying"); return; }
  const ed=e.target.closest("[data-cnedit]"); if(ed){ cnEditing=ed.dataset.cnedit; renderCN(); const t=document.getElementById("cnEdit"); if(t) t.focus(); return; }
  if(e.target.closest("[data-cncancel]")){ cnEditing=null; renderCN(); return; }
  const d=e.target.closest("[data-cndel]"); if(!d) return;
  if(!d.classList.contains("confirm")){ d.classList.add("confirm"); d.textContent="Sure?"; setTimeout(()=>{ if(d.isConnected){ d.classList.remove("confirm"); d.textContent="Delete"; } },3000); return; }
  cnotes=cnotes.filter(x=>x.id!==d.dataset.cndel); LS.set("ncs-classnotes",cnotes); renderCN(); toast("Note deleted");
});
cnList.addEventListener("submit",e=>{
  const f=e.target.closest("[data-cnform]"); if(!f) return; e.preventDefault();
  const x=cnotes.find(y=>y.id===f.dataset.cnform); const v=document.getElementById("cnEdit").value.trim();
  if(!v){ document.getElementById("cnEdit").focus(); return; }
  if(x){ const rn=document.getElementById("cnEdit").__rn, h=rn?rn.html():""; x.text=v; if(h) x.h=h; else delete x.h; LS.set("ncs-classnotes",cnotes); } cnEditing=null; renderCN(); toast("Changes saved");
});
cnList.addEventListener("keydown",e=>{ if(e.key==="Escape"&&cnEditing){ cnEditing=null; renderCN(); } });
cnSearch.addEventListener("input",renderCN);
document.getElementById("cnCopyAll").addEventListener("click",async()=>{
  if(!cnotes.length){ toast("No notes to copy yet"); return; }
  const all=cnotes.slice().sort((a,b)=>a.t-b.t), txt=all.map(noteToText).join("\n\n");
  toast((await window.__rn.copy(all,cnHead))||(await copyText(txt))? cnotes.length+(cnotes.length===1?" note":" notes")+" copied. Paste them into your Doc or notes app.":"Your browser blocked copying");
});
renderCN();
renderWords();

/* ---------------- theme ---------------- */
const themeBtn=document.getElementById("themeBtn");
const THEMES=["dark","light","sepia","midnight","unicorn"], TINFO={dark:["☾","Dark"],midnight:["🌑","Midnight"],light:["☀","Light"],sepia:["📖","Sepia"],unicorn:["🦄","Unicorn"]};
function paintThemeBtn(){
  const cur=THEMES.includes(document.documentElement.getAttribute("data-theme"))?document.documentElement.getAttribute("data-theme"):"dark";
  document.getElementById("themeIcon").textContent=TINFO[cur][0];
  document.getElementById("themeTxt").textContent=TINFO[cur][1];
  themeBtn.setAttribute("aria-label","Theme: "+TINFO[cur][1]+". Change theme");
  themeBtn.title="Change theme";
  themeBtn.setAttribute("aria-haspopup","menu");
  document.querySelectorAll("#themeMenu [data-th]").forEach(b=>b.setAttribute("aria-checked",String(b.dataset.th===cur)));
}
(function(){
  const m=document.createElement("div"); m.id="themeMenu"; m.className="theme-menu"; m.setAttribute("role","menu"); m.hidden=true;
  m.innerHTML=THEMES.map(t=>'<button type="button" role="menuitemradio" data-th="'+t+'" aria-checked="false"><span aria-hidden="true">'+TINFO[t][0]+'</span> '+TINFO[t][1]+'</button>').join("");
  document.body.appendChild(m);
  const close=()=>{ m.hidden=true; themeBtn.setAttribute("aria-expanded","false"); };
  themeBtn.addEventListener("click",e=>{
    e.stopPropagation();
    if(!m.hidden){ close(); return; }
    paintThemeBtn();
    const r=themeBtn.getBoundingClientRect(); m.style.top=(r.bottom+6)+"px"; m.style.left=Math.max(8,Math.min(window.innerWidth-200,r.left))+"px";
    m.hidden=false; themeBtn.setAttribute("aria-expanded","true");
    const on=m.querySelector('[aria-checked="true"]')||m.querySelector("button"); on.focus();
  });
  m.addEventListener("click",e=>{ const b=e.target.closest("[data-th]"); if(!b) return; window.csSetTheme(b.dataset.th); close(); themeBtn.focus(); });
  m.addEventListener("keydown",e=>{ const bs=[...m.querySelectorAll("button")], i=bs.indexOf(document.activeElement);
    if(e.key==="Escape"){ close(); themeBtn.focus(); } else if(e.key==="ArrowDown"){ e.preventDefault(); bs[(i+1)%bs.length].focus(); } else if(e.key==="ArrowUp"){ e.preventDefault(); bs[(i-1+bs.length)%bs.length].focus(); } });
  document.addEventListener("click",e=>{ if(!m.hidden&&!e.target.closest("#themeMenu")) close(); });
  window.addEventListener("resize",close);
})();
let chosenTheme="dark";
window.csSetTheme=t=>{ chosenTheme=t; try{localStorage.setItem("ncs-theme",t);}catch(e){} document.documentElement.setAttribute("data-theme",t); paintThemeBtn(); if(t==="unicorn") toast("🦄 Unicorn mode!"); };
try{chosenTheme=localStorage.getItem("ncs-theme")||"dark"; if(chosenTheme==="soft") chosenTheme="sepia";}catch(e){}
/* keep the student's pick even if the viewer sets its own theme on load */
new MutationObserver(()=>{
  if(document.documentElement.getAttribute("data-theme")!==chosenTheme) document.documentElement.setAttribute("data-theme",chosenTheme);
  paintThemeBtn();
}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
document.documentElement.setAttribute("data-theme",chosenTheme);
paintThemeBtn();

/* ---------------- navigation ---------------- */
const views=[...document.querySelectorAll(".view")];
const ids=views.map(v=>v.id.slice(2));
let curView=null, goingBack=false;
const backStack=[];
function renderBack(){
  const link=document.getElementById("backLink"), fabB=document.getElementById("backFab"), prev=backStack[backStack.length-1];
  link.hidden=!prev; fabB.hidden=!prev;
  const view=document.getElementById("v-"+curView); if(view && link.parentNode!==view) view.prepend(link);
  if(prev){
    const nb=document.querySelector('nav.side .navgroup:not(.starred) .navbtn[data-go="'+prev.id+'"]');
    const nbt=nb?(()=>{ const c=nb.cloneNode(true); c.querySelectorAll('[aria-hidden="true"],.cn-count,.nav-lvl,.co-dot,svg').forEach(x=>x.remove()); return c.textContent.trim(); })():"";
    const name= prev.id==="notes"?"Home":prev.id==="classnotes"?"My notebook":prev.id==="words"?"My notebook":prev.id==="changelog"?"What's new":(nbt||prev.id);
    const h1=document.querySelector("#v-"+prev.id+" h1"); const h1t=h1?(()=>{ const c=h1.cloneNode(true); c.querySelectorAll(".lvl,.badge,small,span[class*='lvl']").forEach(x=>x.remove()); return c.textContent.trim(); })():"";
    document.getElementById("backTxt").textContent=(name===prev.id&&h1t)?h1t:name;
    link.setAttribute("aria-label","Back to "+name);
    fabB.setAttribute("aria-label","Back to "+name); fabB.title="Back to "+name;
  }
}
function goBack(){
  if(history.state&&history.state.cs&&history.state.n>0){ history.back(); return; }
  const prev=backStack.pop(); if(!prev) return;
  goingBack=true; go(prev.id,true); goingBack=false;
  setTimeout(()=>window.scrollTo({top:prev.y}),20);
}
let histN=0, fromPop=false;
window.addEventListener("popstate",e=>{
  const st=e.state||{}, id=st.v||location.hash.slice(1)||"notes";
  histN=st.n|0;
  if(id===curView){ if(id==="quiz"&&window.__prShow) window.__prShow(st.pp||null,true,st.m); return; }
  const top=backStack[backStack.length-1];
  fromPop=true; goingBack=true;
  if(top&&top.id===id){ backStack.pop(); go(id); setTimeout(()=>window.scrollTo({top:top.y}),20); } else go(id);
  goingBack=false; fromPop=false;
  if(id==="quiz"&&window.__prShow) window.__prShow(st.pp||null,true,st.m);
  { const hp=location.hash.slice(1).split("/"); if(id!=="quiz"&&hp.length>1&&window.__csDeep&&window.__csDeep[id]) window.__csDeep[id].open(hp.slice(1)); }
  renderBack();
});
function go(id,push){
  if(!ids.includes(id)) id="tenses";
  if(curView && curView!==id && curView!=="feedback") window.__lastView=curView;
  if(curView && curView!==id && !goingBack){ backStack.push({id:curView,y:window.scrollY||0}); if(backStack.length>30) backStack.shift(); }
  if(curView!==id&&window.csUse) window.csUse("p:"+id);
  curView=id;
  renderBack();
  views.forEach(v=>v.hidden = v.id!=="v-"+id);
  const fb=document.getElementById("fab"); if(fb) fb.hidden = id==="notes"||id==="words";
  const cnB=document.getElementById("cnEditorBlock"), awB=document.getElementById("addWordBlock");
  if(cnB){ const to=document.getElementById(id==="classnotes"?"slotCnPage":"slotCnHome"); if(cnB.parentNode!==to) to.appendChild(cnB); }
  if(awB){ const to=document.getElementById(id==="words"?"slotAwPage":"slotAwHome"); if(awB.parentNode!==to) to.appendChild(awB); }
  document.querySelectorAll(".navbtn").forEach(b=>b.setAttribute("aria-current", ((b.dataset.go===id&&!b.classList.contains("nb-merged"))||((id==="notebook"||id==="classnotes")&&b.dataset.go==="words")||(id==="members"&&b.dataset.go==="students"))?"true":"false"));
  const cur=document.querySelector('.navbtn[aria-current="true"]'); if(cur&&cur.scrollIntoView&&window.innerWidth<=900) cur.scrollIntoView({block:"nearest",inline:"center"});
  try{localStorage.setItem("eep-view",id);}catch(e){}
  if(push&&!fromPop){ const U=id==="notes"?location.pathname+location.search:(window.__csDeep&&window.__csDeep[id]?window.__csDeep[id].hash():"#"+id); try{ if(history.state&&history.state.cs&&history.state.v===id) history.replaceState(history.state,"",U); else if(goingBack) history.replaceState({cs:1,v:id,n:histN},"",U); else history.pushState({cs:1,v:id,n:++histN},"",U);}catch(e){} }
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]"); if(!b)return; e.preventDefault(); go(b.dataset.go,true); if(b.closest("nav.side,header.top")){ backStack.length=0; renderBack(); } window.scrollTo({top:0}); if(b.dataset.go==="translate") setTimeout(()=>trIn.focus(),50);});
window.addEventListener("hashchange",()=>{ const hp=location.hash.slice(1).split("/"), h=hp[0]; if(h&&h!==curView&&ids.includes(h)) go(h); const D=window.__csDeep&&window.__csDeep[h]; if(hp.length>1&&D&&D.hash()!==location.hash) D.open(hp.slice(1)); });
window.__csSyncUrl=id=>{ try{ if(curView!==id) return; const D=window.__csDeep&&window.__csDeep[id]; if(!D) return; const h=D.hash(); if(location.hash!==h) history.replaceState(history.state,"",h); }catch(e){} };
document.getElementById("backLink").addEventListener("click",goBack);
document.getElementById("backFab").addEventListener("click",goBack);
const deepStart=location.hash.slice(1).split("/").slice(1);
let start=location.hash.slice(1).split("/")[0];
if(!ids.includes(start)){ try{ start=localStorage.getItem("eep-view")||"notes"; }catch(e){ start="notes"; } }
go(start);
try{ history.replaceState({cs:1,v:curView,n:0},"",curView==="notes"?location.pathname+location.search:"#"+curView); }catch(e){}
if(deepStart.length){ window.__csDeepStart={id:curView,parts:deepStart}; if(window.__csDeep&&window.__csDeep[curView]) window.__csDeep[curView].open(deepStart); }

/* ---------------- starred sections ---------------- */
let stars=LS.get("ncs-stars",[]);
/* the main pages, always at the top of the left menu: no star (Noa, Dec 23 2026: Sin Nervios too). A new main page goes in this list */
const NOSTAR=["quiz","park","coaching","club","sinnervios","students","members"];
const navLabel=id=>{ const b=document.querySelector('nav.side .navgroup:not(.starred) .navbtn[data-go="'+id+'"]'); if(!b) return id; const c=b.cloneNode(true); c.querySelectorAll('[aria-hidden="true"],.cn-count,.nav-lvl').forEach(x=>x.remove()); return c.textContent.trim(); };
document.querySelectorAll(".view").forEach(v=>{
  const id=v.id.slice(2); if(["notes","classnotes","notebook","feedback","words","backup","changelog"].includes(id)||NOSTAR.includes(id)) return;
  const h=v.querySelector("h1"); if(!h) return;
  const wrap=document.createElement("div"); wrap.className="vhead";
  h.parentNode.insertBefore(wrap,h); wrap.appendChild(h);
  const b=document.createElement("button"); b.type="button"; b.className="star-btn"; b.dataset.star=id;
  wrap.appendChild(b);
});
function renderStars(){
  stars=stars.filter(id=>document.getElementById("v-"+id)&&!NOSTAR.includes(id));
  document.querySelectorAll("[data-star]").forEach(b=>{
    const on=stars.includes(b.dataset.star);
    b.setAttribute("aria-pressed",on?"true":"false");
    b.innerHTML='<span aria-hidden="true">'+(on?"★":"☆")+'</span><span class="star-txt">'+(on?"Starred":"Star")+'</span>';
    b.setAttribute("aria-label",(on?"Remove ":"Add ")+navLabel(b.dataset.star)+(on?" from":" to")+" your starred sections");
    b.title=on?"Starred: this page is in the ★ Starred list in the left menu. Click to remove it.":"Star this page to add it to the ★ Starred list in the left menu, so it's one click away.";
  });
  document.getElementById("starGroup").hidden=!stars.length; { const n=document.getElementById("starN"); if(n) n.textContent=stars.length; }
  /* ★ Starred folds like the other menu groups (Noa, Dec 2 2026) */
  { const g=document.getElementById("starGroup"); if(g&&!g.dataset.fi){ g.dataset.fi="1"; let f={}; try{ f=JSON.parse(localStorage.getItem("cs-nav-fold")||"{}"); }catch(e){} if(f.star){ g.classList.add("folded"); const h=g.querySelector(".nfg-h"); if(h) h.setAttribute("aria-expanded","false"); } } }
  document.getElementById("starList").innerHTML=stars.map(id=>'<button class="navbtn star-nav" data-go="'+id+'"><span aria-hidden="true">★</span> '+esc(navLabel(id))+'</button>').join("");
  const cur=views.find(v=>!v.hidden); const cid=cur?cur.id.slice(2):"";
  document.querySelectorAll(".navbtn").forEach(b=>b.setAttribute("aria-current", b.dataset.go===cid?"true":"false"));
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-star]"); if(!b) return;
  const id=b.dataset.star;
  if(stars.includes(id)){ stars=stars.filter(x=>x!==id); toast("Removed from Starred"); }
  else { stars.push(id); toast("Added to Starred in the menu"); }
  LS.set("ncs-stars",stars); renderStars();
});
renderStars();
(function(){
  const h=location.hash||"";
  if(!h.startsWith("#import=")) return;
  let code=h.slice(8);
  for(let i=0;i<3 && /%[0-9A-Fa-f]{2}/.test(code);i++){ try{ code=decodeURIComponent(code); }catch(e){ break; } }
  code=code.replace(/ /g,"+");   // some apps turn + into spaces
  try{ history.replaceState(null,"",location.pathname); }catch(e){}
  try{ localStorage.removeItem("ncs-sync-uid"); }catch(e){}   // next sign-in merges instead of overwriting
  const inp=document.getElementById("bkIn"); inp.value=code;
  document.getElementById("bkRestore").click();
  const msg=document.getElementById("bkMsg").textContent;
  go("notes");
  setTimeout(()=>toast(msg.indexOf("Restored")>-1 ? "Your notes moved here! Sign in (top right) to save them in the cloud." : "Couldn't move your notes. Try the Back up & move page."),300);
})();

/* ---------------- study music (generated live with Web Audio) ---------------- */
(function(){
  const btn=document.getElementById("musicBtn"), panel=document.getElementById("musicPanel"), playB=document.getElementById("musicPlay"), vol=document.getElementById("musicVol");
  let mode=LS.get("ncs-music-mode","lofi"), volume=LS.get("ncs-music-vol",45), balance=LS.get("ncs-music-bal",40);
  vol.value=volume;
  const bal=document.getElementById("musicBal"), balRow=document.getElementById("balRow"); bal.value=balance;
  let pinkGain=null, whiteGain=null, brownGain=null, pianoBus=null, pianoBar=0, oceanGain=null;
  let ac=null, master=null, tone=null, musicBus=null, rainGain=null, crackleGain=null, delay=null, noiseBuf=null, crackBuf=null, rainSrc=null, crackSrc=null, timer=null, playing=false;
  let step=0, nextTime=0, bar=0;
  const BPM=76, S16=60/BPM/4;
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  const PROG=[
    {r:41,n:[53,57,60,64,67]},{r:40,n:[52,55,59,62,67]},{r:38,n:[50,53,57,60,64]},{r:36,n:[48,52,55,59,62]},
    {r:41,n:[53,57,60,64,69]},{r:40,n:[52,55,59,62,64]},{r:45,n:[57,60,64,67,71]},{r:43,n:[53,59,62,65,69]}
  ];
  const MEL=[72,74,76,79,81,84];
  function setup(){
    const C=window.AudioContext||window.webkitAudioContext; if(!C) return false;
    ac=new C();
    master=ac.createGain(); master.gain.value=0;
    tone=ac.createBiquadFilter(); tone.type="lowpass"; tone.frequency.value=4200; tone.Q.value=0.3;
    master.connect(tone).connect(ac.destination);
    musicBus=ac.createGain(); musicBus.connect(master);
    delay=ac.createDelay(1); delay.delayTime.value=S16*3; const fb=ac.createGain(); fb.gain.value=0.32; const dl=ac.createBiquadFilter(); dl.type="lowpass"; dl.frequency.value=1800;
    delay.connect(dl).connect(fb).connect(delay); dl.connect(musicBus);
    const len=ac.sampleRate*2;
    noiseBuf=ac.createBuffer(1,len,ac.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<len;i++) d[i]=Math.random()*2-1;
    crackBuf=ac.createBuffer(1,len*2,ac.sampleRate); const c=crackBuf.getChannelData(0); for(let i=0;i<c.length;i++){ c[i]=(Math.random()*2-1)*0.012 + (Math.random()<0.0004?(Math.random()*2-1)*0.6:0); }
    crackleGain=ac.createGain(); crackleGain.gain.value=0.5; crackleGain.connect(musicBus);
    crackSrc=ac.createBufferSource(); crackSrc.buffer=crackBuf; crackSrc.loop=true; const ch=ac.createBiquadFilter(); ch.type="bandpass"; ch.frequency.value=2500; ch.Q.value=0.4; crackSrc.connect(ch).connect(crackleGain); crackSrc.start();
    // rain: soft pink-noise wash + thousands of tiny droplets (stereo), with a slow natural swell
    rainGain=ac.createGain(); rainGain.gain.value=0; rainGain.connect(master);
    rainSrc=ac.createBufferSource(); rainSrc.buffer=makeRain(); rainSrc.loop=true;
    const hp=ac.createBiquadFilter(); hp.type="highpass"; hp.frequency.value=220; hp.Q.value=0.5;
    const lp=ac.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=7800; lp.Q.value=0.4;
    const swell=ac.createGain(); swell.gain.value=0.85;
    const lfo=ac.createOscillator(), lfoAmt=ac.createGain(); lfo.frequency.value=0.06; lfoAmt.gain.value=0.15; lfo.connect(lfoAmt).connect(swell.gain); lfo.start();
    rainSrc.connect(hp).connect(lp).connect(swell).connect(rainGain); rainSrc.start();
    // brown noise: deep, steady, no clicks
    brownGain=ac.createGain(); brownGain.gain.value=0; brownGain.connect(master);
    const bs=ac.createBufferSource(); bs.buffer=makeBrown(); bs.loop=true;
    const bhp=ac.createBiquadFilter(); bhp.type="highpass"; bhp.frequency.value=28;
    const blp=ac.createBiquadFilter(); blp.type="lowpass"; blp.frequency.value=900; blp.Q.value=0.3;
    bs.connect(bhp).connect(blp).connect(brownGain); bs.start();
    // pink & white noise
    pinkGain=ac.createGain(); pinkGain.gain.value=0; pinkGain.connect(master);
    const ps=ac.createBufferSource(); ps.buffer=makePink(); ps.loop=true; ps.connect(pinkGain); ps.start();
    whiteGain=ac.createGain(); whiteGain.gain.value=0; whiteGain.connect(master);
    const ws=ac.createBufferSource(); ws.buffer=makeWhite(); ws.loop=true;
    const wlp=ac.createBiquadFilter(); wlp.type="lowpass"; wlp.frequency.value=9000;
    ws.connect(wlp).connect(whiteGain); ws.start();
    // ocean waves: deep surf that swells and breaks (slow, uneven), with a little foam hiss on each crest
    oceanGain=ac.createGain(); oceanGain.gain.value=0; oceanGain.connect(master);
    const os=ac.createBufferSource(); os.buffer=makeBrown(); os.loop=true;
    const olp=ac.createBiquadFilter(); olp.type="lowpass"; olp.frequency.value=650; olp.Q.value=0.2;
    const owave=ac.createGain(); owave.gain.value=0.46;
    const ol1=ac.createOscillator(), oa1=ac.createGain(); ol1.frequency.value=0.085; oa1.gain.value=0.32; ol1.connect(oa1).connect(owave.gain); ol1.start();
    const ol2=ac.createOscillator(), oa2=ac.createGain(); ol2.frequency.value=0.031; oa2.gain.value=0.12; ol2.connect(oa2).connect(owave.gain); ol2.start();
    const ofq=ac.createGain(); ofq.gain.value=480; ol1.connect(ofq).connect(olp.frequency);
    os.connect(olp).connect(owave).connect(oceanGain); os.start();
    const fs=ac.createBufferSource(); fs.buffer=makePink(); fs.loop=true; const fbp=ac.createBiquadFilter(); fbp.type="bandpass"; fbp.frequency.value=2600; fbp.Q.value=0.5;
    const fg=ac.createGain(); fg.gain.value=0.07; const fa=ac.createGain(); fa.gain.value=0.07; ol1.connect(fa).connect(fg.gain);
    fs.connect(fbp).connect(fg).connect(oceanGain); fs.start();
    // calm piano: soft piano tones through a gentle room reverb
    pianoBus=ac.createGain(); pianoBus.gain.value=0; pianoBus.connect(master);
    const verb=ac.createConvolver(); verb.buffer=makeImpulse(3.2); const wet=ac.createGain(); wet.gain.value=0.55;
    pianoBus.connect(verb); verb.connect(wet).connect(master);
    return true;
  }
  // fills d with a generator so the end blends into the start (no click when it loops)
  function loopFill(d,len,gen){
    const F=Math.floor(ac.sampleRate*0.5), tmp=new Float32Array(len+F);
    for(let i=0;i<len+F;i++) tmp[i]=gen();
    for(let i=0;i<len;i++) d[i]= i<F ? tmp[i]*(i/F)+tmp[len+i]*(1-i/F) : tmp[i];
  }
  function makePink(){
    const sr=ac.sampleRate, len=Math.floor(sr*12), buf=ac.createBuffer(2,len,sr);
    for(let ch=0;ch<2;ch++){ let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0; loopFill(buf.getChannelData(ch),len,()=>{ const w=Math.random()*2-1;
      b0=0.99886*b0+w*0.0555179; b1=0.99332*b1+w*0.0750759; b2=0.96900*b2+w*0.1538520; b3=0.86650*b3+w*0.3104856; b4=0.55000*b4+w*0.5329522; b5=-0.7616*b5-w*0.0168980;
      const o=(b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.11; b6=w*0.115926; return o; }); }
    return buf;
  }
  function makeWhite(){
    const sr=ac.sampleRate, len=Math.floor(sr*12), buf=ac.createBuffer(2,len,sr);
    for(let ch=0;ch<2;ch++){ loopFill(buf.getChannelData(ch),len,()=>(Math.random()*2-1)*0.5); }
    return buf;
  }
  function makeBrown(){
    const sr=ac.sampleRate, len=Math.floor(sr*12), buf=ac.createBuffer(2,len,sr);
    for(let ch=0;ch<2;ch++){ let last=0; loopFill(buf.getChannelData(ch),len,()=>{ const w=Math.random()*2-1; last=(last+0.02*w)/1.02; return last*3.4; }); }
    return buf;
  }
  function makeImpulse(sec){
    const sr=ac.sampleRate, len=Math.floor(sr*sec), buf=ac.createBuffer(2,len,sr);
    for(let ch=0;ch<2;ch++){ const d=buf.getChannelData(ch); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3.2); }
    return buf;
  }
  function makeRain(){
    const sr=ac.sampleRate, len=Math.floor(sr*14), buf=ac.createBuffer(2,len,sr);
    for(let ch=0;ch<2;ch++){
      const d=buf.getChannelData(ch);
      let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
      loopFill(d,len,()=>{ const w=Math.random()*2-1; b0=0.99886*b0+w*0.0555179; b1=0.99332*b1+w*0.0750759; b2=0.969*b2+w*0.153852; b3=0.8665*b3+w*0.3104856; b4=0.55*b4+w*0.5329522; b5=-0.7616*b5-w*0.016898; const v=(b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.04; b6=w*0.115926; return v; });
      const drops=Math.floor(14*380);
      for(let k=0;k<drops;k++){
        const start=Math.floor(Math.random()*len), heavy=Math.random()<0.05;
        const amp=(heavy?0.22:0.09)*Math.pow(Math.random(),1.6)+0.004;
        const f=heavy? 700+Math.random()*1600 : 2200+Math.random()*6000;
        const dec=(heavy? 0.008+Math.random()*0.018 : 0.0012+Math.random()*0.0035)*sr;
        const n=Math.floor(dec*5), w=2*Math.PI*f/sr; let ph=Math.random()*6.283;
        for(let j=0;j<n;j++){ const e=Math.exp(-j/dec); d[(start+j)%len]+=(Math.sin(ph)*0.55+(Math.random()*2-1)*0.45)*amp*e; ph+=w*(heavy?(1+0.6*j/n):1); }
      }
    }
    return buf;
  }
  function noiseHit(t,{freq,type,q,dur,gain}){
    const src=ac.createBufferSource(); src.buffer=noiseBuf; src.playbackRate.value=0.9+Math.random()*0.2;
    const f=ac.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q||0.7;
    const g=ac.createGain(); g.gain.setValueAtTime(gain,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    src.connect(f).connect(g).connect(musicBus); src.start(t, Math.random()*1.5); src.stop(t+dur+0.05);
  }
  function kick(t){ const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(42,t+0.16); g.gain.setValueAtTime(0.9,t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.42); o.connect(g).connect(musicBus); o.start(t); o.stop(t+0.45); }
  function snare(t){ noiseHit(t,{freq:1700,type:"bandpass",q:0.8,dur:0.22,gain:0.32}); const o=ac.createOscillator(), g=ac.createGain(); o.frequency.value=185; g.gain.setValueAtTime(0.18,t); g.gain.exponentialRampToValueAtTime(0.0001,t+0.12); o.connect(g).connect(musicBus); o.start(t); o.stop(t+0.14); }
  function hat(t,v){ noiseHit(t,{freq:7500,type:"highpass",q:0.5,dur:0.05,gain:0.07*v}); }
  function keyNote(m,t,dur,v){
    const g=ac.createGain(), f=ac.createBiquadFilter(); f.type="lowpass"; f.frequency.value=1500; f.Q.value=0.4;
    g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(v,t+0.03); g.gain.exponentialRampToValueAtTime(v*0.35,t+0.9); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    [["sine",0,1],["triangle",-6,0.35]].forEach(([ty,det,lv])=>{ const o=ac.createOscillator(), og=ac.createGain(); o.type=ty; o.frequency.value=mtof(m); o.detune.value=det+(Math.random()*6-3); og.gain.value=lv; o.connect(og).connect(f); o.start(t); o.stop(t+dur+0.05); });
    f.connect(g).connect(musicBus);
  }
  function pianoNote(m,t,v,dur){
    const out=ac.createGain(), f=ac.createBiquadFilter(); f.type="lowpass"; f.Q.value=0.2;
    f.frequency.setValueAtTime(3200,t); f.frequency.exponentialRampToValueAtTime(700,t+1.4);
    out.gain.setValueAtTime(0.0001,t); out.gain.linearRampToValueAtTime(v,t+0.006); out.gain.exponentialRampToValueAtTime(v*0.4,t+0.5); out.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    [["sine",1,1],["sine",2,0.28],["triangle",1,0.18],["sine",3,0.06]].forEach(([ty,mul,lv])=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type=ty; o.frequency.value=mtof(m)*mul; o.detune.value=Math.random()*4-2; g.gain.value=lv; o.connect(g).connect(f); o.start(t); o.stop(t+dur+0.1); });
    f.connect(out).connect(pianoBus);
  }
  const PIANO=[
    {r:41,n:[53,60,64,67,69]},{r:43,n:[55,59,62,65,67]},{r:45,n:[57,60,64,67,71]},{r:40,n:[52,59,62,67]},
    {r:38,n:[50,57,60,64,65]},{r:43,n:[55,59,62,65,69]},{r:36,n:[48,55,59,62,64]},{r:36,n:[48,55,60,64,67]}
  ];
  function bass(m,t,dur){ const o=ac.createOscillator(), g=ac.createGain(); o.type="sine"; o.frequency.value=mtof(m); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.42,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); o.connect(g).connect(musicBus); o.start(t); o.stop(t+dur+0.05); }
  function mel(m,t){ const o=ac.createOscillator(), g=ac.createGain(); o.type="triangle"; o.frequency.value=mtof(m); g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.07,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+0.7); o.connect(g); g.connect(musicBus); g.connect(delay); o.start(t); o.stop(t+0.75); }
  function schedule(t){
    const s=step%16, ch=PROG[bar%PROG.length];
    const swing=(s%2===1)? S16*0.3 : 0, tt=t+swing;
    if(mode==="piano"||mode==="pianorain"){
      const pc=PIANO[pianoBar%PIANO.length];
      if(s===0){ pianoNote(pc.r,t,0.13,6); pianoNote(pc.r+12,t+0.02,0.07,5.5); }
      const arp={2:0,5:1,8:2,11:3,14:4};
      if(arp[s]!==undefined && pc.n[arp[s]]!==undefined && Math.random()<0.85) pianoNote(pc.n[arp[s]],tt+Math.random()*0.03,0.06+Math.random()*0.03,4.5);
      if((s===4||s===12) && Math.random()<0.3) pianoNote(MEL[Math.floor(Math.random()*5)],tt+0.05,0.05,3.5);
      if(s===15) pianoBar++;
    }
    if(mode==="lofi"||mode==="both"){
      if(s===0){ ch.n.forEach((m,i)=>keyNote(m,t+i*0.018,S16*15,0.055)); bass(ch.r,t,S16*6); }
      if(s===6 || s===10) bass(ch.r+(s===10?7:0),tt,S16*3);
      if(s===0 || s===7 || s===10) kick(tt);
      if(s===4 || s===12) snare(tt);
      if(s%2===0) hat(tt, s%4===0?1:0.6); else if(Math.random()<0.25) hat(tt,0.35);
      if(s%2===0 && Math.random()<0.16) mel(MEL[Math.floor(Math.random()*MEL.length)],tt);
    }
    step++; if(step%16===0) bar++;
  }
  function tick(){
    const ahead=document.hidden?2.5:0.25;
    while(nextTime < ac.currentTime+ahead){ schedule(nextTime); nextTime+=S16; }
  }
  function applyMix(){
    if(!ac) return;
    const t=ac.currentTime, v=(volume/100);
    master.gain.setTargetAtTime(playing? v*v*0.9 : 0, t, 0.15);
    const b=balance/100;
    const mix2= mode==="both"||mode==="pianorain";
    const mus= mode==="lofi"?1 : mode==="both"? Math.cos(b*Math.PI/2)*1.15 : 0;
    const rn= mode==="rain"?0.75 : mix2? Math.sin(b*Math.PI/2)*0.75 : 0;
    musicBus.gain.setTargetAtTime(mus, t, 0.2);
    rainGain.gain.setTargetAtTime(rn, t, 0.3);
    brownGain.gain.setTargetAtTime(mode==="brown"?0.9:0, t, 0.3);
    pinkGain.gain.setTargetAtTime(mode==="pink"?0.8:0, t, 0.3);
    whiteGain.gain.setTargetAtTime(mode==="white"?0.32:0, t, 0.3);
    if(oceanGain) oceanGain.gain.setTargetAtTime(mode==="ocean"?1.1:0, t, 0.4);
    pianoBus.gain.setTargetAtTime(mode==="piano"?1 : mode==="pianorain"? Math.cos(b*Math.PI/2)*1.1 : 0, t, 0.3);
  }
  function paint(){
    playB.setAttribute("aria-pressed",playing?"true":"false");
    document.getElementById("mpIco").textContent= playing?"❚❚":"▶";
    document.getElementById("mpTxt").textContent= playing?"Pause":"Play";
    btn.classList.toggle("on",playing);
    balRow.hidden= !(mode==="both"||mode==="pianorain");
    const MDESC={lofi:"<b>Lo-fi beats</b>: relaxed hip-hop beats with soft keys. A classic for studying.",
      both:"<b>Lo-fi + rain</b>: lo-fi beats with rain in the background. Use <b>Mix</b> to choose how much of each.",
      piano:"<b>Calm piano</b>: slow, gentle piano chords. Good when you need to focus or relax.",
      pianorain:"<b>Piano + rain</b>: calm piano with soft rain. Use <b>Mix</b> to choose how much of each.",
      rain:"<b>Just rain</b>: steady rain, no music. Nice for reading.",
      ocean:"<b>Ocean waves</b>: slow waves rolling onto the beach. Calm and steady, like a day at the coast.",
      brown:"<b>Brown noise</b>: a deep, steady sound that blocks out distractions.",
      pink:"<b>Pink noise</b>: softer than white noise, like steady rain or wind. Many people find it calming.",
      white:"<b>White noise</b>: a bright, even hiss, like a fan. Good for covering voices and sudden sounds."};
    document.getElementById("mnDesc").innerHTML= MDESC[mode]||"";
    document.getElementById("mnLofi").hidden= !(mode==="lofi"||mode==="both");
    document.querySelectorAll("[data-mm]").forEach(b=>{ const on=b.dataset.mm===mode; b.setAttribute("aria-checked",on); b.setAttribute("aria-pressed",on); });
  }
  async function play(){
    btn.classList.add("used"); try{ sessionStorage.setItem("cs-music-used","1"); }catch(e){}
    if(window.csUnlockAudio) window.csUnlockAudio(true);
    if(!ac && !setup()){ toast("Your browser can't play generated music"); return; }
    try{ await ac.resume(); }catch(e){}
    playing=true; nextTime=ac.currentTime+0.1; step=0; if(RESUME){ step=RESUME.step; bar=RESUME.bar; RESUME=null; }
    clearInterval(timer); timer=setInterval(tick,25); tick(); applyMix(); paint();
  }
  function pause(){ if(window.csReleaseAudio) window.csReleaseAudio(); playing=false; applyMix(); paint(); setTimeout(()=>{ if(!playing){ clearInterval(timer); timer=null; try{ ac.suspend(); }catch(e){} } },600); }
  playB.addEventListener("click",()=> playing?pause():play());
  try{ if(sessionStorage.getItem("cs-music-used")) btn.classList.add("used"); }catch(e){}
  btn.title="Study music";
  /* keep the music going between Hibi pages: remember it was on, start again on the next page
     (browsers only allow sound after a tap, so if it can't start by itself the first tap anywhere starts it) */
  let RESUME=null;
  window.addEventListener("pagehide",()=>{ try{ if(playing) localStorage.setItem("cs-music-on",JSON.stringify({t:Date.now(),step,bar})); else localStorage.removeItem("cs-music-on"); }catch(e){} });
  (function(){ if(/[?&]np=1/.test(location.search)) return; let t=0; try{ const v=JSON.parse(localStorage.getItem("cs-music-on")||"null"); localStorage.removeItem("cs-music-on"); if(v&&typeof v==="object"){ t=v.t; RESUME={step:v.step|0,bar:v.bar|0}; } else t=+v||0; }catch(e){} if(!t||Date.now()-t>180000){ RESUME=null; return; }
    const go=()=>{ ["pointerdown","keydown","touchstart"].forEach(ev=>window.removeEventListener(ev,go,true)); btn.classList.remove("mu-wait"); btn.removeAttribute("data-wait"); if(!(ac&&ac.state==="running")) play(); };
    setTimeout(()=>{ play().then(()=>{ if(ac&&ac.state==="running") return; btn.classList.add("mu-wait"); btn.setAttribute("data-wait","Tap anywhere to keep the music going"); ["pointerdown","keydown","touchstart"].forEach(ev=>window.addEventListener(ev,go,true)); }); },300); })();
  document.getElementById("musicModes").addEventListener("click",e=>{ const b=e.target.closest("[data-mm]"); if(!b) return; if(playing&&b.dataset.mm===mode){ pause(); return; }   /* the one that's playing: tap again to pause (Noa, Dec 23 2026) */
    mode=b.dataset.mm; LS.set("ncs-music-mode",mode); applyMix(); paint(); if(!playing) play(); });
  vol.addEventListener("input",()=>{ volume=+vol.value; LS.set("ncs-music-vol",volume); applyMix(); });
  bal.addEventListener("input",()=>{ balance=+bal.value; bal.setAttribute("aria-valuetext",balance+"% rain"); LS.set("ncs-music-bal",balance); applyMix(); });
  function openP(o){ panel.hidden=!o; btn.setAttribute("aria-expanded",o?"true":"false"); if(o) setTimeout(()=>playB.focus(),20); }
  btn.addEventListener("click",()=>openP(panel.hidden));
  document.getElementById("musicClose").addEventListener("click",()=>{ openP(false); btn.focus(); });
  panel.addEventListener("keydown",e=>{ if(e.key==="Escape"){ openP(false); btn.focus(); } });
  document.addEventListener("click",e=>{ if(!panel.hidden && e.target.isConnected && !e.target.closest(".music-wrap")) openP(false); });
  paint();
})();

/* ---------------- feedback ---------------- */
const FB_MAIL="learnwithnoa@gmail.com";
const fbSection=document.getElementById("fbSection"), fbMsg=document.getElementById("fbMsg"), fbName=document.getElementById("fbName"), fbGmail=document.getElementById("fbGmail"), fbErr=document.getElementById("fbErr");
let fbType="Something's missing";
/* Dec 24 2026 (sweep, Noa): a few clear parts of Hibi instead of every page in the menu (it was a list of 48) */
const fbOpts=[["General","General / the whole page"],["home","Home"],["coaching","My coaching or Sin Nervios (my classes)"],["club","Club: classes, wall, recordings"],["notebook","My notebook: words, notes, flashcards"],
  ["quiz","Practice: grammar and pronunciation"],["packs","Practice: word packs and job interviews"],["grammar","Grammar pages in the menu (verb tenses, articles…)"],["tools","Translator, I'm stuck! and other tools"],
  ["buddy","Study buddy, Buddy park, duels, members map"],["settings","Sign-in, my profile, settings, music, timer"]];
fbSection.innerHTML=fbOpts.map(o=>'<option value="'+o[0]+'">'+esc(o[1])+'</option>').join("");
const fbDraft=LS.get("ncs-feedback",{});
if(fbDraft.msg) fbMsg.value=fbDraft.msg; if(fbDraft.name) fbName.value=fbDraft.name;
function fbText(){
  const sec=fbOpts.find(o=>o[0]===fbSection.value);
  return "Hibi feedback\nType: "+fbType+"\nSection: "+(sec?sec[1]:"General")+(fbName.value.trim()?"\nFrom: "+fbName.value.trim():"")+"\n\n"+fbMsg.value.trim();
}
function fbUpdate(){
  const t=fbText(), subj="Hibi feedback: "+fbType;
  fbGmail.href="https://mail.google.com/mail/?view=cm&fs=1&to="+encodeURIComponent(FB_MAIL)+"&su="+encodeURIComponent(subj)+"&body="+encodeURIComponent(t);
  LS.set("ncs-feedback",{msg:fbMsg.value,name:fbName.value});
  if(fbMsg.value.trim()) fbErr.hidden=true;
}
document.getElementById("fbTypes").addEventListener("click",e=>{
  const b=e.target.closest("[data-fbtype]"); if(!b) return;
  fbType=b.dataset.fbtype;
  document.querySelectorAll("[data-fbtype]").forEach(x=>{ const on=x===b; x.setAttribute("aria-checked",on); x.setAttribute("aria-pressed",on); });
  fbUpdate();
});
[fbMsg,fbName].forEach(el=>el.addEventListener("input",fbUpdate)); fbSection.addEventListener("change",fbUpdate);
document.getElementById("fbForm").addEventListener("submit",e=>e.preventDefault());
[fbGmail].forEach(a=>a.addEventListener("click",e=>{
  if(!fbMsg.value.trim()){ e.preventDefault(); fbErr.hidden=false; fbMsg.focus(); return; }
  toast("Opened in a new tab. Press send there. Thank you!");
}));
document.getElementById("fbCopy").addEventListener("click",async()=>{
  if(!fbMsg.value.trim()){ fbErr.hidden=false; fbMsg.focus(); return; }
  toast(await copyText(fbText())?"Message copied. Paste it in an email to "+FB_MAIL:"Your browser blocked copying");
});
document.getElementById("fbCopyEmail").addEventListener("click",async()=>toast(await copyText(FB_MAIL)?"Email address copied":"Your browser blocked copying"));
// preselect the section they came from
document.addEventListener("click",e=>{
  const b=e.target.closest('[data-go="feedback"]'); if(!b) return;
  const prev=backStack.length?backStack[backStack.length-1].id:null;
  const from=(curView!=="feedback"?curView:null)||prev||window.__lastView;
  if(from && fbOpts.some(o=>o[0]===from)) { fbSection.value=from; fbUpdate(); }
},true);
fbUpdate();

/* ---------------- dismissible tips ---------------- */
let hiddenTips=LS.get("ncs-hidden-tips",[]);
const tipEls=[];
views.forEach(v=>{
  const vid=v.id.slice(2);
  v.querySelectorAll(".dismissible").forEach((el,i)=>{
    const src=el.textContent.replace(/\s+/g," ").trim().slice(0,60); let h=0; for(const ch of src) h=(h*31+ch.charCodeAt(0))|0;
    const key=vid+":"+(h>>>0).toString(36); el.dataset.tip=key; tipEls.push(el);
    const x=document.createElement("button"); x.type="button"; x.className="tip-x"; x.dataset.tipx=key; x.setAttribute("aria-label","Hide this tip"); x.textContent="×";
    el.prepend(x);
  });
});
function renderTips(){ tipEls.forEach(el=>{ el.hidden=hiddenTips.includes(el.dataset.tip); }); }
document.addEventListener("click",e=>{
  const x=e.target.closest("[data-tipx]"); if(!x) return;
  hiddenTips.push(x.dataset.tipx); LS.set("ncs-hidden-tips",hiddenTips); renderTips();
  toast("Tip hidden. Bring it back at the bottom of the page.");
});
document.getElementById("restoreTips").addEventListener("click",()=>{
  hiddenTips=[]; LS.set("ncs-hidden-tips",[]); try{localStorage.removeItem("ncs-nudge-snooze");}catch(e){}
  try{ localStorage.setItem("ncs-prtimer-off","0"); }catch(e){}   /* the Practice timer card comes back too (Dec 12 2026) */
  renderTips(); renderNudge(); toast("All tips are back");
});
renderTips();
document.getElementById("nudgeX").addEventListener("click",()=>{
  const st=nudgeState(); LS.set("ncs-nudge-snooze",{n:st?st.n:0,t:Date.now()}); renderNudge();
  toast("Reminder hidden. It comes back when you add 5 more words or in 3 days.");
});

/* ---------------- global search ---------------- */
const gIn=document.getElementById("gSearch"), gRes=document.getElementById("gResults"), sWrap=document.getElementById("searchWrap"), sTog=document.getElementById("searchToggle");
const INDEX=[];
(function buildIndex(){
  views.forEach(v=>{
    const id=v.id.slice(2); if(id==="notes"||id==="classnotes"||id==="feedback"||id==="words"||id==="changelog") return;
    const label=navLabel(id);
    INDEX.push({id,label,text:label,kind:0,el:null});
    v.querySelectorAll("h1,h2,h3,li,tr,p,.formula,.note").forEach(el=>{
      if(el.closest("#tenseBoard,.preview-banner,.vhead .star-btn")) return;
      if(el.matches("p") && el.closest("li,td,.note")) return;
      if(el.closest("thead")) return;
      const t=(el.matches("tr") ? [...el.cells].filter(c=>!c.querySelector("button")).map(c=>c.textContent.trim()).filter(Boolean).join(" · ") : el.textContent).replace(/\s+/g," ").trim();
      if(t.length<2 || t.length>260) return;
      const tb=el.closest("tbody");
      INDEX.push({id,label,text:t,kind:el.matches("h1,h2,h3")?1:2,el,table:tb?tb.id||(tb.closest("table")||{}).id||"":""});
    });
  });
})();
let gHits=[], gSel=-1;
function hl(text,q){
  const n=norm(text); const i=n.indexOf(q);
  let start=0, snippet=text;
  if(text.length>110){ start=Math.max(0,i-40); snippet=(start?"…":"")+text.slice(start,start+110)+(start+110<text.length?"…":""); }
  const sn=norm(snippet), j=sn.indexOf(q);
  if(j<0) return esc(snippet);
  return esc(snippet.slice(0,j))+"<mark>"+esc(snippet.slice(j,j+q.length))+"</mark>"+esc(snippet.slice(j+q.length));
}
function runSearch(){
  const raw=gIn.value.trim(), q=norm(raw);
  if(q.length<2){ gRes.hidden=true; gIn.setAttribute("aria-expanded","false"); gHits=[]; return; }
  const per={}, hits=[];
  const mine=allWords().filter(x=>[x.w,x.m,x.e].some(s=>norm(s||"").includes(q)));
  if(mine.length) hits.push({id:"words",label:"My notebook · words",text:mine.slice(0,3).map(x=>x.w+(x.m?" = "+x.m:"")).join(" · ")+(mine.length>3?" …":""),notes:true});
  const myNotes=cnotes.filter(x=>norm(x.text).includes(q));
  if(myNotes.length) hits.push({id:"classnotes",label:"My notebook · class notes · "+myNotes.length,text:myNotes[0].text,cn:true});
  INDEX.filter(e=>norm(e.text).includes(q)).sort((a,b)=>a.kind-b.kind).forEach(e=>{
    if(hits.length>=9) return;
    per[e.id]=(per[e.id]||0)+1;
    if(per[e.id]>2) return;
    if(e.kind===0 && hits.some(h=>h.id===e.id)) return;
    hits.push(e);
  });
  gHits=hits; gSel=hits.length?0:-1;
  gRes.innerHTML= hits.length ? hits.map((h,i)=>'<button type="button" class="g-hit'+(i===gSel?' sel':'')+'" role="option" id="gh'+i+'" data-hit="'+i+'"><span class="g-sec'+(h.notes?' g-notes':'')+'">'+esc(h.label)+'</span><span class="g-txt">'+(h.kind===0?'Open this section':hl(h.text.replace(/\s+/g," "),q))+'</span></button>').join("")
    : '<div class="g-empty">Nothing for “'+esc(raw)+'”. Try a shorter word, or use the translator.</div>';
  gRes.hidden=false; gIn.setAttribute("aria-expanded","true");
  if(gSel>=0) gIn.setAttribute("aria-activedescendant","gh0"); else gIn.removeAttribute("aria-activedescendant");
}
function openHit(h){
  const q=gIn.value.trim();
  closeSearch(true);
  go(h.id,true); window.scrollTo({top:0});
  if(h.notes){ wSearch.value=q; renderWords(); return; }
  if(h.cn){ cnSearch.value=q; renderCN(); return; }
  const tableSearch={verbTable:"verbSearch",phBody:"phSearch",gerBody:"gerSearch"}[h.table];
  if(tableSearch){ const i=document.getElementById(tableSearch); i.value=q; i.dispatchEvent(new Event("input")); setTimeout(()=>{ const r=document.querySelector("#"+(h.table==="verbTable"?"verbTable tbody":h.table)+" tr"); if(r){ r.scrollIntoView({block:"center"}); flash(r);} },30); return; }
  if(h.el && h.el.isConnected){ setTimeout(()=>{ h.el.scrollIntoView({block:"center"}); flash(h.el); },30); }
}
function flash(el){ el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); setTimeout(()=>el.classList.remove("flash"),1800); }
function closeSearch(clear){ gRes.hidden=true; gIn.setAttribute("aria-expanded","false"); if(clear){ gIn.value=""; } sWrap.classList.remove("open"); sTog.setAttribute("aria-expanded","false"); }
gIn.addEventListener("input",runSearch);
gIn.addEventListener("focus",()=>{ if(gIn.value.trim().length>=2) runSearch(); });
gIn.addEventListener("keydown",e=>{
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){ if(!gHits.length) return; e.preventDefault(); gSel=(gSel+(e.key==="ArrowDown"?1:-1)+gHits.length)%gHits.length; gRes.querySelectorAll(".g-hit").forEach((b,i)=>b.classList.toggle("sel",i===gSel)); gIn.setAttribute("aria-activedescendant","gh"+gSel); const sb=document.getElementById("gh"+gSel); if(sb) sb.scrollIntoView({block:"nearest"}); }
  else if(e.key==="Enter"){ e.preventDefault(); if(gSel>=0) openHit(gHits[gSel]); }
  else if(e.key==="Escape"){ closeSearch(true); gIn.blur(); }
});
gRes.addEventListener("mousedown",e=>e.preventDefault());
gRes.addEventListener("click",e=>{ const b=e.target.closest("[data-hit]"); if(b) openHit(gHits[+b.dataset.hit]); });
document.addEventListener("click",e=>{ if(!e.target.closest("#searchWrap,#searchToggle")) { gRes.hidden=true; gIn.setAttribute("aria-expanded","false"); if(!gIn.value) { sWrap.classList.remove("open"); sTog.setAttribute("aria-expanded","false"); } } });
sTog.addEventListener("click",()=>{ const open=!sWrap.classList.contains("open"); sWrap.classList.toggle("open",open); sTog.setAttribute("aria-expanded",open?"true":"false"); if(open) setTimeout(()=>gIn.focus(),20); });
document.addEventListener("keydown",e=>{
  if(e.key==="/" && !e.ctrlKey && !e.metaKey && !e.altKey){
    const t=e.target; if(t && (t.matches("input,textarea,select,[contenteditable]"))) return;
    e.preventDefault(); if(getComputedStyle(sTog).display!=="none"){ sWrap.classList.add("open"); sTog.setAttribute("aria-expanded","true"); } gIn.focus();
  }
});

/* ---------------- welcome card ---------------- */
const wl=document.getElementById("welcome"), wlBd=document.getElementById("wlBackdrop");
let wlReturn=null;
let wlAt=0;
function wlShow(i){ const steps=wl.querySelectorAll(".wl-step"); wlAt=Math.max(0,Math.min(steps.length-1,i));
  steps.forEach((st,k)=>st.hidden=k!==wlAt); const last=wlAt===steps.length-1;
  document.getElementById("wlCount").textContent=(wlAt+1)+" of "+steps.length;
  document.querySelectorAll("#wlDots i").forEach((d,k)=>d.classList.toggle("on",k===wlAt));
  document.getElementById("wlBack").hidden=wlAt===0; document.getElementById("wlNext").hidden=last;
  document.getElementById("wlOk").hidden=!last; document.getElementById("wlNotes").hidden=!last;
  wl.scrollTop=0; const h=steps[wlAt].querySelector("h2"); if(h){ h.setAttribute("tabindex","-1"); }
  setTimeout(()=>document.getElementById(last?"wlOk":"wlNext").focus(),30); }
function openWelcome(){ wlReturn=document.activeElement; wl.hidden=false; wlBd.hidden=false; wlShow(0);
  try{ const im=document.getElementById("wlBdImg"); if(im&&window.csBuddy&&window.csBuddy.of&&!im.dataset.done){ const svg=window.csBuddy.of({a:"miki",c:0,head:"crown"}); if(svg){ im.firstElementChild.outerHTML=svg; im.dataset.done="1"; } } }catch(e){}
  const lvl=LS.get("ncs-level","normal"); wl.querySelectorAll("[data-wllevel]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.wllevel===(lvl==="beginner"?"beginner":"normal"))));
  const bd=LS.get("ncs-buddy",{})||{}; const ar=document.getElementById("wlAdoptRow"); if(ar) ar.hidden=bd.on===true; }
document.getElementById("wlNext").addEventListener("click",()=>{ if(window.__csTourNext&&window.__csTourNext(wlAt)) return; wlShow(wlAt+1); });
/* Dec 4 2026: the walkthrough on the real page (067-tour.js) uses these */
window.__wl={open:i=>{ openWelcome(); if(i!=null) wlShow(i); },hide:()=>{ wl.hidden=true; wlBd.hidden=true; },done:()=>closeWelcome(),at:()=>wlAt,n:()=>wl.querySelectorAll(".wl-step").length};
document.getElementById("wlBack").addEventListener("click",()=>{ if(window.__csTourBack&&window.__csTourBack(wlAt)) return; wlShow(wlAt-1); });
document.getElementById("wlSkip").addEventListener("click",()=>closeWelcome());
wl.addEventListener("keydown",e=>{ const n=wl.querySelectorAll(".wl-step").length; if(e.key==="ArrowRight"&&wlAt<n-1){ if(window.__csTourNext&&window.__csTourNext(wlAt)) return; wlShow(wlAt+1); } if(e.key==="ArrowLeft"&&wlAt>0) wlShow(wlAt-1); });
wl.addEventListener("click",e=>{
  const lv=e.target.closest("[data-wllevel]");
  if(lv){ wl.querySelectorAll("[data-wllevel]").forEach(b=>b.setAttribute("aria-pressed",String(b===lv))); try{ if(typeof csSetLevel==="function") csSetLevel(lv.dataset.wllevel==="beginner"); }catch(er){} setTimeout(()=>wlShow(wlAt+1),350); return; }
  /* Dec 4 2026 (Noa): after choosing a buddy, the tour comes back on its last step ("You're ready") instead of ending there */
  if(e.target.closest("[data-wladopt]")){ const last=wl.querySelectorAll(".wl-step").length-1; closeWelcome(); setTimeout(()=>{ if(window.csBuddy) window.csBuddy.open("adopt");
    let seen=false, n=0; const t=setInterval(()=>{ const open=[...document.querySelectorAll(".bd-modal")].some(x=>!x.hidden&&x.getClientRects().length); if(open) seen=true;
      if(seen&&!open){ clearInterval(t); setTimeout(()=>{ openWelcome(); wlShow(last); },500); } else if(++n>1500) clearInterval(t); },400); },200); }
});
function closeWelcome(){ wl.hidden=true; wlBd.hidden=true; LS.set("ncs-welcomed",1); if(wlReturn&&wlReturn.focus&&wlReturn!==document.body) wlReturn.focus(); }
document.getElementById("wlOk").addEventListener("click",closeWelcome);
document.getElementById("wlNotes").addEventListener("click",()=>{ closeWelcome(); });
wlBd.addEventListener("click",closeWelcome);
wl.addEventListener("keydown",e=>{ if(e.key==="Escape"){ e.preventDefault(); closeWelcome(); } });
document.addEventListener("click",e=>{ if(e.target.closest("[data-welcome]")) openWelcome(); });
(function(){ let done=false; const go=()=>{ if(done||LS.get("ncs-welcomed",0)) return; done=true; setTimeout(openWelcome,400); };
  if(window.__csAuth===true||window.__csPreview||window.__csGuest) go(); window.addEventListener("cs-auth",e=>{ if(e.detail&&e.detail.signedIn) go(); }); })();

/* ---------------- what's new (changelog) ---------------- */
// Add new entries at the TOP. The popup shows the newest entry once to returning students.
const CHANGELOG=[{"id":"2026-1230-translator","date":"December 30, 2026","title":"A smarter Translator","items":[["🔁","It checks itself","If the <b>Translator</b> gives you back the same word you wrote, it now tries again in the other language. Words like <i>hotel</i> say they're the same in both.","translate"],["💡","Looks wrong?","Add more words or write the whole sentence. One word can mean many things: <i>banco</i> can be a bank or a bench.","translate"]],"quiet":1},{"id":"2026-1229-notes","date":"December 29, 2026","title":"Class notes with bold, colors and lists","items":[["✏️","Format your class notes","In <b>My notebook → Class notes</b> you now have <b>bold</b>, <i>italic</i>, underline, strikethrough, three highlighters, headings, bullets, numbers and checklists. The notes you already have stay the same.","classnotes"],["✅","Fix a mistake","Select what you got wrong and press <b>✗→✓</b>. It gets crossed out and you write the right version next to it.","classnotes"],["⌨️","Keyboard shortcuts","On a computer, tap <b>Shortcuts</b> above your notes to see them all. You can also type <b>-</b> and a space for a list, or <b>[]</b> and a space for a checklist.","classnotes"]],"quiet":1},{"id":"2026-1229-sweep","date":"December 29, 2026","title":"An easier menu on phones","items":[["📱","Menu names you can read","On phones and tablets, the name of the folder you're in was dark on black. Now it's easy to read."]],"quiet":1},{"id":"2026-1229-zoomrec","date":"December 29, 2026","title":"Class recordings","aud":"club","items":[["🎬","New recordings stay for a week","New class recordings now come straight from Zoom and play right in <b>Club → Library</b>. Each one shows the last day you can watch it. After that only the video goes: the summary, the words and the live board stay. Older recordings aren't changing.","club"]],"quiet":1},{"id":"2026-1229-pull","date":"December 29, 2026","title":"Pull to refresh and a doodles switch","items":[["🔄","Pull down to refresh","On your phone, at the top of any page, pull down with your finger and let go: Hibi refreshes."],["✏️","Turn off the pencil doodles","Not a fan of the little drawings? Switch them off in <b>Settings → Look & feel → Pencil doodles</b>."]],"quiet":1},{"id":"2026-1225-pod","date":"December 25, 2026","title":"The club podcast","aud":"club","items":[["🎧","No new episodes for now","The earlier episodes are still there, with their words, at the bottom of Club → Library.","club"]],"quiet":1},{"id":"2026-1225-log","date":"December 25, 2026","title":"A calmer Home","items":[["🗒️","Today.log only shows up with news","You see it when Noa adds something new for you, like a class recap or a guide. Your words to review are in their own card, as always."]],"quiet":1},{"id":"2026-1225-shift","date":"December 25, 2026","title":"Steadier windows","items":[["📌","Windows stay where they are","Switching between Profile and Settings, or Notifications and Messages, no longer nudges the window to the side."]],"quiet":1},{"id":"2026-1225-dayoff","date":"December 25, 2026","title":"No class on holidays","aud":"club","items":[["🎟️","The Home ticket knows about days off","When the club has a day off, like today or January 1, the ticket on Home skips it and shows the next real class.","club"]],"quiet":1},{"id":"2026-1225-review","date":"December 25, 2026","title":"An easier review form","items":[["⭐","Your review","You can fill in the form in English or in Spanish, and it shows what's required. If you close it halfway, what you wrote is still there when you open it again on the same device.",""]],"quiet":1},{"id":"2026-1224-fast","date":"December 24, 2026","title":"Faster and easier to read","items":[["⚡","Hibi opens faster","Home shows up sooner, especially on phones and slow internet.",""],["🔎","No more tiny text","The smallest labels and buttons are bigger now, on every page.",""],["❓","I'm stuck! moved to the menu","Home is a bit cleaner now. When you don't know how to say something, open <b>Tools → I'm stuck!</b> in the menu.","stuck"],["👋","See when Noa is online","Tap the green dot at the top (on phones, <b>studying now</b> on Home) to see if he's here too.",""],["🔒","Safer","Hibi had a full security check: accounts are linked only by the Google email you sign in with, and less about each member is shared behind the scenes.",""],["💬","Easier feedback","<b>Send feedback</b> now has a few clear choices instead of a very long list.","feedback"]],"quiet":1},{"id":"2026-1223-mini","date":"December 23, 2026","title":"See who's here","items":[["🐾","A mini Buddy park","Tap the number with the green dot (at the top on a computer, on Home on a phone) to see the study buddies of the people on Hibi. The big ones are here right now, the small ones studied earlier today. Hover over a buddy, or tap it, to see its name and whose it is.",""],["🌅","The park follows your day","The Buddy park now has five skies: dawn, day, sunset, twilight and night, with the real sunrise and sunset where you are. You see it in <b>See who's here</b>, in the Buddy park (scene <b>✨ Auto</b>) and through the window of the study music room.",""],["🥚","Eggs","Someone on Hibi doesn't have a study buddy yet? In <b>See who's here</b> they're an egg. If it's you, tap your egg to adopt one.",""],["📓","Add a word","The <b>+ Word</b> button at the top is now a small notebook with a +. It does exactly the same thing.",""],["📚","More words from each class","In <b>Club → Library</b>, a class can now have up to 25 words and expressions. You see the first 12, and the <b>Show more</b> card at the end of the row opens a few more each time.","club"],["🎧","Tap to pause","In <b>Study music</b>, tap the music or sound that's playing to pause it. Tap it again to go on.",""],["📄","Paper look","Every window now has the same paper texture all the way to the top.",""],["✏️","More doodles","On a computer, more of the empty paper on every page now gets pencil doodles, scattered in a new random way every day. They also stay in place now when you open or close a card.",""],["🏠","A calmer Home","Home no longer jumps around while it opens, and the folder names in the menu are easier to read.",""]]},{"id":"2026-1222-write","date":"December 22, 2026","title":"Better feedback on your own sentences","items":[["✍️","No more red ✗ for your own ideas","In your class recaps and study guides, when you write your own sentence, Hibi now gives you two scores (did you do the task, and how accurate your English is), corrects your sentence and gives you one thing to remember. You can improve your answer and check it again.",""],["💬","Notes from Noa","Noa can leave a note under any of your answers. You'll see it in the recap or study guide.",""]]},{"id":"2026-1222-theme","date":"December 22, 2026","title":"Your theme follows you","items":[["🎨","Same theme everywhere","Pick Light, Night, Sepia or Unicorn once and Hibi uses it on every device where you sign in, like your pop color already did.",""],["💻","Want a different one on this device?","Go to <b>Settings → Look &amp; feel</b> and turn on <b>Different theme on this device</b>.",""]]},{"id":"2026-1222-santa","aud":"club","date":"December 22, 2026","title":"Your Secret Santa letter","items":[["🎁","My gift","After Movie Night, the Secret Santa card moves out of the way. If you played, your gift is behind the <b>🎁 My gift</b> button at the top of the <b>Club</b> page, next to the Instagram group, until December 31.","club"],["💌","Say thank you","Your letter has a button that opens a private message to your Santa, already written. Change it if you like, then send it.","club"]]},{"id":"2026-1221-health","date":"December 21, 2026","title":"New word pack: Health and medical words","items":[["🩺","Health and medical words","A new pack for the doctor's, the pharmacy and the hospital: make an appointment, explain your symptoms, take (not drink!) your medicine, and understand tests like an ultrasound or a blood test. It's in Practice → Word packs.","quiz/word-packs/health-and-medical-words"],["🩹","Two more toys","Finish it to get a first-aid kit for your study buddy, and pass its ⭐ Advanced stage for a stethoscope.",""]]},{"id":"2026-1221-packs","big":true,"date":"December 21, 2026","title":"Hibi 3.3: word packs with real exercises","items":[["📦","Seven new practice packs","Everyday expressions, Everyday phrasal verbs, More word pairs, Travel, English at work, Meetings and workshops, and Pets and animals now work like Grammar: a short lesson to read first, stages with exercises, a test and a ⭐ Advanced stage. Find them in <b>Practice → Word packs</b>.",""],["🧸","Fourteen new toys","Finish a pack to get a toy for your study buddy, and pass its ⭐ Advanced stage for a second one.",""],["📋","Word lists","The plain word lists with flashcards are still there, under the packs.",""]]},{"id":"2026-1221-map","date":"December 21, 2026","title":"A map of where we study from","items":[["🗺️","Members map","Under the <b>Buddy park</b> there's now a map of where everyone on Hibi studies from. It opens on the whole world, by country; switch to our part of the world or Chile up close to see the cities. Tap a square to see who's there. Green squares have someone studying right now.","park"],["📍","Your spot","The first time you open the park, Hibi asks where you study from: say yes to the city it has for you, pick another one, or hide yourself. You can change it anytime right under the map. Only the city shows, never an address.","park"]]},{"id":"2026-1221-online","date":"December 21, 2026","title":"Hibi 3.2: studying together","items":[["🟢","Who's here now","See how many people are studying on Hibi right now: on a computer it's the button with the green dot at the top, on a phone it's on Home, under the date. Tap it to see who's here.",""],["🐾","Glowing buddies","In the <b>Buddy park</b>, the buddies of people who are on Hibi right now glow green.","park"],["🗂️","Also new today","Daily flashcards with four answers, a colour screen for your pocket pet, a new notebook binding and a few pencil doodles.",""]]},{"id":"2026-1221-binding","date":"December 21, 2026","title":"A new binding","items":[["📓","Twin-loop wire","Hibi's notebook page now has thin twin-loop wire instead of the big rings, like a planner.",""]]},{"id":"2026-1221-bdtouch","date":"December 21, 2026","title":"Little buddy touches","items":[["⤢","Normal size again","In your buddy's window, the new <b>⤢</b> button between <b>＋</b> and <b>－</b> puts the zoom back to normal.",""],["❄️","Softer snow switch","Turning the snow off now lets it fade away, and the flakes are easier to see on light pages.",""]]},{"id":"2026-1221-doodles","date":"December 21, 2026","aud":"club","title":"Doodles","items":[["✏️","Margin doodles","On a computer, the Movie Night card is shorter now, and the space under it has a few pencil doodles. Rub your mouse over one and the pencil smudges. 👀",""]]},{"id":"2026-1221-tamacolor","date":"December 21, 2026","title":"Your buddy, in colour","items":[["🌈","Colour screen","The little pocket pet that holds your study buddy can now show it in its real colours, outfit and all, on a pixel screen. Turn it on in your buddy's <b>⚙ Settings → Colour screen</b>.",""]]},{"id":"2026-1221-clubtidy","date":"December 21, 2026","aud":"club","title":"Club page, tidier","items":[["🧽","Small fixes","Every class card on <b>This week</b> has its own colour now (Wildcard Wednesday was missing one), the <b>🧩 Live board</b> button always sits at the bottom of the card, the small → buttons are easier to tap, and the dates in <b>Past weeks</b> line up.","club"]]},{"id":"2026-1221-star","date":"December 21, 2026","title":"Did you know?","items":[["✶","The Home picture changes","The big star at the top of Home is yours to play with: tap it to switch between a star, a sparkle, a sun, a planet and more. Hibi remembers the one you leave.",""]]},{"id":"2026-1221-flash","date":"December 21, 2026","title":"Flashcards, a few minutes a day","items":[["🗂️","A daily session","Flashcards now start with <b>Today</b>: the cards due today plus up to 10 new words, with a bar that shows how much is left. When it's empty, you're done for the day.","quiz/my-words/flashcards"],["🎚️","Four answers","After <b>Show answer</b>, tell Hibi how well you knew it: <b>Missed</b>, <b>Hard</b>, <b>Got it</b> or <b>Easy</b>. Easy words wait longer, hard ones come back sooner.","quiz/my-words/flashcards"],["🔊","Hear it, switch it","Tap 🔊 to hear the English word, and tap <b>English → Español ⇄</b> to practice the other way. On a computer, Space flips and 1–4 answer.",""]]},{"id":"2026-1221-tidy","date":"December 21, 2026","title":"Tidying up","items":[["🧹","Fewer boxes","The one-line “In short” boxes and their switch in Settings are gone. They still show in Spanish if you use beginner mode.",""],["🎵","Music icon","When music plays, its little bars now use three shades of your pop color.",""]]},{"id":"2026-1221-snow","date":"December 21, 2026","title":"Let it snow","items":[["❄️","Snow on Hibi","Until January 6, a little snow falls over Hibi. Don't want it? Turn it off with <b>❄ Snow</b> at the bottom of any page. It stays off if your device asks for less motion or you use Simple mode.",""]]},{"id":"2026-1221-learn","date":"December 21, 2026","title":"Learn it first, explained","items":[["📖","Clearer lessons","Every grammar module's <b>Learn it first</b> now explains each point: what it means, when to use it and how to choose, with more examples. Big changes in Prepositions, Confused words, Present continuous, Modal verbs, Comparatives, Some/any, Past perfect, the Passive, Relative clauses and Reported speech.","quiz"]]},{"id":"2026-1221-duelfold","date":"December 21, 2026","title":"Fold the Duels card","items":[["⚔️","Hide or show Duels","In the Study Park, the Duels card has a <b>Hide</b> button now, so it takes less room when you don't need it. Challenges waiting for you always stay visible.",""]]},{"id":"2026-1220-v31","big":true,"date":"December 20, 2026","title":"Hibi 3.1: 3 more grammar modules","items":[["🏗️","The passive","<i>English is spoken here</i>, <i>it was built in 1920</i>, <i>it will be fixed</i>, and when to use it.","quiz"],["🔗","Relative clauses","<b>who, which, that, where, whose</b>: <i>the friend who lives in Canada</i>, <i>the café where we met</i>.","quiz"],["💬","Reported speech","<i>She said she was tired</i>, <i>he asked where I lived</i>, <i>she told me to wait</i>.","quiz"],["🧸","New toys","Each one has a toy for your study buddy, and a second one for its ⭐ Advanced stage.",""]]},{"id":"2026-1220-review","date":"December 20, 2026","title":"Tell other people how it's going","items":[["⭐","Write a review","After a couple of weeks, My coaching and the Club page ask you for a short review: three quick questions and up to two badges. Noa reads every review before it goes on hibi.cl, and you choose the name it shows.",""]]},{"id":"2026-1220-cefr","big":true,"date":"December 20, 2026","title":"🎬 5 new grammar modules","items":[["🎬","Present continuous","<i>I'm working</i>, <i>are you coming?</i>, and when to use it instead of the present simple. In Practice → Grammar → Verb tenses.","quiz"],["🚦","Modal verbs","<b>can, have to, must, should, might</b> and polite requests like <i>Could you…?</i>","quiz"],["📏","Comparatives and superlatives","<i>bigger, more expensive, the best</i>, and <i>the more you practice, the better</i>.","quiz"],["🫙","Some, any, much, many","<i>some / any</i>, <i>much / many</i>, <i>a few / a little</i>, <i>too many</i> and <i>enough</i>.","quiz"],["📜","Past perfect and telling stories","<i>When I arrived, the class had started</i>: tell a story with the right past tenses. In Verb tenses.","quiz"],["🙋","Plus: question tags","Short answers has a new stage: <i>It's cold, isn't it?</i>",""]]},{"id":"2026-1220-tidy","date":"December 20, 2026","title":"Easier to read and tap","items":[["📖","Easier to read","The short explanation at the top of each page is now normal text, bigger and easier to read.",""],["👆","Easier to tap","The buttons at the top and the links at the bottom are easier to hit on a phone, and your study buddy steps aside while you type.",""],["⬛","Tidier settings","Settings switches and colour picks are square like the rest of Hibi.",""]]},{"id":"2026-1220-prep","big":true,"date":"December 20, 2026","title":"📍 New: Prepositions and Confused words","items":[["📍","Prepositions","<b>at</b> 8, <b>on</b> Monday, <b>in</b> July, <b>arrive in</b> Santiago, <b>married to</b>, <b>depends on</b>… 9 stages plus a ⭐ Advanced one, with the classic Spanish traps. It's in Practice → Grammar.","quiz"],["⚖️","Confused words","<b>make</b> or <b>do</b>? <b>say</b> or <b>tell</b>? <b>borrow</b> or <b>lend</b>? <b>lose</b> or <b>miss</b>? The pairs Spanish mixes up because it uses one word for both. It's in Practice → Word packs.","quiz"],["🧳","New toys","Finish them and your study buddy gets a 🧳 suitcase and a 🪞 mirror (and a ⛵ sailboat and a 🎩 top hat for the Advanced stages).",""]]},{"id":"2026-1220-buddy","date":"December 20, 2026","title":"Buddy, voice and tidier windows","items":[["🐾","Bigger buddy on phones","Your pocket pet is bigger on phones, slides smoothly out of the way while you scroll, and its speech bubble is shorter so it covers less of the page. Hunger and progress are still in your buddy’s home.",""],["🔊","A new voice","The 🔊 Listen buttons now use the same AI voice on every device.",""],["✖️","One close button","Every pop-up and window now closes with the same × in the top-right corner, and your buddy’s speech bubble has one too.",""],["📅","Club week on phones","On Home, “This week in the club” is easier to read on phones: each class has a date stamp, and recordings have a ▶ button.",""]]},{"id":"2026-1219-natural","big":true,"date":"December 19, 2026","title":"🗣️ New: Sound natural","items":[["🗣️","Sound natural","Read a sentence, say it out loud the natural way, then hear how people really say it: <i>What are you going to do?</i> → <b>Whatcha gonna do?</b> It's in Practice → Pronunciation.","quiz"],["🔁","Comes back when you need it","12 lessons in 3 parts (from <i>gonna, wanna, gotta</i> to intonation and fillers), all open. Rate each card and the hard ones come back in <b>Today’s review</b>. 🎧 Listen mode trains your ear.",""],["🎤","A toy for each part","Learn every card in a part and your study buddy gets a new toy: a 🎤 microphone, a 📻 retro radio and a 📣 megaphone.",""]]},{"id":"2026-1218-phone","date":"December 18, 2026","title":"Smoother on phones","items":[["📱","No more sliding sideways","Home no longer slides left and right on some phones.",""],["🔔","Notifications","Tapping a notification closes the window and takes you straight to that post.",""],["📄","Paper look","The top windows (notifications, messages, profile, music, timer) have the same paper grain all the way to the top.",""]]},{"id":"2026-1218-movie","aud":"club","big":true,"date":"December 18, 2026","title":"🍿 Movie Night sign-ups are open","items":[["🎬","Movie Night","<b>Tuesday Dec 22, 8pm</b> (Chile time), 90 minutes on Zoom. We watch together, then talk about it in English.","club"],["🎟️","Save your seat","Tap <b>Save my seat</b> on the Movie Night card on Home (or the Club page). It happens if at least 4 people sign up by Tuesday 2pm.",""]]},{"id":"2026-1216-tidy","date":"December 16, 2026","title":"A tidier, lighter Hibi","items":[["🧹","Less repeated stuff","Home's Today log now only shows what's new for you (like a new recap or words to review). The word of the day, the club week and Around the world keep their own cards.",""],["🗂️","Home on computers","The stamps on Home now only show on phones. On a computer the same pages are already in the menu on the left. Around the world's day buttons now look and sit just like Word of the day's (‹ Today ›, on the right).",""],["🎯","Weekly goal in one line","In Practice, your weekly goal is now one line (<b>This week: 1/3 rounds</b>). Tap it to see the details or change the goal. The timer card is gone: the ⏱ button at the top does the same.",""],["📊","Your class stats","In My coaching, your stats (classes, hours, streak) now live in the Progress reports tab. News from Noa shows up in Home's Today log and the 🔔 (no more blue box on My coaching).",""],["📖","Grammar reference","The grammar notes are now called <b>Grammar reference</b>. Each one has a <b>📝 Practice this</b> button at the bottom that takes you to the matching Practice module, and the modules link back to them. On computers the translator box left Home (it's still in <b>+ Word</b>, the menu and the search); on phones it stays on Home.",""],["⚡","Faster start","Hibi downloads less when it opens, so it starts a bit faster, especially on phones.",""]]},{"id":"2026-1216-practice","date":"December 16, 2026","title":"Practice questions checked","items":[["✅","More right answers count","We checked every practice question. When you type another answer that's also correct English (like <b>has been raining</b> or <b>per hour</b>), Hibi now accepts it.",""],["🧩","The verb get is a real challenge now","The hints in The verb get now give you the meaning in Spanish (like <i>llevarse bien</i>), so you have to think of the right phrase.",""]]}];
/* Nov 30 2026 (Noa): entries with aud:"club" are only for club members (and trials): others never see them, in the list or the pop-up */
const CL_VIS=e=>!e.aud||(e.aud==="club"&&!!window.__csClub);
const CL_POP0=CHANGELOG.find(e=>!e.quiet), CL_LATEST=CL_POP0.id; window.__csClLatest=CL_LATEST;
/* footer version (Dec 5 2026, Noa): taken from the newest What's new entry titled "Hibi N.N", so it updates by itself */
(()=>{ const m=CHANGELOG.map(e=>String(e.title||"").match(/^Hibi (\d+(?:\.\d+)+)/)).find(Boolean); const b=document.querySelector(".foot-ver"); if(m&&b){ b.textContent="v"+m[1]; b.setAttribute("aria-label","What's new (version "+m[1]+")"); } })();
let CL_POP=CHANGELOG.find(e=>!e.quiet&&!e.aud)||CL_POP0;
/* Dec 13 2026 (Noa): only BIG news pops up (entries with big:true: a new Practice module, new club-only things like Secret Santa or a vote). Everything else only goes in the What's new list, with a dot on the version number. */
const CL_LOUD=e=>!e.quiet&&!!e.big;
const clInClub=()=>{ document.documentElement.classList.toggle("cs-inclub",!!window.__csClub); };
clInClub(); document.addEventListener("cs-club",clInClub);
function clItems(e){
  return '<ul class="cl-items">'+e.items.filter(it=>it[3]!=="backup").map(([ic,b,t,go])=>'<li><span class="cl-ic" aria-hidden="true">'+ic+'</span><div><b>'+b+':</b> '+t+(go?' <button class="foot-link cl-go" type="button" '+(go==="music"?'data-openmusic':/^bdhome/.test(go)?'data-bdhome="'+go.slice(7)+'"':'data-go="'+go+'"')+'>'+(go==="music"?'Try it':'Open')+' →</button>':'')+'</div></li>').join("")+'</ul>';
}
/* Dec 24 2026: the list is drawn when What's new opens, and the updates older than two weeks load only with "Show older updates" (build/parts/post_zz_news.py) */
const clCard=(e,i)=>'<div'+(e.aud?' data-aud="'+e.aud+'"':'')+'><article class="card cl-entry"><div class="cl-head"><span class="cl-date">'+e.date+'</span>'+(i===0?'<span class="badge new">latest</span>':'')+'</div><h2 class="cl-title">'+e.title+'</h2>'+clItems(e)+'</article></div>';
(function(){ const v=document.getElementById("v-changelog"), l=document.getElementById("clList"); let done=false;
  const draw=()=>{ if(done||v.hidden) return; done=true; l.innerHTML=CHANGELOG.map(clCard).join("")+'<button type="button" class="swap cl-older" id="clOlder">Show older updates</button>';
    const b=document.getElementById("clOlder"); b.addEventListener("click",()=>{ b.disabled=true; b.textContent="Opening…";
      window.__lz("news").then(old=>{ b.insertAdjacentHTML("beforebegin",old.map(e=>clCard(e,1)).join("")); b.remove(); },()=>{ b.disabled=false; b.textContent="Couldn't open them. Try again"; }); }); };
  new MutationObserver(draw).observe(v,{attributes:true,attributeFilter:["hidden"]}); draw(); })();
const wn=document.getElementById("whatsnew"), wnBd=document.getElementById("wnBackdrop");
const wnFill=()=>{ CL_POP=CHANGELOG.find(e=>CL_LOUD(e)&&CL_VIS(e))||CHANGELOG.find(e=>!e.quiet&&CL_VIS(e))||CL_POP0; document.getElementById("wnBody").innerHTML='<p class="cl-date" style="margin:0 0 6px">'+CL_POP.date+' · '+CL_POP.title+'</p>'+clItems(CL_POP); };
wnFill();
/* anything new since they last looked that this person is meant to see? */
const wnUnseen=()=>{ const seen=String(LS.get("ncs-seen-version","")); for(const e of CHANGELOG){ if(e.id===seen) return false; if(CL_LOUD(e)&&CL_VIS(e)) return true; } return false; };
const wnAnyNew=()=>{ const seen=String(LS.get("ncs-seen-version","")); for(const e of CHANGELOG){ if(e.id===seen) return false; if(!e.quiet&&CL_VIS(e)) return true; } return false; };
function wnWeekly(){ const seen=String(LS.get("ncs-seen-version","")); const out=[]; for(const e of CHANGELOG){ if(e.id===seen) break; if(CL_LOUD(e)&&CL_VIS(e)) out.push(e); if(out.length>=8) break; }
  if(out.length>1) document.getElementById("wnBody").innerHTML='<p class="cl-date" style="margin:0 0 8px">Your weekly summary · '+out.length+' updates</p>'+out.map(e=>'<h3 class="wn-wk-h">'+e.title+' <small>'+e.date+'</small></h3>'+clItems(e)).join(""); }
function openWN(){ LS.set("ncs-wnlast",Date.now()); const l=document.getElementById("wnLess"); if(l){ const p=String(LS.get("ncs-wnpref","all")); l.textContent=p==="week"?"Turn these pop-ups off":"See fewer of these"; l.dataset.to=p==="week"?"none":"week"; } wn.hidden=false; wnBd.hidden=false; setTimeout(()=>document.getElementById("wnOk").focus(),30); }
function closeWN(){ wn.hidden=true; wnBd.hidden=true; LS.set("ncs-seen-version",CL_LATEST); }
document.getElementById("wnOk").addEventListener("click",closeWN); { const x=document.getElementById("wnX"); if(x) x.addEventListener("click",closeWN); }
document.getElementById("wnLess").addEventListener("click",e=>{ const to=e.currentTarget.dataset.to||"week"; LS.set("ncs-wnpref",to); LS.set("ncs-wnlast",Date.now()); closeWN();
  const t=to==="week"?"OK! You'll get one summary a week instead. Change it anytime in Settings → Home & notifications.":"OK, no more pop-ups. New things show as a dot on the version number at the bottom of the page. Change it in Settings → Home & notifications.";
  if(typeof window.toast==="function") window.toast(t); });
wnBd.addEventListener("click",closeWN);
wn.addEventListener("keydown",e=>{ if(e.key==="Escape"){ e.preventDefault(); closeWN(); } });
wn.addEventListener("click",e=>{ if(e.target.closest("[data-go],[data-openmusic],[data-bdhome]")) closeWN(); });
document.addEventListener("click",e=>{ if(e.target.closest("[data-openmusic]")){ const b=document.getElementById("musicBtn"); if(document.getElementById("musicPanel").hidden) setTimeout(()=>b.click(),0); } });
if(!LS.get("ncs-welcomed",0)) LS.set("ncs-seen-version",CL_LATEST);
else if(LS.get("ncs-seen-version","")!==CL_LATEST){
  const wnPref=String(LS.get("ncs-wnpref","all")), wnLast=+LS.get("ncs-wnlast",0)||0;
  /* wait until we know if they're in the club (usually instant, from this device's copy), then decide */
  const wnGo=()=>{ wnFill();
    if(!wnUnseen()){ if(wnAnyNew()){ const f=document.querySelector('footer [data-go="changelog"]'); if(f) f.classList.add("cs-new"); } else LS.set("ncs-seen-version",CL_LATEST); return; }
    /* Hibi 3.0 (Dec 3 2026, Noa): everyone sees the launch news once, even with "See fewer" / "Never" / calm mode */
    if(!LS.get("ncs-wn30",0)){ LS.set("ncs-wn30",1); openWN(); return; }
    if(document.documentElement.classList.contains("cs-calm")||wnPref==="none"||(wnPref==="week"&&Date.now()-wnLast<7*864e5)){ const f=document.querySelector('footer [data-go="changelog"]'); if(f) f.classList.add("cs-new"); }
    else { if(wnPref==="week") wnWeekly(); openWN(); } };
  setTimeout(()=>{ if(window.__csClubKnown) wnGo(); else { let done=false; const go=()=>{ if(done) return; done=true; wnGo(); }; document.addEventListener("cs-club",()=>setTimeout(go,0),{once:true}); setTimeout(go,4000); } },500);
}
document.addEventListener("click",e=>{ if(e.target.closest('[data-go="changelog"]')){ LS.set("ncs-seen-version",CL_LATEST); document.querySelectorAll(".cs-new").forEach(x=>x.classList.remove("cs-new")); } });
})();
