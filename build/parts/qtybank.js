/* ---------- Quantity question bank: some/any, much/many, a few/a little (A1–B1) · Noa, Dec 20 2026 (CEFR review: core A1–A2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const QTY_STAGES=[
 {n:1, t:"Can you count it?", sub:"an apple, two apples · water, money, advice", why:"Countable nouns have a plural (a chair, two chairs). Uncountable nouns don't: water, money, time, advice, information, furniture, news, homework, luggage. No a/an and no -s with them: some advice (not an advice, not advices).", es:"Contables: tienen plural (a chair, two chairs). Incontables: no tienen plural: water, money, advice, information, furniture, news, homework, luggage. Sin a/an y sin -s: some advice (no “an advice”, no “advices”).", q:`
Can I give you some ___? (consejo)|advice|advices,an advice,advises|advice is uncountable (no -s, no an).|Un consejo = some advice / a piece of advice.
We need more ___ for the new apartment. (muebles)|furniture|furnitures,a furniture,furnitur|furniture is uncountable.|Muebles = furniture (sin -s).
I have a lot of ___ today. (tareas del colegio)|homework|homeworks,a homework,home works|homework is uncountable.|Tareas = homework (sin -s).
Do you have any ___ about the course? (información)|information|informations,an information,informes|information is uncountable.|Información = information (sin -s).
I bought three ___ at the market. (manzanas)|apples|apple,an apples,apple's|apple is countable → apples.|Manzanas = apples.
The ___ is good today: we won! (noticias)|news|new,a news,newses|news is uncountable and takes is.|Las noticias = the news (singular).
How much ___ do you have? (equipaje)|luggage/baggage|luggages,a luggage,baggages|luggage is uncountable.|Equipaje = luggage.
I don't have ___ time right now.|much/~any|many,a,few|time (uncountable) → much.|No tengo mucho tiempo = much time.
She has two ___. (hijos)|children/kids|childs,child,childrens|child → children (irregular plural).|Hijos = children.
There's ___ water in the fridge.|some|a,an,many|water (uncountable) → some.|Hay agua = some water.
`},
 {n:2, t:"some or any?", sub:"I have some · Do you have any? · I don't have any", why:"some in positive sentences (I have some ideas) and in offers and requests (Would you like some tea? Can I have some water?). any in negatives (I don't have any money) and most questions (Do you have any questions?).", es:"some en positivo (I have some ideas) y al ofrecer o pedir (Would you like some tea?). any en negativo (I don't have any money) y en preguntas (Do you have any questions?).", q:`
I have ___ good news!|some|any,a,many|Positive → some.|Tengo buenas noticias = I have some good news.
Do you have ___ questions?|any/~some|a,many of,much|Question → any.|¿Tienen preguntas? = any questions?
I don't have ___ money with me.|any|some,no,a|Negative → any.|No tengo plata = I don't have any money.
Would you like ___ coffee?|some|any,a,many|Offer → some.|¿Quieres café? = some coffee?
There aren't ___ chairs in the room.|any|some,no,a|Negative → any.|No hay sillas = There aren't any chairs.
Can I have ___ water, please?|some|any,a,many|Request → some.|¿Me das agua? = some water?
We need ___ eggs for the cake.|some|any,a,much|Positive → some.|Necesitamos huevos = some eggs.
Is there ___ milk left?|any/~some|a,many,few|Question → any.|¿Queda leche? = any milk?
She didn't buy ___ bread.|any|some,a,no|Negative → any.|No compró pan = any bread.
I made ___ new friends at the club.|some|any,a,much|Positive → some.|Hice amigos nuevos = some new friends.
`},
 {n:3, t:"much, many, a lot of", sub:"many people · much time · a lot of everything", why:"many + plural countable (many people). much + uncountable (much time), mostly in negatives and questions. a lot of (lots of) works with both, especially in positive sentences: a lot of people, a lot of money.", es:"many + contable plural (many people). much + incontable (much time), sobre todo en negativo y preguntas. a lot of sirve para los dos, sobre todo en positivo.", q:`
There were ___ people at the party. (positive)|a lot of/lots of/~many|much,a lot,many of|Positive → a lot of.|Había mucha gente = a lot of people.
I don't have ___ time.|much/a lot of|many,a lot,lot of|time (uncountable), negative → much.|No tengo mucho tiempo = much time.
Are there ___ students in your class?|many/a lot of|much,a lot,lots|students (countable) → many.|¿Hay muchos estudiantes? = many students?
She drinks ___ coffee. (positive)|a lot of/lots of|many,much of,a lot|Positive → a lot of.|Toma mucho café = a lot of coffee.
We didn't see ___ animals at the zoo.|many/a lot of|much,a lot,lot of|animals (countable) → many.|No vimos muchos animales = many animals.
Is there ___ traffic today?|much/a lot of|many,a lot,lots|traffic (uncountable) → much.|¿Hay mucho tráfico? = much traffic?
I have ___ friends in Valparaíso.|a lot of/lots of/many|much,a lot,many of|friends → a lot of / many.|Tengo muchos amigos = a lot of friends.
He doesn't earn ___ money.|much/a lot of|many,a lot,lot of|money (uncountable) → much.|No gana mucha plata = much money.
There aren't ___ good restaurants near here.|many/a lot of|much,a lot,lots|restaurants → many.|No hay muchos = many.
Thanks ___! (muchas gracias)|a lot/very much/so much|lot,a lot of,many|Thanks a lot / Thank you very much.|Muchas gracias = thanks a lot.
`},
 {n:4, t:"How much? How many?", sub:"How many people? · How much money? · How much is it?", why:"How many + plural countable (How many people?). How much + uncountable (How much water?). How much is it? / How much does it cost? = the price.", es:"How many + contable plural (¿cuántas personas?). How much + incontable (¿cuánta agua?). How much is it? = ¿cuánto cuesta?", q:`
How ___ brothers and sisters do you have?|many|much,lot,more|brothers (countable) → many.|¿Cuántos hermanos? = How many…?
How ___ sugar do you want in your coffee?|much|many,lot,lots|sugar (uncountable) → much.|¿Cuánta azúcar? = How much sugar?
How ___ is this shirt?|much|many,cost,price|Price → How much is it?|¿Cuánto cuesta? = How much is it?
How ___ hours do you work a day?|many|much,long,lot|hours → many.|¿Cuántas horas? = How many hours?
How ___ time do we have?|much|many,long of,lot|time → much.|¿Cuánto tiempo? = How much time?
How ___ people came to the class?|many|much,lot,more of|people (plural) → many.|¿Cuánta gente? = How many people?
How much ___ the tickets cost?|do|does,are,is|tickets (plural) → do.|¿Cuánto cuestan? = How much do they cost?
How ___ money did you spend?|much|many,lot,lots|money → much.|¿Cuánta plata? = How much money?
How ___ languages do you speak?|many|much,lot,more|languages → many.|¿Cuántos idiomas? = How many languages?
How ___ luggage can I take on the plane?|much|many,lot,lots|luggage (uncountable) → much.|¿Cuánto equipaje? = How much luggage?
`},
 {n:5, t:"a few, a little", sub:"a few friends · a little time", why:"a few + plural countable = some, a small number (a few friends). a little + uncountable = some, a small amount (a little time). Both sound positive: enough.", es:"a few + contable plural = algunos, unos pocos (a few friends). a little + incontable = un poco (a little time). Los dos suenan positivos.", q:`
I have ___ friends in Peru.|a few|a little,few of,a bit|friends (countable) → a few.|Unos pocos amigos = a few friends.
Can I have ___ milk in my tea?|a little/a bit of/some|a few,few,little of|milk (uncountable) → a little.|Un poco de leche = a little milk.
We stayed in Cusco for ___ days.|a few|a little,few of,a bit|days → a few.|Unos días = a few days.
I speak ___ French.|a little/a bit of|a few,few,little of|French (uncountable) → a little.|Hablo un poco de francés = a little French.
There are ___ cookies left. Do you want one?|a few|a little,a bit,little|cookies → a few.|Quedan unas galletas = a few cookies.
I need ___ help with this.|a little/a bit of/some|a few,few,a bit|help (uncountable) → a little.|Necesito un poco de ayuda = a little help.
She made ___ mistakes, but it was great.|a few|a little,a bit,little|mistakes → a few.|Unos errores = a few mistakes.
Add ___ salt.|a little/a bit of/some|a few,few,a couple|salt → a little.|Un poco de sal = a little salt.
I'll be ready in ___ minutes.|a few|a little,a bit,few of|minutes → a few.|En unos minutos = in a few minutes.
We have ___ time before the class starts.|a little/a bit of/some|a few,few,a couple|time → a little.|Tenemos un poco de tiempo = a little time.
`},
 {n:6, t:"too much, too many, enough", sub:"too much sugar · too many people · enough chairs · old enough", why:"too much + uncountable / too many + countable = more than you want (too much sugar, too many people). enough + noun = the right amount (enough chairs). adjective + enough (old enough). not enough = less than you need.", es:"too much + incontable / too many + contable = demasiado (too much sugar, too many people). enough + sustantivo = suficiente (enough chairs). adjetivo + enough (old enough).", q:`
There were ___ people. We couldn't move!|too many|too much,too,enough|people → too many.|Demasiada gente = too many people.
This coffee has ___ sugar.|too much|too many,too,enough of|sugar → too much.|Demasiada azúcar = too much sugar.
We don't have ___ chairs for everyone.|enough|too,many enough,too much|enough + noun.|No hay suficientes sillas = enough chairs.
He isn't old ___ to drive.|enough|too,enough old,much|adjective + enough.|No tiene edad suficiente = old enough.
I spend ___ time on my phone.|too much|too many,too,enough of|time → too much.|Demasiado tiempo = too much time.
You've made ___ mistakes. Check it again.|too many|too much,too,enough of|mistakes → too many.|Demasiados errores = too many mistakes.
Is there ___ food for everyone?|enough|too,enough of,many|enough + noun.|¿Alcanza la comida? = enough food?
It's ___ hot to go running.|too|too much,too many,enough|too + adjective.|Hace demasiado calor = too hot.
Do you have ___ money for the ticket?|enough|too,enough of,much enough|enough + noun.|¿Tienes suficiente plata? = enough money?
There are ___ cars in Santiago.|too many|too much,too,enough of|cars → too many.|Demasiados autos = too many cars.
`},
 {n:7, t:"Real life mix", sub:"shopping, cooking, at work", why:"some (positive, offers) / any (negative, questions) · many + plural / much + uncountable / a lot of (both) · a few + plural / a little + uncountable · too much / too many / enough.", es:"some / any · many / much / a lot of · a few / a little · too much / too many / enough.", q:`
Do we need ___ eggs?|any/~some|a,much,a little|Question → any.|¿Necesitamos huevos? = any eggs?
I don't have ___ experience with Excel.|much/a lot of/any|many,a few,a lot|experience (uncountable) → much.|No tengo mucha experiencia = much experience.
How ___ do you charge per class?|much|many,cost,lot|Price → How much?|¿Cuánto cobras? = How much?
There's ___ cheese left. Just a small piece.|a little/a bit of/some|a few,few,many|cheese → a little.|Queda un poco de queso = a little cheese.
I had ___ emails to answer this morning. Like 80!|a lot of/lots of/so many/too many|much,a little,a lot|emails → a lot of.|Muchos correos = a lot of emails.
Can you give me ___ information about the course?|some/more/~any|any of,an,a few|Request → some.|¿Me das información? = some information?
We have ___ minutes before the meeting.|a few|a little,a bit,few of|minutes → a few.|Unos minutos = a few minutes.
I can't sleep. I drank ___ coffee.|too much|too many,too,enough|coffee → too much.|Tomé demasiado café = too much coffee.
How ___ students are in the group?|many|much,lot,more of|students → many.|¿Cuántos estudiantes? = How many students?
There isn't ___ space in my suitcase.|enough/much/any|too many,a few,many|space (uncountable) → enough / much.|No hay suficiente espacio = enough space.
`},
 {n:8, adv:true, t:"Advanced: few vs a few, plenty, none", sub:"a few vs few · plenty of · none · hardly any", why:"B1–B2: few / little (without a) = not enough, a negative idea (Few people came = almost nobody). a few / a little = some, positive. plenty of = more than enough. none (of) = not one, not any. hardly any = almost none.", es:"B1–B2: few / little (sin a) = poco, casi nada (idea negativa). a few / a little = algunos, positivo. plenty of = de sobra. none = ninguno. hardly any = casi nada.", q:`
Sadly, ___ people came to the event. It was almost empty.|few/very few|a few,a little,little|few (no a) = almost nobody.|Vino poca gente = few people.
Don't worry, we have ___ time. The train leaves at 9. (de sobra)|plenty of/lots of/a lot of|plenty,many,few|plenty of = more than enough.|Tiempo de sobra = plenty of time.
I invited ten friends, but ___ of them came.|none|no,any,nothing|none of = not one of them.|Ninguno vino = none of them came.
There's ___ milk left. We need to buy more. (casi nada)|hardly any|hardly some,any hardly,no any|hardly any = almost none.|Casi no queda leche = hardly any milk.
He has ___ patience with slow internet.|little/very little|a little,few,a few|little (no a) = not much (negative).|Tiene poca paciencia = little patience.
I have ___ good friends, and they're always there for me.|a few|few,a little,little|a few = some (positive).|Tengo algunos buenos amigos = a few.
___ of the students passed the exam. It was very hard.|Few/Very few/None/Hardly any|A little,Little,No|Few = almost no one.|Pocos aprobaron = Few of the students.
"How much money do you have?" "___. I spent it all."|None/Nothing/~Zero|No,Any,Not|None = not any.|Nada = None.
There are ___ of chairs. Sit wherever you want.|plenty/lots|plenty of,many,much|There are plenty (of chairs).|Hay sillas de sobra = plenty of chairs.
I have ___ idea what he's talking about. (ninguna)|no|none,any,not|no + noun = not any.|No tengo idea = I have no idea.
`}
];
QTY_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"qty"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const QTY_TEST=`
Can I give you some ___? (consejo)|advice|advice is uncountable.
I don't have ___ money.|any|Negative → any.
Would you like ___ tea?|some|Offer → some.
How ___ people were there?|many|people → many.
How ___ water do you drink a day?|much|water → much.
I have ___ friends in Lima.|a few|friends → a few.
Can I have ___ sugar?|a little/some|sugar → a little.
There are ___ cars here.|too many|cars → too many.
We don't have ___ chairs.|enough|enough + noun.
There were ___ people at the concert. (positive)|a lot of/lots of|Positive → a lot of.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"qtyt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
