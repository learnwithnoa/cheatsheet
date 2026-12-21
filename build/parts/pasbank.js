/* ---------- The passive question bank (B1–B2) · Noa, Dec 20 2026 (CEFR review batch 2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const PAS_STAGES=[
 {n:1, t:"is / are + participle", sub:"English is spoken here · The rooms are cleaned every day", why:"Present passive = am / is / are + past participle (spoken, made, cleaned). We use it when the action matters more than who does it.", es:"Pasiva en presente = is / are + participio. Es el “se habla inglés” o “es hecho” del español.", q:`
English ___ in many countries. (speak)|is spoken|is speak,speaks,are spoken|English (singular) → is + spoken.|Se habla = is spoken.
These shoes ___ in Italy. (make)|are made|is made,are make,make|Shoes (plural) → are + made.|Se hacen = are made.
The office ___ every night. (clean)|is cleaned|is clean,cleans,are cleaned|is + -ed participle.|Se limpia = is cleaned.
Coffee ___ in Colombia and Brazil. (grow)|is grown|is grew,grows,are grown|grow → grown.|Se cultiva = is grown.
The emails ___ automatically. (send)|are sent|are send,is sent,sends|send → sent.|Se envían = are sent.
This song ___ at every wedding. (play)|is played|is play,plays,are played|is + played.|Se toca = is played.
Breakfast ___ from 7 to 10. (serve)|is served|is serve,serves,are served|is + served.|Se sirve = is served.
Our classes ___ on Zoom. (record)|are recorded|are record,is recorded,records|Classes (plural) → are recorded.|Se graban = are recorded.
The museum ___ on Mondays. (close)|is closed|is close,closing,are closed|is + closed.|Está cerrado = is closed.
I ___ to every meeting, but I never go. (invite)|am invited/'m invited|am invite,invite,is invited|I → am + invited.|Me invitan = I'm invited.
`},
 {n:2, t:"was / were + participle", sub:"It was built in 1990 · We were told to wait", why:"Past passive = was / were + past participle. Was for one thing or person, were for more than one (and for you).", es:"Pasiva en pasado = was / were + participio. Fue construido = was built.", q:`
This house ___ in 1920. (build)|was built|was build,built,were built|was + built.|Fue construida = was built.
The pyramids ___ thousands of years ago. (build)|were built|was built,were build,built|Pyramids (plural) → were built.|Fueron construidas = were built.
My phone ___ on the bus. (steal)|was stolen|was stole,stole,were stolen|steal → stolen.|Me robaron el teléfono = My phone was stolen.
We ___ to wait outside. (tell)|were told|was told,were tell,told|We → were + told.|Nos dijeron = We were told.
The meeting ___ because of the rain. (cancel)|was cancelled/was canceled|was cancel,cancelled,were cancelled|was + -ed.|Se canceló = was cancelled.
Harry Potter ___ by J.K. Rowling. (write)|was written|was wrote,wrote,were written|write → written.|Fue escrito = was written.
The winners ___ last night. (announce)|were announced|was announced,were announce,announced|Winners (plural) → were.|Se anunciaron = were announced.
I ___ in Santiago, but I grew up in Valparaíso. (bear)|was born|was bear,born,were born|be born: I was born.|Nací = I was born.
The letters ___ by hand. (deliver)|were delivered|was delivered,were deliver,delivered|were + delivered.|Se entregaron = were delivered.
Nobody ___ in the accident. (hurt)|was hurt|were hurt,hurt,was hurted|hurt → hurt (same form). Nobody → was.|Nadie resultó herido = Nobody was hurt.
`},
 {n:3, t:"Active or passive?", sub:"Someone stole my bike → My bike was stolen", why:"Active: the subject DOES the action (Noa teaches the class). Passive: the subject RECEIVES the action (The class is taught by Noa). Ask yourself: is the subject doing it, or is it being done to the subject?", es:"Activa: el sujeto hace la acción. Pasiva: al sujeto le hacen la acción. Pregunta: ¿el sujeto lo hace o se lo hacen?", q:`
My bike ___ last night. Someone took it! (steal)|was stolen|stole,was stealing,has stole|The bike didn't steal → passive.|Me robaron la bici = was stolen.
Noa ___ the club classes every week. (teach)|teaches|is taught,is teaching it,teach|Noa does the action → active.|Noa enseña = teaches.
The club classes ___ by Noa. (teach)|are taught|teach,are teaching,taught|The classes receive the action → passive.|Las clases las da Noa = are taught by Noa.
The police ___ the thief yesterday. (catch)|caught|were caught,was caught,catched|The police did it → active past.|La policía atrapó = caught.
The thief ___ yesterday. (catch)|was caught|caught,catched,were caught|The thief received the action → passive.|Atraparon al ladrón = was caught.
Millions of people ___ this app every day. (use)|use|are used,is used,uses|People do the action → active.|Millones de personas usan = use.
This app ___ by millions of people. (use)|is used|uses,use,are used|The app receives the action → passive.|La usan millones = is used.
I ___ my wallet in the taxi. (leave)|left|was left,leaved,was leaving it|I did it → active.|Dejé = left.
My wallet ___ in the taxi. Someone found it there. (leave)|was left|left,leaved,has left|The wallet didn't leave → passive.|Quedó en el taxi = was left.
The new rules ___ next week. (announce)|will be announced/are going to be announced|will announce,announce,are announcing|The rules receive the action → passive.|Se anunciarán = will be announced.
`},
 {n:4, t:"by, negatives and questions", sub:"It was painted by Frida · It wasn't finished · Was it made by hand?", why:"Use by + person only when it's important WHO did it. Negatives: isn't / aren't / wasn't / weren't + participle. Questions: Is it…? Was it…? + participle.", es:"by = por (solo si importa quién). Negativo: wasn't + participio. Pregunta: Was it made…?", q:`
This painting was painted ___ Frida Kahlo.|by|for,from,of|by + who did it.|Pintado por = painted by.
The report ___ yet. (not finish)|isn't finished/is not finished/hasn't been finished/has not been finished|didn't finish,isn't finish,not finished|Negative passive: isn't / hasn't been + participle.|No está terminado = isn't finished.
___ this cake made by hand? (present)|Is|Does,Are,Did|Question: Is it + participle?|¿Está hecho a mano? = Is it made by hand?
___ you invited to the party? (past)|Were|Did,Was,Do|You → Were you invited?|¿Te invitaron? = Were you invited?
The windows ___ last month. They're dirty. (not clean)|weren't cleaned/were not cleaned|didn't clean,wasn't cleaned,weren't clean|Windows (plural) → weren't + cleaned.|No las limpiaron = weren't cleaned.
When ___ the Eiffel Tower built?|was|did,is,were|Past passive question: When was it built?|¿Cuándo se construyó? = When was it built?
The song was sung ___ a famous Chilean singer.|by|from,for,with|by + who did it.|Cantada por = sung by.
Where ___ these glasses made? (present)|are|do,is,did|Glasses (plural) → are.|¿Dónde se hacen? = Where are they made?
The package ___ yet. (not deliver)|hasn't been delivered/has not been delivered/~wasn't delivered|didn't deliver,hasn't delivered,isn't deliver|Not yet → hasn't been + participle.|Aún no lo entregan = hasn't been delivered.
Was the email ___ to everyone? (send)|sent|send,sended,sending|was + sent.|¿Se envió? = Was it sent?
`},
 {n:5, t:"Other tenses: has been, will be, can be", sub:"It has been sold · It will be fixed · It can be done", why:"The passive works in every tense: be in the right tense + participle. has / have been + participle (present perfect), will be + participle (future), can / must / should be + participle (modals), is being + participle (right now).", es:"Cualquier tiempo: el verbo be cambia, el participio se queda. has been sold, will be fixed, can be done, is being repaired.", q:`
The house ___. There's a new family there now. (sell)|has been sold/'s been sold|has sold,has been sell,is sold it|has been + participle.|Ya la vendieron = has been sold.
Your order ___ tomorrow. (deliver)|will be delivered/is going to be delivered|will deliver,will delivered,is deliver|will be + participle.|Será entregado = will be delivered.
This problem ___ easily. (can · solve)|can be solved|can solved,can be solve,can solve it|can be + participle.|Se puede resolver = can be solved.
The road ___ right now, so take another way. (repair)|is being repaired|is repairing,is been repaired,being repaired|Right now → is being + participle.|La están reparando = is being repaired.
Phones ___ during the exam. (must · not · use)|must not be used/mustn't be used|must not use,mustn't used,must not be use|must not be + participle.|No se deben usar = must not be used.
Three new students ___ to the club this month. (add)|have been added|has been added,have added,have been add|Plural → have been + participle.|Se han sumado = have been added.
The results ___ next Friday. (announce)|will be announced/are going to be announced|will announce,will announced,are announce|will be + participle.|Se anunciarán = will be announced.
This form ___ in English. (should · write)|should be written|should written,should write,should be wrote|should be + participle.|Debería escribirse = should be written.
I can't use my laptop. It ___ at the moment. (fix)|is being fixed|is fixing,is fixed now,being fixed|At the moment → is being fixed.|Lo están arreglando = is being fixed.
All the tickets ___ already. (sell)|have been sold|has been sold,have sold,have been sell|Tickets (plural) → have been sold.|Ya se vendieron = have been sold.
`},
 {n:6, t:"Real life mix", sub:"at work, the news, how things are made", why:"be (in the right tense) + past participle. The news, work emails and instructions use the passive a lot.", es:"be + participio. Las noticias, los correos de trabajo y las instrucciones usan mucho la pasiva.", q:`
Your application ___. We'll contact you soon. (receive)|has been received/was received|has received,is receive,received|The application receives the action → passive.|Recibimos tu postulación = has been received.
Two people ___ in the fire last night. (injure)|were injured|was injured,injured,were injure|Past, plural → were injured.|Dos personas resultaron heridas = were injured.
The meeting ___ to Thursday. (move)|has been moved/was moved/will be moved/~has moved|has move,is move,moved to|The meeting doesn't move itself → passive.|La reunión se cambió = has been moved.
First, the grapes ___ by hand. (pick)|are picked|pick,are pick,is picked|Process → present passive.|Las uvas se cosechan = are picked.
Wine ___ in Chile for centuries. (make)|has been made|has made,is made it,have been made|For centuries → has been made.|Se hace vino = has been made.
You ___ to bring your passport. (require)|are required/will be required|require,are require,required|be required to = tener que (formal).|Se requiere que traigas = You are required to.
The flight ___ because of the weather. (delay)|has been delayed/was delayed/is delayed|has delayed,delayed,is delaying|The flight receives the action → passive.|Se atrasó = has been delayed.
Smoking ___ inside the building. (not allow)|isn't allowed/is not allowed|doesn't allow,isn't allow,not allowed|isn't + allowed.|No se permite fumar = isn't allowed.
The recording ___ on Hibi after class. (upload)|will be uploaded/is uploaded/gets uploaded|will upload,upload,is upload|The recording receives the action → passive.|Se sube = will be uploaded.
I ___ a promotion last week! (offer)|was offered|have offered,was offer,were offered|I received the offer → was offered.|Me ofrecieron = I was offered.
`},
 {n:7, adv:true, t:"Advanced: It is said that…, have it done", sub:"It is said that… · I had my hair cut · He's believed to be…", why:"It is said / believed / known that… = what people in general say. Have / get something done = someone does it for you (I had my car fixed). be supposed to = it's expected.", es:"It is said that… = se dice que. I had my hair cut = me corté el pelo (me lo cortaron). be supposed to = se supone que.", q:`
It ___ that the old house is haunted. (say)|is said|says,is say,said|It is said that… = se dice que.|Se dice que = It is said that.
I ___ my hair cut yesterday. (have)|had/got|did,made,was|had + thing + participle = someone did it for you.|Me corté el pelo (en la peluquería) = I had my hair cut.
She's getting her car ___ tomorrow. (fix)|fixed|fix,fixing,to fix|get + thing + participle.|Le van a arreglar el auto = getting her car fixed.
He is believed ___ the richest man in town. (be)|to be|being,that he is,be|be believed + to + verb.|Se cree que es = is believed to be.
You're ___ to arrive 10 minutes early. (suppose)|supposed|suppose,supposing,support|be supposed to = se supone que.|Se supone que = You're supposed to.
I don't like ___ what to do. (tell)|being told|be told,to tell,telling|like + being + participle.|No me gusta que me digan = being told.
The bridge is reported ___ last night. (collapse)|to have collapsed|to collapse,collapsing,that collapsed|reported + to have + participle (past).|Se informa que colapsó = is reported to have collapsed.
We need to have the windows ___. (clean)|cleaned|clean,cleaning,to clean|have + thing + participle.|Hay que mandar a limpiar las ventanas = have them cleaned.
It ___ that the economy will grow next year. (expect)|is expected|expects,is expect,expected|It is expected that… = se espera que.|Se espera que = It is expected that.
She hates ___ in public. (criticize)|being criticized/being criticised|be criticized,criticize,to criticizing|hate + being + participle.|Odia que la critiquen = being criticized.
`}
];
PAS_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pas"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PAS_TEST=`
Spanish ___ in most of South America. (speak)|is spoken|Present passive: is + participle.
This bridge ___ in 1890. (build)|was built|Past passive: was + participle.
The keys ___ under the sofa yesterday. (find)|were found|Plural past → were + participle.
The movie was directed ___ a Chilean woman.|by|by + who did it.
___ the windows cleaned last week?|Were|Plural past question → Were…?
The package ___ yet. (not deliver)|hasn't been delivered/has not been delivered/wasn't delivered|Not yet → hasn't been + participle.
Your order ___ tomorrow. (send)|will be sent/is going to be sent|will be + participle.
This can ___ easily. (fix)|be fixed|can be + participle.
The road is ___ right now. (repair)|being repaired|is being + participle.
Noa ___ the class every Tuesday. (teach)|teaches|Noa does the action → active.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"past-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
