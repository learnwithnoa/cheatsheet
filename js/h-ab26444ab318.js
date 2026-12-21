
/* ---------- "📖 Learn it" lessons for the other grammar modules (Nov 2026). Same shape as lesson_pp.js. ---------- */
Object.assign(window.PS_LESSONS = window.PS_LESSONS || {}, {

prs: {
  name: { en: "Present simple", es: "Present simple" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The present simple is for things that are <b>generally true</b>: habits, routines, facts, likes and opinions. Not for what’s happening right now.",
           es: "El present simple es para lo que es <b>verdad en general</b>: hábitos, rutinas, hechos, gustos y opiniones. No para lo que está pasando justo ahora." } },
    { h: { en: "How to make it", es: "Cómo se forma" }, stage: 1,
      p: { en: "Use the base verb. With <b>he, she, it</b>, add <b>-s</b>.", es: "Se usa el verbo base. Con <b>he, she, it</b>, se agrega <b>-s</b>." },
      table: [
        ["+", "I / you / we / they <b>work</b>", "He / she / it <b>works</b>"],
        ["−", "I <b>don’t</b> work.", "She <b>doesn’t</b> work."],
        ["?", "<b>Do</b> you work? Yes, I do.", "<b>Does</b> he work? No, he doesn’t."]
      ],
      note: { en: "Spelling (Stage 3): add <b>-es</b> after s, sh, ch, x and o (watch<b>es</b>, go<b>es</b>). Consonant + y → <b>-ies</b> (stud<b>ies</b>). Have → <b>has</b>.",
              es: "Ortografía (etapa 3): agrega <b>-es</b> después de s, sh, ch, x y o (watch<b>es</b>, go<b>es</b>). Consonante + y → <b>-ies</b> (stud<b>ies</b>). Have → <b>has</b>." } },
    { h: { en: "1. Habits and routines", es: "1. Hábitos y rutinas" }, stage: 2,
      p: { en: "Often with <b>always, usually, often, sometimes, never</b>. They go before the main verb, but after <b>be</b>.",
           es: "Muchas veces con <b>always, usually, often, sometimes, never</b>. Van antes del verbo principal, pero después de <b>be</b>." },
      ex: [["I usually get up at seven.", "Normalmente me levanto a las siete."], ["She never drinks coffee.", "Ella nunca toma café."], ["He’s always late.", "Él siempre llega tarde."]] },
    { h: { en: "2. Facts", es: "2. Hechos" },
      ex: [["Water boils at 100 degrees.", "El agua hierve a 100 grados."], ["Chile has a very long coast.", "Chile tiene una costa muy larga."]] },
    { h: { en: "3. Likes, opinions and states", es: "3. Gustos, opiniones y estados" },
      p: { en: "Verbs like <b>like, love, want, know, understand, believe</b> almost always use the present simple.",
           es: "Verbos como <b>like, love, want, know, understand, believe</b> casi siempre van en present simple." },
      ex: [["I love this song.", "Me encanta esta canción."], ["Do you understand?", "¿Entiendes?"]] },
    { h: { en: "Negatives and questions", es: "Negativos y preguntas" }, stage: 4,
      p: { en: "Use <b>don’t / doesn’t</b> and <b>do / does</b> + the base verb. The -s goes on does, so the verb has no -s.",
           es: "Usa <b>don’t / doesn’t</b> y <b>do / does</b> + el verbo base. La -s va en does, así que el verbo va sin -s." },
      ex: [["She doesn’t like spicy food.", "A ella no le gusta la comida picante."], ["Where does he live?", "¿Dónde vive él?"]] },
    { h: { en: "Present simple or present continuous?", es: "¿Present simple o present continuous?" }, key: true,
      p: { en: "<b>Usually / in general</b> → present simple. <b>Right now / these days</b> → present continuous (am / is / are + -ing).",
           es: "<b>Normalmente / en general</b> → present simple. <b>Ahora mismo / estos días</b> → present continuous (am / is / are + -ing)." },
      ex: [["I work from home. (usually)", "Trabajo desde la casa. (normalmente)"], ["I’m working from home today. (right now)", "Hoy estoy trabajando desde la casa. (ahora)"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["She work in a bank.", "She works in a bank.", { en: "he / she / it → add -s.", es: "he / she / it → agrega -s." }],
        ["He doesn’t works.", "He doesn’t work.", { en: "After doesn’t, no -s.", es: "Después de doesn’t, sin -s." }],
        ["Does she likes it?", "Does she like it?", { en: "After does, no -s.", es: "Después de does, sin -s." }],
        ["I’m work at a bank.", "I work at a bank.", { en: "Don’t add am / is / are to the present simple.", es: "No agregues am / is / are al present simple." }],
        ["I am agree.", "I agree.", { en: "Agree is a verb, not an adjective.", es: "Agree es un verbo, no un adjetivo." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["He ___ (watch) TV every night.", "watches", { en: "he + -es after ch.", es: "he + -es después de ch." }],
        ["___ you speak Spanish?", "Do", { en: "you → do.", es: "you → do." }],
        ["She ___ (not / like) coffee.", "doesn’t like", { en: "she → doesn’t + base verb.", es: "she → doesn’t + verbo base." }]
      ] }
  ],
  adv: [
    { h: { en: "Timetables and schedules (future)", es: "Horarios (futuro)" },
      p: { en: "For timetables and fixed schedules, the present simple can talk about the future.", es: "Para horarios fijos, el present simple puede hablar del futuro." },
      ex: [["The train leaves at 7:45 tomorrow.", "El tren sale mañana a las 7:45."], ["The course starts on Monday.", "El curso empieza el lunes."]] },
    { h: { en: "After when, if, as soon as (future)", es: "Después de when, if, as soon as (futuro)" },
      p: { en: "In future time clauses, English uses the present simple, not will.", es: "En oraciones de tiempo futuro, el inglés usa present simple, no will." },
      ex: [["I’ll call you when I get home.", "Te llamo cuando llegue a la casa."], ["If it rains, we’ll stay in.", "Si llueve, nos quedamos en la casa."]] },
    { h: { en: "State verbs with two meanings", es: "Verbos de estado con dos significados" },
      p: { en: "Some verbs are states in one meaning (simple only) and actions in another (they can take -ing): <b>think, have, taste, see</b>.",
           es: "Algunos verbos son estados en un significado (solo forma simple) y acciones en otro (pueden ir con -ing): <b>think, have, taste, see</b>." },
      ex: [["I think it’s a good idea. (opinion)", "Creo que es buena idea. (opinión)"], ["I’m thinking about moving. (considering)", "Estoy pensando en mudarme. (evaluando)"], ["She has two cats. / She’s having lunch.", "Tiene dos gatos. / Está almorzando."], ["This soup tastes amazing.", "Esta sopa está buenísima."]] },
    { h: { en: "Emphatic do", es: "Do enfático" },
      p: { en: "Add <b>do / does</b> (stressed) to insist or contrast.", es: "Agrega <b>do / does</b> (con énfasis) para insistir o contrastar." },
      ex: [["I don’t eat meat, but I do like fish.", "No como carne, pero el pescado sí me gusta."], ["She does know the answer!", "¡Ella sí sabe la respuesta!"]] },
    { h: { en: "Telling stories, instructions and headlines", es: "Relatos, instrucciones y titulares" },
      p: { en: "Live commentary, step-by-step instructions and news headlines use the present simple to sound direct.",
           es: "Los relatos en vivo, las instrucciones paso a paso y los titulares usan present simple para sonar directos." },
      ex: [["He takes the ball, runs past two players… and scores!", "Toma la pelota, pasa a dos jugadores… ¡y hace el gol!"], ["You open the app and tap the plus button.", "Abres la app y tocas el botón más."], ["Here comes the bus!", "¡Ahí viene la micro!"]] }
  ]
},

ps: {
  name: { en: "Past simple", es: "Past simple" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The past simple is for <b>finished</b> actions and situations at a <b>finished time</b> in the past: yesterday, last week, in 2019, two years ago.",
           es: "El past simple es para acciones y situaciones <b>terminadas</b> en un <b>momento terminado</b> del pasado: yesterday, last week, in 2019, two years ago." } },
    { h: { en: "Regular verbs: + -ed", es: "Verbos regulares: + -ed" }, stage: 1,
      p: { en: "Add <b>-ed</b>. It’s the same for every person (I, you, she, they…).", es: "Agrega <b>-ed</b>. Es igual para todas las personas (I, you, she, they…)." },
      note: { en: "Spelling: live → liv<b>ed</b>, study → stud<b>ied</b>, stop → sto<b>pped</b> (short word ending in consonant-vowel-consonant: double it).",
              es: "Ortografía: live → liv<b>ed</b>, study → stud<b>ied</b>, stop → sto<b>pped</b> (palabra corta que termina en consonante-vocal-consonante: se duplica)." },
      ex: [["I worked late yesterday.", "Ayer trabajé hasta tarde."], ["We watched a movie last night.", "Anoche vimos una película."]] },
    { h: { en: "Irregular verbs", es: "Verbos irregulares" }, stage: 2,
      p: { en: "Many common verbs have their own past form. Learn them in groups: go → <b>went</b>, see → <b>saw</b>, have → <b>had</b>, make → <b>made</b>, buy → <b>bought</b>, take → <b>took</b>, get → <b>got</b>.",
           es: "Muchos verbos comunes tienen su propia forma en pasado. Apréndelos en grupos: go → <b>went</b>, see → <b>saw</b>, have → <b>had</b>, make → <b>made</b>, buy → <b>bought</b>, take → <b>took</b>, get → <b>got</b>." },
      ex: [["She went to Peru in 2019.", "Ella fue a Perú en 2019."], ["I bought a new phone last week.", "La semana pasada me compré un teléfono nuevo."]] },
    { h: { en: "Was and were", es: "Was y were" }, stage: 3,
      table: [
        ["+", "I / he / she / it <b>was</b> tired.", "You / we / they <b>were</b> tired."],
        ["−", "It <b>wasn’t</b> easy.", "They <b>weren’t</b> home."],
        ["?", "<b>Was</b> it fun?", "<b>Were</b> you there?"]
      ] },
    { h: { en: "Negatives and questions", es: "Negativos y preguntas" }, stage: 4,
      p: { en: "Use <b>didn’t</b> and <b>did</b> + the <b>base verb</b>. The past is already in did, so the verb goes back to its base form.",
           es: "Usa <b>didn’t</b> y <b>did</b> + el <b>verbo base</b>. El pasado ya está en did, así que el verbo vuelve a su forma base." },
      table: [
        ["−", "I <b>didn’t go</b> to the party.", "She <b>didn’t see</b> it."],
        ["?", "<b>Did</b> you <b>go</b>? Yes, I did.", "Where <b>did</b> she <b>go</b>?"]
      ] },
    { h: { en: "Telling a story", es: "Contar una historia" }, stage: 7,
      p: { en: "Use a chain of past simple verbs for things that happened one after another.", es: "Usa una cadena de verbos en past simple para cosas que pasaron una después de otra." },
      ex: [["I woke up, had a coffee and left.", "Me desperté, me tomé un café y salí."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I didn’t went.", "I didn’t go.", { en: "After didn’t, use the base verb.", es: "Después de didn’t, verbo base." }],
        ["Did you saw it?", "Did you see it?", { en: "After did, use the base verb.", es: "Después de did, verbo base." }],
        ["Yesterday I go to the beach.", "Yesterday I went to the beach.", { en: "Finished time → past form.", es: "Momento terminado → forma en pasado." }],
        ["I goed home.", "I went home.", { en: "Go is irregular: went.", es: "Go es irregular: went." }],
        ["I was go to work.", "I went to work.", { en: "Don’t add was to a past action.", es: "No agregues was a una acción en pasado." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["We ___ (meet) in 2020.", "met", { en: "Meet is irregular.", es: "Meet es irregular." }],
        ["___ you call her yesterday?", "Did", { en: "Past question → did.", es: "Pregunta en pasado → did." }],
        ["They ___ (not / be) at home.", "weren’t", { en: "they → were.", es: "they → were." }]
      ] }
  ],
  adv: [
    { h: { en: "used to and would (past habits)", es: "used to y would (hábitos pasados)" },
      p: { en: "<b>used to</b> = past habits and states that aren’t true now. <b>would</b> = only past habits (actions), not states. Question: <b>Did you use to…?</b>",
           es: "<b>used to</b> = hábitos y estados del pasado que ya no son así. <b>would</b> = solo hábitos (acciones), no estados. Pregunta: <b>Did you use to…?</b>" },
      ex: [["I used to live in Concepción.", "Antes vivía en Concepción."], ["Every summer we would go to the beach.", "Todos los veranos íbamos a la playa."], ["Did you use to play football?", "¿Jugabas fútbol antes?"]] },
    { h: { en: "Background and interruptions", es: "Fondo e interrupciones" },
      p: { en: "Past continuous for the action in progress, past simple for what interrupted it.", es: "Past continuous para la acción en progreso, past simple para lo que la interrumpió." },
      ex: [["I was cooking when the lights went out.", "Estaba cocinando cuando se cortó la luz."]] },
    { h: { en: "The earlier past", es: "El pasado anterior" },
      p: { en: "<b>had + participle</b> (past perfect) for something that happened before another past moment.", es: "<b>had + participio</b> (past perfect) para algo que pasó antes de otro momento pasado." },
      ex: [["By the time we arrived, the movie had started.", "Cuando llegamos, la película ya había empezado."]] },
    { h: { en: "The ‘unreal’ past", es: "El pasado ‘irreal’" },
      p: { en: "After <b>if, wish, it’s time, I’d rather, suppose</b>, the past simple talks about the present, but something imaginary.",
           es: "Después de <b>if, wish, it’s time, I’d rather, suppose</b>, el past simple habla del presente, pero de algo imaginario." },
      ex: [["If I had more time, I’d travel more.", "Si tuviera más tiempo, viajaría más."], ["I wish I knew the answer.", "Ojalá supiera la respuesta."], ["It’s time we went home.", "Ya es hora de irnos a la casa."], ["I’d rather you didn’t tell anyone.", "Prefiero que no le cuentes a nadie."]] },
    { h: { en: "The polite past", es: "El pasado amable" },
      p: { en: "Past forms make requests softer and more polite.", es: "Las formas en pasado suavizan las peticiones y suenan más amables." },
      ex: [["I was wondering if you could help me.", "Me preguntaba si me podrías ayudar."], ["I wanted to ask you something.", "Quería preguntarte algo."]] }
  ]
},

th: {
  name: { en: "There is / there are", es: "There is / there are" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "<b>There is / there are</b> says that something exists or is in a place. It’s the English for <b>hay</b>.",
           es: "<b>There is / there are</b> dice que algo existe o está en un lugar. Es el <b>hay</b> del inglés." } },
    { h: { en: "How to make it", es: "Cómo se forma" }, stage: 1,
      p: { en: "<b>There is</b> (there’s) + one thing or something uncountable. <b>There are</b> + plural.",
           es: "<b>There is</b> (there’s) + una cosa o algo incontable. <b>There are</b> + plural." },
      table: [
        ["+", "<b>There’s</b> a café near here.", "<b>There are</b> two parks."],
        ["−", "<b>There isn’t</b> any milk.", "<b>There aren’t</b> any chairs."],
        ["?", "<b>Is there</b> a bank? Yes, there is.", "<b>Are there</b> any buses? No, there aren’t."]
      ],
      note: { en: "Stages 2 and 3 practice negatives and questions. Also: <b>There’s no…</b> / <b>There are no…</b>, and <b>How many… are there?</b>",
              es: "Las etapas 2 y 3 practican negativos y preguntas. También: <b>There’s no…</b> / <b>There are no…</b>, y <b>How many… are there?</b>" } },
    { h: { en: "Past and future", es: "Pasado y futuro" }, stage: 4,
      ex: [["There was a storm last night.", "Anoche hubo una tormenta."], ["There were a lot of people.", "Había mucha gente."], ["There will be a test on Friday.", "El viernes va a haber una prueba."], ["There’s going to be a party.", "Va a haber una fiesta."]] },
    { h: { en: "There is or it is?", es: "¿There is o it is?" }, key: true,
      p: { en: "Use <b>there is</b> to introduce something new. Then use <b>it / they</b> to talk about it.",
           es: "Usa <b>there is</b> para presentar algo nuevo. Después usa <b>it / they</b> para hablar de eso." },
      ex: [["There’s a café near my house. It’s really good.", "Hay un café cerca de mi casa. Es muy bueno."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["Have a lot of people here.", "There are a lot of people here.", { en: "‘Hay’ → there is / there are, not have.", es: "‘Hay’ → there is / there are, no have." }],
        ["It has a park near my house.", "There’s a park near my house.", { en: "To say something exists, use there is.", es: "Para decir que algo existe, usa there is." }],
        ["There is two cars.", "There are two cars.", { en: "Plural → there are.", es: "Plural → there are." }],
        ["There are much traffic.", "There’s a lot of traffic.", { en: "Traffic is uncountable → there is.", es: "Traffic es incontable → there is." }],
        ["Is there a bank? Yes, is.", "Yes, there is.", { en: "Short answers need there.", es: "Las respuestas cortas llevan there." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["___ any eggs in the fridge?", "Are there", { en: "Plural question → are there.", es: "Pregunta en plural → are there." }],
        ["There ___ a lot of noise last night.", "was", { en: "Noise is uncountable, past → was.", es: "Noise es incontable, pasado → was." }],
        ["There ___ (not) a cloud in the sky.", "isn’t", { en: "One thing → isn’t.", es: "Una cosa → isn’t." }]
      ] }
  ],
  adv: [
    { h: { en: "There + modal verbs", es: "There + verbos modales" },
      ex: [["There must be a mistake.", "Tiene que haber un error."], ["There might be a delay.", "Puede que haya un retraso."], ["There can’t be more than ten people.", "No puede haber más de diez personas."], ["There must have been a problem.", "Debe haber habido un problema."]] },
    { h: { en: "seems to be, bound to be, used to be", es: "seems to be, bound to be, used to be" },
      ex: [["There seems to be a problem with the Wi-Fi.", "Parece que hay un problema con el Wi-Fi."], ["There’s bound to be traffic at this time.", "A esta hora seguro que hay tráfico."], ["There used to be a cinema here.", "Antes había un cine aquí."]] },
    { h: { en: "With the present perfect", es: "Con el present perfect" },
      p: { en: "<b>There has been / there have been</b> for news and changes up to now.", es: "<b>There has been / there have been</b> para noticias y cambios hasta ahora." },
      ex: [["There’s been an accident on the highway.", "Hubo un accidente en la carretera."], ["There have been a lot of changes.", "Ha habido muchos cambios."]] },
    { h: { en: "Fixed expressions", es: "Expresiones fijas" },
      ex: [["There’s no point worrying about it.", "No tiene sentido preocuparse."], ["There’s no way I’m going out in this rain.", "Ni loco salgo con esta lluvia."], ["Is there any chance you could help me?", "¿Habrá alguna posibilidad de que me ayudes?"]] },
    { h: { en: "Informal speech", es: "Habla informal" },
      p: { en: "In fast, informal speech, people often say <b>there’s</b> with a plural (“there’s two problems”). You’ll hear it, but write <b>there are</b>.",
           es: "En el habla rápida e informal, mucha gente dice <b>there’s</b> con plural (“there’s two problems”). Lo vas a escuchar, pero escribe <b>there are</b>." } }
  ]
},

cou: {
  name: { en: "Could vs was able to", es: "Could vs was able to" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "To talk about <b>ability</b>: <b>can</b> (now), <b>could</b> (in general, in the past) and <b>be able to</b> (any tense).",
           es: "Para hablar de <b>habilidad</b>: <b>can</b> (ahora), <b>could</b> (en general, en el pasado) y <b>be able to</b> (cualquier tiempo)." } },
    { h: { en: "How to make it", es: "Cómo se forma" }, stage: 1,
      p: { en: "<b>can / could</b> + base verb (no <i>to</i>, no <i>-s</i>). <b>be able to</b> + base verb, and you change <i>be</i> for the tense.",
           es: "<b>can / could</b> + verbo base (sin <i>to</i>, sin <i>-s</i>). <b>be able to</b> + verbo base, y cambias <i>be</i> según el tiempo." },
      table: [
        [{ en: "Now", es: "Ahora" }, "I <b>can</b> swim.", "I’m <b>able to</b> swim."],
        [{ en: "Past", es: "Pasado" }, "I <b>could</b> swim when I was five.", "I <b>was able to</b> swim."],
        [{ en: "Future", es: "Futuro" }, { en: "<i>can has no future form</i>", es: "<i>can no tiene futuro</i>" }, { en: "I’ll <b>be able to</b> swim. (never “will can”)", es: "I’ll <b>be able to</b> swim. (nunca “will can”)" }]
      ] },
    { h: { en: "could: ability in general", es: "could: habilidad en general" }, stage: 2,
      p: { en: "Use <b>could</b> for something you were able to do <b>in general</b>, over a period of time.", es: "Usa <b>could</b> para algo que podías hacer <b>en general</b>, durante un tiempo." },
      ex: [["When I was a kid, I could run really fast.", "Cuando era niño, podía correr muy rápido."]] },
    { h: { en: "was able to: one specific moment", es: "was able to: un momento puntual" }, stage: 3, key: true,
      p: { en: "For <b>one specific success</b> in the past, use <b>was able to</b> or <b>managed to</b>, not could. In the negative, <b>couldn’t</b> works for both.",
           es: "Para <b>un logro puntual</b> en el pasado, usa <b>was able to</b> o <b>managed to</b>, no could. En negativo, <b>couldn’t</b> sirve para los dos." },
      ex: [["The fire was big, but everyone was able to escape.", "El incendio era grande, pero todos lograron escapar."], ["I couldn’t find my keys this morning.", "Esta mañana no pude encontrar mis llaves."]] },
    { h: { en: "Questions and requests", es: "Preguntas y peticiones" }, stage: 5,
      ex: [["Could you help me, please?", "¿Me podrías ayudar, por favor?"], ["Were you able to fix it?", "¿Pudiste arreglarlo?"]] },
    { h: { en: "Other tenses", es: "Otros tiempos" }, stage: 6,
      ex: [["I haven’t been able to sleep this week.", "Esta semana no he podido dormir."], ["You’ll be able to see it from the hotel.", "Lo vas a poder ver desde el hotel."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I will can come.", "I’ll be able to come.", { en: "Future → will be able to.", es: "Futuro → will be able to." }],
        ["I can to swim.", "I can swim.", { en: "No to after can.", es: "Sin to después de can." }],
        ["She cans drive.", "She can drive.", { en: "No -s on can.", es: "Can no lleva -s." }],
        ["Yesterday I could finish the report.", "Yesterday I was able to / managed to finish the report.", { en: "One specific success → was able to / managed to.", es: "Un logro puntual → was able to / managed to." }],
        ["I don’t can.", "I can’t.", { en: "Negative: can’t / cannot.", es: "Negativo: can’t / cannot." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["My grandma ___ speak four languages when she was young.", "could", { en: "General past ability.", es: "Habilidad general en el pasado." }],
        ["After three hours, we ___ to fix the car.", "were able / managed", { en: "One specific success.", es: "Un logro puntual." }],
        ["Next year I ___ drive.", "’ll be able to", { en: "Future → will be able to.", es: "Futuro → will be able to." }]
      ] }
  ],
  adv: [
    { h: { en: "could have, couldn’t have, can’t have", es: "could have, couldn’t have, can’t have" },
      p: { en: "<b>could have + participle</b> = it was possible but didn’t happen (or maybe it happened). <b>can’t / couldn’t have</b> = I’m sure it didn’t happen.",
           es: "<b>could have + participio</b> = era posible pero no pasó (o tal vez pasó). <b>can’t / couldn’t have</b> = estoy seguro de que no pasó." },
      ex: [["You could have called me!", "¡Me podrías haber llamado!"], ["He can’t have stolen it. He was with me.", "No puede haberlo robado. Estaba conmigo."], ["They might have gotten lost.", "Puede que se hayan perdido."]] },
    { h: { en: "managed to, succeeded in", es: "managed to, succeeded in" },
      ex: [["I managed to finish on time.", "Logré terminar a tiempo."], ["She succeeded in getting the job.", "Logró conseguir el trabajo."]] },
    { h: { en: "to be able to / being able to", es: "to be able to / being able to" },
      p: { en: "After verbs like want, need, love → <b>to be able to</b>. As a subject or after a preposition → <b>being able to</b>.",
           es: "Después de verbos como want, need, love → <b>to be able to</b>. Como sujeto o después de preposición → <b>being able to</b>." },
      ex: [["I’d love to be able to speak without thinking.", "Me encantaría poder hablar sin pensar."], ["Being able to work from home is great.", "Poder trabajar desde la casa es genial."]] },
    { h: { en: "be able to after other modals", es: "be able to después de otros modales" },
      ex: [["You should be able to see the mountains.", "Deberías poder ver la cordillera."], ["I might be able to help.", "Puede que pueda ayudar."]] },
    { h: { en: "could for possibility", es: "could para posibilidad" },
      p: { en: "<b>could</b> also means <b>maybe</b>, about now or the future.", es: "<b>could</b> también significa <b>tal vez</b>, sobre el ahora o el futuro." },
      ex: [["It could rain later.", "Podría llover más tarde."], ["Could you possibly close the window?", "¿Podrías cerrar la ventana, por favor?"]] }
  ]
},

ing: {
  name: { en: "Verb + -ing", es: "Verbo + -ing" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The <b>-ing</b> form can work like a noun: after prepositions, after some verbs, and as the subject. Spanish often uses the infinitive here, English uses -ing.",
           es: "La forma <b>-ing</b> puede funcionar como sustantivo: después de preposiciones, después de algunos verbos y como sujeto. En español aquí solemos usar el infinitivo; en inglés, -ing." } },
    { h: { en: "1. After prepositions", es: "1. Después de preposiciones" }, stage: 1,
      p: { en: "After <b>before, after, without, by, about, in, at, of</b>… always -ing.", es: "Después de <b>before, after, without, by, about, in, at, of</b>… siempre -ing." },
      ex: [["Wash your hands before eating.", "Lávate las manos antes de comer."], ["She left without saying goodbye.", "Se fue sin despedirse."]] },
    { h: { en: "2. Verbs that take -ing", es: "2. Verbos que van con -ing" }, stage: 2,
      p: { en: "<b>enjoy, finish, mind, avoid, keep, miss, practice, consider, can’t stand</b> + -ing. Also <b>suggest, recommend</b> (Stage 3).",
           es: "<b>enjoy, finish, mind, avoid, keep, miss, practice, consider, can’t stand</b> + -ing. También <b>suggest, recommend</b> (etapa 3)." },
      ex: [["I enjoy cooking.", "Disfruto cocinar."], ["Do you mind waiting?", "¿Te molesta esperar?"], ["I suggest taking the metro.", "Sugiero tomar el metro."]] },
    { h: { en: "3. Adjective + preposition", es: "3. Adjetivo + preposición" }, stage: 4,
      p: { en: "<b>good at, interested in, tired of, afraid of</b>, and <b>look forward to</b> (here <i>to</i> is a preposition).",
           es: "<b>good at, interested in, tired of, afraid of</b>, y <b>look forward to</b> (aquí <i>to</i> es preposición)." },
      ex: [["She’s good at drawing.", "Ella es buena para dibujar."], ["I look forward to seeing you.", "Tengo ganas de verte."]] },
    { h: { en: "4. As the subject", es: "4. Como sujeto" },
      ex: [["Swimming is good exercise.", "Nadar es buen ejercicio."]] },
    { h: { en: "-ing or to?", es: "¿-ing o to?" }, stage: 5, key: true,
      p: { en: "<b>want, need, decide, hope, plan, would like</b> + to. <b>enjoy, finish, avoid, mind</b> + -ing. <b>like, love, hate, start, begin</b> can take both.",
           es: "<b>want, need, decide, hope, plan, would like</b> + to. <b>enjoy, finish, avoid, mind</b> + -ing. <b>like, love, hate, start, begin</b> aceptan las dos." },
      ex: [["I want to learn French.", "Quiero aprender francés."], ["I finished studying at ten.", "Terminé de estudiar a las diez."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I enjoy to dance.", "I enjoy dancing.", { en: "enjoy + -ing.", es: "enjoy + -ing." }],
        ["I look forward to see you.", "I look forward to seeing you.", { en: "look forward to + -ing.", es: "look forward to + -ing." }],
        ["Before to go, call me.", "Before going, call me.", { en: "Preposition + -ing.", es: "Preposición + -ing." }],
        ["I suggest you to go.", "I suggest going. / I suggest (that) you go.", { en: "suggest + -ing, or suggest that…", es: "suggest + -ing, o suggest that…" }],
        ["I’m interested in learn English.", "I’m interested in learning English.", { en: "in + -ing.", es: "in + -ing." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["I’m tired of ___ (wait).", "waiting", { en: "of + -ing.", es: "of + -ing." }],
        ["She decided ___ (quit) her job.", "to quit", { en: "decide + to.", es: "decide + to." }],
        ["Have you finished ___ (eat)?", "eating", { en: "finish + -ing.", es: "finish + -ing." }]
      ] }
  ],
  adv: [
    { h: { en: "Verbs that change meaning", es: "Verbos que cambian de significado" },
      p: { en: "<b>remember / forget / regret</b> + -ing = about the past. + to = about something to do. <b>stop</b> + -ing = quit; + to = stop in order to. <b>try</b> + -ing = experiment; + to = make an effort.",
           es: "<b>remember / forget / regret</b> + -ing = sobre el pasado. + to = sobre algo por hacer. <b>stop</b> + -ing = dejar de; + to = parar para. <b>try</b> + -ing = probar; + to = esforzarse." },
      ex: [["I remember meeting him. / Remember to call him.", "Me acuerdo de haberlo conocido. / Acuérdate de llamarlo."], ["He stopped smoking. / He stopped to rest.", "Dejó de fumar. / Paró para descansar."], ["Try restarting it. / I tried to open it, but I couldn’t.", "Prueba reiniciarlo. / Intenté abrirlo, pero no pude."]] },
    { h: { en: "be used to / get used to + -ing", es: "be used to / get used to + -ing" },
      p: { en: "<b>be used to + -ing</b> = be accustomed to. <b>get used to + -ing</b> = become accustomed. Don’t mix it up with <b>used to + verb</b> (past habit).",
           es: "<b>be used to + -ing</b> = estar acostumbrado. <b>get used to + -ing</b> = acostumbrarse. No lo confundas con <b>used to + verbo</b> (hábito pasado)." },
      ex: [["I’m used to getting up early.", "Estoy acostumbrado a levantarme temprano."], ["You’ll get used to driving on the left.", "Te vas a acostumbrar a manejar por la izquierda."]] },
    { h: { en: "Fixed -ing expressions", es: "Expresiones fijas con -ing" },
      ex: [["It’s worth visiting.", "Vale la pena visitarlo."], ["I can’t help laughing.", "No puedo evitar reírme."], ["I have trouble remembering names.", "Me cuesta recordar nombres."], ["There’s no point arguing.", "No tiene sentido discutir."]] },
    { h: { en: "Perfect and passive -ing", es: "-ing perfecto y pasivo" },
      ex: [["After having finished, I went home.", "Después de haber terminado, me fui a la casa."], ["She hates being told what to do.", "Odia que le digan qué hacer."], ["My car needs washing.", "Mi auto necesita una lavada."], ["Do you mind me asking?", "¿Te molesta que te pregunte?"]] }
  ]
},

ed: {
  name: { en: "-ed endings", es: "Terminaciones -ed" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The <b>-ed</b> ending has <b>3 sounds</b>: /t/, /d/ and /ɪd/. Only <b>/ɪd/</b> adds an extra syllable. Saying every -ed as “ed” is the most common mistake for Spanish speakers.",
           es: "La terminación <b>-ed</b> tiene <b>3 sonidos</b>: /t/, /d/ y /ɪd/. Solo <b>/ɪd/</b> agrega una sílaba extra. Pronunciar todas las -ed como “ed” es el error más común de quienes hablamos español." } },
    { h: { en: "/ɪd/: an extra syllable", es: "/ɪd/: una sílaba extra" }, stage: 1,
      p: { en: "Only when the verb ends in a <b>t</b> or <b>d</b> sound.", es: "Solo cuando el verbo termina en sonido <b>t</b> o <b>d</b>." },
      ex: [["wanted (WAN-tid)", "quiso / quería"], ["needed (NEE-did)", "necesitó"], ["decided (de-SY-did)", "decidió"]] },
    { h: { en: "/t/: a quiet sound", es: "/t/: un sonido sordo" }, stage: 2,
      p: { en: "When the verb ends in a quiet sound: <b>p, k, f, s, sh, ch, x</b>. Touch your throat: no vibration. No extra syllable.",
           es: "Cuando el verbo termina en un sonido sordo: <b>p, k, f, s, sh, ch, x</b>. Toca tu garganta: no vibra. Sin sílaba extra." },
      ex: [["worked (workt)", "trabajó"], ["helped (helpt)", "ayudó"], ["watched (wotcht)", "vio / miró"]] },
    { h: { en: "/d/: a voiced sound", es: "/d/: un sonido sonoro" }, stage: 3,
      p: { en: "After vowels and voiced sounds (b, g, l, m, n, r, v, z…). Your throat vibrates. No extra syllable.",
           es: "Después de vocales y sonidos sonoros (b, g, l, m, n, r, v, z…). La garganta vibra. Sin sílaba extra." },
      ex: [["played (playd)", "jugó"], ["called (cawld)", "llamó"], ["opened (O-pend)", "abrió"]] },
    { h: { en: "Listen to the sound, not the spelling", es: "Escucha el sonido, no la ortografía" }, stage: 5, key: true,
      p: { en: "What matters is the <b>last sound</b>: fixed → /t/ (x sounds “ks”), closed → /d/ (s sounds “z”), laughed → /t/ (gh sounds “f”).",
           es: "Lo que importa es el <b>último sonido</b>: fixed → /t/ (la x suena “ks”), closed → /d/ (la s suena “z”), laughed → /t/ (gh suena “f”)." },
      ex: [["fixed (fikst)", "arregló"], ["closed (cloazd)", "cerró"], ["laughed (laft)", "se rio"]] },
    { h: { en: "Feelings: -ed or -ing?", es: "Sentimientos: ¿-ed o -ing?" }, stage: 7,
      p: { en: "<b>-ed</b> = how you feel. <b>-ing</b> = what causes the feeling.", es: "<b>-ed</b> = cómo te sientes. <b>-ing</b> = lo que causa ese sentimiento." },
      ex: [["I’m bored. This movie is boring.", "Estoy aburrido. Esta película es aburrida."], ["She was surprised. The news was surprising.", "Ella estaba sorprendida. La noticia era sorprendente."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["work-ed (2 syllables)", "workt (1 syllable)", { en: "Only t / d verbs get the extra syllable.", es: "Solo los verbos en t / d tienen sílaba extra." }],
        ["look-ed", "lookt", { en: "k is quiet → /t/.", es: "k es sordo → /t/." }],
        ["plan-ned", "pland", { en: "n is voiced → /d/, no extra syllable.", es: "n es sonoro → /d/, sin sílaba extra." }],
        ["I’m boring in this class.", "I’m bored in this class.", { en: "Your feeling → -ed. (I’m boring = I make people bored!)", es: "Tu sentimiento → -ed. (I’m boring = ¡aburro a los demás!)" }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["“started”: extra syllable?", "Yes: STAR-tid", { en: "Ends in t.", es: "Termina en t." }],
        ["“stopped”: which sound?", "/t/ (stopt)", { en: "p is quiet.", es: "p es sordo." }],
        ["The trip was really ___ (tire).", "tiring", { en: "What causes the feeling → -ing.", es: "Lo que causa el sentimiento → -ing." }]
      ] }
  ],
  adv: [
    { h: { en: "Adjectives that break the rule", es: "Adjetivos que rompen la regla" },
      p: { en: "Some -ed <b>adjectives</b> keep the extra syllable even though the rule says they shouldn’t.", es: "Algunos <b>adjetivos</b> en -ed mantienen la sílaba extra, aunque la regla diga que no." },
      ex: [["naked (NAY-kid)", "desnudo"], ["wicked (WI-kid)", "malvado"], ["crooked (KRU-kid)", "chueco"], ["rugged (RU-gid)", "robusto, agreste"], ["my beloved dog (bi-LUV-id)", "mi querido perro"]] },
    { h: { en: "Same word, two pronunciations", es: "Misma palabra, dos pronunciaciones" },
      ex: [["I learned a lot. (lernd)", "Aprendí mucho."], ["a learned professor (LER-nid)", "un profesor muy culto"], ["He aged fast. (ayjd)", "Envejeció rápido."], ["an aged parent (AY-jid)", "un padre anciano"]] },
    { h: { en: "used to, supposed to", es: "used to, supposed to" },
      p: { en: "The -ed joins the <b>to</b> and sounds like a soft t: “yoost-tuh”, “suh-POHS-tuh”.", es: "La -ed se une al <b>to</b> y suena como una t suave: “yoost-tuh”, “suh-POHS-tuh”." },
      ex: [["I used to swim every day.", "Antes nadaba todos los días."], ["We’re supposed to be there at 8.", "Se supone que tenemos que estar ahí a las 8."]] },
    { h: { en: "Linking in fast speech", es: "Enlace en el habla rápida" },
      p: { en: "Before a vowel, the -ed links to the next word (“worked a lot” → “work-ta-lot”). Before a consonant, it’s often very soft, almost silent, but keep a tiny stop.",
           es: "Antes de una vocal, la -ed se une a la palabra siguiente (“worked a lot” → “work-ta-lot”). Antes de una consonante, suele ser muy suave, casi muda, pero mantén una pequeña pausa." },
      ex: [["I worked all day.", "Trabajé todo el día."], ["I watched TV last night.", "Anoche vi tele."]] }
  ]
}
,
iq: {
  name: { en: "Indirect questions", es: "Preguntas indirectas" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "An <b>indirect question</b> is a question inside another sentence: <i>Do you know…? Can you tell me…? I wonder…</i> It sounds more polite and professional. The trick: the question inside goes back to <b>normal order</b> (subject + verb).",
           es: "Una <b>pregunta indirecta</b> es una pregunta dentro de otra oración: <i>Do you know…? Can you tell me…? I wonder…</i> Suena más educada y profesional. El truco: la pregunta de adentro vuelve al <b>orden normal</b> (sujeto + verbo)." } },
    { h: { en: "1. Back to normal order", es: "1. Vuelve al orden normal" }, stage: 1, key: true,
      p: { en: "With <b>be, can, will, have</b>: just put the subject first.", es: "Con <b>be, can, will, have</b>: solo pon el sujeto primero." },
      table: [
        ["be", "Where <b>is the station</b>?", "Do you know where <b>the station is</b>?"],
        ["be", "What time <b>is it</b>?", "Can you tell me what time <b>it is</b>?"],
        ["can", "Where <b>can I</b> park?", "Could you tell me where <b>I can</b> park?"],
        ["have", "What <b>has he</b> done?", "Do you know what <b>he has</b> done?"]
      ] },
    { h: { en: "2. do / does / did disappear", es: "2. do / does / did desaparecen" }, stage: 2, key: true,
      p: { en: "Take out <b>do, does, did</b>. The tense moves onto the verb: <i>lives, starts, went</i>.", es: "Saca <b>do, does, did</b>. El tiempo pasa al verbo: <i>lives, starts, went</i>." },
      ex: [["Where does she live? → Do you know where she lives?", "¿Dónde vive? → ¿Sabes dónde vive?"], ["Where did he go? → I don’t know where he went.", "¿Adónde fue? → No sé adónde fue."]] },
    { h: { en: "3. Yes/no questions: if or whether", es: "3. Preguntas de sí o no: if o whether" }, stage: 3,
      p: { en: "No question word? Add <b>if</b> (or <b>whether</b>) and use normal order.", es: "¿No hay palabra interrogativa? Agrega <b>if</b> (o <b>whether</b>) y usa orden normal." },
      ex: [["Is it open? → Do you know if it’s open?", "¿Está abierto? → ¿Sabes si está abierto?"], ["Did she call? → I wonder whether she called.", "¿Llamó? → Me pregunto si llamó."]] },
    { h: { en: "4. Polite openers", es: "4. Frases para empezar" }, stage: 4,
      p: { en: "<i>Do you know… · Can / Could you tell me… · Would you mind telling me… · Do you have any idea… · I wonder… · I’d like to know… · I’m not sure… · I can’t remember…</i> If the opener is a statement (<i>I wonder…</i>), end with a <b>period</b>, not a question mark.",
           es: "<i>Do you know… · Can / Could you tell me… · Would you mind telling me… · Do you have any idea… · I wonder… · I’d like to know… · I’m not sure… · I can’t remember…</i> Si la frase es una afirmación (<i>I wonder…</i>), termina con <b>punto</b>, no con signo de pregunta." },
      ex: [["I wonder where he is.", "Me pregunto dónde está."], ["Would you mind telling me how old you are?", "¿Te molestaría decirme cuántos años tienes?"]] },
    { h: { en: "5. The who / what trap", es: "5. La trampa de who / what" }, stage: 5, key: true,
      p: { en: "When <b>who</b> or <b>what</b> is the subject (the one doing the action), the order is already normal, so <b>nothing changes</b>.",
           es: "Cuando <b>who</b> o <b>what</b> es el sujeto (el que hace la acción), el orden ya es normal, así que <b>nada cambia</b>." },
      table: [
        [{ en: "subject", es: "sujeto" }, "Who called?", "Do you know <b>who called</b>?"],
        [{ en: "object", es: "objeto" }, "Who did you call?", "Do you know <b>who you called</b>?"],
        [{ en: "subject", es: "sujeto" }, "What happened?", "Tell me <b>what happened</b>."],
        [{ en: "object", es: "objeto" }, "What did she buy?", "Tell me <b>what she bought</b>."]
      ] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["Do you know when are you leaving?", "Do you know when you are leaving?", { en: "Normal order inside: you are.", es: "Adentro, orden normal: you are." }],
        ["Can you tell me what time is it?", "Can you tell me what time it is?", { en: "Normal order: it is.", es: "Orden normal: it is." }],
        ["Do you know where does she live?", "Do you know where she lives?", { en: "No does, and the -s goes on the verb.", es: "Sin does, y la -s va en el verbo." }],
        ["I don’t know where did he go.", "I don’t know where he went.", { en: "No did: the verb goes to the past.", es: "Sin did: el verbo pasa a pasado." }],
        ["Do you know is it open?", "Do you know if it’s open?", { en: "Yes/no question → if.", es: "Pregunta de sí o no → if." }],
        ["I wonder where is he?", "I wonder where he is.", { en: "Normal order, and a period after I wonder.", es: "Orden normal, y punto después de I wonder." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["Do you know when ___ leaving? (you / be)", "you are", { en: "Normal order: you are.", es: "Orden normal: you are." }],
        ["Can you tell me where ___? (he / work)", "he works", { en: "No does: he works.", es: "Sin does: he works." }],
        ["I’m not sure ___ she’s coming.", "if / whether", { en: "Yes/no question → if or whether.", es: "Pregunta de sí o no → if o whether." }]
      ] }
  ],
  adv: [
    { h: { en: "Reported questions", es: "Preguntas reportadas" },
      p: { en: "When you report a question later, use normal order and move the tense back: <b>is → was, will → would, can → could, did / have done → had done</b>.",
           es: "Cuando cuentas una pregunta después, usa orden normal y retrocede el tiempo: <b>is → was, will → would, can → could, did / have done → had done</b>." },
      ex: [["“Where are you going?” → She asked me where I was going.", "“¿Adónde vas?” → Me preguntó adónde iba."], ["“Can you help me?” → He asked if I could help him.", "“¿Me puedes ayudar?” → Me preguntó si lo podía ayudar."]] },
    { h: { en: "Question word + to", es: "Palabra interrogativa + to" },
      p: { en: "When the subject is obvious, use <b>question word + to + verb</b>.", es: "Cuando el sujeto es obvio, usa <b>palabra interrogativa + to + verbo</b>." },
      ex: [["I don’t know what to say.", "No sé qué decir."], ["Can you show me how to use this?", "¿Me puedes mostrar cómo usar esto?"]] },
    { h: { en: "whether, not if", es: "whether, no if" },
      p: { en: "Use <b>whether</b> (not if) before <b>to + verb</b>, right after a preposition, with <b>or not</b> right after it, and at the start of a sentence.",
           es: "Usa <b>whether</b> (no if) antes de <b>to + verbo</b>, justo después de una preposición, con <b>or not</b> justo después, y al comienzo de una oración." },
      ex: [["I can’t decide whether to go.", "No puedo decidir si ir."], ["Whether he comes or not doesn’t matter.", "Si viene o no, da lo mismo."]] },
    { h: { en: "What… is why…", es: "What… is why…" },
      p: { en: "A strong way to focus on something: <b>What I don’t understand is why…</b> The second part also uses normal order.",
           es: "Una forma fuerte de destacar algo: <b>What I don’t understand is why…</b> La segunda parte también usa orden normal." },
      ex: [["What I don’t understand is why she left.", "Lo que no entiendo es por qué se fue."], ["The question is whether we have enough time.", "La pregunta es si tenemos suficiente tiempo."]] }
  ]
}
,
int: {
  name: { en: "Job interviews", es: "Entrevistas de trabajo" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Every interview is different, so this module doesn’t tell you <b>what</b> to say about your job. It trains the <b>English</b> you need for any interview: the right tenses for your career, strong verbs and numbers for your results, stories, hypothetical questions, phrases to buy time, and polite questions at the end. Finish with the <b>🎤 Practice interview</b>, where Hibi checks your English.",
           es: "Cada entrevista es distinta, así que este módulo no te dice <b>qué</b> decir de tu trabajo. Entrena el <b>inglés</b> que necesitas en cualquier entrevista: los tiempos verbales para tu carrera, verbos fuertes y números para tus resultados, historias, preguntas hipotéticas, frases para ganar tiempo y preguntas educadas al final. Termina con la <b>🎤 Entrevista de práctica</b>, donde Hibi revisa tu inglés." } },
    { h: { en: "1. Tell me about yourself", es: "1. Háblame de ti" }, stage: 1, key: true,
      p: { en: "Your job now → <b>present simple</b>. These days → <b>present continuous</b>. From the past until now → <b>present perfect</b> (+ for / since).", es: "Tu trabajo actual → <b>presente simple</b>. Estos días → <b>presente continuo</b>. Desde el pasado hasta ahora → <b>present perfect</b> (+ for / since)." },
      ex: [["I work for a logistics company.", "Trabajo en una empresa de logística."], ["I’m currently doing a Master’s degree.", "Actualmente estoy haciendo un magíster."], ["I’ve been working in marketing for five years.", "Llevo cinco años trabajando en marketing."]] },
    { h: { en: "2. Your experience and results", es: "2. Tu experiencia y resultados" }, stage: 2, key: true,
      p: { en: "A finished job → <b>past simple</b> with strong verbs (<i>led, managed, created, improved</i>). Numbers: increase / reduce <b>by</b> 20%.", es: "Un trabajo terminado → <b>pasado simple</b> con verbos fuertes (<i>led, managed, created, improved</i>). Números: increase / reduce <b>by</b> 20%." },
      ex: [["In my last job, I led a team of eight people.", "En mi último trabajo, lideré un equipo de ocho personas."], ["We increased sales by 20%.", "Aumentamos las ventas en un 20%."]] },
    { h: { en: "3. Telling a work story", es: "3. Contar una historia de trabajo" }, stage: 3, key: true,
      p: { en: "Situation → what you did → result. <b>At the time</b>… <b>While I was</b> + -ing… <b>First</b>… <b>After</b>… <b>As a result</b>…", es: "Situación → qué hiciste → resultado. <b>At the time</b>… <b>While I was</b> + -ing… <b>First</b>… <b>After</b>… <b>As a result</b>…" },
      ex: [["At the time, I was working as a sales assistant.", "En ese momento, trabajaba como asistente de ventas."], ["As a result, we kept the client.", "Como resultado, mantuvimos al cliente."]] },
    { h: { en: "4. Strengths and weaknesses", es: "4. Fortalezas y debilidades" }, stage: 4,
      p: { en: "<b>good at</b> + -ing · work well <b>under</b> pressure · describe me <b>as</b> · I <b>tend to</b> + verb · I’m <b>detail-oriented</b> (not “detailist”).", es: "<b>good at</b> + -ing · trabajar bien <b>bajo</b> presión · describe me <b>as</b> · I <b>tend to</b> + verbo · I’m <b>detail-oriented</b> (no “detailist”)." },
      ex: [["I’m good at solving problems.", "Soy bueno resolviendo problemas."], ["Sometimes I find it hard to delegate, but I’m learning.", "A veces me cuesta delegar, pero estoy aprendiendo."]] },
    { h: { en: "5. “What would you do if…?”", es: "5. “¿Qué harías si…?”" }, stage: 5,
      p: { en: "<b>If + past simple, … would + verb.</b> With be: <i>If I were you…</i>", es: "<b>If + pasado simple, … would + verbo.</b> Con be: <i>If I were you…</i>" },
      ex: [["If a client was angry, I would listen first.", "Si un cliente estuviera enojado, primero lo escucharía."]] },
    { h: { en: "6. Goals and the future", es: "6. Metas y futuro" }, stage: 6,
      p: { en: "<b>I’d like to</b> / <b>I’m hoping to</b> / <b>I’m planning to</b> + verb · <b>I see myself</b> + -ing · looking forward <b>to</b> + -ing.", es: "<b>I’d like to</b> / <b>I’m hoping to</b> / <b>I’m planning to</b> + verbo · <b>I see myself</b> + -ing · looking forward <b>to</b> + -ing." },
      ex: [["In five years, I’d like to lead a team.", "En cinco años, me gustaría liderar un equipo."]] },
    { h: { en: "7. Buying time", es: "7. Ganar tiempo" }, stage: 7,
      p: { en: "<i>That’s a great question. Let me think for a second.</i> · <i>Could you rephrase that?</i> · <i>Just to make sure I understand, you mean…?</i>", es: "<i>That’s a great question. Let me think for a second.</i> · <i>Could you rephrase that?</i> · <i>Just to make sure I understand, you mean…?</i>" } },
    { h: { en: "8. Your questions for them", es: "8. Tus preguntas para ellos" }, stage: 8,
      p: { en: "Indirect questions keep <b>normal word order</b>: <i>Could you tell me what a typical day <b>looks</b> like?</i> (not “does look”).", es: "Las preguntas indirectas mantienen el <b>orden normal</b>: <i>Could you tell me what a typical day <b>looks</b> like?</i> (no “does look”)." } },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I have 30 years.", "I’m 30.", { en: "Age uses be.", es: "La edad va con be." }],
        ["I have five years working in sales.", "I have five years of experience in sales.", { en: "years OF experience.", es: "years OF experience." }],
        ["I’m very detailist.", "I’m very detail-oriented.", { en: "“detailist” isn’t English.", es: "“detailist” no existe en inglés." }],
        ["I work since 2019 here.", "I’ve worked here since 2019.", { en: "since → present perfect.", es: "since → present perfect." }],
        ["Could you tell me what does the job involve?", "Could you tell me what the job involves?", { en: "Indirect question → normal order.", es: "Pregunta indirecta → orden normal." }]
      ] }
  ]
}
,
fut: {
  name: { en: "Talking about the future", es: "Hablar del futuro" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "English has no single “future tense”. You choose the form by <b>when you decided</b> and <b>how sure</b> you are: <i>will</i>, <i>going to</i>, the <i>present continuous</i> or the <i>present simple</i>. Often two forms are fine; this module teaches the most natural one for each situation.",
           es: "El inglés no tiene un solo “tiempo futuro”. Eliges la forma según <b>cuándo lo decidiste</b> y <b>qué tan seguro</b> estás: <i>will</i>, <i>going to</i>, el <i>presente continuo</i> o el <i>presente simple</i>. Muchas veces dos formas sirven; este módulo enseña la más natural para cada situación." } },
    { h: { en: "1. will: decide now, offer, promise", es: "1. will: decides ahora, ofreces, prometes" }, stage: 1, key: true,
      p: { en: "You decide <b>in the moment</b>, offer help, or promise: <b>will / ’ll + verb</b>. Negative: <b>won’t</b>.", es: "Decides <b>en el momento</b>, ofreces ayuda o prometes: <b>will / ’ll + verbo</b>. Negativo: <b>won’t</b>." },
      ex: [["The phone’s ringing! I’ll get it.", "¡Suena el teléfono! Yo contesto."], ["I’ll have the chicken, please.", "Para mí el pollo, por favor."], ["I won’t tell anyone, I promise.", "No le voy a contar a nadie, te lo prometo."]] },
    { h: { en: "2. going to: plans", es: "2. going to: planes" }, stage: 2, key: true,
      p: { en: "You <b>already decided</b> before speaking: <b>am / is / are going to + verb</b>.", es: "<b>Ya lo decidiste</b> antes de hablar: <b>am / is / are going to + verbo</b>." },
      ex: [["I’m going to study Japanese next year.", "Voy a estudiar japonés el próximo año."], ["What are you going to do this weekend?", "¿Qué vas a hacer este fin de semana?"]] },
    { h: { en: "3. Predictions: going to or will", es: "3. Predicciones: going to o will" }, stage: 3, key: true,
      table: [
        [{ en: "you can see it", es: "lo ves venir" }, "Look at those clouds!", "It’s <b>going to</b> rain."],
        [{ en: "you think it", es: "lo crees" }, "I think… / I’m sure… / maybe…", "Chile <b>will</b> win."]
      ] },
    { h: { en: "4. Present continuous: arrangements", es: "4. Presente continuo: cosas acordadas" }, stage: 4,
      p: { en: "Already arranged with other people, often with a time or place: <b>am / is / are + -ing</b>.", es: "Ya acordado con otras personas, muchas veces con hora o lugar: <b>am / is / are + -ing</b>." },
      ex: [["I’m meeting Ana for lunch tomorrow.", "Mañana almuerzo con Ana."], ["What are you doing tonight?", "¿Qué vas a hacer esta noche?"]] },
    { h: { en: "5. Present simple: timetables", es: "5. Presente simple: horarios" }, stage: 5,
      p: { en: "Trains, flights, classes, shows, opening hours: the <b>present simple</b>, even for tomorrow.", es: "Trenes, vuelos, clases, funciones, horarios de atención: el <b>presente simple</b>, aunque sea mañana." },
      ex: [["The train leaves at 7:15 tomorrow.", "El tren sale mañana a las 7:15."], ["What time does the movie start?", "¿A qué hora empieza la película?"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I will to call you.", "I’ll call you.", { en: "No to after will.", es: "Sin to después de will." }],
        ["I going to study.", "I’m going to study.", { en: "Don’t forget am / is / are.", es: "No olvides am / is / are." }],
        ["I’m going to studying.", "I’m going to study.", { en: "going to + base verb, no -ing.", es: "going to + verbo base, sin -ing." }],
        ["Tomorrow I meet Ana for lunch.", "Tomorrow I’m meeting Ana for lunch.", { en: "Plans with people → present continuous.", es: "Planes con otras personas → presente continuo." }],
        ["I’ll call you when I will arrive.", "I’ll call you when I arrive.", { en: "After when / as soon as: present simple.", es: "Después de when / as soon as: presente simple." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["That bag looks heavy. ___ help you. (I / will)", "I’ll", { en: "An offer → will.", es: "Una oferta → will." }],
        ["Look at the sky! It’s ___ rain.", "going to", { en: "You can see it → going to.", es: "Lo ves venir → going to." }],
        ["The bus ___ at 8 tomorrow. (leave)", "leaves", { en: "A timetable → present simple.", es: "Un horario → presente simple." }]
      ] }
  ],
  adv: [
    { h: { en: "Future continuous: will be + -ing", es: "Futuro continuo: will be + -ing" },
      p: { en: "Something <b>in progress</b> at a moment in the future. Also a polite way to ask about plans: <i>Will you be using the car tonight?</i>",
           es: "Algo <b>en progreso</b> en un momento del futuro. También es una forma educada de preguntar por planes: <i>Will you be using the car tonight?</i>" },
      ex: [["This time tomorrow, I’ll be lying on a beach.", "Mañana a esta hora voy a estar tirado en la playa."], ["Don’t call at 8. We’ll be having dinner.", "No llames a las 8. Vamos a estar comiendo."]] },
    { h: { en: "Future perfect: will have + past participle", es: "Futuro perfecto: will have + participio" },
      p: { en: "Something <b>finished before</b> a future moment (often with <b>by</b>). For how long: <b>will have been + -ing</b>.",
           es: "Algo <b>terminado antes</b> de un momento futuro (muchas veces con <b>by</b>). Para cuánto tiempo: <b>will have been + -ing</b>." },
      ex: [["By the time you arrive, we’ll have finished the cake.", "Cuando llegues, ya nos vamos a haber comido la torta."], ["By June, she’ll have been studying English for two years.", "En junio va a cumplir dos años estudiando inglés."]] },
    { h: { en: "about to, due to, bound to", es: "about to, due to, bound to" },
      p: { en: "<b>be about to</b> = very, very soon · <b>be due</b> = scheduled · <b>be bound to</b> = almost certain.",
           es: "<b>be about to</b> = muy, muy pronto · <b>be due</b> = programado · <b>be bound to</b> = casi seguro." },
      ex: [["Quick, the train is about to leave!", "¡Rápido, el tren está por salir!"], ["She’s so talented, she’s bound to succeed.", "Tiene tanto talento que seguro le va a ir bien."]] },
    { h: { en: "when, as soon as + present", es: "when, as soon as + presente" },
      p: { en: "In a time clause about the future, use the <b>present simple</b>, not will.", es: "En una frase de tiempo sobre el futuro, usa el <b>presente simple</b>, no will." },
      ex: [["I’ll text you when I arrive.", "Te escribo cuando llegue."], ["As soon as she gets here, we’ll start.", "Apenas llegue, empezamos."]] }
  ]
}
,
pcc: {
  name: { en: "Past continuous vs present perfect continuous", es: "Pasado continuo vs presente perfecto continuo" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Both forms use <b>-ing</b> for an action that goes on for a while. The question is <b>when</b>: <i>I was waiting</i> = at a moment in the past (it’s over). <i>I’ve been waiting</i> = from the past <b>up to now</b> (I’m still waiting, or I just stopped).",
           es: "Las dos formas usan <b>-ing</b> para una acción que dura un rato. La pregunta es <b>cuándo</b>: <i>I was waiting</i> = en un momento del pasado (ya terminó). <i>I’ve been waiting</i> = desde el pasado <b>hasta ahora</b> (sigo esperando, o recién paré)." } },
    { h: { en: "1. Past continuous: was / were + -ing", es: "1. Pasado continuo: was / were + -ing" }, stage: 1, key: true,
      p: { en: "An action <b>in progress at a moment in the past</b>: <b>I / he / she / it was</b>, <b>you / we / they were</b> + -ing. Great for setting the scene in a story.", es: "Una acción <b>en progreso en un momento del pasado</b>: <b>I / he / she / it was</b>, <b>you / we / they were</b> + -ing. Ideal para describir la escena de una historia." },
      ex: [["At 8 last night, I was cooking dinner.", "Anoche a las 8 estaba cocinando."], ["What were you doing at 9?", "¿Qué estabas haciendo a las 9?"], ["It was raining when I left.", "Estaba lloviendo cuando salí."]] },
    { h: { en: "2. Interrupted: when and while", es: "2. Interrumpida: when y while" }, stage: 2, key: true,
      p: { en: "The long action → <b>was / were + -ing</b>. The short action that interrupts it → <b>past simple</b>. <b>while</b> + the long one, <b>when</b> + the short one.", es: "La acción larga → <b>was / were + -ing</b>. La acción corta que la interrumpe → <b>pasado simple</b>. <b>while</b> + la larga, <b>when</b> + la corta." },
      ex: [["I was taking a shower when the phone rang.", "Me estaba duchando cuando sonó el teléfono."], ["While I was walking home, I saw an old friend.", "Mientras caminaba a casa, vi a un viejo amigo."]] },
    { h: { en: "3. Present perfect continuous: how long", es: "3. Presente perfecto continuo: cuánto tiempo" }, stage: 3, key: true,
      p: { en: "Started in the past and <b>still going now</b>: <b>have / has been + -ing</b>, often with <b>for</b>, <b>since</b>, <b>all day</b>, <b>How long…?</b> In Spanish you say <i>llevo… / hace…</i>, but in English it’s never the present: <i>I’m waiting for an hour</i> ✗.", es: "Empezó en el pasado y <b>sigue ahora</b>: <b>have / has been + -ing</b>, muchas veces con <b>for</b>, <b>since</b>, <b>all day</b>, <b>How long…?</b> En español dices <i>llevo… / hace…</i>, pero en inglés nunca es presente: <i>I’m waiting for an hour</i> ✗." },
      ex: [["I’ve been waiting for 30 minutes!", "¡Llevo 30 minutos esperando!"], ["How long have you been living here?", "¿Hace cuánto que vives aquí?"], ["She’s been studying English since 2022.", "Estudia inglés desde 2022."]] },
    { h: { en: "4. A result you can see", es: "4. Un resultado que se ve" }, stage: 4,
      p: { en: "An activity that <b>just stopped</b>, and you can see (or hear, or smell) the result now: <b>have / has been + -ing</b>.", es: "Una actividad que <b>recién terminó</b> y cuyo resultado se ve (o se escucha, o se huele) ahora: <b>have / has been + -ing</b>." },
      ex: [["You’re all wet! Have you been swimming?", "¡Estás empapado! ¿Estuviste nadando?"], ["Her eyes are red. She’s been crying.", "Tiene los ojos rojos. Ha estado llorando."]] },
    { h: { en: "5. Then or up to now?", es: "5. ¿Entonces o hasta ahora?" }, stage: 5, key: true,
      table: [
        [{ en: "then", es: "entonces" }, "at 6 yesterday · when you called", "I <b>was working</b>."],
        [{ en: "up to now", es: "hasta ahora" }, "for · since · all day · lately", "I’<b>ve been working</b>."]
      ] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I’m waiting for you for an hour.", "I’ve been waiting for you for an hour.", { en: "for / since up to now → have been + -ing, not the present.", es: "for / since hasta ahora → have been + -ing, no el presente." }],
        ["I was living here since 2020.", "I’ve been living here since 2020.", { en: "Still living here → have been.", es: "Todavía vives aquí → have been." }],
        ["At 8 last night I’ve been cooking.", "At 8 last night I was cooking.", { en: "A finished past moment → was + -ing.", es: "Un momento pasado terminado → was + -ing." }],
        ["They was playing.", "They were playing.", { en: "you / we / they → were.", es: "you / we / they → were." }],
        ["I’ve been study.", "I’ve been studying.", { en: "been + -ing.", es: "been + -ing." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["At 9 last night, I ___ TV. (watch)", "was watching", { en: "A past moment → was + -ing.", es: "Un momento pasado → was + -ing." }],
        ["I’ve ___ for you for an hour! (wait)", "been waiting", { en: "Up to now → have been + -ing.", es: "Hasta ahora → have been + -ing." }],
        ["I was cooking when the phone ___. (ring)", "rang", { en: "The short action → past simple.", es: "La acción corta → pasado simple." }]
      ] }
  ],
  adv: [
    { h: { en: "Past perfect continuous: had been + -ing", es: "Pasado perfecto continuo: had been + -ing" },
      p: { en: "The same idea as <i>have been + -ing</i>, but <b>up to a moment in the past</b>.", es: "La misma idea que <i>have been + -ing</i>, pero <b>hasta un momento del pasado</b>." },
      ex: [["I’d been waiting for an hour when the bus finally came.", "Llevaba una hora esperando cuando por fin llegó la micro."], ["She was tired because she’d been studying all night.", "Estaba cansada porque había estudiado toda la noche."]] },
    { h: { en: "Verbs that don’t take -ing", es: "Verbos que no llevan -ing" },
      p: { en: "<b>know</b>, <b>have</b> (= own), <b>believe</b>, <b>like</b>, <b>want</b>, <b>understand</b>… use the present perfect simple instead: <b>have known</b>, not <i>have been knowing</i>.", es: "<b>know</b>, <b>have</b> (= tener), <b>believe</b>, <b>like</b>, <b>want</b>, <b>understand</b>… usan el presente perfecto simple: <b>have known</b>, no <i>have been knowing</i>." },
      ex: [["How long have you known each other?", "¿Hace cuánto que se conocen?"], ["I’ve had this car since 2019.", "Tengo este auto desde 2019."]] },
    { h: { en: "How many or how long?", es: "¿Cuántos o cuánto tiempo?" },
      p: { en: "A number, something finished → <b>have done</b>. How long, still going → <b>have been doing</b>.", es: "Un número, algo terminado → <b>have done</b>. Cuánto tiempo, sigue → <b>have been doing</b>." },
      ex: [["I’ve read three books this month.", "Este mes he leído tres libros."], ["I’ve been reading this book all week.", "Llevo toda la semana leyendo este libro."]] }
  ]
}
,
get: {
  name: { en: "The verb get", es: "El verbo get" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "<b>get</b> is one of the most used verbs in English, and it changes meaning with the words around it: <i>get an email</i> (receive), <i>get tired</i> (become), <i>get home</i> (arrive), <i>get along</i> (a phrasal verb). Past: <b>got</b>. After have: <b>got</b> (UK) or <b>gotten</b> (US).",
           es: "<b>get</b> es uno de los verbos más usados en inglés y cambia de significado según las palabras que lo acompañan: <i>get an email</i> (recibir), <i>get tired</i> (ponerse), <i>get home</i> (llegar), <i>get along</i> (un phrasal verb). Pasado: <b>got</b>. Después de have: <b>got</b> (Reino Unido) o <b>gotten</b> (EE.UU.)." } },
    { h: { en: "1. get = receive, buy, bring", es: "1. get = recibir, comprar, traer" }, stage: 1, key: true,
      p: { en: "With a thing after it, <b>get</b> usually means <b>receive</b>, <b>buy</b>, <b>obtain</b> or <b>bring</b>.", es: "Con una cosa después, <b>get</b> suele significar <b>recibir</b>, <b>comprar</b>, <b>conseguir</b> o <b>traer</b>." },
      ex: [["I got your message.", "Recibí tu mensaje."], ["Can you get some bread?", "¿Puedes comprar pan?"], ["She got a new job.", "Consiguió un trabajo nuevo."]] },
    { h: { en: "2. get = become", es: "2. get = ponerse, volverse" }, stage: 2, key: true,
      p: { en: "<b>get + an adjective</b> = a change. Spanish often uses a verb with <i>-se</i> here: <i>cansarse</i> = get tired, <i>casarse</i> = get married, <i>perderse</i> = get lost.", es: "<b>get + adjetivo</b> = un cambio. En español muchas veces es un verbo con <i>-se</i>: cansarse = get tired, casarse = get married, perderse = get lost." },
      ex: [["It’s getting dark.", "Está oscureciendo."], ["I always get nervous.", "Siempre me pongo nervioso."], ["They got married in 2019.", "Se casaron en 2019."]] },
    { h: { en: "3. get = arrive or move", es: "3. get = llegar o moverse" }, stage: 3, key: true,
      table: [
        [{ en: "arrive", es: "llegar" }, "get to work · get home · get there", "No <b>to</b> before home / there."],
        [{ en: "car, taxi", es: "auto, taxi" }, "get in · get out of", "Get in the car!"],
        [{ en: "bus, train, plane", es: "micro, tren, avión" }, "get on · get off", "Get off at the next stop."],
        [{ en: "bed", es: "cama" }, "get up · get out of bed", "I get up at 7."]
      ] },
    { h: { en: "4. Phrasal verbs with get", es: "4. Phrasal verbs con get" }, stage: 4,
      table: [
        [{ en: "get along (with)", es: "get along (with)" }, "be friendly with · llevarse bien", "I get along with my sister."],
        [{ en: "get over", es: "get over" }, "recover from · superar", "It took me months to get over it."],
        [{ en: "get back", es: "get back" }, "return · volver", "When did you get back?"],
        [{ en: "get by", es: "get by" }, "manage · arreglárselas", "I don’t earn much, but I get by."],
        [{ en: "get rid of", es: "get rid of" }, "throw away · deshacerse de", "Let’s get rid of these boxes."]
      ] },
    { h: { en: "5. Everyday expressions", es: "5. Expresiones de todos los días" }, stage: 5, key: true,
      ex: [["I don’t get it.", "No entiendo."], ["I’m getting ready.", "Me estoy preparando."], ["Let’s get started!", "¡Empecemos!"], ["I’ll get it! (the phone, the door)", "¡Yo contesto! / ¡Yo abro!"]] },
    { h: { en: "7. When it’s NOT get: reach, make, take", es: "7. Cuando NO es get: reach, make, take" }, stage: 7, key: true,
      table: [
        [{ en: "reach", es: "llegar a, lograr" }, "reach an agreement · reach a goal", "We finally reached an agreement."],
        [{ en: "make", es: "tomar, cometer, hacer" }, "make a decision · make a mistake · make progress · make friends", "I need to make a decision."],
        [{ en: "take", es: "aprovechar, dar, tomar" }, "take advantage of · take an exam · take notes", "Take advantage of the sale!"]
      ] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["We got an agreement.", "We reached an agreement.", { en: "llegar a un acuerdo → reach an agreement.", es: "llegar a un acuerdo → reach an agreement." }],
        ["I have to get a decision.", "I have to make a decision.", { en: "tomar una decisión → make a decision.", es: "tomar una decisión → make a decision." }],
        ["I getted a new phone.", "I got a new phone.", { en: "Past of get → got.", es: "Pasado de get → got." }],
        ["I got to home at 11.", "I got home at 11.", { en: "No to before home or there.", es: "Sin to antes de home o there." }],
        ["What time do you arrive to work?", "What time do you get to work?", { en: "get to work, or arrive AT work.", es: "get to work, o arrive AT work." }],
        ["Get on the car.", "Get in the car.", { en: "Car or taxi → get in. Bus, train, plane → get on.", es: "Auto o taxi → get in. Micro, tren, avión → get on." }],
        ["I am getting nervous always.", "I always get nervous.", { en: "A habit → present simple: get.", es: "Un hábito → presente simple: get." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["I ___ your email yesterday. (get)", "got", { en: "Past → got.", es: "Pasado → got." }],
        ["It’s ___ cold. Close the window. (get)", "getting", { en: "A change happening now → getting.", es: "Un cambio que pasa ahora → getting." }],
        ["What time did you get ___ ? (casa)", "home", { en: "get home, no to.", es: "get home, sin to." }]
      ] }
  ],
  adv: [
    { h: { en: "get something done", es: "get + cosa + participio" },
      p: { en: "Someone does it <b>for you</b>: <b>get + thing + past participle</b>.", es: "Otra persona lo hace <b>por ti</b>: <b>get + cosa + participio</b>." },
      ex: [["I got my car fixed.", "Me arreglaron el auto. (lo llevé a arreglar)"], ["You should get your eyes checked.", "Deberías hacerte revisar la vista."]] },
    { h: { en: "get used to + -ing", es: "get used to + -ing" },
      p: { en: "<b>get used to</b> = acostumbrarse. After it: a noun or <b>-ing</b>, never the base form.", es: "<b>get used to</b> = acostumbrarse. Después: un sustantivo o <b>-ing</b>, nunca la forma base." },
      ex: [["I’m getting used to working from home.", "Me estoy acostumbrando a trabajar desde la casa."]] },
    { h: { en: "get + past participle, and have got", es: "get + participio, y have got" },
      p: { en: "<b>got fired</b>, <b>got promoted</b>, <b>got cancelled</b> = something happened to you. <b>I’ve got</b> = <b>I have</b> (very common in the UK).", es: "<b>got fired</b>, <b>got promoted</b>, <b>got cancelled</b> = algo te pasó. <b>I’ve got</b> = <b>I have</b> (muy común en el Reino Unido)." },
      ex: [["He got fired.", "Lo despidieron."], ["I’ve got a headache.", "Tengo dolor de cabeza."]] }
  ]
}
,
wo: {
  name: { en: "Word order and object pronouns", es: "Orden de las palabras y pronombres de objeto" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "In Spanish you can move words around (<i>lo vi ayer</i>, <i>es importante</i>). English is strict: <b>subject + verb + object</b>, always a subject, and pronouns like <b>him, her, them</b> go <b>after</b> the verb.",
           es: "En español puedes mover las palabras (<i>lo vi ayer</i>, <i>es importante</i>). El inglés es estricto: <b>sujeto + verbo + objeto</b>, siempre con sujeto, y los pronombres como <b>him, her, them</b> van <b>después</b> del verbo." } },
    { h: { en: "1. Subject + verb + object", es: "1. Sujeto + verbo + objeto" }, stage: 1, key: true,
      p: { en: "The subject goes first, then the verb, then the object. <b>Very much</b> and <b>well</b> go after the object.", es: "Primero el sujeto, después el verbo y después el objeto. <b>Very much</b> y <b>well</b> van después del objeto." },
      ex: [["I drink coffee every morning.", "Tomo café todas las mañanas."], ["I like my job very much.", "Me gusta mucho mi trabajo."], ["She speaks English well.", "Ella habla bien inglés."]] },
    { h: { en: "2. Never drop the subject: it and there", es: "2. Nunca omitas el sujeto: it y there" }, stage: 2, key: true,
      p: { en: "Weather, time, distance, opinions: <b>it</b>. Something exists (hay): <b>there is / there are</b>.", es: "Clima, hora, distancia, opiniones: <b>it</b>. Algo existe (hay): <b>there is / there are</b>." },
      ex: [["It’s raining.", "Está lloviendo."], ["It’s important to practice.", "Es importante practicar."], ["There’s a café near my house.", "Hay un café cerca de mi casa."]] },
    { h: { en: "3. Object pronouns", es: "3. Pronombres de objeto" }, stage: 3, key: true,
      table: [
        [{ en: "subject", es: "sujeto" }, "I · you · he · she · it · we · they", "<b>I</b> see Ana."],
        [{ en: "object", es: "objeto" }, "me · you · him · her · it · us · them", "Ana sees <b>me</b>."]
      ] },
    { h: { en: "4. Where the pronoun goes", es: "4. Dónde va el pronombre" }, stage: 4,
      p: { en: "<b>After</b> the verb, never before it like in Spanish (<i>lo vi</i>).", es: "<b>Después</b> del verbo, nunca antes como en español (<i>lo vi</i>)." },
      ex: [["I saw him yesterday.", "Lo vi ayer."], ["Can you help me?", "¿Me puedes ayudar?"], ["Where did you buy it?", "¿Dónde lo compraste?"]] },
    { h: { en: "5. Two objects", es: "5. Dos objetos" }, stage: 5,
      p: { en: "<b>give + person + thing</b> (give her the book) or <b>give + thing + to + person</b> (give it to her). With <b>it / them</b>, use <b>to</b>. <b>explain</b> and <b>say</b> always need <b>to</b>.", es: "<b>give + persona + cosa</b> (give her the book) o <b>give + cosa + to + persona</b> (give it to her). Con <b>it / them</b>, usa <b>to</b>. <b>explain</b> y <b>say</b> siempre llevan <b>to</b>." },
      ex: [["I sent her an email.", "Le mandé un correo."], ["Give it to me, please.", "Dámelo, por favor."], ["Can you explain it to me?", "¿Me lo puedes explicar?"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["Is raining.", "It’s raining.", { en: "English always needs a subject.", es: "En inglés siempre necesitas un sujeto." }],
        ["I him saw.", "I saw him.", { en: "The pronoun goes after the verb.", es: "El pronombre va después del verbo." }],
        ["I like very much my job.", "I like my job very much.", { en: "very much goes after the object.", es: "very much va después del objeto." }],
        ["Has a café near my house.", "There’s a café near my house.", { en: "hay = there is / there are.", es: "hay = there is / there are." }],
        ["Can you explain me this?", "Can you explain this to me?", { en: "explain something to someone.", es: "explain algo to alguien." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["___ cold today. (it / be)", "It’s", { en: "Never drop the subject.", es: "Nunca omitas el sujeto." }],
        ["Pedro? I saw ___ yesterday. (he)", "him", { en: "he → him.", es: "he → him." }],
        ["That’s mine! Give it ___ me.", "to", { en: "give it to me.", es: "give it to me." }]
      ] }
  ],
  adv: [
    { h: { en: "Phrasal verbs: the pronoun goes in the middle", es: "Phrasal verbs: el pronombre va al medio" },
      p: { en: "With a noun, both are fine: <i>turn off the light / turn the light off</i>. With a pronoun, only the middle: <b>turn it off</b> (not <i>turn off it</i>).",
           es: "Con un sustantivo sirven los dos: <i>turn off the light / turn the light off</i>. Con un pronombre, solo al medio: <b>turn it off</b> (no <i>turn off it</i>)." },
      ex: [["It’s too loud. Can you turn it down?", "Está muy fuerte. ¿Lo puedes bajar?"], ["I don’t know this word. I’ll look it up.", "No conozco esta palabra. La voy a buscar."]] },
    { h: { en: "it as an empty object", es: "it como objeto vacío" },
      p: { en: "<b>find it + adjective + to…</b>, <b>make it clear that…</b>, <b>I’d appreciate it if…</b>", es: "<b>find it + adjetivo + to…</b>, <b>make it clear that…</b>, <b>I’d appreciate it if…</b>" },
      ex: [["I find it hard to wake up early.", "Me cuesta levantarme temprano."], ["I’d appreciate it if you could call me back.", "Te agradecería si me pudieras llamar de vuelta."]] },
    { h: { en: "Prepositions at the end of questions", es: "Preposiciones al final de las preguntas" },
      p: { en: "In everyday English the preposition goes at the end: <b>Who did you go with?</b> <b>What are you talking about?</b>", es: "En el inglés de todos los días la preposición va al final: <b>Who did you go with?</b> <b>What are you talking about?</b>" },
      ex: [["Who did you go to the party with?", "¿Con quién fuiste a la fiesta?"], ["Where are you from?", "¿De dónde eres?"]] },
    { h: { en: "Never, rarely, not only + question order", es: "Never, rarely, not only + orden de pregunta" },
      p: { en: "At the start of a sentence (formal or for emphasis), these words use question order.", es: "Al comienzo de una oración (formal o para dar énfasis), estas palabras usan el orden de pregunta." },
      ex: [["Never have I seen such a beautiful place.", "Nunca he visto un lugar tan lindo."], ["Rarely do I drink coffee after 6.", "Casi nunca tomo café después de las 6."]] }
  ]
}
,
sa: {
  name: { en: "Short answers", es: "Respuestas cortas" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "In English we rarely answer with just <b>yes</b> or <b>no</b>: we add the subject and the <b>first verb of the question</b>. <i>Do you like it?</i> → <b>Yes, I do.</b> Spanish says “sí, me gusta”, so learners often say “Yes, I like”, which sounds wrong.",
           es: "En inglés casi nunca respondemos solo <b>yes</b> o <b>no</b>: agregamos el sujeto y el <b>primer verbo de la pregunta</b>. <i>Do you like it?</i> → <b>Yes, I do.</b> En español decimos “sí, me gusta”, por eso muchos dicen “Yes, I like”, que suena mal." } },
    { h: { en: "The rule", es: "La regla" }, stage: 1, key: true,
      table: [
        [{ en: "Are you…? / Is she…?", es: "Are you…? / Is she…?" }, "Yes, I am. · No, she isn’t.", "be → be"],
        [{ en: "Do you…? / Does he…?", es: "Do you…? / Does he…?" }, "Yes, I do. · No, he doesn’t.", "do → do (not the verb)"],
        [{ en: "Did you…?", es: "Did you…?" }, "Yes, I did. · No, I didn’t.", "did → did, for everybody"],
        [{ en: "Have you…? / Can you…? / Will you…?", es: "Have you…? / Can you…? / Will you…?" }, "Yes, I have. · No, I can’t. · Yes, I will.", "repeat the first verb"]
      ] },
    { h: { en: "Don’t contract a YES", es: "No contraigas un SÍ" }, stage: 4, key: true,
      p: { en: "In a yes short answer the verb is the last word, so it can’t be contracted: <b>Yes, I am</b> (not “Yes, I’m”), <b>Yes, I will</b> (not “Yes, I’ll”). In a no answer you can: <b>No, I’m not</b>, <b>No, it isn’t</b>.", es: "En un sí corto el verbo es la última palabra, así que no se contrae: <b>Yes, I am</b> (no “Yes, I’m”), <b>Yes, I will</b> (no “Yes, I’ll”). En un no sí se puede: <b>No, I’m not</b>, <b>No, it isn’t</b>." },
      ex: [["Are you ready? Yes, I am.", "¿Estás listo? Sí."], ["Will you come? Yes, I will.", "¿Vas a venir? Sí."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["Do you like coffee? Yes, I like.", "Yes, I do.", { en: "Answer with do, not with the verb.", es: "Se responde con do, no con el verbo." }],
        ["Are you tired? Yes, I’m.", "Yes, I am.", { en: "Never contract a yes short answer.", es: "Un sí corto nunca se contrae." }],
        ["Did you see it? Yes, I saw.", "Yes, I did.", { en: "Did → did.", es: "Did → did." }],
        ["Does she know? No, she don’t.", "No, she doesn’t.", { en: "He / she / it → doesn’t.", es: "He / she / it → doesn’t." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["“Do you speak French?” “No, I ___.”", "don't", { en: "Do → No, I don’t.", es: "Do → No, I don’t." }],
        ["“Did you call her?” “Yes, I ___.”", "did", { en: "Did → Yes, I did.", es: "Did → Yes, I did." }],
        ["“Can you swim?” “Yes, I ___.”", "can", { en: "Can → Yes, I can.", es: "Can → Yes, I can." }]
      ] }
  ],
  adv: [
    { h: { en: "So do I / Neither do I", es: "So do I / Neither do I (yo también / yo tampoco)" },
      p: { en: "Agree with <b>So + verb + I</b> after a positive sentence and <b>Neither + verb + I</b> after a negative one, using the same verb as the other person.", es: "Para estar de acuerdo usa <b>So + verbo + I</b> después de una oración positiva y <b>Neither + verbo + I</b> después de una negativa, con el mismo verbo de la otra persona." },
      ex: [["I love coffee. So do I!", "Me encanta el café. ¡A mí también!"], ["I can’t swim. Neither can I.", "No sé nadar. Yo tampoco."], ["I went there. So did I.", "Fui. Yo también."]] },
    { h: { en: "I think so / I hope not", es: "I think so / I hope not" },
      p: { en: "<b>I think so</b> = creo que sí · <b>I don’t think so</b> = creo que no · <b>I hope so</b> / <b>I hope not</b> = espero que sí / que no.", es: "<b>I think so</b> = creo que sí · <b>I don’t think so</b> = creo que no · <b>I hope so</b> / <b>I hope not</b> = espero que sí / que no." } }
  ]
}
,
art: {
  name: { en: "Articles: a, an, the", es: "Artículos: a, an, the" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "English has <b>a / an</b> (one of many, un / una) and <b>the</b> (the one we both know, el / la / los / las). The big difference with Spanish: for things <b>in general</b>, English uses <b>no article</b>: <i>I love dogs</i>, <i>Coffee is expensive</i>.",
           es: "El inglés tiene <b>a / an</b> (uno cualquiera: un / una) y <b>the</b> (el que los dos conocemos: el / la / los / las). La gran diferencia con el español: para cosas <b>en general</b>, el inglés <b>no usa artículo</b>: <i>I love dogs</i>, <i>Coffee is expensive</i>." } },
    { h: { en: "1. a or an: listen to the sound", es: "1. a o an: escucha el sonido" }, stage: 1, key: true,
      p: { en: "<b>an</b> before a vowel <b>sound</b>, <b>a</b> before a consonant <b>sound</b>. It’s the sound, not the letter.", es: "<b>an</b> antes de un <b>sonido</b> de vocal, <b>a</b> antes de un <b>sonido</b> de consonante. Importa el sonido, no la letra." },
      ex: [["an apple · an hour · an MBA", "la h de hour no suena"], ["a university · a European · a hotel", "university suena “you…”"]] },
    { h: { en: "2. a / an or the", es: "2. a / an o the" }, stage: 2, key: true,
      table: [
        [{ en: "first time / one of many", es: "primera vez / uno cualquiera" }, "I have a dog.", "a / an"],
        [{ en: "we know which one", es: "sabemos cuál" }, "The dog is called Max.", "the"],
        [{ en: "the only one", es: "el único" }, "the sun · the president · the best", "the"]
      ] },
    { h: { en: "3. In general: no article", es: "3. En general: sin artículo" }, stage: 3, key: true,
      p: { en: "Plurals and uncountable nouns <b>in general</b> take no article. Also languages, sports, meals and school subjects.", es: "Plurales e incontables <b>en general</b> van sin artículo. También idiomas, deportes, comidas del día y ramos." },
      ex: [["I love dogs.", "Me encantan los perros."], ["Life is short.", "La vida es corta."], ["I have breakfast at 8.", "Tomo desayuno a las 8."]] },
    { h: { en: "4. Places", es: "4. Lugares" }, stage: 4,
      table: [
        [{ en: "no the", es: "sin the" }, "Chile · Santiago · Lake Titicaca · Google", "most countries, cities, companies"],
        [{ en: "the", es: "con the" }, "the US · the UK · the Netherlands", "States, Kingdom, plurals"],
        [{ en: "the", es: "con the" }, "the Pacific · the Andes · the Amazon", "oceans, mountain ranges, rivers"],
        [{ en: "no the", es: "sin the" }, "at home · at work · go to bed", "fixed expressions"]
      ] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["The life is beautiful.", "Life is beautiful.", { en: "In general → no the.", es: "En general → sin the." }],
        ["I love the nature.", "I love nature.", { en: "In general → no the.", es: "En general → sin the." }],
        ["She is teacher.", "She is a teacher.", { en: "Jobs need a / an.", es: "Las profesiones llevan a / an." }],
        ["I waited a hour.", "I waited an hour.", { en: "The h is silent → an.", es: "La h no suena → an." }],
        ["I'm going to the bed.", "I'm going to bed.", { en: "go to bed (no the).", es: "go to bed (sin the)." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["I waited for ___ hour.", "an", { en: "h silent → an.", es: "h muda → an." }],
        ["___ sun is hot today.", "The", { en: "Only one → the.", es: "Uno solo → the." }],
        ["She's ___ engineer.", "an", { en: "Job + vowel sound → an.", es: "Profesión + vocal → an." }]
      ] }
  ],
  adv: [
    { h: { en: "a = per, what a…!", es: "a = por, What a…!" },
      ex: [["twice a week · $20 an hour · 2,000 pesos a kilo", "dos veces por semana · 20 dólares la hora"], ["What a beautiful day!", "¡Qué día más lindo!"]] },
    { h: { en: "the + adjective, the only, the first", es: "the + adjetivo, the only, the first" },
      ex: [["The rich should pay more.", "Los ricos deberían pagar más."], ["He's the only one who knows.", "Es el único que sabe."], ["the Smiths", "la familia Smith"]] },
    { h: { en: "a few / a little vs few / little", es: "a few / a little vs few / little" },
      p: { en: "<b>a few / a little</b> = some, enough (positive). <b>few / little</b> = not many, not much (negative).", es: "<b>a few / a little</b> = algunos, suficiente (positivo). <b>few / little</b> = pocos, poco (negativo)." } }
  ]
}
,
cond: {
  name: { en: "Conditionals", es: "Condicionales" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Conditionals are <b>if</b> sentences. The verb tenses tell how real the situation is: always true, possible in the future, imaginary now, or imaginary in the past.",
           es: "Los condicionales son oraciones con <b>if</b>. Los tiempos verbales muestran qué tan real es la situación: siempre cierta, posible en el futuro, imaginaria ahora o imaginaria en el pasado." } },
    { h: { en: "The four types", es: "Los cuatro tipos" }, stage: 1, key: true,
      table: [
        [{ en: "0 · always true", es: "0 · siempre cierto" }, "If you heat ice, it melts.", "if + present, present"],
        [{ en: "1 · possible future", es: "1 · futuro posible" }, "If it rains, I’ll stay home.", "if + present, will"],
        [{ en: "2 · imaginary now", es: "2 · imaginario ahora" }, "If I had money, I’d travel.", "if + past, would"],
        [{ en: "3 · imaginary past", es: "3 · pasado imaginario" }, "If I had studied, I’d have passed.", "if + had done, would have done"]
      ] },
    { h: { en: "Never will after if", es: "Nunca will después de if" }, stage: 2, key: true,
      p: { en: "After <b>if</b> use the present for the future: <b>If it rains</b> (not “if it will rain”). <b>will</b> goes in the other half.", es: "Después de <b>if</b> se usa presente para el futuro: <b>If it rains</b> (no “if it will rain”). <b>will</b> va en la otra parte." } },
    { h: { en: "If I were you", es: "If I were you (si yo fuera tú)" }, stage: 3, key: true,
      p: { en: "To give advice: <b>If I were you, I’d…</b> <b>were</b> is the classic form for everybody; <b>was</b> is OK in conversation.", es: "Para dar consejos: <b>If I were you, I’d…</b> <b>were</b> es lo clásico para todos; <b>was</b> se acepta al hablar." },
      ex: [["If I were you, I’d take the job.", "Yo que tú, tomaría el trabajo."]] },
    { h: { en: "3rd conditional: regrets and “what if”", es: "3er condicional: arrepentimientos y “qué hubiera pasado”" }, stage: 4, key: true,
      p: { en: "The past can’t change, so we imagine it: <b>if + had + past participle</b>, <b>would have + past participle</b>. In speech: <i>If I’d known, I’d have come.</i>", es: "El pasado no se puede cambiar, así que lo imaginamos: <b>if + had + participio</b>, <b>would have + participio</b>. Hablando: <i>If I’d known, I’d have come.</i>" },
      ex: [["If I had studied, I would have passed.", "Si hubiera estudiado, habría aprobado."], ["If you had told me, I would have helped you.", "Si me hubieras dicho, te habría ayudado."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["If it will rain, I'll stay home.", "If it rains, I'll stay home.", { en: "No will after if.", es: "Sin will después de if." }],
        ["If I would have money, I would travel.", "If I had money, I would travel.", { en: "No would after if.", es: "Sin would después de if." }],
        ["If I would have known, I would have come.", "If I had known, I would have come.", { en: "After if → had + participle.", es: "Después de if → had + participio." }],
        ["If I had studied, I would pass.", "If I had studied, I would have passed.", { en: "Imaginary past → would have passed.", es: "Pasado imaginario → would have passed." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["If it ___ tomorrow, I'll stay home. (rain)", "rains", { en: "After if → present.", es: "Después de if → presente." }],
        ["If I ___ rich, I'd buy a boat. (be)", "were", { en: "Imaginary now → past.", es: "Imaginario ahora → pasado." }],
        ["If I had known, I ___ you. (call)", "would have called", { en: "Imaginary past → would have + participle.", es: "Pasado imaginario → would have + participio." }]
      ] }
  ],
  adv: [
    { h: { en: "unless, as long as", es: "unless, as long as" },
      ex: [["Unless you study, you won't pass.", "Si no estudias, no vas a aprobar."], ["You can go as long as you're back by 10.", "Puedes ir siempre que vuelvas antes de las 10."]] },
    { h: { en: "I wish / If only", es: "I wish / If only (ojalá)" },
      ex: [["I wish I had more time.", "Ojalá tuviera más tiempo."], ["I wish I hadn't said that.", "Ojalá no hubiera dicho eso."]] },
    { h: { en: "Mixed conditionals", es: "Condicionales mixtos" },
      p: { en: "Past cause, present result: <b>If I had taken that job, I would be in Madrid now.</b>", es: "Causa pasada, resultado ahora: <b>If I had taken that job, I would be in Madrid now.</b>" } }
  ]
}
,
pspp: {
  name: { en: "Past simple vs present perfect", es: "Past simple vs present perfect" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Both talk about the past. The <b>past simple</b> (<i>I went</i>) is for a <b>finished time</b>: yesterday, last year, in 2019, two days ago. The <b>present perfect</b> (<i>I’ve been</i>) connects the past with <b>now</b>: your experience up to now, news, results, or a time that isn’t over yet.",
           es: "Los dos hablan del pasado. El <b>past simple</b> (<i>I went</i>) es para un <b>tiempo terminado</b>: yesterday, last year, in 2019, two days ago. El <b>present perfect</b> (<i>I’ve been</i>) conecta el pasado con el <b>ahora</b>: tu experiencia hasta hoy, noticias, resultados o un tiempo que todavía no termina." } },
    { h: { en: "1. Finished or not finished?", es: "1. ¿Terminado o no?" }, stage: 1, key: true,
      table: [
        [{ en: "finished → past simple", es: "terminado → past simple" }, "I went to Mendoza last summer.", "yesterday, ago…"],
        [{ en: "up to now → present perfect", es: "hasta ahora → present perfect" }, "I’ve eaten sushi three times in my life.", "ever, so far…"]
      ] },
    { h: { en: "2. Experience → details", es: "2. Experiencia → detalles" }, stage: 2, key: true,
      p: { en: "Ask about the experience with the present perfect. As soon as you give details (when, where, how), switch to the past simple.", es: "Preguntas por la experiencia con present perfect. Apenas das detalles (cuándo, dónde, cómo), cambias a past simple." },
      ex: [["Have you ever been to Peru? Yes! I went in 2022.", "¿Has ido a Perú? ¡Sí! Fui en 2022."], ["Where did you stay?", "¿Dónde te quedaste?"]] },
    { h: { en: "3. Today, this week, this year", es: "3. Today, this week, this year" }, stage: 3, key: true,
      p: { en: "If that time is still going on → present perfect. If it’s over → past simple.", es: "Si ese tiempo sigue → present perfect. Si ya terminó → past simple." },
      ex: [["(10 am) I’ve had two coffees this morning.", "(10 am) Me he tomado dos cafés esta mañana."], ["(6 pm) I had two coffees this morning.", "(6 pm) Me tomé dos cafés esta mañana."]] },
    { h: { en: "4. News and results: just, already, yet", es: "4. Noticias y resultados: just, already, yet" }, stage: 4, key: true,
      p: { en: "News or a result you can see now → present perfect. The details → past simple. (In American English, just / already / yet also go with the past simple.)", es: "Una noticia o un resultado que se ve ahora → present perfect. Los detalles → past simple. (En inglés americano, just / already / yet también van con past simple.)" },
      ex: [["I’ve lost my keys! I lost them at the party.", "¡Perdí las llaves! Las perdí en la fiesta."], ["Have you finished yet? I’ve just started.", "¿Ya terminaste? Recién empecé."]] },
    { h: { en: "5. The Spanish trap", es: "5. La trampa del español" }, stage: 5, key: true,
      table: [
        [{ en: "vivo aquí hace 2 años", es: "vivo aquí hace 2 años" }, "I’ve lived here for 2 years.", "for"],
        [{ en: "lo conozco desde 2015", es: "lo conozco desde 2015" }, "I’ve known him since 2015.", "since"],
        [{ en: "llegué hace 2 días", es: "llegué hace 2 días" }, "I arrived 2 days ago.", "ago"]
      ] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I have gone to Mendoza last summer.", "I went to Mendoza last summer.", { en: "last summer → past simple.", es: "last summer → past simple." }],
        ["I live here since two years.", "I’ve lived here for two years.", { en: "Still true + for → present perfect.", es: "Sigue siendo cierto + for → present perfect." }],
        ["When have you arrived?", "When did you arrive?", { en: "When…? → past simple.", es: "When…? → past simple." }],
        ["Did you ever eat octopus?", "Have you ever eaten octopus?", { en: "Experience → present perfect.", es: "Experiencia → present perfect." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["I ___ to Cusco in 2023. (go)", "went", { en: "in 2023 → past simple.", es: "in 2023 → past simple." }],
        ["___ you ever been to Brazil?", "Have", { en: "Experience → present perfect.", es: "Experiencia → present perfect." }],
        ["I’ve known her ___ 2015.", "since", { en: "since + the starting point.", es: "since + el punto de inicio." }]
      ] }
  ],
  adv: [
    { h: { en: "since + past simple", es: "since + past simple" },
      ex: [["I’ve lived here since I moved from Lima.", "Vivo aquí desde que me mudé de Lima."]] },
    { h: { en: "the best … I’ve ever…", es: "the best … I’ve ever… (el mejor que he…)" },
      ex: [["This is the best pisco I’ve ever tasted.", "Es el mejor pisco que he probado."]] },
    { h: { en: "been vs gone", es: "been vs gone" },
      p: { en: "<b>She’s been to the bank</b> = she went and came back. <b>She’s gone to the bank</b> = she’s there now.", es: "<b>She’s been to the bank</b> = fue y volvió. <b>She’s gone to the bank</b> = está allá ahora." } }
  ]
}
,
prep: {
  name: { en: "Prepositions", es: "Preposiciones" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Prepositions are small words like <b>in, on, at, to, for</b>. Spanish often uses one word (<i>en</i>) where English uses three. There are a few clear rules, and some pairs you just learn together.",
           es: "Las preposiciones son palabras chicas como <b>in, on, at, to, for</b>. El español muchas veces usa una sola (<i>en</i>) donde el inglés usa tres. Hay reglas claras y algunas parejas que se aprenden juntas." } },
    { h: { en: "1. Time: at, on, in", es: "1. Tiempo: at, on, in" }, stage: 1, key: true,
      table: [
        [{ en: "at + clock time", es: "at + hora" }, "at 8 o'clock · at night", "at"],
        [{ en: "on + day or date", es: "on + día o fecha" }, "on Monday · on May 5th", "on"],
        [{ en: "in + month, year, season", es: "in + mes, año, estación" }, "in July · in 2020 · in the morning", "in"]
      ] },
    { h: { en: "2. No preposition", es: "2. Sin preposición" }, stage: 2, key: true,
      p: { en: "With <b>next, last, this, every, today, tomorrow, yesterday</b> → no preposition. <i>hace dos días</i> = <b>two days ago</b>.", es: "Con <b>next, last, this, every, today, tomorrow, yesterday</b> → sin preposición. <i>hace dos días</i> = <b>two days ago</b>." },
      ex: [["See you next week!", "¡Nos vemos la próxima semana!"], ["I called her two days ago.", "La llamé hace dos días."]] },
    { h: { en: "3. Place: in, on, at", es: "3. Lugar: in, on, at" }, stage: 3, key: true,
      table: [
        [{ en: "in = inside", es: "in = dentro" }, "in the fridge · in Chile · in the car", "in"],
        [{ en: "on = on a surface", es: "on = sobre una superficie" }, "on the table · on the wall · on the bus", "on"],
        [{ en: "at = a point or place", es: "at = un punto o lugar" }, "at the bus stop · at work · at a party", "at"]
      ] },
    { h: { en: "4. Movement", es: "4. Movimiento" }, stage: 4, key: true,
      p: { en: "<b>go to</b> a place · <b>arrive in</b> a city/country, <b>arrive at</b> a building (never “arrive to”) · <b>go home</b> (no “to”) · get <b>into</b> a car, get <b>on</b> a bus.", es: "<b>go to</b> un lugar · <b>arrive in</b> ciudad/país, <b>arrive at</b> edificio (nunca “arrive to”) · <b>go home</b> (sin “to”) · get <b>into</b> un auto, get <b>on</b> un bus." } },
    { h: { en: "5. for, since, during, until, by", es: "5. for, since, during, until, by" }, stage: 5, key: true,
      table: [
        [{ en: "for + how long", es: "for + duración" }, "for five years", "for"],
        [{ en: "since + starting point", es: "since + desde cuándo" }, "since 2020", "since"],
        [{ en: "during + an event", es: "during + evento" }, "during the movie", "during"],
        [{ en: "until = up to · by = no later than", es: "until = hasta · by = a más tardar" }, "open until 9 · send it by Friday", "until / by"]
      ] },
    { h: { en: "6–7. Word partners", es: "6–7. Parejas fijas" }, stage: 6, key: true,
      ex: [["good at · interested in · afraid of · married to", "bueno para · interesado en · miedo a · casado con"], ["depend on · wait for · listen to · look for", "depender de · esperar · escuchar · buscar"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["It depends of the weather.", "It depends on the weather.", { en: "depend on.", es: "depend on (nunca of)." }],
        ["She's married with a doctor.", "She's married to a doctor.", { en: "married to.", es: "married to (nunca with)." }],
        ["We arrived to Santiago.", "We arrived in Santiago.", { en: "arrive in a city.", es: "arrive in + ciudad." }],
        ["I dreamed with you.", "I dreamed about you.", { en: "dream about / of.", es: "dream about (nunca with)." }],
        ["Explain me this.", "Explain this to me.", { en: "explain something to someone.", es: "explain algo to alguien." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["The class starts ___ 8.", "at", { en: "Clock time → at.", es: "Hora → at." }],
        ["I've lived here ___ 2020.", "since", { en: "Starting point → since.", es: "Desde cuándo → since." }],
        ["It depends ___ you.", "on", { en: "depend on.", es: "depend on." }]
      ] }
  ],
  adv: [
    { h: { en: "Preposition at the end", es: "La preposición al final" },
      ex: [["Who are you talking to?", "¿Con quién hablas?"], ["This is the city I grew up in.", "Esta es la ciudad donde crecí."]] },
    { h: { en: "on time vs in time · at the end vs in the end", es: "on time vs in time · at the end vs in the end" },
      p: { en: "<b>on time</b> = punctual · <b>in time</b> = early enough · <b>at the end of</b> the movie · <b>in the end</b> = finally.", es: "<b>on time</b> = puntual · <b>in time</b> = a tiempo para algo · <b>at the end of</b> = al final de · <b>in the end</b> = finalmente." } },
    { h: { en: "Fixed phrases", es: "Frases fijas" },
      ex: [["by mistake · on purpose · on holiday · in my opinion", "sin querer · a propósito · de vacaciones · en mi opinión"]] }
  ]
}
,
cw: {
  name: { en: "Confused words", es: "Palabras que se confunden" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Spanish uses one verb where English uses two: <i>hacer</i> = make / do, <i>decir</i> = say / tell, <i>prestar</i> = borrow / lend, <i>ganar</i> = win / earn. The trick is knowing which one fits.",
           es: "El español usa un verbo donde el inglés usa dos: <i>hacer</i> = make / do, <i>decir</i> = say / tell, <i>prestar</i> = borrow / lend, <i>ganar</i> = win / earn. El truco es saber cuál va." } },
    { h: { en: "1. make or do?", es: "1. ¿make o do?" }, stage: 1, key: true,
      table: [
        [{ en: "make = create, produce", es: "make = crear, producir" }, "make a cake · a mistake · a decision · money · friends", "make"],
        [{ en: "do = tasks, activities", es: "do = tareas, actividades" }, "do homework · the dishes · exercise · your best · a favor", "do"]
      ] },
    { h: { en: "2. say, tell, speak, talk", es: "2. say, tell, speak, talk" }, stage: 2, key: true,
      table: [
        [{ en: "tell + person", es: "tell + persona" }, "Tell me the truth.", "tell"],
        [{ en: "say + words", es: "say + palabras" }, "She said hello.", "say"],
        [{ en: "speak + language", es: "speak + idioma" }, "Do you speak English?", "speak"],
        [{ en: "talk = conversation", es: "talk = conversar" }, "We talked for hours.", "talk"]
      ] },
    { h: { en: "3. borrow / lend · bring / take", es: "3. borrow / lend · bring / take" }, stage: 3, key: true,
      ex: [["Can I borrow your pen? / Can you lend me your pen?", "¿Me prestas tu lápiz? (yo recibo / tú das)"], ["Bring it here. / Take it there.", "Tráelo. / Llévalo."]] },
    { h: { en: "4. remember or remind?", es: "4. ¿remember o remind?" }, stage: 4, key: true,
      ex: [["I remember your name.", "Me acuerdo de tu nombre."], ["Remind me to call her.", "Recuérdame llamarla."], ["You remind me of my sister.", "Me recuerdas a mi hermana."]] },
    { h: { en: "5. see / look / watch · hear / listen", es: "5. see / look / watch · hear / listen" }, stage: 5, key: true,
      p: { en: "<b>see, hear</b> = it just happens to your eyes or ears. <b>look at, listen to</b> = on purpose. <b>watch</b> = something that moves for a while (TV, a game).", es: "<b>see, hear</b> = pasa solo. <b>look at, listen to</b> = a propósito. <b>watch</b> = algo que se mueve un rato (tele, un partido)." } },
    { h: { en: "6. win / earn · lose / miss", es: "6. win / earn · lose / miss" }, stage: 6, key: true,
      ex: [["win a game · earn money", "ganar un partido · ganar plata"], ["lose your keys · miss the bus · I miss you", "perder las llaves · perder el bus · te extraño"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I did a mistake.", "I made a mistake.", { en: "make a mistake.", es: "make a mistake." }],
        ["She said me the truth.", "She told me the truth.", { en: "tell + person.", es: "tell + persona." }],
        ["Can you borrow me your car?", "Can you lend me your car?", { en: "lend = give.", es: "lend = prestar (dar)." }],
        ["Remember me to call him.", "Remind me to call him.", { en: "remind someone.", es: "remind = recordarle a otro." }],
        ["I lost the bus.", "I missed the bus.", { en: "miss a bus.", es: "miss = perder un transporte." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["I have to ___ my homework.", "do", { en: "Tasks → do.", es: "Tareas → do." }],
        ["Can you ___ me your pen?", "lend", { en: "lend = give.", es: "lend = prestar." }],
        ["Hurry or we'll ___ the bus!", "miss", { en: "miss a bus.", es: "miss = perder el bus." }]
      ] }
  ],
  adv: [
    { h: { en: "rob / steal · rise / raise", es: "rob / steal · rise / raise" },
      ex: [["They robbed a bank. / Someone stole my phone.", "Asaltaron un banco. / Me robaron el celular."], ["Prices rise. / Raise your hand.", "Los precios suben. / Levanta la mano."]] },
    { h: { en: "False friends", es: "Falsos amigos" },
      p: { en: "<b>actually</b> = en realidad (actualmente = <b>currently</b>) · <b>attend</b> = asistir (assist = ayudar) · <b>sensitive</b> = sensible (sensible = sensato) · <b>I agree</b> (never “I am agree”).", es: "<b>actually</b> = en realidad (actualmente = <b>currently</b>) · <b>attend</b> = asistir (assist = ayudar) · <b>sensitive</b> = sensible (sensible = sensato) · <b>I agree</b> (nunca “I am agree”)." } }
  ]
}
,
prc: {
  name: { en: "Present continuous", es: "Present continuous" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The present continuous is for what's happening <b>right now</b> or <b>around now</b>: <i>I'm working</i>, <i>she's studying this week</i>. It's the English “estoy + -ando / -iendo”.",
           es: "El present continuous es para lo que está pasando <b>ahora</b> o <b>en estos días</b>: <i>I'm working</i>, <i>she's studying this week</i>. Es el “estoy + -ando / -iendo” del inglés." } },
    { h: { en: "1. How to make it", es: "1. Cómo se forma" }, stage: 1, key: true,
      table: [
        [{ en: "I", es: "I" }, "I'm working", "am"],
        [{ en: "he, she, it", es: "he, she, it" }, "She's cooking", "is"],
        [{ en: "you, we, they", es: "you, we, they" }, "They're talking", "are"]
      ] },
    { h: { en: "2. Spelling", es: "2. Ortografía" }, stage: 2, key: true,
      ex: [["make → making · write → writing", "la -e se va"], ["run → running · sit → sitting · swim → swimming", "se dobla la consonante"], ["lie → lying · study → studying", "-ie → -ying, la -y se queda"]] },
    { h: { en: "3. Negatives and questions", es: "3. Negativo y preguntas" }, stage: 3, key: true,
      ex: [["I'm not working. She isn't listening.", "No estoy trabajando. No está escuchando."], ["Are you coming? What are you doing?", "¿Vienes? ¿Qué estás haciendo?"]] },
    { h: { en: "4. Now or usually?", es: "4. ¿Ahora o normalmente?" }, stage: 4, key: true,
      table: [
        [{ en: "habit / fact → simple", es: "hábito / hecho → simple" }, "I usually walk to work.", "usually, every day"],
        [{ en: "now / these days → continuous", es: "ahora / estos días → continuous" }, "Today I'm taking the bus.", "now, today, this week"]
      ] },
    { h: { en: "6. Verbs that don't like -ing", es: "6. Verbos que no van con -ing" }, stage: 6, key: true,
      p: { en: "<b>know, understand, want, need, like, love, believe, remember, mean, cost, belong</b> describe states, not actions: <i>I know</i> (not I'm knowing).", es: "<b>know, understand, want, need, like, love, believe, remember, mean, cost, belong</b> son estados, no acciones: <i>I know</i> (no “I'm knowing”)." } },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I working now.", "I'm working now.", { en: "Don't forget am / is / are.", es: "No olvides am / is / are." }],
        ["I'm knowing the answer.", "I know the answer.", { en: "know → simple.", es: "know → simple." }],
        ["Where you are going?", "Where are you going?", { en: "Question: are + you + -ing.", es: "Pregunta: are + you + -ing." }],
        ["I'm go to the gym every day.", "I go to the gym every day.", { en: "Habit → present simple.", es: "Hábito → present simple." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["Shh! The baby ___. (sleep)", "is sleeping", { en: "Right now → continuous.", es: "Ahora → continuous." }],
        ["I ___ what you mean. (understand)", "understand", { en: "State verb → simple.", es: "Verbo de estado → simple." }],
        ["She usually ___ tea. (drink)", "drinks", { en: "usually → simple.", es: "usually → simple." }]
      ] }
  ],
  adv: [
    { h: { en: "always + continuous = annoying habit", es: "always + continuous = hábito molesto" },
      ex: [["She's always losing her keys!", "¡Siempre pierde las llaves!"]] },
    { h: { en: "be being = behaviour right now", es: "be being = cómo se comporta ahora" },
      ex: [["You're being really quiet today.", "Estás muy callado hoy."]] },
    { h: { en: "Verbs with two meanings", es: "Verbos con dos significados" },
      ex: [["I have a car. / I'm having lunch.", "Tengo auto. / Estoy almorzando."], ["I see. / I'm seeing the dentist tomorrow.", "Entiendo. / Voy al dentista mañana."]] }
  ]
}
,
mod: {
  name: { en: "Modal verbs", es: "Verbos modales" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Modal verbs (<b>can, must, should, might</b>…) go before another verb, with no <b>to</b> and no <b>-s</b>: <i>she can swim</i>. <b>have to</b> works like a normal verb: <i>she has to work</i>.", es: "Los modales (<b>can, must, should, might</b>…) van antes de otro verbo, sin <b>to</b> y sin <b>-s</b>: <i>she can swim</i>. <b>have to</b> funciona como verbo normal: <i>she has to work</i>." } },
    { h: { en: "1. can", es: "1. can" }, stage: 1, key: true,
      ex: [["I can swim. Can I sit here?", "Sé nadar. ¿Puedo sentarme?"]] },
    { h: { en: "2. have to / don't have to", es: "2. have to / don't have to" }, stage: 2, key: true,
      ex: [["I have to work. You don't have to pay.", "Tengo que trabajar. No tienes que pagar."]] },
    { h: { en: "3. mustn't ≠ don't have to", es: "3. mustn't ≠ don't have to" }, stage: 3, key: true,
      ex: [["You mustn't smoke here.", "Prohibido fumar."], ["You don't have to come.", "No hace falta que vengas."]] },
    { h: { en: "4. should = advice", es: "4. should = consejo" }, stage: 4, key: true,
      ex: [["You should rest.", "Deberías descansar."]] },
    { h: { en: "5. might = maybe", es: "5. might = quizás" }, stage: 5, key: true,
      ex: [["It might rain later.", "Puede que llueva."]] },
    { h: { en: "6. Polite", es: "6. Amable" }, stage: 6, key: true,
      ex: [["Could you help me? Would you like a coffee? Shall I open the window?", "¿Me ayudas? ¿Quieres un café? ¿Abro la ventana?"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["She cans swim.", "She can swim.", { en: "No -s after can.", es: "Sin -s después de can." }],
        ["I must to go.", "I must go.", { en: "No to after must.", es: "Sin to después de must." }],
        ["You mustn't pay, it's free.", "You don't have to pay, it's free.", { en: "Not necessary → don't have to.", es: "No es necesario → don't have to." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["You look tired. You ___ rest.", "should", { en: "Advice → should.", es: "Consejo → should." }],
        ["It's free. You ___ pay.", "don't have to", { en: "Not necessary.", es: "No es necesario." }],
        ["It ___ rain. Take an umbrella.", "might", { en: "Maybe → might.", es: "Quizás → might." }]
      ] }
  ],
  adv: [
    { h: { en: "must be / can't be", es: "must be / can't be" },
      ex: [["She must be tired.", "Debe estar cansada."], ["That can't be true.", "No puede ser cierto."]] },
    { h: { en: "should have", es: "should have" },
      ex: [["You should have told me.", "Me lo hubieras dicho."]] }
  ]
}

,
cmp: {
  name: { en: "Comparatives and superlatives", es: "Comparativos y superlativos" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "To compare two things: <b>-er</b> or <b>more</b> + <b>than</b> (<i>cheaper than, more expensive than</i>). To say it's number one: <b>the -est</b> or <b>the most</b> (<i>the cheapest, the most expensive</i>).", es: "Para comparar dos cosas: <b>-er</b> o <b>more</b> + <b>than</b>. Para decir que es el número uno: <b>the -est</b> o <b>the most</b>." } },
    { h: { en: "1. -er or more?", es: "1. ¿-er o more?" }, stage: 1, key: true,
      ex: [["tall → taller · cheap → cheaper", "adjetivo corto → -er"], ["expensive → more expensive", "adjetivo largo → more"]] },
    { h: { en: "2. Spelling and irregular", es: "2. Ortografía e irregulares" }, stage: 2, key: true,
      ex: [["big → bigger · happy → happier", "doble consonante · -y → -ier"], ["good → better · bad → worse", "irregulares"]] },
    { h: { en: "3. than, as … as", es: "3. than, as … as" }, stage: 3, key: true,
      ex: [["She's taller than me. I'm as tall as my dad.", "Es más alta que yo. Soy tan alto como mi papá."]] },
    { h: { en: "4. Superlatives", es: "4. Superlativos" }, stage: 4, key: true,
      ex: [["the tallest · the most expensive · the best", "el más alto · el más caro · el mejor"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["more taller", "taller", { en: "Never more + -er.", es: "Nunca more + -er." }],
        ["better that", "better than", { en: "than, not that.", es: "than, no that." }],
        ["the more good", "the best", { en: "good → the best.", es: "good → the best." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["This is ___ than that. (cheap)", "cheaper", { en: "Short → -er.", es: "Corto → -er." }],
        ["It's the ___ in the world. (big)", "biggest", { en: "the + -est.", es: "the + -est." }],
        ["Your English is ___. (good)", "better", { en: "good → better.", es: "good → better." }]
      ] }
  ],
  adv: [
    { h: { en: "the more…, the better", es: "mientras más…, mejor" },
      ex: [["The more you practice, the better you get.", "Mientras más practicas, mejor te pones."]] },
    { h: { en: "colder and colder", es: "cada vez más frío" },
      ex: [["It's getting colder and colder.", "Está cada vez más frío."]] }
  ]
}

,
qty: {
  name: { en: "Some, any, much, many", es: "Some, any, much, many" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Some nouns can be counted (<i>two apples</i>), others can't (<i>water, money, advice</i>). That decides if you say <b>many</b> or <b>much</b>, <b>a few</b> or <b>a little</b>.", es: "Algunos sustantivos se cuentan (<i>two apples</i>), otros no (<i>water, money, advice</i>). Eso decide si usas <b>many</b> o <b>much</b>, <b>a few</b> o <b>a little</b>." } },
    { h: { en: "1. Can you count it?", es: "1. ¿Se puede contar?" }, stage: 1, key: true,
      ex: [["an apple, two apples", "contable"], ["water, money, advice, information, furniture", "incontable: sin -s, sin a/an"]] },
    { h: { en: "2. some / any", es: "2. some / any" }, stage: 2, key: true,
      ex: [["I have some ideas. Would you like some tea?", "positivo, ofrecer"], ["I don't have any money. Do you have any questions?", "negativo, preguntas"]] },
    { h: { en: "3. much / many / a lot of", es: "3. much / many / a lot of" }, stage: 3, key: true,
      ex: [["many people · much time · a lot of both", "contable · incontable · los dos"]] },
    { h: { en: "5. a few / a little", es: "5. a few / a little" }, stage: 5, key: true,
      ex: [["a few friends · a little time", "unos pocos · un poco"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["an advice", "some advice / a piece of advice", { en: "advice is uncountable.", es: "advice es incontable." }],
        ["informations", "information", { en: "No -s.", es: "Sin -s." }],
        ["How much people?", "How many people?", { en: "people → many.", es: "people → many." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["I don't have ___ money.", "any", { en: "Negative → any.", es: "Negativo → any." }],
        ["How ___ people?", "many", { en: "Countable → many.", es: "Contable → many." }],
        ["Can I have ___ sugar?", "a little", { en: "Uncountable → a little.", es: "Incontable → a little." }]
      ] }
  ],
  adv: [
    { h: { en: "few vs a few", es: "few (casi nadie) vs a few (algunos)" },
      ex: [["Few people came. / A few people came.", "Vino poca gente. / Vino algo de gente."]] },
    { h: { en: "plenty of, none", es: "de sobra, ninguno" },
      ex: [["We have plenty of time. None of them came.", "Tenemos tiempo de sobra. Ninguno vino."]] }
  ]
}

,
pf: {
  name: { en: "Past perfect and telling stories", es: "Past perfect y contar historias" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The past perfect (<b>had + participle</b>) is for something that happened <b>before</b> another moment in the past: <i>When I arrived, the class had started</i>. Stories mix it with the past simple and the past continuous.", es: "El past perfect (<b>had + participio</b>) es para algo que pasó <b>antes</b> de otro momento del pasado: <i>Cuando llegué, la clase había empezado</i>. Las historias lo mezclan con past simple y past continuous." } },
    { h: { en: "1. had + participle", es: "1. had + participio" }, stage: 1, key: true,
      ex: [["I had eaten. She'd left. They had never been there.", "Había comido. Se había ido. Nunca habían estado."]] },
    { h: { en: "2. Which happened first?", es: "2. ¿Qué pasó primero?" }, stage: 2, key: true,
      ex: [["When I arrived, the class started.", "Llegué y empezó."], ["When I arrived, the class had started.", "Ya había empezado cuando llegué."]] },
    { h: { en: "4. by the time, already, just", es: "4. by the time, already, just" }, stage: 4, key: true,
      ex: [["By the time I got there, they had left.", "Para cuando llegué, ya se habían ido."]] },
    { h: { en: "5. Telling a story", es: "5. Contar una historia" }, stage: 5, key: true,
      ex: [["I was walking home (background). Suddenly I saw a dog (event). I had forgotten my keys (before).", "Fondo · hecho · antes"]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["I had went", "I had gone", { en: "had + participle (gone).", es: "had + participio (gone)." }],
        ["When I arrived, the train already left.", "When I arrived, the train had already left.", { en: "It left before → had left.", es: "Se fue antes → had left." }],
        ["I hadn't saw it.", "I hadn't seen it.", { en: "hadn't + participle.", es: "hadn't + participio." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["When we got there, the movie had ___. (start)", "started", { en: "had + participle.", es: "had + participio." }],
        ["I ___ never flown before. (had)", "had", { en: "had never + participle.", es: "had never + participio." }],
        ["It ___ when I left. (rain, background)", "was raining", { en: "Background → continuous.", es: "Fondo → continuous." }]
      ] }
  ],
  adv: [
    { h: { en: "It was the first time I had…", es: "Era la primera vez que…" },
      ex: [["It was the first time I'd flown.", "Era la primera vez que volaba."]] },
    { h: { en: "I wish I had…", es: "Ojalá hubiera…" },
      ex: [["I wish I had known.", "Ojalá hubiera sabido."]] }
  ]
}

,
pas: {
  name: { en: "The passive", es: "La voz pasiva" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "The passive is <b>be + past participle</b>. Use it when the action or the thing matters more than who did it: <i>English is spoken here</i>, <i>My phone was stolen</i>. Add <b>by</b> only if who did it is important.", es: "La pasiva es <b>be + participio</b>. Se usa cuando importa más la acción o la cosa que quién lo hizo: <i>English is spoken here</i> (se habla inglés), <i>My phone was stolen</i> (me robaron el teléfono). Usa <b>by</b> solo si importa quién." } },
    { h: { en: "1. Present: is / are + participle", es: "1. Presente: is / are + participio" }, stage: 1, key: true,
      ex: [["Coffee is grown in Colombia.", "El café se cultiva en Colombia."], ["The classes are recorded.", "Las clases se graban."]] },
    { h: { en: "2. Past: was / were + participle", es: "2. Pasado: was / were + participio" }, stage: 2, key: true,
      ex: [["This house was built in 1920.", "Esta casa fue construida en 1920."], ["We were told to wait.", "Nos dijeron que esperáramos."]] },
    { h: { en: "3. Active or passive?", es: "3. ¿Activa o pasiva?" }, stage: 3, key: true,
      ex: [["Noa teaches the class. (active)", "Noa da la clase."], ["The class is taught by Noa. (passive)", "La clase la da Noa."]] },
    { h: { en: "5. Every tense works", es: "5. Funciona en todos los tiempos" }, stage: 5, key: true,
      ex: [["It has been sold. It will be fixed. It can be done. It's being repaired.", "Ya se vendió. Se va a arreglar. Se puede hacer. Lo están reparando."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["English is speak here.", "English is spoken here.", { en: "be + participle (spoken).", es: "be + participio (spoken)." }],
        ["I born in Santiago.", "I was born in Santiago.", { en: "be born is always passive.", es: "nacer = be born (siempre pasiva)." }],
        ["The meeting was cancel.", "The meeting was cancelled.", { en: "Don't forget the -ed.", es: "No olvides el -ed." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["Spanish ___ in Chile. (speak)", "is spoken", { en: "is + participle.", es: "is + participio." }],
        ["My bike ___ last night. (steal)", "was stolen", { en: "was + participle.", es: "was + participio." }],
        ["It was painted ___ Frida Kahlo.", "by", { en: "by + who did it.", es: "by = por." }]
      ] }
  ],
  adv: [
    { h: { en: "It is said that…", es: "Se dice que…" },
      ex: [["It is said that the house is haunted.", "Se dice que la casa está embrujada."]] },
    { h: { en: "Have something done", es: "Mandar a hacer algo" },
      ex: [["I had my hair cut.", "Me corté el pelo (en la peluquería)."]] }
  ]
}

,
rel: {
  name: { en: "Relative clauses", es: "Oraciones relativas" },
  basics: [
    { h: { en: "What they are", es: "Qué son" },
      p: { en: "Relative clauses join two ideas and say <b>which person, thing or place</b> you mean: <i>I have a friend <b>who</b> lives in Canada</i>. In Spanish it's almost always <i>que</i>; in English it depends on what you're talking about.", es: "Las oraciones relativas unen dos ideas y dicen <b>qué persona, cosa o lugar</b>: <i>I have a friend <b>who</b> lives in Canada</i>. En español casi siempre es <i>que</i>; en inglés depende de qué hablas." } },
    { h: { en: "1. who (people) · which (things)", es: "1. who (personas) · which (cosas)" }, stage: 1, key: true,
      ex: [["The woman who called you is my boss.", "La mujer que te llamó es mi jefa."], ["The bus which goes downtown.", "El bus que va al centro."]] },
    { h: { en: "2. that (people or things)", es: "2. that (personas o cosas)" }, stage: 2, key: true,
      ex: [["The movie that we saw. The people that work here.", "La película que vimos. La gente que trabaja aquí."]] },
    { h: { en: "3. where · when · whose", es: "3. where · when · whose" }, stage: 3, key: true,
      ex: [["The café where we met. The day when I arrived. A friend whose dad is a pilot.", "El café donde nos conocimos. El día en que llegué. Un amigo cuyo papá es piloto."]] },
    { h: { en: "4. Commas = extra information", es: "4. Comas = información extra" }, stage: 4, key: true,
      ex: [["My mother, who is a teacher, speaks four languages.", "Con comas: who o which, nunca that."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["The man which called you.", "The man who called you.", { en: "People → who.", es: "Personas → who." }],
        ["The house where I grew up in.", "The house where I grew up. / The house I grew up in.", { en: "where already includes “in”.", es: "where ya incluye el “in”." }],
        ["Santiago, that is the capital, …", "Santiago, which is the capital, …", { en: "With commas → which, never that.", es: "Con comas → which, nunca that." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["The friend ___ helped me is from Peru.", "who", { en: "A person → who / that.", es: "Persona → who / that." }],
        ["That's the restaurant ___ we met.", "where", { en: "A place → where.", es: "Lugar → where." }],
        ["I know a guy ___ sister is a pilot.", "whose", { en: "Possession → whose.", es: "Posesión → whose." }]
      ] }
  ],
  adv: [
    { h: { en: "whom (formal)", es: "whom (formal)" },
      ex: [["To whom it may concern. The man with whom I spoke.", "A quien corresponda. El hombre con quien hablé."]] },
    { h: { en: "what = the thing that", es: "what = lo que" },
      ex: [["What I need is a holiday.", "Lo que necesito son vacaciones."]] }
  ]
}

,
rep: {
  name: { en: "Reported speech", es: "Estilo indirecto" },
  basics: [
    { h: { en: "What it is", es: "Qué es" },
      p: { en: "Reported speech is telling someone what another person said: <i>“I'm tired.” → She said she <b>was</b> tired</i>. The verb usually moves one step back in time, and the pronouns change.", es: "El estilo indirecto es contar lo que otra persona dijo: <i>“I'm tired.” → She said she <b>was</b> tired</i> (dijo que estaba cansada). El verbo suele retroceder un paso y cambian los pronombres." } },
    { h: { en: "1. say and tell", es: "1. say y tell" }, stage: 1, key: true,
      ex: [["She said (that) she was tired. She told me (that) she was tired.", "say sin persona · tell + persona."]] },
    { h: { en: "2–3. One step back", es: "2–3. Un paso atrás" }, stage: 2, key: true,
      ex: [["is → was · like → liked · will → would · can → could · saw → had seen", "El verbo retrocede un paso."]] },
    { h: { en: "4. Reported questions", es: "4. Preguntas reportadas" }, stage: 4, key: true,
      ex: [["“Where do you live?” → She asked where I lived.", "Orden normal, sin do / did."], ["“Are you OK?” → He asked if I was OK.", "Sí / no → if."]] },
    { h: { en: "5. Asking and telling people to do things", es: "5. Pedir y ordenar" }, stage: 5, key: true,
      ex: [["She told me to wait. He asked me not to call.", "Me dijo que esperara. Me pidió que no llamara."]] },
    { h: { en: "Common mistakes", es: "Errores comunes" },
      mis: [
        ["She said me that…", "She told me that… / She said that…", { en: "tell + person; say without a person.", es: "tell + persona; say sin persona." }],
        ["He asked me where did I live.", "He asked me where I lived.", { en: "Normal word order, no did.", es: "Orden normal, sin did." }],
        ["She told me that I wait.", "She told me to wait.", { en: "tell someone to + verb.", es: "tell + persona + to + verbo." }]
      ] },
    { h: { en: "Quick check", es: "Prueba rápida" }, quiz: [
        ["She ___ me she was busy.", "told", { en: "tell + person.", es: "tell + persona." }],
        ["“I'll help.” → He said he ___ help.", "would", { en: "will → would.", es: "will → would." }],
        ["“Sit down.” → She told us ___ down.", "to sit", { en: "tell someone to + verb.", es: "tell + persona + to + verbo." }]
      ] }
  ],
  adv: [
    { h: { en: "suggest + -ing", es: "suggest + -ing" },
      ex: [["She suggested going to the beach.", "Sugirió ir a la playa."]] },
    { h: { en: "promise / agree / refuse + to", es: "promise / agree / refuse + to" },
      ex: [["He promised to call. She refused to pay.", "Prometió llamar. Se negó a pagar."]] }
  ]
}
});

