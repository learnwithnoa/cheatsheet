/* Practice → Pronunciation → 🗣️ Sound natural (Noa, Dec 19 2026; idea from a Portuguese course reel).
   Each card (Noa, Dec 19 2026: start from the English sentence, not Spanish): the written English sentence → the member says it
   out loud the natural way → Reveal shows STEP (what happens first) → NATURAL (how people really say it), with 🔊 the natural version
   in Hibi's Gemini voice ("natural" style in cloud.js ttsOnce, cached on the device in the cs-voice IndexedDB), 🐢 the written
   version slowly in the phone's own voice, why it works, a watch-out, and Missed / Hard / Got it / Easy.
   Ratings feed spaced repetition in ncs-natsr {cardId:{l 0-5, d due ms, t last}} (synced like every ncs- key; QUIET in cloud.js).
   Noa doesn't want his own voice on it. More lessons: add them to L (same card shape). */
(function(){
  /* Sound natural lessons (Practice → Pronunciation → 🗣️ Sound natural; 072-sound-natural.js). Noa, Dec 19 2026: 3 parts, 12 lessons, all open.
   Card: id (never change it: progress is saved by id), w = written English (the prompt), s = a middle step (optional),
   n = how people really say it, es = meaning in Spanish (shown small after Reveal), why, out = watch out (optional),
   say = what the AI voice reads for 🔊 (default n; use w when n has hyphens/arrows), how = a few words on HOW to say it (tone), for the AI voice. */
const NAT_PARTS=[
 {name:"Everyday shortcuts", lv:"A2–B1", lessons:[
  {id:"gwg", name:"Gonna, wanna, gotta", es:"going to, want to, have got to", cards:[
   {id:"g1", w:"What are you going to do?", s:"What are you gonna do?", n:"Whatcha gonna do?", es:"¿Qué vas a hacer?", why:"<b>going to</b> → <b>gonna</b>, and <b>what are you</b> melts into <b>whatcha</b>.", out:"Write <i>going to</i> in emails and work messages. <i>Gonna</i> is for speaking."},
   {id:"g2", w:"I'm going to call you later.", s:"I'm gonna call you later.", n:"I'm gonna call ya later.", es:"Te voy a llamar más tarde.", why:"<b>going to</b> + a verb → <b>gonna</b>. A weak <b>you</b> often sounds like <b>ya</b>.", out:"Only <i>going to</i> + a verb becomes gonna. <i>I'm going to the beach</i> stays <i>going to</i>."},
   {id:"g3", w:"I want to go home.", n:"I wanna go home.", es:"Quiero irme a casa.", why:"<b>want to</b> → <b>wanna</b>: the t's disappear and it's one quick word.", out:"With he/she it's <i>wants to</i>, and that never becomes wanna: <i>She wants to go.</i>"},
   {id:"g4", w:"Do you want a coffee?", s:"D'you want a coffee?", n:"D'ya wanna coffee?", es:"¿Quieres un café?", why:"<b>want a</b> also becomes <b>wanna</b>, and <b>do you</b> shrinks to <b>d'ya</b>.", out:"Wanna can mean <i>want to</i> or <i>want a</i>. The rest of the sentence tells you which."},
   {id:"g5", w:"I have got to go.", s:"I've got to go.", n:"I gotta go.", es:"Tengo que irme.", why:"<b>have got to</b> → <b>'ve got to</b> → <b>gotta</b>. The <b>'ve</b> is so quiet it almost vanishes.", out:"Gotta is very common at the end of a call or chat: <i>Sorry, I gotta go!</i>"},
   {id:"g6", w:"We have got to finish this today.", s:"We've got to finish this today.", n:"We gotta finish this today.", es:"Tenemos que terminar esto hoy.", why:"Same as before: <b>we've got to</b> → <b>we gotta</b>.", out:"In writing, use <i>we have to</i> or <i>we need to</i>."},
   {id:"g7", w:"What do you want to do?", s:"What do you wanna do?", n:"Whaddya wanna do?", es:"¿Qué quieres hacer?", why:"<b>what do you</b> → <b>whaddya</b>, and <b>want to</b> → <b>wanna</b>.", out:"<i>Whaddya</i> (what do you) and <i>whatcha</i> (what are you) sound close. Listen for the verb after them."},
   {id:"g8", w:"I'm not going to lie, I loved it.", s:"I'm not gonna lie, I loved it.", n:"Not gonna lie, I loved it.", es:"No voy a mentir, me encantó.", why:"People often drop <b>I'm</b> at the start: <b>not gonna lie</b> is almost a fixed phrase.", out:"You'll also see it written as <i>NGL</i> in messages."},
   {id:"g9", w:"Are you going to come?", s:"Are you gonna come?", n:"You gonna come?", es:"¿Vas a venir?", why:"In quick questions, <b>are</b> often disappears: <b>you gonna…?</b>", out:"The question is in your voice: go up at the end, or it sounds like a statement."},
   {id:"g10", w:"You have got to try this.", s:"You've got to try this.", n:"You gotta try this.", es:"Tienes que probar esto.", why:"<b>you've got to</b> → <b>you gotta</b>. Great for recommending something you love.", out:"Stress <b>gotta</b> to sound excited: <i>You GOTTA try this.</i>"}
  ]},
  {id:"qm", name:"Questions that melt", es:"did you, do you, what do you, don't you", cards:[
   {id:"q1", w:"Did you see that?", n:"Didja see that?", es:"¿Viste eso?", why:"A <b>d</b> + <b>you</b> melts into a <b>j</b> sound: <b>did you</b> → <b>didja</b>.", out:"Same thing in <i>would you → wouldja</i>, <i>could you → couldja</i>."},
   {id:"q2", w:"Do you want to come?", s:"D'you wanna come?", n:"D'ya wanna come?", es:"¿Quieres venir?", why:"<b>do you</b> gets so short it's almost <b>d'ya</b>.", out:""},
   {id:"q3", w:"What do you think?", s:"What d'you think?", n:"Whaddya think?", es:"¿Qué piensas?", why:"<b>what do you</b> → <b>whaddya</b>. You'll hear it all the time in meetings.", out:""},
   {id:"q4", w:"Don't you like it?", n:"Doncha like it?", es:"¿No te gusta?", why:"A <b>t</b> + <b>you</b> melts into a <b>ch</b> sound: <b>don't you</b> → <b>doncha</b>.", out:"Same with <i>won't you → woncha</i>, <i>got you → gotcha</i>."},
   {id:"q5", w:"Would you like some water?", n:"Wouldja like some water?", es:"¿Quieres un poco de agua?", why:"<b>would you</b> → <b>wouldja</b> (d + y = j).", out:""},
   {id:"q6", w:"Could you help me?", n:"Couldja help me?", es:"¿Me podrías ayudar?", why:"<b>could you</b> → <b>couldja</b>. Still polite, just faster.", out:""},
   {id:"q7", w:"Where did you go?", s:"Where'd you go?", n:"Where'dja go?", es:"¿Adónde fuiste?", why:"<b>did</b> shrinks to <b>'d</b>, then <b>'d you</b> → <b>'dja</b>.", out:""},
   {id:"q8", w:"What did you do last night?", s:"What'd you do last night?", n:"Whadja do last night?", es:"¿Qué hiciste anoche?", why:"<b>what did you</b> → <b>what'd you</b> → <b>whadja</b>.", out:"<i>Whadja</i> (what did you) vs <i>whaddya</i> (what do you): the time words tell you which one."},
   {id:"q9", w:"Can I ask you something?", n:"C'n I askya somethin'?", es:"¿Te puedo preguntar algo?", why:"<b>can</b> gets tiny (<b>c'n</b>), <b>ask you</b> runs together, and <b>-ing</b> becomes <b>-in'</b>.", out:""},
   {id:"q10", w:"How did you know?", s:"How'd you know?", n:"How'dja know?", es:"¿Cómo supiste?", why:"<b>how did you</b> → <b>how'd you</b> → <b>how'dja</b>.", out:""}
  ]},
  {id:"lw", name:"Little words get tiny", es:"and, of, to, you, them, -ing", cards:[
   {id:"l1", w:"Salt and pepper, please.", n:"Salt 'n' pepper, please.", es:"Sal y pimienta, por favor.", why:"<b>and</b> is almost never fully said: it becomes <b>'n'</b>.", out:""},
   {id:"l2", w:"A cup of coffee.", n:"A cuppa coffee.", es:"Una taza de café.", why:"<b>of</b> → <b>'a</b>: <b>cup of</b> → <b>cuppa</b>.", out:"Also <i>kind of → kinda</i>, <i>out of → outta</i>."},
   {id:"l3", w:"There were a lot of people.", n:"There were a lotta people.", es:"Había mucha gente.", why:"<b>lot of</b> → <b>lotta</b>.", out:""},
   {id:"l4", w:"I have to go to work.", n:"I hafta go ta work.", es:"Tengo que ir a trabajar.", why:"<b>have to</b> → <b>hafta</b> (the v turns into f), and <b>to</b> → <b>ta</b>.", out:"<i>Has to</i> → <i>hasta</i>: <i>She hasta leave.</i>"},
   {id:"l5", w:"Tell them I'm here.", n:"Tell 'em I'm here.", es:"Diles que estoy aquí.", why:"<b>them</b> loses its <b>th</b>: <b>'em</b>.", out:""},
   {id:"l6", w:"What are you looking for?", n:"Whatcha lookin' for?", es:"¿Qué buscas?", why:"<b>what are you</b> → <b>whatcha</b>, and <b>-ing</b> → <b>-in'</b>.", out:""},
   {id:"l7", w:"I'm kind of tired.", n:"I'm kinda tired.", es:"Estoy medio cansado.", why:"<b>kind of</b> → <b>kinda</b>. It makes what you say softer.", out:""},
   {id:"l8", w:"It's sort of strange.", n:"It's sorta strange.", es:"Es como raro.", why:"<b>sort of</b> → <b>sorta</b>, same idea as <b>kinda</b>.", out:""},
   {id:"l9", w:"We're out of time.", n:"We're outta time.", es:"Se nos acabó el tiempo.", why:"<b>out of</b> → <b>outta</b>.", out:""},
   {id:"l10", w:"See you later!", n:"See ya later!", es:"¡Nos vemos!", why:"<b>you</b> → <b>ya</b> when it's not the important word.", out:""}
  ]},
  {id:"sc", name:"Shoulda, coulda, woulda", es:"should have, 'll, won't, it'll", cards:[
   {id:"s1", w:"I should have called you.", s:"I should've called you.", n:"I shoulda called you.", es:"Debí haberte llamado.", why:"<b>should have</b> → <b>should've</b> → <b>shoulda</b>.", out:"Never write <i>should of</i>. It's <i>should have</i>; it just sounds like that."},
   {id:"s2", w:"You could have told me!", s:"You could've told me!", n:"You coulda told me!", es:"¡Me podrías haber dicho!", why:"<b>could have</b> → <b>coulda</b>.", out:""},
   {id:"s3", w:"I would have helped.", s:"I would've helped.", n:"I woulda helped.", es:"Te habría ayudado.", why:"<b>would have</b> → <b>woulda</b>.", out:""},
   {id:"s4", w:"She must have forgotten.", s:"She must've forgotten.", n:"She musta forgotten.", es:"Se le debe haber olvidado.", why:"<b>must have</b> → <b>musta</b>.", out:""},
   {id:"s5", w:"I will call you tomorrow.", s:"I'll call you tomorrow.", n:"I'll call ya tomorrow.", es:"Te llamo mañana.", why:"Nobody says <b>I will</b> in normal speech: it's <b>I'll</b>.", out:"Full <i>I will</i> sounds like a promise or a decision: <i>I WILL do it.</i>"},
   {id:"s6", w:"It will be fine.", n:"It'll be fine.", es:"Va a estar bien.", why:"<b>it will</b> → <b>it'll</b> (sounds like <i>id-l</i>).", out:""},
   {id:"s7", w:"I will not do it again.", n:"I won't do it again.", es:"No lo volveré a hacer.", why:"<b>will not</b> → <b>won't</b>.", out:"<i>Won't</i> (rhymes with <i>don't</i>) is not <i>want</i>. Listen to the vowel."},
   {id:"s8", w:"We would not have known.", s:"We wouldn't have known.", n:"We wouldn't've known.", es:"No lo habríamos sabido.", why:"Two short forms in a row: <b>wouldn't</b> + <b>'ve</b>.", out:"You'll hear <i>wouldn't've</i>, but never write it."},
   {id:"s9", w:"You should not have done that.", s:"You shouldn't have done that.", n:"You shouldn'ta done that.", es:"No deberías haber hecho eso.", why:"<b>shouldn't have</b> → <b>shouldn'ta</b>.", out:""}
  ]}
 ]},
 {name:"Sound smooth", lv:"B1–B2", lessons:[
  {id:"lk", name:"Linking words together", es:"a consonant jumps to the next vowel", cards:[
   {id:"k1", w:"I ate an apple.", n:"I ate a-napple.", say:"I ate an apple.", es:"Me comí una manzana.", why:"When a word ends in a consonant and the next starts with a vowel, the consonant jumps over: <b>an apple</b> → <b>a-napple</b>.", out:""},
   {id:"k2", w:"Turn it off.", n:"Tur-ni-doff.", say:"Turn it off.", es:"Apágalo.", why:"Three words, one sound: <b>turn it off</b> → <b>tur-ni-doff</b>.", out:""},
   {id:"k3", w:"Pick it up.", n:"Pi-ki-dup.", say:"Pick it up.", es:"Recógelo.", why:"<b>k</b> jumps to <b>it</b>, <b>t</b> jumps to <b>up</b>.", out:""},
   {id:"k4", w:"Come on in!", n:"Co-mo-nin!", say:"Come on in!", es:"¡Pasa!", why:"<b>m</b> and <b>n</b> slide into the next word.", out:""},
   {id:"k5", w:"Hold on a second.", n:"Hol-do-na second.", say:"Hold on a second.", es:"Espera un segundo.", why:"<b>hold on a</b> sounds like one word.", out:""},
   {id:"k6", w:"Not at all.", n:"No-da-dall.", say:"Not at all.", es:"Para nada.", why:"Linking + the American t (it sounds like a quick d).", out:""},
   {id:"k7", w:"Check it out.", n:"Che-ki-dout.", say:"Check it out.", es:"Míralo.", why:"<b>check it out</b> → <b>che-ki-dout</b>.", out:""},
   {id:"k8", w:"Put it on.", n:"Pu-di-don.", say:"Put it on.", es:"Póntelo.", why:"<b>put it on</b> → <b>pu-di-don</b>.", out:""},
   {id:"k9", w:"I have to get up early.", n:"I hafta ge-dup early.", say:"I have to get up early.", es:"Tengo que levantarme temprano.", why:"<b>get up</b> → <b>ge-dup</b>.", out:""}
  ]},
  {id:"dt", name:"Dropped t's and d's", es:"next day, last night, I dunno", cards:[
   {id:"d1", w:"I don't know.", n:"I dunno.", es:"No sé.", why:"<b>don't know</b> → <b>dunno</b>. One of the most common sounds in English.", out:"Fine with friends; in a job interview say <i>I'm not sure</i>."},
   {id:"d2", w:"I'll see you next week.", n:"I'll see ya nex' week.", es:"Te veo la próxima semana.", why:"A <b>t</b> between two consonants disappears: <b>next week</b> → <b>nex' week</b>.", out:""},
   {id:"d3", w:"Last night was great.", n:"Las' night was great.", es:"Anoche estuvo genial.", why:"<b>last night</b> → <b>las' night</b>.", out:""},
   {id:"d4", w:"I just want to rest.", n:"I jus' wanna rest.", es:"Solo quiero descansar.", why:"<b>just</b> loses its <b>t</b> before a consonant.", out:""},
   {id:"d5", w:"Hand me that.", n:"Han' me that.", es:"Pásame eso.", why:"A <b>d</b> between consonants disappears too.", out:""},
   {id:"d6", w:"She can't go.", n:"She can' go.", es:"Ella no puede ir.", why:"The <b>t</b> in <b>can't</b> is almost silent.", out:"How to tell <i>can</i> from <i>can't</i>: <i>can't</i> has a longer, stronger vowel and gets the stress."},
   {id:"d7", w:"It must be nice.", n:"It mus' be nice.", es:"Debe ser bueno.", why:"<b>must be</b> → <b>mus' be</b>.", out:""},
   {id:"d8", w:"It's mostly fine.", n:"It's mos'ly fine.", es:"En general está bien.", why:"<b>mostly</b> → <b>mos'ly</b>.", out:""}
  ]},
  {id:"at", name:"The American t", es:"water → wader, a lot of → a lotta", cards:[
   {id:"t1", w:"Can I get some water?", n:"C'n I ged some wader?", say:"Can I get some water?", es:"¿Me das un poco de agua?", why:"In American English, a <b>t</b> between vowels sounds like a quick <b>d</b>: <b>water</b> → <b>wader</b>.", out:"British English keeps the t. Both are correct."},
   {id:"t2", w:"It's getting better.", n:"It's gedding bedder.", say:"It's getting better.", es:"Está mejorando.", why:"<b>getting</b> → <b>gedding</b>, <b>better</b> → <b>bedder</b>.", out:""},
   {id:"t3", w:"What about you?", n:"Whad about you?", say:"What about you?", es:"¿Y tú?", why:"The <b>t</b> in <b>what</b> touches a vowel: <b>whad about</b>.", out:""},
   {id:"t4", w:"Get it?", n:"Geddit?", say:"Get it?", es:"¿Entiendes?", why:"<b>get it</b> → <b>geddit</b>.", out:""},
   {id:"t5", w:"Let it go.", n:"Leddit go.", say:"Let it go.", es:"Déjalo ir.", why:"<b>let it</b> → <b>leddit</b>.", out:""},
   {id:"t6", w:"I'm a little bit tired.", n:"I'm a liddle bit tired.", say:"I'm a little bit tired.", es:"Estoy un poquito cansado.", why:"<b>little</b> → <b>liddle</b>.", out:""},
   {id:"t7", w:"Are you going to the party?", n:"You goin' to the pardy?", say:"Are you going to the party?", es:"¿Vas a ir a la fiesta?", why:"<b>party</b> → <b>pardy</b>.", out:""},
   {id:"t8", w:"I forgot it.", n:"I forgoddit.", say:"I forgot it.", es:"Se me olvidó.", why:"<b>forgot it</b> → <b>forgoddit</b>.", out:""}
  ]},
  {id:"dh", name:"The disappearing h", es:"tell him → tell 'im", cards:[
   {id:"h1", w:"Tell him I said hi.", n:"Tell 'im I said hi.", es:"Dile que le mando saludos.", why:"In <b>him, her, his, he, have</b>, the <b>h</b> disappears when they're not stressed.", out:"At the start of a sentence, keep it: <i>He's here.</i>"},
   {id:"h2", w:"Give her a call.", n:"Give 'er a call.", es:"Llámala.", why:"<b>give her</b> → <b>give 'er</b>.", out:""},
   {id:"h3", w:"What's his name?", n:"What's 'is name?", es:"¿Cómo se llama él?", why:"<b>his</b> → <b>'is</b>.", out:""},
   {id:"h4", w:"Did he call?", n:"Did 'e call?", es:"¿Llamó él?", why:"<b>did he</b> → <b>did 'e</b> (sounds like <i>diddy</i>).", out:""},
   {id:"h5", w:"I saw her yesterday.", n:"I saw 'er yesterday.", es:"La vi ayer.", why:"<b>saw her</b> → <b>saw 'er</b>.", out:""},
   {id:"h6", w:"Ask him.", n:"Ask 'im.", es:"Pregúntale.", why:"<b>ask him</b> → <b>ask 'im</b>.", out:""},
   {id:"h7", w:"Where have you been?", s:"Where've you been?", n:"Where've ya been?", es:"¿Dónde has estado?", why:"<b>have</b> → <b>'ve</b>: the h is gone.", out:""},
   {id:"h8", w:"Has he eaten?", n:"Has 'e eaten?", es:"¿Él ya comió?", why:"<b>has he</b> → <b>has 'e</b>.", out:""}
  ]}
 ]},
 {name:"Sound like you live there", lv:"B2–C1", lessons:[
  {id:"ss", name:"Sentence stress", es:"which words get the beat", cards:[
   {id:"r1", w:"I want to go to the beach.", n:"I WANT to go to the BEACH.", es:"Quiero ir a la playa.", why:"The important words (verbs, nouns) get the beat. The little words (to, the) get fast and quiet.", out:""},
   {id:"r2", w:"Can you send me the file?", n:"Can you SEND me the FILE?", es:"¿Me puedes mandar el archivo?", why:"<b>send</b> and <b>file</b> carry the meaning, so they're stronger.", out:""},
   {id:"r3", w:"She's not coming tonight.", n:"She's NOT COMing toNIGHT.", es:"Ella no viene esta noche.", why:"<b>not</b> is stressed: it's the important news.", out:""},
   {id:"r4", w:"What time does the meeting start?", n:"What TIME does the MEETing START?", es:"¿A qué hora empieza la reunión?", why:"Questions follow the same rule: the beat goes on the key words.", out:""},
   {id:"r5", w:"I didn't say that.", n:"I didn't SAY that.", es:"Yo no dije eso.", why:"Stress changes the meaning: <b>SAY</b> = maybe I wrote it, but I didn't say it.", out:"Try <i>I didn't say THAT</i> (I said something else)."},
   {id:"r6", w:"It's not my problem.", n:"It's not MY problem.", es:"No es MI problema.", why:"Stress <b>my</b> = it's someone else's problem.", out:""},
   {id:"r7", w:"I'd love to, but I can't.", n:"I'd LOVE to, but I CAN'T.", es:"Me encantaría, pero no puedo.", why:"<b>love</b> and <b>can't</b> carry the feeling.", out:""},
   {id:"r8", w:"I'm going to the store.", n:"I'm going to the STORE.", es:"Voy a la tienda.", why:"Normal sentences put the strongest beat on the last important word.", out:""}
  ]},
  {id:"it", name:"Intonation", es:"questions, surprise, lists, sarcasm", cards:[
   {id:"i1", w:"You're coming?", n:"You're coming? ↗", say:"You're coming?", how:"as a surprised question, going up at the end", es:"¿Vienes?", why:"A statement that goes <b>up</b> at the end becomes a question.", out:""},
   {id:"i2", w:"Where are you from?", n:"Where are you from? ↘", say:"Where are you from?", how:"in a friendly way, going down at the end", es:"¿De dónde eres?", why:"Questions with <b>where, what, why, how</b> usually go <b>down</b> at the end.", out:"Going up here can sound surprised or unsure."},
   {id:"i3", w:"Are you OK?", n:"Are you OK? ↗", say:"Are you OK?", how:"with real concern, going up at the end", es:"¿Estás bien?", why:"Yes/no questions go <b>up</b>.", out:""},
   {id:"i4", w:"Coffee, tea, or water?", n:"Coffee ↗, tea ↗, or water? ↘", say:"Coffee, tea, or water?", how:"like offering choices, up on each item and down on the last", es:"¿Café, té o agua?", why:"In a list, each item goes <b>up</b> and the last one goes <b>down</b>: that's how people know you're done.", out:""},
   {id:"i5", w:"Really?", n:"Really?! ↗↗", say:"Really?", how:"very surprised and excited", es:"¿En serio?", why:"A big jump up = real surprise.", out:"A flat <i>really.</i> sounds bored or annoyed."},
   {id:"i6", w:"Oh, great.", n:"Oh, great. → (flat)", say:"Oh, great.", how:"sarcastically, flat and bored, clearly not happy", es:"Ay, qué bien (sarcástico).", why:"Said flat and slow, <b>great</b> means the opposite: sarcasm.", out:"Said up and happy, it's a real <i>great!</i>"},
   {id:"i7", w:"Thank you so much!", n:"Thank you SO much! ↘", say:"Thank you so much!", how:"warm and grateful", es:"¡Muchas gracias!", why:"Warm thanks go up on <b>so</b> and down at the end.", out:""},
   {id:"i8", w:"I'm sorry, but no.", n:"I'm sorry ↗, but no. ↘", say:"I'm sorry, but no.", how:"kind but firm", es:"Lo siento, pero no.", why:"Up on <b>sorry</b> (soft), down on <b>no</b> (final).", out:""}
  ]},
  {id:"rf", name:"Real fast phrases", es:"lemme, gimme, 'cause, prolly", cards:[
   {id:"f1", w:"Let me know.", n:"Lemme know.", es:"Avísame.", why:"<b>let me</b> → <b>lemme</b>.", out:""},
   {id:"f2", w:"Give me a second.", n:"Gimme a sec.", es:"Dame un segundo.", why:"<b>give me</b> → <b>gimme</b>, and <b>second</b> → <b>sec</b>.", out:""},
   {id:"f3", w:"I'm going to leave now.", s:"I'm gonna leave now.", n:"I'm gonna head out.", es:"Ya me voy.", why:"<b>head out</b> is how people really say <i>leave</i> in casual English.", out:""},
   {id:"f4", w:"What's up?", n:"Wassup?", es:"¿Qué onda?", why:"<b>what's up</b> → <b>wassup</b>. The answer is usually <i>Not much!</i>", out:"It's a greeting, not a real question."},
   {id:"f5", w:"How is it going?", s:"How's it going?", n:"How's it goin'?", es:"¿Cómo va todo?", why:"<b>how is</b> → <b>how's</b>, <b>-ing</b> → <b>-in'</b>.", out:""},
   {id:"f6", w:"Don't worry about it.", n:"Don' worry 'bout it.", es:"No te preocupes.", why:"<b>about</b> → <b>'bout</b>, and the t in <b>don't</b> disappears.", out:""},
   {id:"f7", w:"Are you kidding me?", n:"You kiddin' me?", es:"¿Me estás tomando el pelo?", why:"<b>are</b> drops, <b>-ing</b> → <b>-in'</b>.", out:""},
   {id:"f8", w:"Come on!", n:"C'mon!", es:"¡Vamos! / ¡Por favor!", why:"<b>come on</b> → <b>c'mon</b>, one quick word.", out:""},
   {id:"f9", w:"I'll probably be late.", n:"I'll prolly be late.", es:"Probablemente llegue tarde.", why:"<b>probably</b> → <b>prolly</b> (or <i>probly</i>).", out:""},
   {id:"f10", w:"I left because I was tired.", n:"I left 'cause I was tired.", es:"Me fui porque estaba cansado.", why:"<b>because</b> → <b>'cause</b>.", out:"In writing, use <i>because</i>."}
  ]},
  {id:"fr", name:"Fillers and reactions", es:"you know, I mean, like, right?", cards:[
   {id:"x1", w:"I think it's a good idea.", n:"I mean, I think it's a good idea.", es:"O sea, creo que es una buena idea.", why:"<b>I mean</b> gives you a second to think and softens what you say.", out:""},
   {id:"x2", w:"It was kind of weird.", n:"It was, y'know, kinda weird.", es:"Fue, no sé, medio raro.", why:"<b>you know</b> → <b>y'know</b>: a small pause that keeps the listener with you.", out:"One or two is natural. Ten in a row is too much!"},
   {id:"x3", w:"Do you understand what I mean?", n:"Y'know what I mean?", es:"¿Me entiendes?", why:"The short, natural way to check someone's following you.", out:""},
   {id:"x4", w:"I completely agree.", n:"Totally.", es:"Totalmente.", why:"Real conversations use short reactions: <b>totally, exactly, for sure</b>.", out:""},
   {id:"x5", w:"I'm not sure.", n:"I mean… I dunno.", es:"O sea… no sé.", why:"<b>I mean</b> + <b>dunno</b>: relaxed and natural.", out:""},
   {id:"x6", w:"Is that true?", n:"Wait, for real?", es:"Espera, ¿en serio?", why:"<b>for real?</b> shows surprise, very common.", out:""},
   {id:"x7", w:"Let me think.", n:"Hmm, lemme see…", es:"Mmm, déjame ver…", why:"A filler like <b>hmm</b> or <b>let me see</b> sounds much better than silence.", out:""},
   {id:"x8", w:"And then she said no.", n:"And then she was like, no.", es:"Y ella dijo que no.", why:"In casual stories, <b>be like</b> = said (or thought).", out:"Only in casual speech, not in writing."},
   {id:"x9", w:"So, going back to what I was saying…", n:"Anyway…", es:"En fin…", why:"<b>anyway</b> brings the conversation back to your point.", out:""}
  ]}
 ]}
];

  /* every lesson is open from the start (Noa, Dec 19 2026); L = all lessons in order, each knows its part */
  const L=[]; NAT_PARTS.forEach((p,pi)=>p.lessons.forEach(ls=>{ ls.part=pi; L.push(ls); }));
  const ALL=[].concat(...L.map(ls=>ls.cards.map(c=>(c.ls=ls,c))));
  const K="ncs-natsr", DAY=864e5, IV=[0,1,3,7,14,30];
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const get=()=>{ try{ const v=JSON.parse(localStorage.getItem(K)||"{}"); return v&&typeof v==="object"?v:{}; }catch(e){ return {}; } };
  const put=v=>{ try{ localStorage.setItem(K,JSON.stringify(v)); window.__csOnSet&&window.__csOnSet(K); }catch(e){} };
  const dayStart=t=>{ const d=new Date(t-4*36e5); d.setHours(0,0,0,0); return d.getTime()+4*36e5; };   /* a day starts at 4 am, like flashcards */
  const area=()=>document.getElementById("natArea");
  let lesson=null, queue=[], pos=0, shown=false, done=0;

  /* ---------- voices ---------- */
  let vac=null, src=null, sid=0; const mem={};
  function ctx(){ try{ if(!vac){ const A=window.AudioContext||window.webkitAudioContext; if(A) vac=new A(); } if(vac&&vac.state!=="running") vac.resume(); }catch(e){} return vac; }
  let db=null;
  function idb(){ if(db) return db; db=new Promise(res=>{ try{ const r=indexedDB.open("cs-voice",1); r.onupgradeneeded=()=>r.result.createObjectStore("clips"); r.onsuccess=()=>res(r.result); r.onerror=()=>res(null); }catch(e){ res(null); } }); return db; }
  const dbGet=k=>idb().then(d=>d?new Promise(res=>{ try{ const q=d.transaction("clips").objectStore("clips").get(k); q.onsuccess=()=>res(q.result||null); q.onerror=()=>res(null); }catch(e){ res(null); } }):null);
  const dbPut=(k,v)=>idb().then(d=>{ try{ if(d) d.transaction("clips","readwrite").objectStore("clips").put(v,k); }catch(e){} });
  function clip(text,style,how){ style=style||"natural"; how=how||""; const k="puck|"+(style==="natural"?"nat":"slow2")+(how?"|"+how:"")+"|"+text.trim().toLowerCase(); if(mem[k]) return mem[k];
    mem[k]=dbGet(k).then(hit=>hit||window.__csTTS(text,style,how,"m").then(r=>{ dbPut(k,r); return r; })).catch(e=>{ delete mem[k]; throw e; }); return mem[k]; }
  function toBuffer(r){ const bin=atob(r.data), n=bin.length>>1, m=/rate=(\d+)/.exec(r.mime||""), b=vac.createBuffer(1,n,m?+m[1]:24000), ch=b.getChannelData(0);
    for(let i=0;i<n;i++){ let v=(bin.charCodeAt(2*i+1)<<8)|bin.charCodeAt(2*i); if(v>=32768) v-=65536; ch[i]=v/32768; } return b; }
  function stop(){ sid++; if(src){ try{ src.onended=null; src.stop(); }catch(e){} src=null; } try{ speechSynthesis.cancel(); }catch(e){} document.querySelectorAll("#natArea .playing").forEach(x=>x.classList.remove("playing")); }
  function local(text,rate,btn){ try{ if(window.csSpeak){ window.csSpeak(text,{rate,onend:()=>btn&&btn.classList.remove("playing")}); return; }
    const u=new SpeechSynthesisUtterance(text); u.lang="en-US"; u.rate=rate; u.onend=u.onerror=()=>btn&&btn.classList.remove("playing"); speechSynthesis.speak(u); }catch(e){ btn&&btn.classList.remove("playing"); } }
  let told=false;
  function play(text,btn,style,how){ style=style||"natural"; const rate=style==="natural"?1:.75; stop(); const id=++sid; btn&&btn.classList.add("playing"); ctx(); window.csUnlockAudio&&window.csUnlockAudio(false);
    const fell=()=>{ if(told) return; told=true; try{ window.toast&&window.toast("The AI voice isn't available right now, so this is your device's voice. Try again in a bit."); }catch(e){} };
    if(typeof window.__csTTS!=="function"){ local(text,rate,btn); fell(); return; }
    clip(text,style,how).then(r=>{ const a=ctx(); if(!a) throw new Error("no audio");
        return /l16|pcm/i.test(r.mime||"l16")?toBuffer(r):a.decodeAudioData(Uint8Array.from(atob(r.data),ch=>ch.charCodeAt(0)).buffer); })
      .then(buf=>{ if(id!==sid) return; const a=ctx(); const s=a.createBufferSource(); s.buffer=buf; s.connect(a.destination);
        s.onended=()=>{ if(src===s) src=null; btn&&btn.classList.remove("playing"); }; src=s; s.start(); })
      .catch(()=>{ if(id===sid){ local(text,rate,btn); fell(); } }); }
  const sayN=c=>c.say||c.n;
  const playN=(c,btn)=>play(sayN(c),btn,"natural",c.how);
  function prefetch(c){ try{ if(typeof window.__csTTS==="function"&&c){ clip(sayN(c),"natural",c.how).catch(()=>{}); clip(c.w,"slow").catch(()=>{}); } }catch(e){} }

  /* ---------- progress ---------- */
  const stat=cards=>{ const S=get(), now=Date.now(); let learned=0, due=0, fresh=0;
    cards.forEach(c=>{ const r=S[c.id]; if(!r) fresh++; else { if(r.l>=2) learned++; if(r.d<=now) due++; } }); return {learned,due,fresh,all:cards.length}; };
  function sub(){ const t=document.getElementById("prNatSub"); if(!t) return; const s=stat(ALL);
    t.textContent=s.learned||s.due?`${s.learned} / ${s.all} learned${s.due?` · ${s.due} to review`:""}`:`${L.length} lessons · gonna, wanna, gotta and more`; }
  const partCards=pi=>[].concat(...NAT_PARTS[pi].lessons.map(x=>x.cards));
  const partDone=pi=>{ const s=stat(partCards(pi)); return s.all>0&&s.learned===s.all; };
  window.__csNatDone=pi=>!!NAT_PARTS[pi]&&partDone(pi);   /* buddy.js: a part's toy unlocks when every card in it is learned */
  function rate(c,how){ const S=get(), r=S[c.id]||{l:0}, now=Date.now(), pi=c.ls?c.ls.part:-1, was=pi>=0&&partDone(pi);
    let l=r.l|0; if(how==="miss") l=0; else if(how==="hard") l=Math.max(1,l); else if(how==="ok") l=Math.min(5,l+1); else l=Math.min(5,l+2);
    S[c.id]={l, d: how==="miss"?now:dayStart(now)+IV[l]*DAY, t:now}; put(S);
    if(pi>=0&&!was&&partDone(pi)){ try{ window.__bdNatCheer&&window.__bdNatCheer(pi); }catch(e){} }
    if(how==="miss") queue.push(c);   /* comes back at the end of this round */
    done++; try{ window.csUse&&window.csUse("nat-"+how); }catch(e){} }

  /* ---------- screens ---------- */
  let mode="say", title="", choice=null, opts=[], picked=null;
  const bar=(a,b)=>`<span class="nt-bar" aria-hidden="true"><i style="width:${b?Math.round(a/b*100):0}%"></i></span>`;
  function home(){ const box=area(); if(!box) return; stop(); lesson=null; sub();
    const S=stat(ALL);
    box.innerHTML=`<details class="nt-how"${S.learned||S.due?"":" open"}><summary><b>How it works</b></summary><ol><li>Read the sentence.</li><li>Say it <b>out loud</b>, fast and relaxed, the way you'd say it to a friend.</li><li>Reveal it and 🔊 hear how people really say it.</li><li>Be honest: Missed, Hard, Got it or Easy. Hard ones come back sooner.</li><li>🎧 <b>Listen</b> mode trains your ear: hear it and pick what they said.</li></ol><p>Every lesson is open: start wherever you like. Part 1 is the easiest.</p></details>`+
      (S.due?`<button type="button" class="nt-today" data-ntreview><span>📅 Today's review</span><b>${S.due} card${S.due===1?"":"s"}</b></button>`:"")+
      NAT_PARTS.map((p,pi)=>{ const cs=[].concat(...p.lessons.map(x=>x.cards)), ps=stat(cs), full=ps.learned===ps.all;
        return `<section class="nt-part"><div class="nt-ph"><span class="nt-k">Part ${pi+1} · ${esc(p.lv)}</span><b>${esc(p.name)}</b>${full?`<span class="nt-badge">🏅 Part done</span>`:`<span class="nt-st">${ps.learned} / ${ps.all} learned</span>`}${bar(ps.learned,ps.all)}</div>`+
        p.lessons.map(ls=>{ const i=L.indexOf(ls), s=stat(ls.cards);
          return `<div class="nt-lesson"><div class="nt-li"><span class="nt-k">Lesson ${i+1}</span><b>${esc(ls.name)}</b><span class="nt-es">${esc(ls.es)} · ${ls.cards.length} cards</span><span class="nt-st">${s.learned} learned${s.due?` · ${s.due} to review`:""}${s.fresh===s.all?"":s.fresh?` · ${s.fresh} new`:""}</span>${bar(s.learned,s.all)}</div><div class="nt-lb"><button type="button" class="nt-go" data-ntstart="${i}">${s.fresh===s.all?"Start":s.due||s.fresh?"Continue":"Again"} →</button><button type="button" class="nt-ghost" data-ntlisten="${i}">🎧 Listen</button></div></div>`; }).join("")+`</section>`; }).join("");
    try{ window.csUse&&window.csUse("p:natural"); }catch(e){} }
  function begin(list,t,m){ const S=get(), now=Date.now();
    const due=list.filter(c=>S[c.id]&&S[c.id].d<=now).sort((a,b)=>S[a.id].d-S[b.id].d), fresh=list.filter(c=>!S[c.id]);
    queue=m==="review"?due:due.concat(fresh); if(!queue.length) queue=list.slice().sort(()=>Math.random()-.5);
    if(m==="review") queue=queue.slice(0,20);
    mode=m==="listen"?"listen":"say"; title=t; pos=0; done=0; shown=false; picked=null; lesson={cards:list}; card(); }
  function start(i,m){ const ls=L[i]; lesson=ls; begin(ls.cards,ls.name,m); lesson.idx=i; }
  function pool(c){ const same=(c.ls||{cards:[]}).cards.filter(x=>x!==c), rest=same.length>=2?same:ALL.filter(x=>x!==c);
    const pick=rest.slice().sort(()=>Math.random()-.5).slice(0,2).map(x=>x.w); return [c.w].concat(pick).sort(()=>Math.random()-.5); }
  function card(){ const box=area(); if(!box||!lesson) return; stop(); const c=queue[pos];
    if(!c){ sub(); box.innerHTML=`<div class="nt-card nt-end"><div class="nt-big">🎉</div><b>Round done: ${done} card${done===1?"":"s"}.</b><p>The ones you found hard come back sooner. Come back tomorrow for your reviews.</p><div class="nt-row">${lesson.idx!=null?`<button type="button" class="nt-go" data-ntstart="${lesson.idx}">Practice again</button>`:""}<button type="button" class="nt-ghost" data-nthome>All lessons</button></div></div>`; return; }
    prefetch(c); if(mode==="listen"&&!shown&&picked==null) opts=pool(c);
    const reveal=`<div class="nt-steps">${mode==="listen"?`<div><span class="nt-k">Written</span><span>${esc(c.w)}</span></div>`:""}${c.s&&c.s!==c.w&&c.s!==c.n?`<div><span class="nt-k">Step</span><span>${esc(c.s)}</span></div>`:""}<div class="nt-nat"><span class="nt-k">How people say it</span><span>${esc(c.n)}</span></div><div class="nt-mean"><span class="nt-k">Means</span><span>${esc(c.es)}</span></div></div>
        <div class="nt-row"><button type="button" class="nt-play nt-go" data-ntplay="n">🔊 Hear it</button><button type="button" class="nt-play nt-ghost" data-ntplay="w">🐢 Slow, as written</button></div>
        <p class="nt-why"><span class="nt-k">Why</span>${c.why}</p>${c.out?`<p class="nt-why nt-out"><span class="nt-k">Watch out</span>${c.out}</p>`:""}
        <div class="nt-rate">${[["miss","Missed"],["hard","Hard"],["ok","Got it"],["easy","Easy"]].map(([k,l])=>`<button type="button" data-ntrate="${k}" class="nt-r-${k}">${l}</button>`).join("")}</div>`;
    const top=`<div class="nt-top"><span>${esc(title)}${mode==="listen"?" · 🎧 Listen":""}</span><span>${pos+1} / ${queue.length}</span></div>`;
    if(mode==="listen") box.innerHTML=`<div class="nt-card">${top}<p class="nt-lab">Listen. What did they say?</p>
      <button type="button" class="nt-play nt-big-play" data-ntplay="n">🔊 Play it again</button>
      <div class="nt-opts">${opts.map((o,k)=>`<button type="button" data-ntpick="${k}" class="${picked==null?"":o===c.w?"nt-right":k===picked?"nt-wrong":"nt-dim"}"${picked==null?"":" disabled"}>${esc(o)}</button>`).join("")}</div>
      ${picked==null?"":`<p class="nt-verdict">${opts[picked]===c.w?"✅ Yes! That's it.":"Not quite: it was the green one."}</p>`+reveal}
      <button type="button" class="nt-back" data-nthome>← All lessons</button></div>`;
    else box.innerHTML=`<div class="nt-card">${top}
      <p class="nt-lab">Say it out loud, the way you'd say it to a friend</p><p class="nt-q">${esc(c.w)}</p>
      ${shown?reveal:`<button type="button" class="nt-reveal" data-ntreveal>Reveal</button>`}
      <button type="button" class="nt-back" data-nthome>← All lessons</button></div>`;
    if(mode==="listen"&&picked==null){ playN(c,box.querySelector('[data-ntplay="n"]')); }
    else if(shown&&mode==="say"){ playN(c,box.querySelector('[data-ntplay="n"]')); } }
  document.addEventListener("click",e=>{ const t=e.target.closest&&e.target.closest("[data-ntstart],[data-ntlisten],[data-ntreview],[data-nthome],[data-ntreveal],[data-ntplay],[data-ntrate],[data-ntpick]"); if(!t||!t.closest("#natArea")) return;
    if(t.dataset.ntstart!=null) return start(+t.dataset.ntstart,"say");
    if(t.dataset.ntlisten!=null) return start(+t.dataset.ntlisten,"listen");
    if(t.hasAttribute("data-ntreview")){ begin(ALL,"Today's review","review"); return; }
    if(t.hasAttribute("data-nthome")) return home();
    if(t.hasAttribute("data-ntreveal")){ shown=true; return card(); }
    const c=queue[pos]; if(!c) return;
    if(t.dataset.ntpick!=null){ picked=+t.dataset.ntpick; shown=true; try{ window.csUse&&window.csUse(opts[picked]===c.w?"nat-hear-ok":"nat-hear-miss"); }catch(er){} card(); return; }
    if(t.dataset.ntplay==="n") return playN(c,t);
    if(t.dataset.ntplay==="w") return play(c.w,t,"slow");
    if(t.dataset.ntrate){ rate(c,t.dataset.ntrate); pos++; shown=false; picked=null; card(); } });
  document.addEventListener("click",e=>{ if(e.target.closest&&e.target.closest('[data-pr="natural"]')) setTimeout(()=>{ if(!lesson) home(); },0); });
  document.addEventListener("keydown",e=>{ const box=area(); if(!box||!box.offsetParent||/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||"")) return;
    if(e.key===" "||e.key==="Enter"){ const r=box.querySelector("[data-ntreveal]"); if(r){ e.preventDefault(); r.click(); } }
    const m={"1":"miss","2":"hard","3":"ok","4":"easy"}[e.key]; if(m){ const b=box.querySelector(`[data-ntrate="${m}"]`); if(b) b.click(); } });
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",sub); else sub();
  window.addEventListener("cs-cloud-merged",sub);
})();
