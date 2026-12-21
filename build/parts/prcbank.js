/* ---------- Present continuous question bank (A1–B1) · Noa, Dec 20 2026 (CEFR review: the biggest gap, core A1–A2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const PRC_STAGES=[
 {n:1, t:"am / is / are + -ing", sub:"I'm working · she's cooking · they're talking", why:"Present continuous = am / is / are + verb-ing, for things happening right now: I'm working, she's cooking, they're talking.", es:"Present continuous = am / is / are + verbo-ing, para lo que pasa ahora: I'm working (estoy trabajando).", q:`
I ___ right now. Can I call you later? (work)|am working/'m working|work,working,am work|I + am + working.|Estoy trabajando = I'm working.
Listen! Somebody ___ at the door. (knock)|is knocking/'s knocking|knocks,knocking,are knocking|Somebody + is + -ing.|Alguien está golpeando = Somebody is knocking.
My parents ___ TV in the living room. (watch)|are watching/'re watching|is watching,watching,watch|they + are + -ing.|Están viendo tele = They're watching TV.
Shh! The baby ___. (sleep)|is sleeping/'s sleeping|sleeps,sleeping,are sleeping|The baby (it) + is + -ing.|La guagua está durmiendo = The baby is sleeping.
We ___ dinner. Come and join us! (have)|are having/'re having|have,having,is having|we + are + -ing.|Estamos comiendo = We're having dinner.
Look, it ___! Take an umbrella. (rain)|is raining/'s raining|rains,raining,are raining|it + is + -ing.|Está lloviendo = It's raining.
I can't talk. I ___. (drive)|am driving/'m driving|drive,driving,is driving|I + am + -ing.|Estoy manejando = I'm driving.
Why are you ___ at me? (laugh)|laughing|laugh,laughs,to laugh|are you + -ing.|¿Por qué te ríes? = Why are you laughing?
Ana ___ for her exam this week. (study)|is studying/'s studying|studies,studying,are studying|Ana (she) + is + -ing.|Ana está estudiando = Ana is studying.
The kids ___ in the garden. (play)|are playing/'re playing|is playing,play,playing|The kids (they) + are + -ing.|Los niños están jugando = The kids are playing.
I ___ to music while I clean. (listen)|am listening/'m listening|listen,listening,am listen|I + am + -ing.|Escucho música (ahora) = I'm listening to music.
What ___ you doing?|are|do,is,does|What are you doing? = ¿Qué estás haciendo?|¿Qué haces (ahora)? = What are you doing?
`},
 {n:2, t:"Spelling: -ing", sub:"making · running · studying · lying", why:"Most verbs: + ing (work → working). Silent -e: drop it (make → making). One vowel + one consonant at the end of a short verb: double it (run → running, sit → sitting). -ie → -ying (lie → lying, die → dying). -y stays (study → studying).", es:"La mayoría: + ing. Termina en -e muda: se va (make → making). Verbo corto con vocal + consonante: se dobla (run → running). -ie → -ying (lie → lying). La -y se queda (study → studying).", q:`
She's ___ a cake. (make)|making|makeing,makking,maked|Silent -e: drop it → making.|La -e se va: making.
Why are you ___? (run)|running|runing,runnning,runs|run: one vowel + one consonant → double the n.|run → running (se dobla la n).
I'm ___ for my exam. (study)|studying|studing,studiing,studyng|-y stays: studying.|La -y se queda: studying.
He's ___ on the sofa. (lie)|lying|lieing,liing,lyeing|-ie → -ying: lying.|-ie → -ying: lying.
We're ___ near the window. (sit)|sitting|siting,sitteng,seating|sit → sitting (double the t).|sit → sitting (doble t).
I'm ___ a letter to my grandma. (write)|writing|writting,writeing,wrting|write → writing (drop the -e, one t).|write → writing (sin -e, una t).
They're ___ in the pool. (swim)|swimming|swiming,swimmming,swimmng|swim → swimming (double the m).|swim → swimming (doble m).
She's ___ to the radio. (listen)|listening|listenning,listning,listenig|listen: the stress isn't at the end, so no double n.|listen → listening (una n).
Are you ___ the bus? (take)|taking|takeing,takking,taked|take → taking.|take → taking.
The music is ___ me crazy. (drive)|driving|driveing,drivving,droving|drive → driving.|drive → driving.
He's ___ his bike to work. (ride)|riding|rideing,ridding,rodding|ride → riding (riding ≠ ridding).|ride → riding.
I'm ___ for the bus. (wait)|waiting|waitting,waitng,wating|wait: two vowels before the t → no double.|wait → waiting (dos vocales, no se dobla).
`},
 {n:3, t:"Negatives and questions", sub:"I'm not working · Are you coming? · What is she doing?", why:"Negative: am not / isn't / aren't + -ing. Question: Am / Is / Are + person + -ing? Wh- question: What are you doing?", es:"Negativo: am not / isn't / aren't + -ing. Pregunta: Am / Is / Are + persona + -ing? Con Wh-: What are you doing?", q:`
I ___ today. It's Sunday! (not work)|'m not working/am not working|don't working,not working,isn't working|I + am not + -ing.|No estoy trabajando = I'm not working.
She ___ to you. She's on the phone. (not listen)|isn't listening/is not listening/'s not listening|doesn't listening,not listening,aren't listening|she + isn't + -ing.|No te está escuchando = She isn't listening.
___ you coming to the party tonight?|Are|Do,Is,Does|Are you + -ing?|¿Vienes a la fiesta? = Are you coming…?
___ it raining outside?|Is|Does,Are,Do|Is it + -ing?|¿Está lloviendo? = Is it raining?
They ___ the game. They're just talking. (not watch)|aren't watching/are not watching/'re not watching|don't watching,isn't watching,not watch|they + aren't + -ing.|No están viendo el partido = They aren't watching.
What ___ he doing now?|is|does,are,do|What is he doing?|¿Qué está haciendo? = What is he doing?
Where ___ you going?|are|do,is,does|Where are you going?|¿Adónde vas? = Where are you going?
"Are you working?" "No, I ___."|'m not/am not|don't,'m not working,amn't|Short answer: No, I'm not.|Respuesta corta: No, I'm not.
"Is she coming?" "Yes, she ___."|is|does,'s,coming|Short answer: Yes, she is (never "Yes, she's").|Respuesta corta: Yes, she is.
Why ___ you wearing your coat? It's hot!|are|do,is,does|Why are you wearing…?|¿Por qué llevas abrigo? = Why are you wearing…?
The bus ___. Let's walk. (not come)|isn't coming/is not coming/'s not coming|doesn't coming,not coming,aren't coming|The bus (it) + isn't + -ing.|El bus no viene = The bus isn't coming.
Who ___ you talking to?|are|do,is,does|Who are you talking to?|¿Con quién hablas? = Who are you talking to?
`},
 {n:4, t:"Now or usually?", sub:"I usually walk, but today I'm taking the bus", why:"Present simple = habits and things that are generally true (I usually walk, she works in a bank). Present continuous = what's happening now or around now (today I'm taking the bus, she's working from home this week).", es:"Present simple = hábitos y verdades generales (I usually walk). Present continuous = lo que pasa ahora o en estos días (Today I'm taking the bus).", q:`
I usually ___ to work, but today I'm taking the bus. (walk)|walk|am walking,walks,walking|usually → present simple.|usually (normalmente) → present simple.
Look! Your dog ___ my sandwich! (eat)|is eating/'s eating|eats,eat,eating|Look! → happening now.|Look! → está pasando ahora.
She ___ in a bank. (work, her job)|works|is working,work,working|Her job (always true) → present simple.|Su trabajo (siempre) → present simple.
Shh! I ___ to the news. (listen)|'m listening/am listening|listen,listens,listening|Shh! → right now.|Shh! → ahora mismo.
We ___ to the beach every summer. (go)|go|are going,goes,going|every summer → habit → present simple.|every summer → hábito → present simple.
Why ___ you crying? Are you OK?|are|do,is,does|Right now → are you + -ing.|Ahora → present continuous.
He ___ coffee. He prefers tea. (not drink)|doesn't drink/does not drink|isn't drinking,don't drink,not drink|A general fact → present simple.|Algo general → present simple.
Can you call back later? We ___ lunch. (have)|'re having/are having|have,has,having|Right now → present continuous.|Ahora → present continuous.
How often ___ you visit your parents?|do|are,does,is|How often…? → habit → do.|How often…? → hábito → do.
The water ___ at 100 degrees. (boil)|boils|is boiling,boil,boiling|A fact of nature → present simple.|Un hecho → present simple.
Turn it off! The water ___! (boil)|'s boiling/is boiling|boils,boil,boiling|Happening now → present continuous.|Está pasando ahora → present continuous.
I ___ my brother this week while he's on vacation. (help)|'m helping/am helping|help,helps,helping|this week (temporary) → present continuous.|this week (temporal) → present continuous.
`},
 {n:5, t:"These days: temporary and changing", sub:"I'm living with my parents for now · Prices are going up", why:"The present continuous also describes temporary situations (this month, these days, for now) and things that are changing (getting better, going up).", es:"El present continuous también sirve para situaciones temporales (este mes, estos días, por ahora) y cosas que están cambiando (getting better, going up).", q:`
I ___ with my parents for now, until I find an apartment. (live)|'m living/am living|live,lives,living|for now → temporary → continuous.|por ahora → temporal.
Prices ___ up every month. (go)|are going/'re going|goes,go,is going|A change in progress → continuous.|Algo que va cambiando → continuous.
Your English ___ better and better! (get)|is getting/'s getting|gets,get,are getting|Changing → is getting better.|Está mejorando = is getting better.
She ___ from home this month. (work)|'s working/is working|works,work,are working|this month → temporary.|este mes → temporal.
These days I ___ a lot of podcasts. (listen to)|'m listening to/am listening to|listen to,listens to,listening to|These days → around now.|Estos días → continuous.
The weather ___ colder. Winter is coming. (get)|is getting/'s getting|gets,get,getting|Changing → getting colder.|Cambiando → getting colder.
I ___ a really good book at the moment. (read)|'m reading/am reading|read,reads,reading|at the moment (not necessarily this second).|en este momento (estos días).
More and more people ___ English online. (learn)|are learning/'re learning|learns,learn,is learning|A trend → continuous.|Una tendencia → continuous.
He usually works in Santiago, but this year he ___ in Lima. (work)|'s working/is working|works,work,working|this year → temporary → continuous.|este año → temporal → continuous.
My son ___ so fast! (grow)|is growing/'s growing|grows,grow,growing|Changing → continuous.|Cambiando → continuous.
We ___ a new kitchen, so the house is a mess. (build)|'re building/are building|build,builds,building|Temporary, in progress.|Temporal, en progreso.
I ___ to drink less coffee this week. (try)|'m trying/am trying|try,tries,trying|this week → temporary.|esta semana → temporal.
`},
 {n:6, t:"Verbs that don't like -ing", sub:"I know · I want · I like · It costs", why:"State verbs describe how things are, not actions: know, understand, want, need, like, love, hate, believe, remember, mean, belong, cost, seem. Use them in the simple: I know (not I'm knowing).", es:"Los verbos de estado describen cómo son las cosas, no acciones: know, understand, want, need, like, love, believe, remember, mean, cost… Van en simple: I know (no “I'm knowing”).", q:`
I ___ what you mean. (understand)|understand|'m understanding,understanding,am understand|understand is a state verb → simple.|understand → simple (nunca -ing).
She ___ a new phone. (want)|wants|is wanting,want,wanting|want → simple.|want → simple.
I ___ the answer. (not know)|don't know/do not know|'m not knowing,not know,doesn't know|know → simple.|know → simple: I don't know.
This bag ___ to Maria. (belong)|belongs|is belonging,belong,belonging|belong → simple.|belong → simple.
How much ___ it cost?|does|is,do,are|cost → simple: How much does it cost?|cost → simple.
Do you ___ him? (remember)|remember|remembering,remembers,are remembering|remember → simple.|remember → simple.
I ___ you're right. (think = believe)|think|'m thinking,thinks,am think|think = opinion → simple.|think (opinar) → simple.
I ___ about moving to Spain. (think = consider)|'m thinking/am thinking|think,thinks,thinking|think about = consider → continuous is fine.|think about (pensando en) → continuous.
We ___ more chairs for the party. (need)|need|are needing,needs,needing|need → simple.|need → simple.
I ___ this song! (love)|love|'m loving,loves,am love|love → simple (I'm loving it is a slogan).|love → simple.
What does this word ___? (mean)|mean|meaning,means,meant|mean → simple.|mean → simple.
He ___ tired today. (seem)|seems|is seeming,seem,seeming|seem → simple.|seem → simple.
`},
 {n:7, t:"Real life mix", sub:"messages, calls, work and home", why:"Happening now or temporary → am / is / are + -ing. Habits and facts → present simple. State verbs (know, want, like) → simple.", es:"Ahora o temporal → am / is / are + -ing. Hábitos y hechos → present simple. Verbos de estado → simple.", q:`
"Where are you?" "I ___ for the bus." (wait)|'m waiting/am waiting|wait,waiting,waits|Right now.|Ahora mismo.
Sorry, I can't hear you. The kids ___ really loud. (be)|are being/'re being/~are|is being,be,being|are being loud = right now (behaving).|Están siendo ruidosos ahora.
I work in marketing, but this month I ___ in sales. (help)|'m helping/am helping|help,helps,helping|this month → temporary → continuous.|este mes → temporal.
"___ you speak Spanish?" "Yes, a little."|Do|Are,Does,Is|Ability (general) → simple.|Habilidad general → simple.
She can't come to the phone. She ___ a shower. (take)|'s taking/is taking|takes,take,taking|Right now.|Ahora mismo.
I ___ this movie. It's boring. (not like)|don't like/do not like|'m not liking,not like,doesn't like|like → simple.|like → simple.
Hurry up! Everybody ___ for you. (wait)|is waiting/'s waiting|waits,are waiting,wait|Everybody + is (singular!).|Everybody + is (singular).
Laura ___ the club on Fridays. (host)|hosts|is hosting,host,hosting|Every Friday → habit.|Todos los viernes → hábito.
Turn on the TV! Chile ___! (play)|is playing/'s playing|plays,play,are play|Right now.|Ahora mismo.
Sorry, I ___ you. The connection is bad. (not · can · hear)|can't hear/cannot hear|'m not hearing,don't hearing,not hear|can't hear (not I'm not hearing).|No te escucho = I can't hear you.
These days I ___ to bed really late. (go)|'m going/am going|go,goes,going|These days → temporary.|Estos días → temporal.
What time ___ the store open?|does|is,do,are|Timetable → simple.|Horario → simple.
`},
 {n:8, adv:true, t:"Advanced: always, being and having", sub:"She's always losing her keys · He's being rude · I'm having lunch", why:"B1–B2: always + continuous = something annoying that happens a lot (She's always losing her keys!). be + being = behaviour right now (He's being rude today). Some state verbs have an action meaning: I have a car (own) / I'm having lunch (eating); I see (understand) / I'm seeing the doctor (meeting); it tastes good / she's tasting the soup.", es:"B1–B2: always + continuous = algo molesto que pasa mucho (¡Siempre pierde las llaves!). be + being = comportamiento ahora (Está siendo pesado hoy). Algunos verbos cambian: I have a car (tener) / I'm having lunch (comer); I'm seeing the doctor (ver, reunirse).", q:`
My brother ___ my clothes without asking! (always · borrow)|is always borrowing/'s always borrowing|always borrows,always is borrowing,is borrowing always|always + continuous = annoying habit.|Siempre + continuous = hábito molesto.
You ___ really quiet today. Are you OK? (be)|'re being/are being|are,is being,be|be + being = behaviour right now.|Estás muy callado hoy = You're being quiet.
I ___ a car, but I take the bus to work. (have = own)|have|'m having,has,having|have = own → simple.|have (tener) → simple.
We ___ a great time! Thanks for inviting us. (have)|'re having/are having|have,has,having|have a good time = experience → continuous.|Lo estamos pasando bien = We're having a great time.
I ___ the dentist tomorrow at 10. (see = meet)|'m seeing/am seeing|see,sees,seeing|see = meet (arrangement) → continuous.|Voy al dentista (cita) = I'm seeing the dentist.
"The meeting is cancelled." "Oh, I ___." (see = understand)|see|'m seeing,saw,seeing|I see = I understand.|I see = entiendo.
This soup ___ amazing! (taste)|tastes|is tasting,taste,tasting|It tastes = it has that flavor → simple.|Sabe = tastes (simple).
The chef ___ the sauce right now. (taste)|is tasting/'s tasting|tastes,taste,tasting|tasting = the action of trying it.|Está probando = is tasting.
He ___ late for class! (always · arrive)|'s always arriving/is always arriving|always arrives,always is arriving,is arriving always|always + continuous = complaint.|Queja: siempre llega tarde.
I ___ of you right now! (think)|'m thinking/am thinking|think,thinks,thinking|think of / about = the action → continuous.|Estoy pensando en ti = I'm thinking of you.
`}
];
PRC_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prc"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PRC_TEST=`
Look! It ___. (snow)|'s snowing/is snowing|Look! → happening now.
She ___ in a hospital. (work, her job)|works|Her job → present simple.
I ___ for my keys. Have you seen them? (look)|'m looking/am looking|Right now → continuous.
They ___ TV right now. (not watch)|aren't watching/are not watching/'re not watching|Negative: aren't + -ing.
___ you listening to me?|Are|Question: Are you + -ing?
I ___ what you mean. (understand)|understand|State verb → simple.
She's ___ a cake. (make)|making|make → making.
He's ___ to the gym. (run)|running|run → running.
We usually ___ at home, but tonight we're eating out. (eat)|eat|usually → simple.
Your English ___ better! (get)|'s getting/is getting|Changing → continuous.
How much ___ this cost?|does|cost → simple.
I ___ with a friend this month. (stay)|'m staying/am staying|this month → temporary.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prct-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
