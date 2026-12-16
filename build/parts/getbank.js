/* ---------- The verb GET question bank (B1, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   6 core stages + the ⭐ Advanced one (Noa promised Francisco a GET module on Nov 27; built Dec 4 2026) */
const GET_STAGES=[
 {n:1, t:"get = receive, buy, bring", sub:"I got your email · Can you get some bread? · I'll get you a coffee", why:"get often means receive (recibir), buy (comprar), obtain (conseguir) or bring (traer).", es:"get muchas veces significa recibir, comprar, conseguir o traer.", q:`
These days I ___ about fifty emails a day. (recibir)|get/~receive|gets,getting,to get|I → get (present).|I → get (presente).
She ___ a new job last month! (get)|got/~found|get,gets,getted|Past → got. Never "getted".|Pasado → got. Nunca "getted".
Can you ___ some bread on your way home? (buy)|get/~buy/~pick up|got,gets,getting|get = buy (comprar). After can → the base form.|get = comprar. Después de can → la forma base.
Where did you ___ that jacket? It's great. (buy)|get/~buy/~find|got,gets,gotten|After did → the base form: get.|Después de did → la forma base: get.
I ___ your message, but I was in a meeting. Sorry! (receive)|got/~received/~saw|get,gotten,getted|Past → got (recibí).|Pasado → got (recibí).
Did you ___ my email? (receive)|get/~receive/~see|got,gets,getting|After did → get.|Después de did → get.
He ___ a 7 on his English test. (get, past)|got|get,gotten,getted|Past → got (sacó un 7).|Pasado → got (sacó un 7).
I'll ___ you a coffee. What would you like? (buy for you)|get/~buy|got,getting,gets|get someone something = buy it for them.|get someone something = comprárselo.
We ___ a puppy last year! (get)|got/~adopted/~bought|get,gets,getted|Past → got.|Pasado → got.
Has he ___ the tickets yet? (get)|got/gotten/~bought|get,gets,getting|has + got (UK) / gotten (US).|has + got (Reino Unido) / gotten (EE.UU.).
Could you ___ me a glass of water, please? (bring)|get/~bring/~pour|got,gets,getting|get = bring (traer). After could → get.|get = traer. Después de could → get.
Can I ___ you something to drink? (offer)|get/~offer|got,gets,getting|Can I get you…? = a polite offer.|Can I get you…? = una oferta amable.
`},
 {n:2, t:"get = become: get tired, get better", sub:"It's getting dark · I get nervous · They got married", why:"get + an adjective = a change: you become that. get tired (cansarse), get better (mejorar), get married (casarse).", es:"get + adjetivo = un cambio: llegas a estar así. get tired (cansarse), get better (mejorar), get married (casarse).", q:`
It's ___ dark. Let's go home. (get)|getting|get,gets,to get|It's + getting = it's becoming dark now.|It's + getting = se está oscureciendo.
I always ___ nervous before a job interview. (ponerse)|get/~feel|gets,getting,to get|I → get. get nervous = ponerse nervioso.|I → get. get nervous = ponerse nervioso.
Don't ___ angry! It was just a joke. (ponerse)|get/~be|got,gets,getting|Don't + get. get angry = enojarse.|Don't + get. get angry = enojarse.
My English is ___ better every week. (get)|getting|get,got,gets|is + getting = it's improving now.|is + getting = está mejorando.
They ___ married in 2019. (get, past)|got/~were|get,gets,getting|get married = casarse. Past → got married.|get married = casarse. Pasado → got married.
She ___ sick after eating that sushi. (get, past)|got/~felt/~became|get,gets,getting|get sick = enfermarse. Past → got.|get sick = enfermarse. Pasado → got.
Hurry up, your food is ___ cold! (get)|getting|get,got,gets|is + getting = se está enfriando.|is + getting = se está enfriando.
I ___ tired very quickly when I run. (ponerse)|get|gets,getting,to get|I → get. get tired = cansarse.|I → get. get tired = cansarse.
Lately, prices ___ more and more expensive. (get)|are getting/have been getting/~have gotten/~have got|gets,getting,to get|A change happening now → are getting.|Un cambio que pasa ahora → are getting.
Don't worry, it will ___ easier. (ponerse)|get/~become|got,gets,getting|will + get. get easier = ponerse más fácil.|will + get. get easier = ponerse más fácil.
We ___ lost in the city center last night. (get, past)|got/~were|get,gets,getting|get lost = perderse. Past → got lost.|get lost = perderse. Pasado → got lost.
I'm ___ old! I need my glasses to read. (get)|getting|get,got,gets|I'm + getting = me estoy poniendo viejo.|I'm + getting = me estoy poniendo viejo.
`},
 {n:3, t:"get = arrive or move: get home, get up, get on", sub:"I got home at 11 · get up · get in the car · get off the bus", why:"get to + a place = arrive (llegar). get home / get there (no to). get up (levantarse), get in / out of a car, get on / off a bus, train or plane.", es:"get to + un lugar = llegar. get home / get there (sin to). get up (levantarse), get in / out of un auto, get on / off una micro, tren o avión.", q:`
What time do you usually ___ to work? (arrive)|get/~come/~go|arrive,reach,got|get to work = llegar al trabajo. (arrive AT, not arrive to)|get to work = llegar al trabajo. (se dice arrive AT, no arrive to)
I ___ home at 11 last night. (arrive, past)|got/~arrived/~came|got to,arrived to,get|get home, with no to → got home.|get home, sin to → got home.
How do I ___ to the station from here? (go)|get/~go|arrive,reach,got|get to = llegar a. After do I → get.|get to = llegar a. Después de do I → get.
On weekdays, I ___ up at 6:30. (levantarse)|get/~wake|gets,getting,get on|get up = levantarse. I → get.|get up = levantarse. I → get.
___ in the car, we're late! (subirse)|Get|Get on,Get up,Get at|A car or taxi → get in / get out of.|Un auto o taxi → get in / get out of.
You have to ___ off the bus at the next stop. (bajarse)|get|get out,get away,go out|A bus, train or plane → get on / get off.|Micro, tren o avión → get on / get off.
She ___ on the train at Baquedano. (get, past)|got|get,gets,getting|get on a train = subirse. Past → got on.|get on a train = subirse. Pasado → got on.
We ___ to the airport two hours early. (arrive, past)|got/~went/~came|arrived,reached,get|got to the airport = llegamos. (arrived AT, reached with no to)|got to the airport = llegamos. (arrived AT, reached sin to)
I can't ___ out of bed on Mondays! (salir)|get|go,take,leave|get out of bed = levantarse de la cama.|get out of bed = levantarse de la cama.
How long does it take to ___ there by car? (arrive)|get/~go/~drive|arrive,got,gets|get there = llegar ahí (no to).|get there = llegar ahí (sin to).
Text me when you ___ home. (arrive)|get/~arrive/~are|arrive to,will get,got to|when + present → get home. Not "will get".|when + presente → get home. No "will get".
Can you help me ___ the box down from the shelf? (bajar)|get/~take|got,gets,getting|get something down = bajar algo.|get something down = bajar algo.
`},
 {n:4, t:"Phrasal verbs: get along, get over, get back", sub:"I get along with my sister · get over a breakup · I'll get back to you", why:"get + a small word changes the meaning: get along (llevarse bien), get over (superar), get back (volver), get by (arreglárselas), get rid of (deshacerse de).", es:"get + una palabra pequeña cambia el significado: get along (llevarse bien), get over (superar), get back (volver), get by (arreglárselas), get rid of (deshacerse de).", q:`
I ___ along really well with my sister. (llevarse bien)|get|go,come,take|get along with = llevarse bien con.|get along with = llevarse bien con.
It took me months to ___ over the breakup. (superar)|get|go,take,come|get over = superar.|get over = superar.
When did you ___ back from your trip? (volver)|get/~come|got,gets,go|get back = volver. After did → get.|get back = volver. Después de did → get.
I don't earn much, but I ___ by. (arreglárselas)|get/~manage|go,come,make|get by = arreglárselas con poco.|get by = arreglárselas con poco.
We need to ___ rid of these old boxes. (deshacerse de)|get|make,take,do|get rid of = deshacerse de.|get rid of = deshacerse de.
Let's ___ together this weekend! (juntarse)|get|make,do,take|get together = juntarse.|get together = juntarse.
I'll ___ back to you tomorrow with the answer. (responder)|get|give,take,return|get back to someone = responderle más tarde.|get back to someone = responderle más tarde.
Don't let it ___ you down. (bajonear)|get|go,come,make|get someone down = bajonearlo.|get someone down = bajonear a alguien.
She ___ away with cheating on the test! (get, past)|got|went,came,took|get away with = salirse con la suya.|get away with = salirse con la suya.
Hurry up and ___ in! It's cold. (entrar)|get/~come|take,make,put|get in = entrar.|get in = entrar.
I can't ___ used to waking up so early. (acostumbrarse)|get|do,make,take|get used to = acostumbrarse a.|get used to = acostumbrarse a.
How are you ___ on with your new job? (get)|getting/~doing|going,coming,taking|How are you getting on? = ¿Cómo te va?|How are you getting on? = ¿Cómo te va?
`},
 {n:5, t:"Everyday expressions: get it, get ready", sub:"I don't get it · I'm getting ready · get the bus · get started", why:"Some very common expressions: get it (entender), get ready (prepararse), get a chance (tener la oportunidad), get the bus (tomar la micro), get started (empezar).", es:"Algunas expresiones muy comunes: get it (entender), get ready (prepararse), get a chance (tener la oportunidad), get the bus (tomar la micro), get started (empezar).", q:`
Sorry, I don't ___ it. Can you explain again? (understand)|get/~understand|take,make,have|I don't get it = no entiendo.|I don't get it = no entiendo.
Wait for me, I'm ___ ready! (get)|getting|get,got,gets|I'm getting ready = me estoy preparando.|I'm getting ready = me estoy preparando.
I didn't ___ a chance to call you. Sorry! (have)|get/~have/~find|got,make,catch|get a chance = tener la oportunidad. After didn't → get.|get a chance = tener la oportunidad. Después de didn't → get.
I usually ___ the bus to work. (take)|get/take/catch|go,drive,make|get / take / catch the bus = tomar la micro.|get / take / catch the bus = tomar la micro.
It's late, I should ___ going. (irse)|get/~be|go,make,do|get going = irse, ponerse en marcha.|get going = irse, ponerse en marcha.
Let's ___ started! We have a lot to do. (empezar)|get|go,make,take|get started = empezar.|get started = empezar.
Did you ___ the joke? (understand)|get/~understand|do,have,make|get a joke = entender un chiste.|get a joke = entender un chiste.
I'm going to ___ a haircut tomorrow. (hacerse)|get/~have|make,do,take|get a haircut = cortarse el pelo (en la peluquería).|get a haircut = cortarse el pelo (en la peluquería).
Can you ___ the door? Someone's knocking. (answer)|get/~answer/~open|take,make,do|get the door = abrir la puerta.|get the door = ir a abrir la puerta.
I'll ___ the phone! (answer)|get/~answer|catch,make,do|I'll get it = yo contesto.|I'll get it = yo contesto.
We ___ a lot of rain in winter here. (have)|get/~have|make,take,do|get rain / snow = tener lluvia / nieve (el clima).|get rain / snow = tener lluvia / nieve.
You ___ what you pay for. (recibir)|get|make,take,have|You get what you pay for = lo barato sale caro.|You get what you pay for = lo barato sale caro.
`},
 {n:6, t:"Real life mix", sub:"at work, with friends, traveling", why:"get = receive / buy, become (get tired), arrive (get home), phrasal verbs (get along) and expressions (get it).", es:"get = recibir / comprar, llegar a estar (get tired), llegar (get home), phrasal verbs (get along) y expresiones (get it).", q:`
Text me when you ___ there. (arrive)|get/~arrive/~are|got,arrive to,will get|when + present → get there.|when + presente → get there.
I ___ really bored in long meetings. (ponerse)|get/~feel|gets,getting,to get|get bored = aburrirse.|get bored = aburrirse.
Did you ___ my voice message? (receive)|get/~receive/~hear|got,gets,getting|After did → get.|Después de did → get.
We ___ lost on the way to the hotel. (get, past)|got/~were|get,gets,getting|get lost = perderse. Past → got.|get lost = perderse. Pasado → got.
I need to ___ some cash from the ATM. (sacar)|get/~take/~withdraw|make,do,give|get cash = sacar plata.|get cash = sacar plata.
She's ___ much better at English this year. (get)|gotten/got/~become|get,gets,getted|has + gotten (US) / got (UK).|has + gotten (EE.UU.) / got (Reino Unido).
Where did you ___ the idea from? (sacar)|get|got,gotten,gets|After did → get.|Después de did → get.
Let's ___ a taxi, it's raining. (take)|get/take/catch|make,go,do|get / take a taxi = tomar un taxi.|get / take a taxi = tomar un taxi.
I ___ up late on Sundays. (levantarse)|get/~wake|gets,getting,to get|get up = levantarse. I → get.|get up = levantarse. I → get.
My boss ___ angry when we're late. (get)|gets|get,getting,to get|He / she → gets.|He / she → gets.
It's ___ late. Let's call it a day. (get)|getting|get,gets,to get|It's getting late = se está haciendo tarde.|It's getting late = se está haciendo tarde.
I hope you ___ well soon! (ponerse)|get/~feel|gets,getting,got|get well = mejorarse.|get well = mejorarse.
`},
 {n:7, t:"Not get: reach, make, take", sub:"reach an agreement · make a decision · take advantage", why:"Spanish speakers often use get where English uses another verb: reach an agreement / a goal (llegar a, lograr), make a decision / a mistake / progress / friends (tomar, cometer, hacer), take advantage / an exam / notes (aprovechar, dar, tomar). Added Dec 7 2026 from Francisco's classes.", es:"En español usamos “conseguir/tomar/hacer”, pero en inglés va otro verbo: reach an agreement (llegar a un acuerdo), make a decision (tomar una decisión), take advantage (aprovechar), take an exam (dar un examen).", q:`
After two hours, we finally ___ an agreement. (llegar a)|reached/came to/~made|arrived,did,took|reach an agreement = llegar a un acuerdo. Not "arrive to an agreement".|reach an agreement = llegar a un acuerdo.
I need to ___ a decision about the job offer. (decidir)|make/~take|get,do,have|make a decision = tomar una decisión.|make a decision = tomar una decisión (no "get a decision").
You should ___ advantage of the sale this weekend. (aprovechar)|take|get,make,have|take advantage of = aprovechar.|take advantage of = aprovechar (no "get advantage").
She finally ___ her goal of running 10 km. (lograr)|reached/achieved/met/hit|got,arrived,did|reach / achieve a goal = lograr una meta.|reach / achieve a goal = lograr una meta (no "get a goal").
It's easy to ___ friends in the club. (hacer amigos)|make|get,do,win|make friends = hacer amigos.|make friends = hacer amigos (no "get friends").
I'm ___ the IELTS exam in March. (dar un examen)|taking/~doing/~sitting|getting,giving,making|take an exam = dar un examen.|take an exam = dar un examen (no "give" ni "get").
Everyone ___ mistakes when they speak a new language. (cometer)|makes|gets,does,has|make a mistake = cometer un error.|make a mistake = cometer un error.
You've ___ a lot of progress this month! (avanzar)|made|got,done,taken|make progress = avanzar, progresar.|make progress = avanzar (no "get progress").
It ___ me two hours to get here because of the traffic. (demorar)|took|got,made,had|It took me two hours = me demoré dos horas.|It took me two hours = me demoré dos horas.
The temperature ___ 35 degrees yesterday. (llegar a)|reached/hit/~got to|got,arrived,made|reach / hit a number = llegar a esa cifra.|reach / hit = llegar a esa cifra (no "arrive").
I need to ___ a quick call before the meeting. (hacer una llamada)|make|get,put,give|make a call = hacer una llamada.|make a call = hacer una llamada.
Remember to ___ notes during the class. (tomar apuntes)|take/~make|get,do,have|take notes = tomar apuntes.|take notes = tomar apuntes.
`},
 {n:8, adv:true, t:"Advanced: get it done, get used to, have got", sub:"I got my car fixed · I'm getting used to it · I've got a headache", why:"B2: get + thing + past participle (someone does it for you), get used to + -ing, get + past participle (got fired), and have got = have.", es:"B2: get + cosa + participio (otra persona lo hace por ti), get used to + -ing, get + participio (got fired) y have got = have.", q:`
I ___ my car fixed yesterday. (get, past)|got/~had|get,gets,getting|get + thing + fixed = a mechanic fixed it for me.|get + cosa + fixed = otra persona lo arregló.
You should ___ your eyes checked. (hacerse)|get/~have|make,do,take|get your eyes checked = que te revisen la vista.|get your eyes checked = que te revisen la vista.
I'm slowly ___ used to driving on the left. (get)|getting|get,got,gets|getting used to = acostumbrándome.|getting used to = acostumbrándome.
He ___ fired for being late every day. (get, past)|got/~was|get,gets,getting|got fired = lo despidieron.|got fired = lo despidieron.
I ___ a headache. Do you have any aspirin? (have got)|'ve got/have got/~have|'m got,'s got,have get|have got = have (tener).|have got = have (tener).
I finally ___ my brother to help me move. (get, past)|got|get,made to,gets|get someone to do something = convencerlo de hacerlo.|get someone to do something = convencer a alguien de hacer algo.
Have you ___ any plans for tonight? (got)|got|get,getted,getting|Have you got…? = Do you have…?|Have you got…? = Do you have…?
It took me a year to get used to ___ in English at work. (speak)|speaking|speak,spoke,spoken|get used to + -ing.|get used to + -ing.
Our flight ___ cancelled because of the snow. (get, past)|got/~was|get,gets,getting|get + past participle = something happened to it.|get + participio = algo le pasó.
You need to ___ your passport renewed. (mandar a)|get/~have|make,do,take|get + thing + renewed = someone renews it for you.|get + cosa + renewed = otra persona lo renueva.
She's ___ promoted twice this year! (get)|gotten/got/~been|get,getting,gets|has + gotten (US) / got (UK) + promoted.|has + gotten (EE.UU.) / got (Reino Unido) + promoted.
I can't ___ this window to open! (lograr)|get|do,take,let|get something to work = lograr que funcione.|get something to work = lograr que funcione.
`}
];
GET_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"get"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const GET_TEST=`
I ___ your email this morning. (receive)|got/~received|Past → got.
Can you ___ some milk on your way home? (buy)|get/~buy/~pick up|get = buy.
It's ___ cold. Close the window. (get)|getting|It's getting cold = se está poniendo frío.
They ___ married last summer. (get, past)|got/~were|get married → got married.
What time did you ___ home? (arrive)|get/~arrive/~come|get home, no to.
How do I ___ to the museum? (go)|get/~go|get to = llegar a.
I ___ up at 7 on weekdays. (levantarse)|get/~wake|get up = levantarse.
___ off the train at the next stop. (bajarse)|Get|get off a train.
Do you ___ along with your boss? (llevarse bien)|get|get along with = llevarse bien.
It took her a year to ___ over it. (superar)|get/~move|get over = superar.
I'll ___ back to you after lunch. (responder)|get|get back to someone = responderle.
Sorry, I don't ___ it. (understand)|get/~understand|I don't get it = no entiendo.
Hurry up, we need to ___ ready! (prepararse)|get|get ready = prepararse.
I didn't ___ a chance to finish it. (have)|get/~have/~find|get a chance = tener la oportunidad.
We ___ lost in the forest. (get, past)|got/~were|get lost → got lost.
My English is ___ better. (get)|getting|is getting better = está mejorando.
Can I ___ you anything? (offer)|get/~offer|Can I get you…? = a polite offer.
She ___ angry very easily. (get)|gets|She → gets.
Let's ___ started. (empezar)|get|get started = empezar.
I'm ___ tired. Let's stop for a bit. (get)|getting|I'm getting tired.
We need to ___ rid of the old sofa. (deshacerse de)|get|get rid of = deshacerse de.
I ___ my hair cut yesterday. (get, past)|got/~had|get + thing + cut.
I'm still ___ used to the new office. (get)|getting|getting used to = acostumbrándome.
Has she ___ the job? (get)|got/gotten|has + got / gotten.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"gett-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
