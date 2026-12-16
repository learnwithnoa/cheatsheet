/* ---------- Past simple vs present perfect question bank (B1–B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English (often American English uses the past simple here), but not the form this stage practices (never marked wrong)
   Noa asked for it, Dec 13 2026: 5 short stages + ⭐ Advanced (shorter than the big modules on purpose) */
const PSPP_STAGES=[
 {n:1, t:"Finished or not finished?", sub:"yesterday, last year, in 2019 · ever, so far, in my life", why:"Finished time (yesterday, last year, in 2019, ago) → past simple. Time that isn't finished or isn't said (ever, so far, in my life, before) → present perfect.", es:"Tiempo terminado (yesterday, last year, in 2019, ago) → past simple. Tiempo que no ha terminado o que no se dice (ever, so far, in my life, before) → present perfect.", q:`
I ___ to Mendoza last summer. (go)|went|have gone,go,have went|last summer = finished → past simple.|last summer = terminado → past simple.
I ___ sushi three times in my life. (eat)|'ve eaten/have eaten|ate,eat,have ate|in my life = not finished → present perfect.|en mi vida = no ha terminado → present perfect.
She ___ her job in 2019. (start)|started|has started,starts,have started|in 2019 → past simple.|in 2019 → past simple.
We ___ three movies so far this month. (watch)|'ve watched/have watched|watched,watch,has watched|so far → present perfect.|so far (hasta ahora) → present perfect.
___ you see the game yesterday?|Did|Have,Do,Has|yesterday → Did you see…?|yesterday → Did you see…?
My parents ___ married in 1985. (get)|got|have got,have gotten,get|in 1985 → past simple.|in 1985 → past simple.
So far, I ___ in three different countries. (live)|'ve lived/have lived|lived,live,am living|so far → present perfect.|so far → present perfect.
When ___ you arrive?|did|have,do,has|When…? asks for a moment → past simple.|When…? pregunta por un momento → past simple.
He ___ his keys two days ago. (lose)|lost|has lost,loses,have lost|ago → past simple.|ago (hace) → past simple.
I ___ that movie twice, so let's watch something else. (see)|'ve seen/have seen/~saw|see,seen,was seeing|Experience up to now → present perfect.|Experiencia hasta ahora → present perfect.
Shakespeare ___ 39 plays. (write)|wrote|has written,writes,have written|His life is over → past simple.|Su vida terminó → past simple.
Up to now, nobody ___ the problem. (solve)|has solved|solved,solve,have solved|up to now → present perfect (nobody → has).|up to now → present perfect (nobody → has).
`},
 {n:2, t:"Experience → details", sub:"Have you ever been…? → When did you go?", why:"Ask about the experience with the present perfect (Have you ever…?). As soon as you give details (when, where, how, with who), switch to the past simple.", es:"Preguntas por la experiencia con present perfect (Have you ever…?). Apenas das detalles (cuándo, dónde, cómo, con quién), cambias a past simple.", q:`
Have you ever ___ to Peru? (be)|been/~gone|went,was,be|Have + participle: been.|Have + participio: been.
Yes, I ___ there in 2022. (go)|went|have gone,have been,go|A detail (in 2022) → past simple.|Un detalle (in 2022) → past simple.
"Have you ever met someone famous?" "Yes, I ___ Pedro Pascal at the airport!" (meet)|met|have met,meet,was meeting|Telling what happened → past simple.|Contando lo que pasó → past simple.
Where ___ you meet him?|did|have,do,were|Details → past simple.|Detalles → past simple.
I've tried surfing once. I ___ it, but I fell a lot. (enjoy)|enjoyed|have enjoyed,enjoy,was enjoying|Details of that time → past simple.|Detalles de esa vez → past simple.
Have you ever ___ a horse? (ride)|ridden|rode,ride,riding|Have + participle: ridden.|Have + participio: ridden.
"I've been to Rapa Nui." "Really? How ___ it?" (be)|was|has been,is,have been|Asking about that trip → past simple.|Preguntando por ese viaje → past simple.
I've lost my phone twice this year. The last time, I ___ it on the bus. (leave)|left|have left,leave,was leaving|The last time → a specific moment.|The last time → un momento específico.
"Have you seen the new Star Wars?" "Yes, I ___ it last weekend." (see)|saw|have seen,see,was seeing|last weekend → past simple.|last weekend → past simple.
She has worked in three companies. She ___ at Falabella from 2018 to 2021. (work)|worked|has worked,works,have worked|A finished period → past simple.|Un periodo terminado → past simple.
"Have you ever broken a bone?" "Yes, I ___ my arm when I was ten." (break)|broke|have broken,break,broken|when I was ten → past simple.|when I was ten → past simple.
You went to Brazil? How long ___ you stay?|did|have,do,were|A finished trip → past simple.|Un viaje terminado → past simple.
`},
 {n:3, t:"Today, this week, this year", sub:"still going on → present perfect · already over → past simple", why:"today, this morning, this week, this year: if that time is still going on → present perfect. If it's already over (e.g. it's 6 pm and you talk about this morning) → past simple. In American English the past simple is also common here.", es:"today, this morning, this week, this year: si ese tiempo sigue → present perfect. Si ya terminó (por ejemplo, son las 6 pm y hablas de esta mañana) → past simple. En inglés americano también se usa mucho el past simple aquí.", q:`
(It's 10:00 am.) I ___ two coffees this morning. (drink)|'ve drunk/have drunk/~drank|drink,drunk,has drunk|The morning isn't over → present perfect.|La mañana no ha terminado → present perfect.
(It's 6:00 pm.) I ___ two coffees this morning. (drink)|drank|have drunk,drink,drunk|The morning is over → past simple.|La mañana ya terminó → past simple.
It ___ a lot this week, and it's only Wednesday. (rain)|'s rained/has rained/'s been raining/has been raining/~rained|rain,rains,have rained|The week isn't over → present perfect.|La semana no ha terminado → present perfect.
I ___ my sister last week. (see)|saw|have seen,see,seen|last week → past simple.|last week → past simple.
We ___ two new students this year. (get)|'ve got/have got/'ve gotten/have gotten/~got|gets,has got,getting|This year isn't over → present perfect.|Este año no ha terminado → present perfect.
I ___ anything today. I'm starving! (not / eat)|haven't eaten/have not eaten/~didn't eat|don't eat,haven't ate,didn't ate|Today isn't over → present perfect.|Hoy no ha terminado → present perfect.
She ___ to the gym three times this week. (go)|'s been/has been/'s gone/has gone/~went|have gone,goes,go|This week isn't over → present perfect.|Esta semana no ha terminado → present perfect.
(It's 8:00 pm.) ___ you see the news this morning?|Did|Have,Do,Has|The morning is over → past simple.|La mañana ya terminó → past simple.
In 2024, I ___ five countries. (visit)|visited|have visited,visit,has visited|2024 is over → past simple.|2024 ya terminó → past simple.
This year, I ___ a lot of new words. (learn)|'ve learned/have learned/'ve learnt/have learnt/~learned/~learnt|learn,has learned,have learn|This year isn't over → present perfect.|Este año no ha terminado → present perfect.
(December 31) It ___ a great year! Happy New Year! (be)|'s been/has been/~was|is,have been,be|The year is still going → present perfect.|El año todavía sigue → present perfect.
Last month, my company ___ me to Lima. (send)|sent|has sent,sends,have sent|Last month → past simple.|Last month → past simple.
`},
 {n:4, t:"News and results: just, already, yet", sub:"I've lost my keys! · I lost them at the party", why:"News or a result you can see now → present perfect (often with just, already, yet). When you tell the details (when, where, how) → past simple. In American English, just/already/yet also go with the past simple.", es:"Una noticia o un resultado que se ve ahora → present perfect (muchas veces con just, already, yet). Cuando cuentas los detalles (cuándo, dónde, cómo) → past simple. En inglés americano, just/already/yet también van con past simple.", q:`
Oh no, I ___ my keys! I can't get in. (lose)|'ve lost/have lost/~lost|lose,losed,have lose|A result now (I can't get in) → present perfect.|Un resultado ahora (no puedo entrar) → present perfect.
I ___ them at the party last night. (lose)|lost|have lost,lose,losed|last night → past simple.|last night → past simple.
___ you finished the report yet?|Have|Did,Do,Has|Have you finished…? (finished = participle).|Have you finished…? (finished = participio).
I've ___ arrived. Where are you?|just/~already|yet,ever,since|just = hace un momento.|just = recién, hace un momento.
She hasn't called me ___.|yet|already,just,ever|Negative + yet (at the end).|Negativo + yet (al final) = todavía.
"Do you want lunch?" "No thanks, I ___ eaten."|'ve already/have already/'ve just/have just|already,did already,'ve yet|I've already eaten = ya comí.|I've already eaten = ya comí.
Guess what? Sofía ___ a new job! (get)|'s got/has got/'s gotten/has gotten/~got|gets,have got,getting|News → present perfect.|Una noticia → present perfect.
"Where did she find it?" "She ___ it on LinkedIn." (find)|found|has found,finds,find|Details → past simple.|Detalles → past simple.
Look! Someone ___ my car. (scratch)|'s scratched/has scratched/~scratched|scratch,have scratched,scratching|You can see the result → present perfect.|Se ve el resultado → present perfect.
The meeting ___ yet. (not / start)|hasn't started/has not started/~didn't start|didn't started,not started,haven't started|not… yet → present perfect.|not… yet → present perfect.
I ___ the email an hour ago. (send)|sent|have sent,send,sended|an hour ago → past simple.|an hour ago → past simple.
"Is Diego here?" "No, he ___ home." (go)|'s gone/has gone/~went|have gone,go,goes|He's not here now → present perfect.|No está ahora → present perfect.
`},
 {n:5, t:"The Spanish trap: hace, desde, ya", sub:"Vivo aquí hace 2 años → I've lived here for 2 years", why:"“Vivo aquí hace 2 años” = I've lived here for 2 years (not “I live here since…”). “Llegué hace 2 días” = I arrived 2 days ago. for + a length of time, since + the starting point, ago + past simple.", es:"“Vivo aquí hace 2 años” = I've lived here for 2 years (no “I live here since…”). “Llegué hace 2 días” = I arrived 2 days ago. for + cantidad de tiempo, since + el punto de inicio, ago + past simple.", q:`
Vivo en Santiago hace dos años → I ___ in Santiago for two years. (live)|'ve lived/have lived/'ve been living/have been living|live,am living,have live|Still true now → present perfect + for.|Sigue siendo cierto → present perfect + for.
Llegué hace dos días → I ___ two days ago. (arrive)|arrived|have arrived,arrive,am arrived|ago → past simple.|ago → past simple.
I've known her ___ 2015.|since|for,from,ago|since + the starting point.|since + el punto de inicio (desde).
We've been friends ___ ten years.|for|since,from,during|for + a length of time.|for + cantidad de tiempo.
(You still work here.) How long ___ you worked here?|have|do,are,were|How long + present perfect = hace cuánto.|How long + present perfect = hace cuánto.
Cuándo empezaste a trabajar aquí? → When ___ you start working here?|did|have,do,has|When…? → past simple.|When…? → past simple.
Lo conozco hace años → I ___ him for years. (know)|'ve known/have known|know,am knowing,have know|Still true → present perfect + for.|Sigue siendo cierto → present perfect + for.
She moved to Chile five years ___.|ago|since,for,past|five years ago = hace cinco años.|five years ago = hace cinco años.
Nunca he estado en Europa → I ___ been to Europe. (never)|'ve never/have never|never,never have,didn't never|I've never been = nunca he estado.|I've never been = nunca he estado.
Ya lo hice → I ___ done it. (already)|'ve already/have already|already,did already,am already|I've already done it = ya lo hice.|I've already done it = ya lo hice.
Hace siglos que no te veo → I ___ you in ages! (not / see)|haven't seen/have not seen|don't see,didn't see,not seen|in ages → present perfect.|in ages (hace siglos) → present perfect.
Es la primera vez que vengo → It's the first time I ___ here. (be)|'ve been/have been|am,was,come|It's the first time + present perfect.|It's the first time + present perfect.
`},
 {n:6, adv:true, t:"Advanced: since I moved, been vs gone & more", sub:"since + past simple · the best I've ever… · been vs gone", why:"B2–C1: since I moved (since + past simple for the starting moment) · the best … I've ever… · It's been ages since + past simple · a finished period with for → past simple (He lived there for 3 years, then moved) · been = went and came back, gone = is still there.", es:"B2–C1: since I moved (since + past simple para el momento de inicio) · the best … I've ever… · It's been ages since + past simple · un periodo terminado con for → past simple · been = fue y volvió, gone = sigue allá.", q:`
I've lived here since I ___ from Lima. (move)|moved|have moved,move,was moving|since + past simple (the moment it started).|since + past simple (el momento en que empezó).
This is the best pisco I ___ ever tasted.|'ve/have|has,did,was|the best … I've ever + participle.|the best … I've ever + participio.
It's been ages since we last ___. (talk)|talked/spoke|talk,talking,were talk|It's been ages since + past simple.|It's been ages since + past simple.
How long ago ___ you graduate?|did|have,do,are|How long ago…? → past simple.|How long ago…? → past simple.
He ___ in Chile for three years, then he moved to Spain. (live)|lived|has lived,lives,has been living|Finished period (he moved) → past simple, even with for.|Periodo terminado (se fue) → past simple, aunque tenga for.
Since 2020, prices ___ a lot. (go up)|'ve gone up/have gone up|went up,go up,goes up|since 2020 → present perfect.|since 2020 → present perfect.
I've been to Cusco twice. The first time, I ___ altitude sickness. (get)|got|have got,have gotten,get|The first time → past simple.|The first time → past simple.
"Where's Maca?" "She ___ to the bank. She'll be back soon." (go)|'s gone/has gone/~went|'s been,goes,go|gone = she's there now; been = she went and came back.|gone = está allá ahora; been = fue y volvió.
That's the third time you ___ me that story! (tell)|'ve told/have told/~told|tells,tell,has told|the third time + present perfect.|the third time + present perfect.
I've worked here since I ___ 25. (be)|was|have been,am,were|since + past simple.|since + past simple.
Recently, I ___ a lot of podcasts in English. (listen to)|'ve listened to/have listened to/'ve been listening to/have been listening to|listen to,listened,has listened to|recently → present perfect.|recently → present perfect.
I ___ him since we left school. (not / see)|haven't seen/have not seen|didn't see,don't see,not seen|since + present perfect (main verb).|since → present perfect (verbo principal).
`}
];
PSPP_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pspp"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PSPP_TEST=`
I ___ to Cusco in 2023. (go)|went|in 2023 → past simple.
I ___ to Asia. (never / be)|'ve never been/have never been|Experience → present perfect.
___ you ever eaten octopus?|Have|Have you ever…?
"Yes, I ___ it in Spain." (eat)|ate|Details → past simple.
She ___ her phone yesterday. (break)|broke|yesterday → past simple.
We ___ two tests so far this week. (have)|'ve had/have had|so far → present perfect.
When ___ you buy that jacket?|did|When…? → past simple.
I ___ my homework yet. (not / finish)|haven't finished/have not finished|not… yet → present perfect.
He's just ___ home. (arrive)|arrived|He's just arrived → has + participle.
They ___ married ten years ago. (get)|got|ago → past simple.
I ___ here since March. (work)|'ve worked/have worked/'ve been working/have been working|since → present perfect.
I've known him ___ ten years.|for|for + a length of time.
I've known him ___ 2016.|since|since + the starting point.
(It's 7 pm.) I ___ a big breakfast this morning. (have)|had|The morning is over → past simple.
It's the first time I ___ snow. (see)|'ve seen/have seen|It's the first time + present perfect.
How long ___ you lived in Chile?|have|How long + present perfect.
Picasso ___ thousands of paintings. (paint)|painted|His life is over → past simple.
Look! It ___ snowing. (stop)|'s stopped/has stopped/~stopped|A result now → present perfect.
I lived in Lima for two years, then I ___ to Santiago. (move)|moved|Finished story → past simple.
She's ___ to the supermarket. She'll be back in 10 minutes.|gone|gone = she's still there.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"psppt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
