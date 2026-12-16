/* ---------- Articles question bank (A2–B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   Where "no article" is the answer, the blank takes the whole phrase (e.g. dogs vs the dogs), so there's always something to pick.
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   5 core stages + the ⭐ Advanced one (idea from José Navarrete's classes; built Dec 7 2026) */
const ART_STAGES=[
 {n:1, t:"a or an: it's about the sound", sub:"an hour · a university · an MBA · a European", why:"an before a vowel SOUND (an apple, an hour: the h is silent), a before a consonant SOUND (a university, a European: they start with a “you” sound).", es:"an antes de un SONIDO de vocal (an apple, an hour: la h no suena), a antes de un SONIDO de consonante (a university, a European: empiezan con sonido “you”).", q:`
I need ___, it's raining. (umbrella)|an umbrella|a umbrella,umbrella,an umbrellas|umbrella starts with a vowel sound → an.|umbrella empieza con sonido de vocal → an.
She waited for ___. (hour)|an hour|a hour,hour,an hours|The h in hour is silent → an hour.|La h de hour no suena → an hour.
He studies at ___ in Chile. (university)|a university|an university,university,a universities|university starts with a “you” sound → a.|university empieza con sonido “you” → a.
It was ___! (amazing day)|an amazing day|a amazing day,amazing day,an amazing days|The word after an is amazing (vowel sound) → an.|La palabra después es amazing (vocal) → an.
I'm ___. (engineer)|an engineer|a engineer,engineer,an engineers|Jobs take a / an: I'm an engineer.|Las profesiones llevan a / an: I'm an engineer.
That's ___. (good idea)|a good idea|an good idea,good idea,a good ideas|The word after a is good (consonant) → a.|La palabra después es good (consonante) → a.
She has ___. (MBA)|an MBA|a MBA,MBA,an MBAs|MBA sounds like “em-bee-ay” → an.|MBA suena “em-bi-ei” → an.
We stayed in ___. (hotel)|a hotel|an hotel,hotel,a hotels|The h in hotel is pronounced → a.|La h de hotel suena → a.
I'd like ___, please. (orange juice)|an orange juice/~orange juice/~some orange juice|a orange juice,a orange juices,an orange juices|orange starts with a vowel sound → an.|orange empieza con vocal → an.
It's ___. (European problem)|a European problem|an European problem,European problem,a European problems|European starts with a “you” sound → a.|European empieza con sonido “you” → a.
He's ___. (honest man)|an honest man|a honest man,honest man,an honest men|The h in honest is silent → an.|La h de honest no suena → an.
Wait ___! (minute)|a minute|an minute,minute,a minutes|Wait a minute = espera un minuto.|Wait a minute = espera un minuto.
`},
 {n:2, t:"a / an or the", sub:"I have a dog. The dog is called Max.", why:"a / an = one of many, or the first time you mention it. the = we both know which one: the second time, the only one (the sun), or a specific one (the hotel you recommended).", es:"a / an = uno cualquiera, o la primera vez que lo mencionas. the = los dos sabemos cuál: la segunda vez, el único (the sun) o uno específico (the hotel you recommended).", q:`
I have ___ dog and two cats.|a|the,an,these|First time you mention it → a.|Primera vez que lo mencionas → a.
I have a dog and two cats. ___ dog is called Max.|The|A,An,These|Second time (we know which one) → the.|Segunda vez (ya sabemos cuál) → the.
Can you close ___ door, please? It's cold.|the|a,an,these|We both know which door (this room) → the.|Los dos sabemos qué puerta → the.
There's ___ new café near my house.|a|an,these,much|One new café (first mention) → a.|Un café nuevo (primera vez) → a.
___ sun is very strong today.|The|A,An,These|There's only one sun → the.|Hay un solo sol → the.
I watched ___ great movie last night.|a|an,these,much|One movie (first mention) → a.|Una película (primera vez) → a.
What's ___ name of your hotel?|the|a,an,these|A specific name → the.|Un nombre específico → the.
She's ___ best teacher in the school.|the|a,an,these|Superlative (the best) → the.|Superlativo (the best) → the.
We went to ___ restaurant you recommended.|the|a,an,these|A specific one (the one you recommended) → the.|Uno específico (el que recomendaste) → the.
Is there ___ bank near here?|a|an,these,much|Any bank (one of many) → a.|Cualquier banco → a.
___ president of Chile lives in Santiago.|The|A,An,These|There's only one → the.|Hay uno solo → the.
He works in ___ office in the city center.|an|a,these,much|office starts with a vowel sound → an.|office empieza con vocal → an.
`},
 {n:3, t:"Things in general: no article", sub:"I love dogs · Coffee is expensive · Music makes me happy", why:"To talk about things IN GENERAL, English uses no article: plural nouns (dogs, movies) and uncountable nouns (coffee, music, love). Spanish says “los perros”, “el café”: English doesn't.", es:"Para hablar de cosas EN GENERAL, el inglés no usa artículo: sustantivos en plural (dogs, movies) e incontables (coffee, music, love). El español dice “los perros”, “el café”: el inglés no.", q:`
I love ___. (dogs, in general)|dogs|the dogs,a dogs,dog|In general → no the: I love dogs.|En general → sin the: I love dogs.
___ is expensive in Santiago. (coffee, in general)|Coffee|The coffee,A coffee,Coffees|In general → no the.|En general → sin the.
___ is good for your health. (exercise, in general)|Exercise|The exercise,An exercise,Exercises|In general → no the.|En general → sin the.
I don't like ___. (horror movies, in general)|horror movies|the horror movies,a horror movies,horror movie|In general → no the.|En general → sin the.
___ are smart animals. (cats, in general)|Cats|The cats,A cats,Cat|In general → no the.|En general → sin the.
She speaks ___ very well. (English)|English|the English,an English,Englishes|Languages → no the.|Idiomas → sin the.
I usually have ___ at 8. (breakfast)|breakfast|the breakfast,a breakfast,breakfasts|Meals → no the: have breakfast.|Comidas → sin the: have breakfast.
___ makes people happy. (music, in general)|Music|The music,A music,Musics|In general → no the.|En general → sin the.
We go to work by ___. (bus)|bus|the bus,a bus,buses|by + transport → no article: by bus.|by + transporte → sin artículo: by bus.
I play ___ on Saturdays. (soccer)|soccer/football|the soccer,a soccer,soccers|Sports → no the.|Deportes → sin the.
___ is my favorite subject. (history)|History|The history,A history,Histories|School subjects → no the.|Ramos del colegio → sin the.
Kids need ___. (love)|love|the love,a love,loves|In general → no the.|En general → sin the.
`},
 {n:4, t:"Places: Chile, the US, at home, go to bed", sub:"in Chile · in the United States · at work · the Andes", why:"Most countries and cities: no the (Chile, Santiago). With the: countries with “States / Kingdom / Republic” or plurals (the US, the UK, the Netherlands), oceans, rivers and mountain ranges (the Pacific, the Andes). No the: at home, at work, go to bed.", es:"La mayoría de países y ciudades: sin the (Chile, Santiago). Con the: países con “States / Kingdom / Republic” o en plural (the US, the UK, the Netherlands), océanos, ríos y cordilleras (the Pacific, the Andes). Sin the: at home, at work, go to bed.", q:`
I live in ___. (Chile)|Chile|the Chile,a Chile,Chiles|Most countries → no the.|La mayoría de los países → sin the.
She moved to ___. (United States)|the United States/the US/the USA|United States,a United States,an United States|States → the United States.|States → the United States.
What time do you go to ___? (bed)|bed|the bed,a bed,beds|go to bed = irse a dormir (no the).|go to bed = irse a dormir (sin the).
I'm at ___ right now. (home)|home|the home,a home,homes|at home (no the).|at home (sin the).
He's at ___ until 6. (work)|work|the work,a work,works|at work (no the).|at work (sin the).
We climbed in ___ last year. (Andes)|the Andes|Andes,an Andes,a Andes|Mountain ranges → the.|Cordilleras → the.
Have you been to ___? (Lake Titicaca)|Lake Titicaca|the Lake Titicaca,a Lake Titicaca,Lakes Titicaca|Lake + name → no the.|Lake + nombre → sin the.
They swam in ___. (Pacific Ocean)|the Pacific Ocean/the Pacific|Pacific Ocean,a Pacific Ocean,an Pacific Ocean|Oceans → the.|Océanos → the.
I'm going to ___ tomorrow. (Mendoza)|Mendoza|the Mendoza,a Mendoza,Mendozas|Cities → no the.|Ciudades → sin the.
She studied at ___. (University of Chile)|the University of Chile|University of Chile,a University of Chile,an University of Chile|the University of + place → the.|the University of + lugar → the.
I'd love to visit ___. (Netherlands)|the Netherlands|Netherlands,a Netherlands,an Netherlands|Plural country names → the.|Nombres de países en plural → the.
He works at ___. (Google)|Google|the Google,a Google,Googles|Company names → no the.|Nombres de empresas → sin the.
`},
 {n:5, t:"Real life mix", sub:"at work, traveling, talking about people", why:"a / an = one of many or first mention · the = we know which one · no article = in general, names, most countries, at home / at work.", es:"a / an = uno cualquiera o primera vez · the = sabemos cuál · sin artículo = en general, nombres, la mayoría de países, at home / at work.", q:`
My brother is ___. (doctor)|a doctor|doctor,an doctor,doctors|Jobs → a / an: He's a doctor.|Profesiones → a / an: He's a doctor.
I play ___ in a band. (guitar)|the guitar/guitar|an guitar,a guitars,the guitars|Instruments → the guitar (US also: guitar).|Instrumentos → the guitar (en EE.UU. también guitar).
Can you pass me ___? (salt, on the table)|the salt|salt,a salt,salts|We both know which salt → the.|Los dos sabemos cuál → the.
I need ___ to fix this. (hour)|an hour|a hour,hour,the hours|The h is silent → an hour.|La h no suena → an hour.
___ is getting more expensive. (food, in general)|Food|The food,A food,Foods|In general → no the.|En general → sin the.
She lives in ___. (UK)|the UK|UK,a UK,an UK|the United Kingdom → the UK.|the United Kingdom → the UK.
We had ___ great time!|a|the,an,these|have a great time = pasarlo increíble.|have a great time = pasarlo increíble.
I'll see you at ___. (work)|work|the work,a work,works|at work (no the).|at work (sin the).
Is there ___ ATM near here?|an|a,these,much|ATM sounds like “ay-tee-em” → an.|ATM suena “ei-ti-em” → an.
This is ___ best pizza in town!|the|a,an,these|Superlative → the.|Superlativo → the.
My daughter wants to be ___. (artist)|an artist|a artist,artist,artists|Jobs → a / an. artist (vowel) → an.|Profesiones → a / an. artist (vocal) → an.
I love ___. (nature)|nature|the nature,a nature,natures|In general → no the (not “the nature”).|En general → sin the (no “the nature”).
`},
 {n:6, adv:true, t:"Advanced: what a…, the rich, a few vs few", sub:"What a day! · twice a week · the rich · a few friends", why:"B2: What a + noun! · a = per (twice a week, $20 an hour) · the + adjective = a group (the rich) · the only / the first · a few / a little = some (positive) · rivers → the · the + family name = the family.", es:"B2: What a + sustantivo! · a = por (twice a week, $20 an hour) · the + adjetivo = un grupo (the rich) · the only / the first · a few / a little = algunos (positivo) · ríos → the · the + apellido = la familia.", q:`
What ___ beautiful day!|a|the,an,these|What a + noun! = ¡Qué día más lindo!|What a + sustantivo! = ¡Qué día más lindo!
___ should pay more taxes. (rich people)|The rich|Rich,A rich,The riches|the + adjective = a group of people.|the + adjetivo = un grupo de personas.
He's ___ only person who knows.|the|a,an,these|the only = el único.|the only = el único.
I go to the gym twice ___ week.|a/~per|the,an,these|twice a week = dos veces por semana.|twice a week = dos veces por semana.
She earns $20 ___ hour.|an/~per|a,these,much|an hour = por hora (h silent → an).|an hour = por hora (la h no suena → an).
I have ___ few friends here, so I'm not lonely.|a|the,an,these|a few = some (positive). few = not many.|a few = algunos (positivo). few = pocos.
There's ___ little milk left, enough for a coffee.|a|the,an,these|a little = some (positive).|a little = un poco (positivo).
___ Amazon is the longest river in South America.|The|A,An,These|Rivers → the.|Ríos → the.
He was ___ first to arrive.|the|a,an,these|the first = el primero.|the first = el primero.
It's ___ honor to meet you.|an|a,these,much|The h in honor is silent → an.|La h de honor no suena → an.
They're ___ Smiths, our new neighbors.|the|a,an,these|the + family name (plural) = the family.|the + apellido (plural) = la familia.
How much is it ___ kilo?|a/~per|an,these,much|a = per: 2,000 pesos a kilo.|a = por: 2.000 pesos el kilo.
`}
];
ART_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"art"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const ART_TEST=`
I waited for ___. (hour)|an hour|The h is silent → an hour.
She studies at ___. (university)|a university|“you” sound → a.
I'd like ___. (apple)|an apple|Vowel sound → an.
He's ___. (architect)|an architect|Jobs → a / an.
I saw ___ dog in the park.|a|First mention → a.
I saw a dog in the park. ___ dog was huge.|The|Second time → the.
___ moon is beautiful tonight.|The|Only one → the.
It's ___ best day of my life!|the|Superlative → the.
I love ___. (cats, in general)|cats|In general → no the.
___ is good for you. (fruit, in general)|Fruit|In general → no the.
She speaks ___. (Portuguese)|Portuguese|Languages → no the.
I go to work by ___. (car)|car|by car (no article).
We had ___ at 1. (lunch)|lunch|Meals → no the.
He lives in ___. (Peru)|Peru|Most countries → no the.
They live in ___. (US)|the US|the United States → the US.
I'm at ___. (home)|home|at home (no the).
Let's go to ___. (bed)|bed|go to bed (no the).
We swam in ___. (Atlantic)|the Atlantic|Oceans → the.
Can you open ___? (window, in this room)|the window|We know which one → the.
I play ___. (piano)|the piano/piano|Instruments → the piano.
What ___ great idea!|a|What a + noun!
I go swimming three times ___ week.|a/~per|three times a week.
He's ___ only one here.|the|the only.
I love ___. (nature)|nature|In general → no the.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"artt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
