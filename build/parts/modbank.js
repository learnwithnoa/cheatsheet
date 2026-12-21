/* ---------- Modal verbs question bank (A1–B2) · Noa, Dec 20 2026 (CEFR review: can, have to, must, should, might are core A2–B1) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const MOD_STAGES=[
 {n:1, t:"can / can't", sub:"I can swim · Can I sit here? · You can't park here", why:"can + verb (no to, no -s) for ability (I can swim), permission (Can I sit here?) and what's possible. Negative: can't. Never \"can to\" or \"cans\".", es:"can + verbo (sin to, sin -s) para habilidad (puedo nadar), permiso (¿puedo sentarme?) y posibilidad. Negativo: can't. Nunca “can to” ni “cans”.", q:`
She ___ three languages. (speak)|can speak|cans speak,can speaks,can to speak|can + base verb (no -s, no to).|Puede hablar = can speak.
I ___ swim. I never learned. (not)|can't/cannot|don't can,not can,can't to|can't + verb.|No sé nadar = I can't swim.
___ I sit here?|Can/~May/~Could|Do,Am,Have|Asking for permission: Can I…?|¿Puedo sentarme? = Can I sit here?
You ___ park here. It's for buses only.|can't/cannot/~mustn't|don't can,not can,haven't|Not allowed → can't.|No está permitido → can't.
___ you help me with this box?|Can/~Could|Do,Are,Should|Asking for help: Can you…?|¿Me puedes ayudar? = Can you help me?
My grandma ___ use WhatsApp now!|can|cans,can to,is can|can (same for everyone).|can es igual para todos.
I'm sorry, I ___ hear you. The connection is bad.|can't/cannot|don't,not,haven't|can't hear (not I don't hear).|No te escucho = I can't hear you.
"Can you drive?" "Yes, I ___."|can|do,am,drive|Short answer: Yes, I can.|Respuesta corta: Yes, I can.
We ___ go to the beach tomorrow if it's sunny.|can|cans,can to,are can|can = it's possible.|Podemos ir = We can go.
He ___ come to the party. He's working.|can't/cannot|doesn't can,not can,can't to|can't + verb.|No puede venir = He can't come.
`},
 {n:2, t:"have to / don't have to", sub:"I have to work · She has to wake up early · You don't have to pay", why:"have to = it's necessary (a rule or a situation): I have to work tomorrow. he/she/it → has to. don't have to = it's NOT necessary (but you can): You don't have to pay, it's free.", es:"have to = tener que (es necesario). he/she/it → has to. don't have to = no es necesario (pero puedes): No tienes que pagar.", q:`
I ___ work tomorrow, so I can't come. (necessary)|have to/~must|has to,having to,must to|I + have to + verb.|Tengo que trabajar = I have to work.
She ___ wake up at 5 for her new job.|has to/~must|have to,haves to,has|she + has to.|Ella tiene que = She has to.
You ___ pay. The museum is free on Sundays.|don't have to/do not have to|mustn't,haven't to,doesn't have to|Not necessary → don't have to.|No es necesario = don't have to.
He ___ wear a suit. His office is casual.|doesn't have to/does not have to|don't have to,mustn't,hasn't to|he + doesn't have to.|No tiene que = doesn't have to.
___ you have to work on Saturdays?|Do|Must,Are,Does|Question: Do you have to…?|¿Tienes que trabajar los sábados? = Do you have to…?
We ___ hurry. We have plenty of time.|don't have to/do not have to|mustn't,haven't to,don't must|Not necessary → don't have to.|No hay que apurarse = We don't have to hurry.
Yesterday I ___ stay late at the office. (past)|had to|have to,must,has to|Past of have to → had to.|Pasado: tuve que = had to.
Kids in Chile ___ wear a uniform at school.|have to|has to,must to,having to|they + have to.|Tienen que usar uniforme = have to wear.
Does she ___ take the bus?|have to|has to,must,having to|Does she have to…? (not has).|Does she + have to.
I didn't ___ cook last night. We ordered pizza.|have to|had to,must,has to|didn't + have to.|No tuve que cocinar = I didn't have to cook.
`},
 {n:3, t:"must / mustn't", sub:"You must wear a seatbelt · You mustn't smoke here", why:"must = it's very important or a strong rule (often written rules, or what you feel is necessary): You must wear a seatbelt. mustn't = it's not allowed: You mustn't smoke here. Careful: mustn't (prohibido) ≠ don't have to (no es necesario).", es:"must = es muy importante o una regla fuerte. mustn't = está prohibido. Ojo: mustn't (prohibido) ≠ don't have to (no hace falta).", q:`
You ___ wear a seatbelt in the car. It's the law.|must/~have to|mustn't,don't have to,must to|must = a strong rule.|Hay que usar cinturón = You must wear…
You ___ smoke in the hospital.|mustn't/must not/~can't|don't have to,mustn't to,not must|Not allowed → mustn't.|Prohibido fumar = You mustn't smoke.
It's a secret. You ___ tell anyone!|mustn't/must not/~can't|don't have to,haven't to,not must|Not allowed → mustn't.|No se lo puedes contar a nadie = You mustn't tell.
You ___ bring food. There's lunch for everyone.|don't have to/do not have to|mustn't,must,haven't|Not necessary (but OK) → don't have to.|No hace falta traer comida = don't have to.
I ___ remember to call my mom tonight.|must/~have to|mustn't,must to,musts|must = I feel it's important.|Tengo que acordarme = I must remember.
Students ___ use their phones during the exam.|mustn't/must not/~can't|don't have to,doesn't have to,not must|Not allowed → mustn't.|Prohibido usar el celular = mustn't.
You ___ come to the meeting if you're busy. It's optional.|don't have to/do not have to|mustn't,must,not have to|Optional → don't have to.|Es opcional = don't have to.
She ___ be at the airport two hours before her flight.|must/has to|must to,musts,have to|must (same for everyone, no -s).|must es igual para todos.
You ___ touch that. It's hot!|mustn't/must not/~can't|don't have to,haven't to,not must|Danger / not allowed → mustn't.|¡No lo toques! = You mustn't touch it.
Tomorrow is a holiday, so we ___ go to work.|don't have to/do not have to|mustn't,haven't,must not to|Not necessary → don't have to.|No tenemos que ir = don't have to.
`},
 {n:4, t:"should / shouldn't", sub:"You should rest · You shouldn't eat so late", why:"should + verb = advice, what's a good idea: You should rest. shouldn't = not a good idea: You shouldn't drink so much coffee. Asking for advice: Should I…?", es:"should + verbo = consejo, lo recomendable: Deberías descansar. shouldn't = no es buena idea. Pedir consejo: Should I…?", q:`
You look tired. You ___ go to bed early.|should|should to,shoulds,must to|Advice → should + verb.|Deberías acostarte temprano = You should go to bed.
You ___ drink so much coffee. It's bad for you.|shouldn't/should not|don't should,shouldn't to,not should|Not a good idea → shouldn't.|No deberías tomar tanto café = shouldn't.
___ I bring something to the party?|Should|Do,Must,Am|Asking for advice: Should I…?|¿Debería llevar algo? = Should I bring…?
I think you ___ talk to your boss about it.|should|should to,shoulds,are should|I think you should… = advice.|Creo que deberías = I think you should.
He ___ drive. He's had two beers.|shouldn't/should not/~mustn't/~can't|doesn't should,shouldn't to,not should|Not a good idea → shouldn't.|No debería manejar = shouldn't drive.
What ___ I wear to the interview?|should|am,shoulds,must to|What should I…? = asking for advice.|¿Qué debería ponerme? = What should I wear?
You ___ watch that movie. It's amazing!|should/~must|shouldn't,should to,are should|Recommendation → should.|Deberías verla = You should watch it.
We ___ leave now or we'll be late.|should/~must/~have to|shouldn't,should to,are should|Good idea → should.|Deberíamos irnos = We should leave.
Kids ___ spend so many hours on their phones.|shouldn't/should not|don't should,shouldn't to,not should|Not a good idea → shouldn't.|No deberían = shouldn't.
"Should I call her?" "Yes, I think you ___."|should|do,are,shall|Short answer: Yes, you should.|Respuesta corta: you should.
`},
 {n:5, t:"might, may, could: maybe", sub:"It might rain · I may be late · It could be true", why:"might / may / could + verb = maybe (perhaps it will happen, perhaps it's true): It might rain later. Negative: might not / may not (NOT could not, which means it's impossible).", es:"might / may / could + verbo = quizás: It might rain (puede que llueva). Negativo: might not / may not (could not significa que es imposible).", q:`
Take an umbrella. It ___ rain later.|might/may/could|mights,might to,will can|Maybe → might + verb.|Puede que llueva = It might rain.
I ___ be a little late. There's a lot of traffic.|might/may|mights,might to,am might|Maybe → might / may.|Puede que llegue tarde = I might be late.
She ___ come to the party. She isn't sure.|might not/may not/might/may|mightn't to,doesn't might,not might|Maybe not → might not.|Quizás no venga = She might not come.
"Where's Juan?" "I don't know. He ___ be at the gym."|might/may/could|must to,mights,might to|A guess → might / may / could.|Quizás está en el gym = He might be at the gym.
We ___ go to Valparaíso this weekend. We haven't decided.|might/may|might to,mights,are might|Not decided → might.|Quizás vayamos = We might go.
I ___ need your help tomorrow. I'll let you know.|might/may|might to,mights,am may|Maybe → might.|Puede que necesite = I might need.
Don't wait for me. I ___ finish late.|might/may/could|might to,mights,may to|Maybe → might.|Puede que termine tarde = I might finish late.
That ___ be a good idea. Let's think about it.|could/might/may|could to,coulds,can to|Possible → could / might.|Podría ser buena idea = That could be a good idea.
They ___ have time to visit us. They're very busy. (maybe not)|might not/may not|could not to,mightn't to,don't might|Maybe not → might not / may not.|Quizás no tengan tiempo = might not have.
It ___ snow in the mountains tonight.|might/may/could|mights,might to,will might|Maybe → might.|Puede que nieve = It might snow.
`},
 {n:6, t:"Polite requests and offers", sub:"Could you…? · Can I…? · Would you like…? · Shall I…?", why:"Asking: Can you…? (friendly) / Could you…? (more polite). Asking for permission: Can I…? / Could I…? / May I…? Offering: Would you like…? / Shall I…? / I'll…", es:"Pedir: Can you…? / Could you…? (más amable). Permiso: Can I…? / Could I…? / May I…? Ofrecer: Would you like…? / Shall I…? / I'll…", q:`
___ you pass me the salt, please? (polite)|Could/~Can/~Would|Should,Must,Shall|Polite request: Could you…?|¿Me pasas la sal? = Could you pass me…?
___ you like a coffee?|Would|Do,Could,Shall|Offer: Would you like…?|¿Quieres un café? = Would you like a coffee?
___ I open the window? It's hot in here.|Shall/~Can/~Could/~Should|Would,Do,Am|Offer: Shall I…?|¿Abro la ventana? = Shall I open the window?
___ I use your bathroom? (polite)|Could/May/~Can|Would,Shall,Should|Permission: Could I / May I…?|¿Puedo usar el baño? = Could I use…?
"I'm cold." "___ I close the door?"|Shall/~Should/~Can|Would,Must,Do|Offer: Shall I…?|¿Cierro la puerta? = Shall I close the door?
___ you mind waiting a minute?|Would/~Do|Could,Shall,Are|Would you mind + -ing? (very polite).|¿Te importaría esperar? = Would you mind waiting?
"The phone is ringing!" "I ___ get it."|'ll/will|would,shall,am|Quick offer → I'll…|¡Yo contesto! = I'll get it.
___ you help me with my homework, please?|Could/Can/Would|Should,Must,Shall|Request: Could / Can you…?|¿Me ayudas? = Could you help me?
___ you like to come to dinner on Friday?|Would|Do,Could,Will|Invitation: Would you like to…?|¿Te gustaría venir? = Would you like to come?
___ we start? Everybody is here.|Shall/~Can/~Should|Would,Do,Are|Suggestion: Shall we…?|¿Empezamos? = Shall we start?
`},
 {n:7, t:"Real life mix", sub:"at work, traveling, with friends", why:"can = ability / permission · have to = necessary · don't have to = not necessary · must = strong rule · mustn't = not allowed · should = advice · might = maybe · Could you / Would you like / Shall I = polite.", es:"can = poder · have to = tener que · don't have to = no hace falta · must = obligación fuerte · mustn't = prohibido · should = consejo · might = quizás · Could you / Would you like / Shall I = amable.", q:`
You ___ bring a passport to fly to Peru. Your Chilean ID is enough.|don't have to/do not have to|mustn't,must,can't to|Not necessary → don't have to.|No hace falta pasaporte = don't have to.
Passengers ___ leave bags unattended.|mustn't/must not/~can't|don't have to,doesn't have to,not must|Not allowed → mustn't.|Prohibido = mustn't.
I ___ go to the club tonight. I'm not sure yet.|might/may|might to,mights,must|Maybe → might.|Quizás vaya = I might go.
You have a bad cough. You ___ see a doctor.|should/~must|should to,shoulds,shouldn't|Advice → should.|Deberías ir al médico = You should see a doctor.
___ I help you with your bags?|Shall/Can/~Could/~May|Would,Do,Am|Offer: Shall I / Can I…?|¿Te ayudo? = Shall I help you?
I ___ finish this report by Friday. My boss said so.|have to/must|has to,must to,should to|Necessary (a rule from your boss) → have to.|Tengo que terminar = I have to finish.
Sorry, I ___ come on Monday. I have a doctor's appointment.|can't/cannot|don't can,not can,mustn't to|Not possible → can't.|No puedo ir = I can't come.
___ you like some more cake?|Would|Do,Could,Shall|Offer: Would you like…?|¿Quieres más torta? = Would you like…?
She ___ work on weekends. She has the weekends free.|doesn't have to/does not have to|mustn't,don't have to,hasn't to|Not necessary → doesn't have to.|No tiene que trabajar = doesn't have to.
We ___ forget Laura's birthday!|mustn't/must not|don't have to,shouldn't to,not must|Very important not to → mustn't.|¡No nos olvidemos! = We mustn't forget.
`},
 {n:8, adv:true, t:"Advanced: must be, can't be, should have", sub:"She must be tired · That can't be true · You should have told me", why:"B1–B2 guesses: must be = I'm almost sure it's true (She must be tired). can't be = I'm sure it's not true (That can't be Juan, he's in Spain). might be = maybe. About the past: should have + participle = a regret or criticism (You should have told me); must have / can't have / might have + participle = guesses about the past.", es:"B1–B2 suposiciones: must be = seguro que sí (Debe estar cansada). can't be = seguro que no (No puede ser Juan). might be = quizás. Pasado: should have + participio = debiste (You should have told me); must have / can't have / might have + participio = suposiciones sobre el pasado.", q:`
She's been working for 12 hours. She ___ be exhausted.|must|can't,should,mustn't|Almost sure it's true → must be.|Debe estar agotada = She must be exhausted.
That ___ be Juan. He's in Spain this week.|can't/cannot|mustn't,shouldn't,don't|Sure it's not true → can't be.|No puede ser Juan = That can't be Juan.
"Whose phone is this?" "It ___ be Ana's. She has a red one."|might/could/may/must|can't,can to,mustn't|A guess → might / could (or must if you're sure).|Puede ser de Ana = It might be Ana's.
You ___ told me! I would have helped. (tell)|should have|should,must have,should had|Regret / criticism → should have + participle.|Me lo hubieras dicho = You should have told me.
I ___ my keys at the office. They're not in my bag. (leave)|must have left/~might have left/~have left/~left|must leave,must had left,should leave|Almost sure about the past → must have + participle.|Debo haberlas dejado = I must have left them.
He ___ the email. He never answered. (not get)|can't have got/can't have gotten/might not have got/might not have gotten/~didn't get|mustn't have got,can't get,shouldn't got|Sure it didn't happen → can't have + participle.|No puede haberlo recibido = He can't have got it.
I ___ studied more for the exam. I failed. (should)|should have|should,must have,should had|Regret → should have + participle.|Debí haber estudiado más = I should have studied more.
They're not answering. They ___ asleep. (might)|might be/may be/could be/must be|might are,mights be,can be|A guess now → might be.|Quizás están durmiendo = They might be asleep.
You ___ worried. Everything went fine. (need)|didn't need to be/needn't have been/~didn't have to be|mustn't be,shouldn't been,needn't be|Not necessary (in the past) → didn't need to / needn't have.|No tenías que preocuparte = You didn't need to be worried.
It ___ been easy for you to move to another country. (can't)|can't have|can't,mustn't have,can't had|Sure it wasn't easy → can't have been.|No puede haber sido fácil = It can't have been easy.
`}
];
MOD_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"mod"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const MOD_TEST=`
She ___ play the piano. (ability)|can|can + verb.
You ___ pay. It's free.|don't have to/do not have to|Not necessary → don't have to.
You ___ smoke here. It's not allowed.|mustn't/must not/can't/cannot|Not allowed → mustn't.
I ___ work late yesterday.|had to|Past of have to → had to.
You look sick. You ___ stay home.|should|Advice → should.
It ___ rain this afternoon. Take an umbrella.|might/may/could|Maybe → might.
___ you like a glass of water?|Would|Offer: Would you like…?
___ you open the door for me, please?|Could/Can/Would|Request: Could you…?
He ___ wear a tie at work. It's casual.|doesn't have to/does not have to|Not necessary → doesn't have to.
Does she ___ work on Sundays?|have to|Does she have to…?
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"modt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
