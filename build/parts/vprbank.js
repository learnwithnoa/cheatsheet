/* More word pairs (was the "pairs" word pack). The pairs already in Confused words (make/do, say/tell, borrow/lend,
   remember/remind, lose/miss, hear/listen) stay there; this module takes the other ones. Format and ~ as in vexbank.js. */
const VPR_STAGES=[
 {n:1, t:"fun or funny? bored or boring?", sub:"fun / funny · -ed (how you feel) / -ing (the thing)", why:"fun = a good time · funny = it makes you laugh. -ed adjectives = how a person feels (bored, interested, tired, excited) · -ing adjectives = the thing that causes it (boring, interesting, tiring, exciting).", es:"fun = divertido (lo pasé bien) · funny = gracioso (da risa). -ed = cómo te sientes (bored = aburrido tú) · -ing = la cosa (boring = aburrida la película).", q:`
The party was so much ___! I danced all night. (diversión)|fun|funny,funnily,fan|fun = a good time.|lo pasamos bien = it was fun.
Why are you laughing? What's so ___? (gracioso)|funny|fun,funnily,fan|funny = it makes you laugh.|gracioso = funny.
This movie is so ___. I'm falling asleep. (aburrida — la película)|boring|bored,bore,boredom|-ing = the thing: a boring movie.|la película es aburrida = it's boring.
I'm ___. Let's do something! (aburrido — cómo me siento)|bored|boring,bore,boredom|-ed = how you feel: I'm bored.|estoy aburrido = I'm bored.
I'm very ___ in history. (interesado)|interested|interesting,interest,interests|interested in = how you feel.|me interesa = I'm interested in.
That was a really ___ book. (interesante)|interesting|interested,interest,interests|-ing = the thing: an interesting book.|interesante = interesting.
I worked twelve hours. I'm so ___. (cansado)|tired/exhausted|tiring,tire,tiredness|tired = how you feel.|cansado = tired.
Moving house is really ___. (agotador)|tiring/exhausting|tired,tire,exhausted|-ing = the thing that makes you feel it.|agotador = tiring.
We're so ___ about our trip to Japan! (emocionados)|excited|exciting,excite,excitement|excited = how you feel.|emocionados = excited.
The game was really ___. Chile won in the last minute! (emocionante)|exciting|excited,excite,exiting|exciting = the thing.|emocionante = exciting.
`},
 {n:2, t:"Wait, hope or expect? Finish or end?", sub:"esperar = wait / hope / expect · terminar = finish / end", why:"esperar: wait (for) = time passes until something happens · hope = you want something good to happen · expect = you think it will happen. terminar: finish = complete something you're doing · end = the last part, or when something stops.", es:"esperar: wait = esperar (tiempo) · hope = ojalá, desear · expect = creer que pasará. terminar: finish = completar · end = el final, cuando algo acaba.", q:`
Can you ___ for me? I'll be ready in five minutes. (esperar — tiempo)|wait|hope,expect,attend|wait for someone = time passes.|esperar a alguien = wait for.
I ___ you feel better soon. (ojalá, deseo que)|hope|wait,expect,wish|hope = want something good to happen.|espero que te mejores = I hope you feel better.
We ___ about 50 people at the party. (calculamos que vendrán)|expect/are expecting|wait,hope,attend|expect = think it will happen.|esperar (calcular) = expect.
I ___ to see you again soon! (ojalá)|hope/~expect|wait,attend,waiting|hope to + verb.|espero verte = I hope to see you.
I'm ___ the bus. It's late again. (esperando)|waiting for|waiting,hoping,attending|wait for something.|esperar el bus = wait for the bus.
I need to ___ my homework before dinner. (terminar)|finish/do/complete|end,final,ending|finish = complete something you're doing.|terminar la tarea = finish my homework.
The movie ___ at 11 p.m. (termina)|ends/finishes|finishs,ended up,terminates|end / finish = stop.|la película termina = the movie ends.
I cried at the ___ of the movie. (final)|end/~ending|finish,final,finals|the end of a movie, a year, a street.|el final = the end.
Let's ___ the meeting. Everyone's here. (empezar)|start/begin|init,comence,empiece|start / begin.|empezar = start.
Have you ___ the report yet? (terminado)|finished/done/completed|ended,end,finish|finish a task.|¿terminaste? = have you finished?
`},
 {n:3, t:"Grow, increase, raise, rise · bet or gamble", sub:"my daughter grows · prices increase · they raise prices · the sun rises · I bet…", why:"grow = get bigger (people, plants, sales) · grow up = spend your childhood · increase / rise / go up = numbers go up by themselves · raise = someone makes something go up (raise prices, raise your hand), and raise children (criar) · bet = risk money on a result, and I bet… = I'm sure · gamble = play for money (casinos).", es:"grow = crecer · grow up = criarse · increase / rise = subir solo · raise = subir algo, criar · bet = apostar, \"I bet\" = seguro que · gamble = apostar en juegos de azar.", q:`
My daughter is ___ so fast! (creciendo)|growing|increasing,raising,rising|grow = get bigger (people, plants).|crecer = grow.
I ___ up in Valparaíso. (crecí)|grew|growed,raised,rose|grow up (past: grew up).|me crié = I grew up.
Prices ___ by 10% last year. (subieron)|increased/rose/went up/~grew|raised,growed,increasing|increase / rise / go up = go up by themselves.|subieron los precios = prices increased.
The company ___ salaries by 5%. (subió)|raised/increased|rose,grew,risen|raise something (someone makes it go up).|subir los sueldos = raise salaries.
My grandparents ___ me. (me criaron)|raised/brought up|grew,rised,rose|raise / bring up children.|criar = raise.
Our sales ___ a lot this year. (aumentaron)|increased/grew/went up/rose|raised,growed,increase|sales increase / grow.|aumentar = increase.
I ___ you can't eat ten tacos! (te apuesto)|bet|gamble,bets,betting|bet = risk something on what will happen.|te apuesto = I bet.
He lost all his money because he loved to ___. (apostar en casinos)|gamble/~bet|gambling,gambles,gambled|gamble = play games for money.|apostar en juegos de azar = gamble.
"Will it rain tomorrow?" "I ___ it will. Look at those clouds." (seguro que)|bet|gamble,bets,betting|I bet = I'm sure.|seguro que = I bet.
The sun ___ at 7 a.m. (sale)|rises/comes up|raises,grows,rise|rise = go up by itself.|el sol sale = the sun rises.
`},
 {n:4, t:"Real life mix", sub:"all the pairs together", why:"All the word pairs together: fun/funny, -ed/-ing, wait/hope/expect, finish/end, grow/increase/raise/rise, bet/gamble.", es:"Todas las parejas juntas.", q:`
That comedian is so ___! (gracioso)|funny|fun,funnily,fan|funny = makes you laugh.|gracioso = funny.
I was so ___ during the meeting. It lasted three hours! (aburrido — yo)|bored|boring,bore,boredom|-ed = how you feel.|estaba aburrido = I was bored.
Please ___ a minute. I'm almost ready. (espera)|wait|hope,expect,waiting|wait = time passes until something happens.|espera un minuto = wait a minute.
I ___ it doesn't rain on Saturday. (ojalá)|hope|wait,waiting,wish|hope = want something good.|ojalá no llueva = I hope it doesn't rain.
What time does the concert ___? (termina)|end/finish|ends,final,finishes|does + base form: does it end?|¿a qué hora termina? = what time does it end?
The number of students ___ every year. (crece)|grows/increases/rises/goes up|raises,grow,growing|numbers grow / increase.|crece = grows.
Can you ___ the volume? I can't hear. (subir)|turn up/raise/increase|rise,grow,increase of|raise / turn up the volume.|subir el volumen = turn up the volume.
We had so much ___ at the beach. (diversión)|fun|funny,funnily,fan|have fun.|lo pasamos bien = we had fun.
That's ___! Tell me more. (interesante)|interesting|interested,interest,interests|-ing = the thing.|interesante = interesting.
I ___ he forgot again. (apuesto a que)|bet|gamble,bets,betting|I bet = I'm sure.|apuesto a que = I bet.
`},
 {n:5, adv:true, t:"Advanced: false friends", sub:"affect / effect · folder / carpet · library / bookstore · exit / success · degree / career", why:"Look-alikes and false friends: affect (verb) / effect (noun) · folder = carpeta, carpet = alfombra · library = biblioteca, bookstore = librería · exit = salida, success = éxito · degree = título, carrera universitaria (career = vida profesional) · discuss (no \"about\").", es:"affect (verbo) / effect (sustantivo) · folder = carpeta · carpet = alfombra · library = biblioteca · bookstore = librería · exit = salida · success = éxito · degree = título · discuss sin \"about\".", q:`
The weather can ___ your mood. (afectar — verbo)|affect/change|effect,affection,effects|affect = the verb; effect = the noun.|afectar = affect.
The medicine had a strong ___ on me. (efecto)|effect|affect,affection,efect|effect = the noun.|efecto = effect.
I keep my documents in a blue ___. (carpeta)|folder/file/binder|carpet,carpeta,folded|folder = carpeta (carpet = alfombra).|carpeta = folder.
There's a beautiful ___ on the living room floor. (alfombra)|carpet/rug|folder,alfombra,carpeta|carpet = alfombra.|alfombra = carpet.
I borrowed this book from the ___. (biblioteca)|library|bookstore,librery,bookshop|library = biblioteca (you borrow books).|biblioteca = library.
I bought this book at a ___. (librería)|bookstore/bookshop|library,librery,librarian|bookstore = librería (you buy books).|librería = bookstore.
The ___ is on the left. (salida)|exit/way out|success,exito,out|exit = salida; success = éxito.|salida = exit.
The launch was a huge ___. (éxito)|success/hit|exit,exito,succeed|success = éxito.|éxito = success.
He has a ___ in economics from the University of Chile. (título)|degree|career,title,race|degree = título universitario (career = vida profesional).|título = degree.
We need to ___ the budget in the meeting. (conversar, analizar)|discuss/talk about/go over/review|discuss about,discute,talk|discuss something (no "about").|conversar el presupuesto = discuss the budget.
`}
];
const VPR_TEST=VP_MK("vpr",VPR_STAGES,`
We had a lot of ___ at the party. (diversión)|fun|fun = a good time.
He tells really ___ jokes. (graciosos)|funny|funny = makes you laugh.
This class is so ___. (aburrida)|boring|-ing = the thing.
I'm ___. There's nothing to do. (aburrido — yo)|bored|-ed = how you feel.
Are you ___ in art? (interesado)|interested|interested in.
We're ___ about the concert! (emocionados)|excited|excited = how you feel.
Please ___ here. I'll be back in a minute. (espera)|wait|wait = time passes.
I ___ you have a great trip! (ojalá)|hope|hope = want something good.
I didn't ___ so many people to come. (no esperaba)|expect|expect = think it will happen.
I have to ___ this report today. (terminar)|finish/complete/do|finish a task.
The kids are ___ so fast! (creciendo)|growing|grow.
Prices always ___ in December. (suben)|rise/increase/go up|prices rise.
If you know the answer, ___ your hand. (levanta)|raise|raise something.
I ___ she'll say yes. (apuesto a que)|bet|I bet = I'm sure.
I borrowed a book from the ___. (biblioteca)|library|library = biblioteca.
`);
