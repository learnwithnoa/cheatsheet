/* ---------- Short answers question bank (A2–B1, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   5 core stages + the ⭐ Advanced one (idea from Bayron's classes; built Dec 7 2026) */
const SA_STAGES=[
 {n:1, t:"Be: Yes, I am / No, I'm not", sub:"Are you tired? Yes, I am · Is she here? No, she isn't", why:"Answer a be question with be: Yes, I am / No, I'm not. In a YES short answer, never contract: Yes, I am (not “Yes, I'm”).", es:"Respondes una pregunta con be usando be: Yes, I am / No, I'm not. En un SÍ corto nunca se contrae: Yes, I am (no “Yes, I'm”).", q:`
"Are you from Chile?" "Yes, I ___."|am|'m,do,are|Short answer with be: Yes, I am. Never "Yes, I'm."|Respuesta corta con be: Yes, I am. Nunca "Yes, I'm."
"Is she your sister?" "Yes, she ___."|is|does,are,'s|She → is. Never "Yes, she's."|She → is. Nunca "Yes, she's."
"Is it cold outside?" "No, it ___."|isn't/is not/~'s not|doesn't,not,aren't|It → No, it isn't.|It → No, it isn't.
"Are they at home?" "No, they ___."|aren't/are not/~'re not|don't,isn't,not|They → No, they aren't.|They → No, they aren't.
"Are you tired?" "No, I'm ___."|not|no,isn't,don't|No, I'm not.|No, I'm not.
"Is your boss nice?" "Yes, he ___."|is|does,are,has|He → is.|He → is.
"Were you at the party?" "Yes, I ___."|was|were,did,am|Past of be: I → was.|Pasado de be: I → was.
"Was the movie good?" "No, it ___."|wasn't/was not|didn't,weren't,isn't|Past → No, it wasn't.|Pasado → No, it wasn't.
"Were they late?" "Yes, they ___."|were|was,did,are|They → were.|They → were.
"Is this seat free?" "Yes, it ___."|is|does,has,are|It → is.|It → is.
"Are we late?" "No, we ___."|aren't/are not/~'re not|don't,isn't,not|We → No, we aren't.|We → No, we aren't.
"Am I right?" "Yes, you ___."|are|am,do,is|The answer uses you → you are.|La respuesta usa you → you are.
`},
 {n:2, t:"Present: Yes, I do / No, she doesn't", sub:"Do you like coffee? Yes, I do · Does he work here? No, he doesn't", why:"Answer a do / does question with do / does, not with the verb: Yes, I do (not “Yes, I like”). He / she / it → does / doesn't.", es:"Una pregunta con do / does se responde con do / does, no con el verbo: Yes, I do (no “Yes, I like”). He / she / it → does / doesn't.", q:`
"Do you like coffee?" "Yes, I ___."|do|like,am,does|Repeat do, not the verb: Yes, I do.|Se repite do, no el verbo: Yes, I do.
"Does she work here?" "Yes, she ___."|does|do,works,is|She → does.|She → does.
"Do you speak French?" "No, I ___."|don't/do not|not,doesn't,am not|No, I don't.|No, I don't.
"Does it rain a lot in Santiago?" "No, it ___."|doesn't/does not|don't,isn't,not|It → doesn't.|It → doesn't.
"Do your parents live near you?" "Yes, they ___."|do|does,live,are|They → do.|They → do.
"Does your brother play soccer?" "No, he ___."|doesn't/does not|don't,isn't,not plays|He → doesn't.|He → doesn't.
"Do you have a car?" "Yes, I ___."|do|has,am,does|Do you have…? → Yes, I do.|Do you have…? → Yes, I do.
"Do we need tickets?" "No, we ___."|don't/do not|doesn't,aren't,not|We → don't.|We → don't.
"Does your phone work?" "Yes, it ___."|does|do,is,works|It → does.|It → does.
"Do you understand?" "Yes, I ___."|do|understand,am,does|Yes, I do.|Yes, I do.
"Does Ana know?" "No, she ___."|doesn't/does not|don't,isn't,knows not|She → doesn't.|She → doesn't.
"Do they sell coffee here?" "Yes, they ___."|do|does,sell,are|They → do.|They → do.
`},
 {n:3, t:"Past: Yes, I did / No, we didn't", sub:"Did you see the game? Yes, I did · Did it work? No, it didn't", why:"Answer a did question with did / didn't, for everybody (I, you, he, she, they…). Not “Yes, I saw.”", es:"Una pregunta con did se responde con did / didn't, para todos (I, you, he, she, they…). No “Yes, I saw.”", q:`
"Did you see the game?" "Yes, I ___."|did|saw,was,do|Past → Yes, I did.|Pasado → Yes, I did.
"Did she call you?" "No, she ___."|didn't/did not|don't,wasn't,not|No, she didn't.|No, she didn't.
"Did you have fun?" "Yes, we ___."|did|had,were,do|Yes, we did.|Yes, we did.
"Did they win?" "No, they ___."|didn't/did not|weren't,don't,not|They → didn't.|They → didn't.
"Did it hurt?" "Yes, it ___."|did|was,does,hurt|It → did.|It → did.
"Did you finish the report?" "No, I ___. I'll do it tonight."|didn't/did not|don't,wasn't,not|No, I didn't.|No, I didn't.
"Did he like the gift?" "Yes, he ___."|did|liked,was,does|Yes, he did.|Yes, he did.
"Did you sleep well?" "No, I ___."|didn't/did not|don't,wasn't,not|No, I didn't.|No, I didn't.
"Did your team lose?" "Yes, we ___. 3–0."|did|lost,were,do|Yes, we did.|Yes, we did.
"Did you go out last night?" "No, I ___. I stayed home."|didn't/did not|don't,wasn't,not|No, I didn't.|No, I didn't.
"Did they get married?" "Yes, they ___!"|did|got,were,do|Yes, they did.|Yes, they did.
"Did it work?" "No, it ___."|didn't/did not|wasn't,doesn't,not|No, it didn't.|No, it didn't.
`},
 {n:4, t:"Have, can, will: Yes, I have / No, he can't", sub:"Have you been…? Yes, I have · Can you swim? Yes, I can · Will you come? Yes, I will", why:"Repeat the first verb of the question: have → have, can → can, will → will, should → should. Never contract in a YES answer: Yes, I will (not “Yes, I'll”).", es:"Repite el primer verbo de la pregunta: have → have, can → can, will → will, should → should. En un SÍ nunca se contrae: Yes, I will (no “Yes, I'll”).", q:`
"Have you been to Peru?" "Yes, I ___."|have|did,am,been|Present perfect → Yes, I have.|Presente perfecto → Yes, I have.
"Has she finished?" "No, she ___."|hasn't/has not|haven't,didn't,doesn't|She → hasn't.|She → hasn't.
"Can you swim?" "Yes, I ___."|can|do,swim,am|Can → Yes, I can.|Can → Yes, I can.
"Can he drive?" "No, he ___."|can't/cannot/~can not|doesn't,isn't,not|Can → No, he can't.|Can → No, he can't.
"Will you be there?" "Yes, I ___."|will|'ll,am,do|Will → Yes, I will. Never "Yes, I'll."|Will → Yes, I will. Nunca "Yes, I'll."
"Will it rain tomorrow?" "No, it ___."|won't/will not|doesn't,isn't,not|Will → No, it won't.|Will → No, it won't.
"Have they arrived?" "Yes, they ___."|have|did,are,has|They → have.|They → have.
"Can you help me?" "Yes, I ___."|can/~will/~could|do,am,does|Can → Yes, I can.|Can → Yes, I can.
"Should I call her?" "Yes, you ___."|should|do,are,shall|Should → Yes, you should.|Should → Yes, you should.
"Would you like some tea?" "Yes, I ___. Thanks!"|would/~'d love some|do,like,am|Would → Yes, I would.|Would → Yes, I would.
"Has your sister got a car?" "No, she ___."|hasn't/has not|doesn't,haven't,isn't|Has… got → No, she hasn't.|Has… got → No, she hasn't.
"Are you going to come?" "Yes, I ___."|am/~will|do,going,does|Are you going to…? → Yes, I am.|Are you going to…? → Yes, I am.
`},
 {n:5, t:"Real life mix", sub:"at work, with friends, in class", why:"Look at the first verb of the question and use it in the answer: Are…? → I am · Do…? → I do · Did…? → I did · Have…? → I have · Can…? → I can.", es:"Mira el primer verbo de la pregunta y úsalo en la respuesta: Are…? → I am · Do…? → I do · Did…? → I did · Have…? → I have · Can…? → I can.", q:`
"Do you like pizza?" "Yes, I ___."|do|like,am,does|Not "Yes, I like." → Yes, I do.|No "Yes, I like." → Yes, I do.
"Is your English getting better?" "Yes, it ___."|is|does,gets,has|Is…? → Yes, it is.|Is…? → Yes, it is.
"Did you get my email?" "No, I ___."|didn't/did not|don't,wasn't,not|Did…? → No, I didn't.|Did…? → No, I didn't.
"Have you ever been to Europe?" "No, I ___."|haven't/have not|didn't,don't,not|Have…? → No, I haven't.|Have…? → No, I haven't.
"Can your kids speak English?" "Yes, they ___."|can|do,are,speak|Can…? → Yes, they can.|Can…? → Yes, they can.
"Was it expensive?" "Yes, it ___."|was|did,were,is|Was…? → Yes, it was.|Was…? → Yes, it was.
"Does your company use Zoom?" "Yes, it ___."|does/~do|is,uses,has|Does…? → Yes, it does.|Does…? → Yes, it does.
"Will you call me later?" "Yes, I ___."|will|'ll,do,am|Will…? → Yes, I will.|Will…? → Yes, I will.
"Are you coming to the club?" "Yes, I ___!"|am|do,'m,come|Are…? → Yes, I am.|Are…? → Yes, I am.
"Do you know Laura?" "Yes, I ___."|do|know,am,does|Do…? → Yes, I do.|Do…? → Yes, I do.
"Has the class started?" "No, it ___."|hasn't/has not|didn't,isn't,doesn't|Has…? → No, it hasn't.|Has…? → No, it hasn't.
"Were you nervous?" "A little. Yes, I ___."|was|were,did,am|Were you…? → Yes, I was.|Were you…? → Yes, I was.
`},
 /* Dec 20 2026 (Noa, CEFR review): question tags are core B1 and the natural next step after short answers. The Advanced stage moved from 6 to 7. */
 {n:6, t:"Question tags: It's cold, isn't it?", sub:"isn't it? · don't you? · didn't she? · can you?", why:"A question tag checks or invites agreement. Use the same first verb as the sentence: positive sentence → negative tag (It's cold, isn't it?), negative sentence → positive tag (You aren't tired, are you?). No extra verb? Use do / does / did.", es:"La question tag es como “¿cierto?” o “¿no?”. Usa el mismo verbo del principio: oración positiva → tag negativa (It's cold, isn't it?), oración negativa → tag positiva (You aren't tired, are you?). Sin verbo auxiliar → do / does / did.", q:`
It's really cold today, ___ it?|isn't/is not|doesn't,is,wasn't|be (is) → isn't it?|is → isn't it? = ¿cierto?
You live in Santiago, ___ you?|don't/do not|aren't,do,didn't|Present with no auxiliary → don't you?|Presente sin auxiliar → don't you?
She called you yesterday, ___ she?|didn't/did not|doesn't,wasn't,did|Past with no auxiliary → didn't she?|Pasado sin auxiliar → didn't she?
You aren't tired, ___ you?|are|aren't,do,don't|Negative sentence → positive tag.|Oración negativa → tag positiva.
He can't swim, ___ he?|can|can't,does,is|can't → can he?|can't → can he?
They've finished, ___ they?|haven't/have not|didn't,don't,have|have → haven't they?|have → haven't they?
You'll help me, ___ you?|won't/will not|will,don't,aren't|will → won't you?|will → won't you?
Laura doesn't work on Fridays, ___ she?|does|doesn't,is,did|doesn't → does she?|doesn't → does she?
It wasn't expensive, ___ it?|was|wasn't,did,is|wasn't → was it?|wasn't → was it?
We should go now, ___ we?|shouldn't/should not|should,don't,won't|should → shouldn't we?|should → shouldn't we?
Your brother plays the guitar, ___ he?|doesn't/does not|isn't,don't,didn't|plays (he) → doesn't he?|plays (he) → doesn't he?
You didn't see the email, ___ you?|did|didn't,do,were|didn't → did you?|didn't → did you?
`},
 {n:7, adv:true, t:"Advanced: So do I, Neither can I, I think so", sub:"So do I · Neither have I · I hope not", why:"B1–B2: agree with So + verb + I (positive) or Neither + verb + I (negative), using the same verb as the other person. I think so / I hope not = creo que sí / espero que no.", es:"B1–B2: para decir “yo también” usa So + verbo + I (positivo) o Neither + verbo + I (negativo), con el mismo verbo que la otra persona. I think so / I hope not = creo que sí / espero que no.", q:`
"I love coffee." "So ___ I!"|do|am,love,have|Present → So do I (yo también).|Presente → So do I (yo también).
"I'm tired." "So ___ I."|am|do,'m,have|Be → So am I.|Be → So am I.
"I don't like horror movies." "Neither ___ I."|do|don't,am,like|Neither + do (positive form!).|Neither + do (¡forma positiva!) = yo tampoco.
"I can't swim." "Neither ___ I."|can|can't,do,am|Can → Neither can I.|Can → Neither can I.
"I went to the concert." "So ___ I!"|did|went,was,do|Past → So did I.|Pasado → So did I.
"I've never been to Japan." "Neither ___ I."|have|haven't,did,am|Have → Neither have I.|Have → Neither have I.
"Is it going to rain?" "I think ___."|so|yes,it,that|I think so = creo que sí.|I think so = creo que sí.
"Will the class be cancelled?" "I hope ___."|not/~so|no,don't,isn't|I hope not = espero que no.|I hope not = espero que no.
"I wasn't at the meeting." "Neither ___ I."|was|wasn't,did,were|Was → Neither was I.|Was → Neither was I.
"She's from Chile." "So ___ her brother."|is|does,has,are|is → So is her brother.|is → So is her brother.
"I'll be there at 8." "So ___ I."|will|am,do,'ll|Will → So will I.|Will → So will I.
"Are they coming?" "I don't think ___."|so|yes,it,that|I don't think so = creo que no.|I don't think so = creo que no.
`}
];
SA_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"sa"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const SA_TEST=`
"Are you hungry?" "Yes, I ___."|am|Be → Yes, I am (never "Yes, I'm").
"Is he at work?" "No, he ___."|isn't/is not/~'s not|Be → No, he isn't.
"Were you sick?" "Yes, I ___."|was|Past of be → Yes, I was.
"Are they married?" "Yes, they ___."|are|They → are.
"Do you live alone?" "No, I ___."|don't/do not|Do → No, I don't.
"Does she like sushi?" "Yes, she ___."|does|She → does.
"Do you like dogs?" "Yes, I ___."|do|Not "Yes, I like" → Yes, I do.
"Does it work?" "No, it ___."|doesn't/does not|It → doesn't.
"Did you call him?" "Yes, I ___."|did|Did → Yes, I did.
"Did they come?" "No, they ___."|didn't/did not|Did → No, they didn't.
"Did she pass?" "Yes, she ___!"|did|Did → Yes, she did.
"Have you finished?" "Yes, I ___."|have|Have → Yes, I have.
"Has he called?" "No, he ___."|hasn't/has not|Has → No, he hasn't.
"Can you cook?" "Yes, I ___."|can|Can → Yes, I can.
"Can she come?" "No, she ___."|can't/cannot/~can not|Can → No, she can't.
"Will you be home?" "Yes, I ___."|will|Will → Yes, I will (never "Yes, I'll").
"Will it be hard?" "No, it ___."|won't/will not|Will → No, it won't.
"Should we wait?" "Yes, we ___."|should|Should → Yes, we should.
"Was the class fun?" "Yes, it ___."|was|Was → Yes, it was.
"Are you going to buy it?" "No, I'm ___."|not|Are you going to…? → No, I'm not.
"I love this song." "So ___ I!"|do|So do I = yo también.
"I can't cook." "Neither ___ I."|can|Neither can I = yo tampoco.
"Is it true?" "I think ___."|so|I think so = creo que sí.
"Will it rain?" "I hope ___."|not/~so|I hope not = espero que no.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"sat-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
