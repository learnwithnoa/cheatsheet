/* ---------- Confused words question bank (A2–B2, Spanish help on every question) ----------
   Noa, Dec 20 2026: pairs Spanish speakers mix up because Spanish uses one word for both
   (hacer, decir, prestar, recordar, ver/oír, ganar/perder). Sized by content: 7 core stages + ⭐ Advanced.
   format: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, not what this stage practices (never marked wrong) */
const CW_STAGES=[
 {n:1, t:"Make or do?", sub:"make a cake, do homework", why:"make = create or produce something (make a cake, make a mistake, make a decision, make money, make friends) · do = activities, tasks and work (do homework, do the dishes, do exercise, do your best, do a favor).", es:"make = crear o producir algo (make a cake, make a mistake) · do = actividades y tareas (do homework, do the dishes).", q:`
I need to ___ my homework.|do|make,doing,makes|Tasks and work → do.|Tareas → do: hacer la tarea.
She ___ a cake for my birthday.|made|did,maked,done|Creating something → make (made).|Crear algo → make: hizo una torta.
Don't worry, everybody ___ mistakes.|makes|does,do,make|make a mistake.|equivocarse = make a mistake.
Can you ___ me a favor?|do|make,give,doing|do someone a favor.|hacerme un favor = do me a favor.
I ___ exercise three times a week.|do|make,practice of,does|do exercise (or "exercise" as a verb).|hacer ejercicio = do exercise.
We have to ___ a decision today.|make|do,take a,doing|make a decision.|tomar una decisión = make a decision.
Who's going to ___ the dishes?|do|make,wash of,doing|do the dishes.|lavar la loza = do the dishes.
He ___ a lot of money in his new job.|makes|does,wins,earns of|make money.|ganar plata = make money (o earn money).
I'm going to ___ dinner tonight.|make/cook|do,doing,makes|make dinner (cook it).|hacer la comida = make dinner.
Just ___ your best!|do|make,give,doing|do your best.|haz lo mejor que puedas = do your best.
She ___ a lot of friends at university.|made|did,knew,won|make friends.|hacer amigos = make friends.
Can I ___ a phone call?|make|do,doing,take|make a call.|hacer una llamada = make a call.
I ___ the laundry on Sundays.|do|make,wash,does|do the laundry.|lavar la ropa = do the laundry.
Sorry, I ___ a mess in the kitchen.|made|did,done,maked|make a mess.|dejar la escoba = make a mess.
`},
 {n:2, t:"Say, tell, speak, talk", sub:"say something, tell someone, speak English, talk to a friend", why:"tell + PERSON (tell me, tell her the truth, tell a story/a joke/a lie) · say + WORDS (say hello, say something, say that…, say it to me) · speak + a language or formally (speak English) · talk = have a conversation (talk to someone, talk about something).", es:"tell + PERSONA (tell me) · say + palabras (say hello, say that…) · speak + idioma (speak English) · talk = conversar (talk to someone).", q:`
Can you ___ me the time?|tell|say,speak,talk|tell + person.|decirme la hora = tell me the time.
She ___ hello and left.|said|told,talked,spoke|say + words (say hello).|dijo hola = said hello.
Do you ___ English?|speak|talk,say,tell|speak + a language.|hablar inglés = speak English.
We ___ for hours last night.|talked|said,told,spoke to|talk = have a conversation.|conversamos = we talked.
He ___ me that he was tired.|told|said,talked,spoke|tell + person + that…|me dijo que… = he told me that…
He ___ that he was tired.|said|told,talked,spoke|say + that… (no person).|dijo que… = he said that…
Don't ___ lies!|tell|say,speak,talk|tell a lie / a joke / a story / the truth.|mentir = tell lies.
What did you ___? I didn't hear you.|say|tell,talk,speak|say + words.|¿Qué dijiste? = What did you say?
I need to ___ to my boss about the schedule.|talk/speak|say,tell,tell to|talk to / speak to someone.|hablar con alguien = talk to someone.
My grandpa loves to ___ stories.|tell|say,talk,speak|tell a story.|contar una historia = tell a story.
Can I ___ something?|say|tell,talk,speak|say + something.|¿puedo decir algo? = can I say something?
She ___ three languages.|speaks|talks,says,tells|speak + a language.|habla tres idiomas = speaks three languages.
___ me about your weekend!|Tell|Say,Speak,Talk|Tell me about…|Cuéntame de… = Tell me about…
`},
 {n:3, t:"Borrow / lend · bring / take", sub:"Can I borrow your pen? · Can you lend me $10? · bring it here, take it there", why:"borrow = you GET something for a while (Can I borrow your pen?) · lend = you GIVE it for a while (Can you lend me your pen?) · bring = come HERE with it · take = go THERE with it.", es:"borrow = pedir prestado (yo recibo) · lend = prestar (yo doy) · bring = traer (hacia acá) · take = llevar (hacia allá).", q:`
Can I ___ your pen? (pedirte prestado)|borrow|lend,loan me,take of|borrow = get something for a while.|pedir prestado = borrow.
Can you ___ me your pen? (prestarme)|lend/loan|borrow,borrowing,give of|lend = give something for a while.|prestar = lend.
I ___ my bike to my brother last week.|lent/loaned|borrowed,lended,borrow|lend → lent (past).|le presté = I lent.
She ___ a book from the library.|borrowed|lent,lended,loaned|borrow from a place or person.|sacó prestado = borrowed.
Don't forget to ___ your umbrella when you go out. (llevar)|take/~bring|carry of,brought|take = go there with it.|llevar = take.
Can you ___ some chips to the party at my house? (traer)|bring|take,carry,brought|bring = come here with it.|traer = bring.
I'll ___ you to the airport tomorrow.|take|bring,carry,drive of|take someone somewhere (there).|llevarte al aeropuerto = take you to the airport.
___ me a glass of water, please. (tráeme)|Bring|Take,Carry,Borrow|bring = to where I am.|tráeme = bring me.
Could you ___ me 5,000 pesos until Friday?|lend/loan|borrow,borrow to,lending|lend someone money.|prestarme plata = lend me money.
Can I ___ your phone for a second?|borrow/use|lend,loan,lending|borrow (or just "use" for a quick moment).|¿me prestas tu celular? = can I borrow your phone?
I always ___ my laptop to work.|take/~bring|carry of,brought,borrow|take = go there with it.|llevo mi computador al trabajo = I take my laptop to work.
He ___ his girlfriend to the party last night.|brought/took|borrowed,lent,carried of|bring (to where the speaker was) or take (from the speaker's place).|llevó / trajo a su polola = brought / took his girlfriend.
`},
 {n:4, t:"Remember or remind?", sub:"I remember your name · Remind me to call her", why:"remember = keep something in your own memory (I remember your name, remember to call) · remind = make SOMEONE ELSE remember (remind me to call, you remind me of my sister).", es:"remember = recordar tú mismo · remind = hacer que OTRA persona recuerde (recuérdame = remind me). remind someone of = recordarle a alguien (parecerse).", q:`
I can't ___ his name.|remember|remind,remind me,memory|remember = in your own memory.|no me acuerdo de su nombre = I can't remember his name.
Can you ___ me to call my mom? (recuérdame)|remind|remember,remember to,reminds|remind someone to do something.|recuérdame = remind me.
You ___ me of my sister. (te pareces a)|remind|remember,remembers,are remembering|remind someone of someone.|me recuerdas a mi hermana = you remind me of my sister.
Did you ___ to lock the door?|remember|remind,reminded,remind you|remember to do something.|¿te acordaste de cerrar? = did you remember to lock?
This song ___ me of summer.|reminds|remembers,remember,reminding|something reminds you of something.|esta canción me recuerda el verano = reminds me of summer.
I ___ that day very well.|remember|remind,reminded of,am reminding|remember something from the past.|recuerdo ese día = I remember that day.
Please ___ him about the meeting.|remind|remember,remember to,recall him|remind someone about something.|recuérdale la reunión = remind him about the meeting.
___ to bring your passport!|Remember|Remind,Remind you,Reminding|Remember to + verb.|Acuérdate de traer = Remember to bring.
I set an alarm to ___ me.|remind|remember,remember to,reminding|remind = make someone remember.|para que me recuerde = to remind me.
Do you ___ me? We met in Valparaíso.|remember|remind,remind of,reminds|remember someone.|¿te acuerdas de mí? = do you remember me?
`},
 {n:5, t:"Look, see, watch · hear, listen", sub:"look at, see, watch TV · hear a noise, listen to music", why:"see = your eyes just notice it · look (at) = you turn your eyes on purpose · watch = look at something that moves or changes for a while (TV, a movie, a game) · hear = your ears just notice it · listen (to) = you pay attention on purpose.", es:"see = ver (sin intención) · look at = mirar (a propósito) · watch = ver algo en movimiento (TV, película) · hear = oír · listen to = escuchar (a propósito).", q:`
Did you ___ the game last night? (en la tele)|watch/see|look,look at,hear|watch a game / TV / a movie.|ver un partido = watch a game.
___ at this photo!|Look|See,Watch,Listen|look at = turn your eyes on purpose.|mira esta foto = look at this photo.
I can't ___ anything. It's too dark.|see|look,watch,look at|see = your eyes notice.|no veo nada = I can't see anything.
Did you ___ that noise?|hear|listen,listen to,hearing|hear = your ears notice.|¿escuchaste ese ruido? = did you hear that noise?
I love ___ to podcasts.|listening|hearing,hear,listen|listen to = pay attention on purpose.|escuchar podcasts = listen to podcasts.
We ___ a movie on Netflix last night.|watched/saw|looked,looked at,heard|watch a movie (see a movie is fine too).|vimos una película = watched a movie.
___ to me, please. This is important.|Listen|Hear,Look,Watch|listen to = pay attention.|escúchame = listen to me.
I ___ Daniela at the supermarket yesterday.|saw|watched,looked,looked at|see someone (by chance).|vi a Daniela = I saw Daniela.
Can you ___ me? Is my microphone on?|hear|listen,listen to,listen me|hear = your ears notice (Zoom!).|¿me escuchas? = can you hear me?
She ___ out of the window for a long time.|looked|saw,watched of,listened|look out of the window.|miró por la ventana = looked out of the window.
I ___ the news every morning.|watch/listen to/read|look,look at,hear of|watch the news (TV), listen to it (radio).|veo las noticias = I watch the news.
I ___ what you mean.|see|look,watch,look at|I see = I understand.|entiendo = I see.
`},
 {n:6, t:"Win, earn · lose, miss", sub:"win a game, earn money · lose your keys, miss the bus", why:"win = a game, prize or competition · earn = get money for work (make money too) · lose = not find something, or not win · miss = not catch (a bus), not go (a class), or feel sad someone isn't here (I miss you).", es:"ganar → win (un juego) o earn (plata por trabajo) · perder → lose (llaves, un partido) o miss (el bus, una clase) · extrañar = miss.", q:`
Chile ___ the game 2–0!|won|earned,gained,winned|win a game.|ganó el partido = won the game.
How much do you ___ a month? (por trabajo)|earn/make|win,gain,winning|earn / make money from work.|¿cuánto ganas? = how much do you earn?
I ___ my keys again!|lost|missed,forgot of,loosed|lose something = can't find it.|perdí las llaves = I lost my keys.
Hurry or we'll ___ the bus!|miss|lose,lost,loose|miss the bus = not catch it.|perder el bus = miss the bus.
I ___ you so much! (extraño)|miss|lose,lost,am missing of|miss someone = feel sad they're not here.|te extraño = I miss you.
She ___ the lottery!|won|earned,gained,winned|win a prize / the lottery.|ganó la lotería = won the lottery.
Sorry, I ___ the class yesterday. I was sick.|missed|lost,losed,failed of|miss a class = not go.|me perdí la clase = I missed the class.
Our team ___ the final. We were so sad.|lost|missed,lose,losed|lose a game = not win.|perdimos la final = we lost the final.
He ___ a lot of money as a lawyer.|earns/makes|wins,gains of,earn|earn / make money from work.|gana mucha plata = earns a lot of money.
Don't ___ this opportunity!|miss|lose of,lost,loose|miss an opportunity / a chance.|no te pierdas esta oportunidad = don't miss this opportunity.
I ___ weight on vacation.|lost|missed,losed,lose of|lose weight.|bajé de peso = I lost weight.
Who ___ the race?|won|earned,gained,winned|win a race.|¿quién ganó la carrera? = who won the race?
`},
 {n:7, t:"Real life mix", sub:"all the pairs together", why:"make (create) / do (tasks) · tell (person) / say (words) / speak (language) / talk (conversation) · borrow (get) / lend (give) · bring (here) / take (there) · remember / remind · see / look / watch · hear / listen · win / earn · lose / miss.", es:"Todas las parejas juntas: make/do, say/tell, borrow/lend, bring/take, remember/remind, see/look/watch, hear/listen, win/earn, lose/miss.", q:`
I ___ a mistake in the email. Sorry!|made|did,done,maked|make a mistake.|me equivoqué = I made a mistake.
Can you ___ me how to get there?|tell|say,speak,talk|tell + person.|¿me dices cómo llegar? = can you tell me how to get there?
Can I ___ your charger? Mine is dead.|borrow|lend,loan,lending|borrow = get it for a while.|¿me prestas tu cargador? = can I borrow your charger?
That smell ___ me of my grandma's house.|reminds|remembers,remember,reminding|remind someone of something.|me recuerda = reminds me of.
We're going to ___ a series tonight.|watch|look,see of,look at|watch a series.|ver una serie = watch a series.
I ___ the 8:15 train, so I was late.|missed|lost,losed,loosed|miss a train.|perdí el tren = I missed the train.
Can you ___ me? The connection is bad.|hear|listen,listen to,listen me|hear = your ears notice.|¿me escuchas? = can you hear me?
Who's going to ___ the shopping today?|do|make,doing,makes|do the shopping.|hacer las compras = do the shopping.
She ___ that she would come later.|said|told,talked,spoke|say + that (no person).|dijo que vendría = she said that she would come.
Don't forget to ___ your ID to the exam. (llevar)|take/bring|borrow,lend,carry of|take (there) / bring (to the place you'll be).|lleva tu carnet = take your ID.
I ___ every word you said.|remember|remind,remind of,am reminding|remember something.|recuerdo cada palabra = I remember every word.
We ___ about everything: work, family, food…|talked|said,told,spoke of|talk about.|hablamos de todo = we talked about everything.
`},
 {n:8, adv:true, t:"Advanced: the tricky extras", sub:"rob/steal · raise/rise · lie/lay · actually · assist/attend · sensible/sensitive", why:"B2 false friends and look-alikes: rob a person or a place / steal a thing · rise (no object: prices rise) / raise (an object: raise your hand) · lie down / lay something down · actually = in fact (not 'actualmente' = currently) · attend = go to (asistir) / assist = help · sensitive = sensible (Spanish) / sensible = sensato.", es:"rob (persona/lugar) / steal (cosa) · rise (sube solo) / raise (subes algo) · actually = en realidad (actualmente = currently) · attend = asistir / assist = ayudar · sensitive = sensible / sensible = sensato.", q:`
Someone ___ my phone on the bus.|stole|robbed,stealed,stolen|steal a thing.|me robaron el celular = someone stole my phone.
They ___ a bank in the city center.|robbed|stole,stealed,steal|rob a place or a person.|asaltaron un banco = robbed a bank.
Prices ___ every year. (suben)|rise/go up|raise,raises,arise|rise = go up by itself (no object).|los precios suben = prices rise.
If you have a question, ___ your hand.|raise|rise,arise,rose|raise something (object).|levanta la mano = raise your hand.
I'm tired. I'm going to ___ down for a bit. (acostarme)|lie|lay,laid,lying|lie down (no object).|acostarme = lie down.
I ___ in Santiago now. (actualmente)|currently live/live|actually live,actual live,actually lives|actualmente = currently. actually = en realidad.|actualmente = currently (no "actually").
I thought he was Spanish, but ___ he's Argentinian. (en realidad)|actually|currently,actual,at the moment|actually = in fact.|en realidad = actually.
How many people ___ the conference? (asistieron)|attended|assisted,assisted to,attended to|attend = go to an event.|asistir = attend (assist = ayudar).
She cries at every movie. She's very ___. (sensible, en español)|sensitive|sensible,sensibly,sensitivity|sensitive = sensible (español).|sensible = sensitive.
Saving money for emergencies is a very ___ idea. (sensata)|sensible|sensitive,sensitively,sense|sensible = sensato.|sensato = sensible.
I ___ with you. (estoy de acuerdo)|agree|am agree,am agreed,agree to|agree is a verb: I agree — never "I am agree".|estoy de acuerdo = I agree (nunca "I am agree").
He ___ me to help with the move. (pidió)|asked|asked for,questioned,demanded|ask someone to do something.|me pidió que = he asked me to.
`}
];
CW_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cw"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const CW_TEST=`
I have to ___ my homework tonight.|do|Tasks → do.
She ___ a big mistake.|made|make a mistake.
He ___ me a funny story.|told|tell a story.
What did she ___?|say|say + words.
Do you ___ Portuguese?|speak|speak + a language.
Can I ___ your umbrella?|borrow|borrow = get it for a while.
Can you ___ me your umbrella?|lend|lend = give it for a while.
___ me a coffee when you come back. (tráeme)|Bring|bring = here.
Can you ___ me to send the email?|remind|remind someone to do something.
I don't ___ where I parked.|remember|remember = in your own memory.
We ___ a movie last night.|watched|watch a movie.
___ at that dog! It's so cute.|Look|look at = on purpose.
I love ___ to music while I cook.|listening|listen to.
Can you ___ me? My mic isn't working well.|hear|hear = your ears notice.
Colo-Colo ___ the game.|won|win a game.
How much does a teacher ___ in Chile?|earn|earn money from work.
I ___ my wallet!|lost|lose something.
I ___ my family so much.|miss|miss = extrañar.
Someone ___ my bike.|stole|steal a thing.
I ___ the meeting yesterday. (asistí)|attended|attend = go to an event.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cwt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
