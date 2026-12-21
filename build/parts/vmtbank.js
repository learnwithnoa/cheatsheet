/* Meetings and workshops (was the "meet" word pack). Format and ~ as in vexbank.js. */
const VMT_STAGES=[
 {n:1, t:"Running a meeting", sub:"agenda, let's get started, jump in, go ahead, move on, off topic…", why:"agenda · let's get started · jump in (start speaking) · go ahead (you can speak) · move on (next topic) · off topic · get back to · keep it short · running out of time · take notes.", es:"agenda (temario) · let's get started (empecemos) · jump in (intervenir) · go ahead (adelante) · move on (pasar al siguiente) · off topic (fuera de tema) · running out of time (se acaba el tiempo).", q:`
The first item on the ___ is the budget. (temario)|agenda|agent,agency,agended|agenda = the list of topics for a meeting.|temario = agenda.
OK, everyone's here. Let's get ___. (empecemos)|started|starting,start,begun|Let's get started.|empecemos = let's get started.
Can I just ___ in here for a second? (intervenir)|jump|jumping,jumped,go|jump in = start speaking in a conversation.|intervenir = jump in.
Sure, go ___, Maria. We're listening. (adelante)|ahead/on|head,before,front|go ahead = you can speak.|adelante = go ahead.
Great, let's ___ on to the next item. (pasar)|move/go|moves,moving,step|move on = go to the next topic.|pasemos al siguiente = let's move on.
I think we're going ___ topic. Let's talk about the budget. (desviándonos)|off|out of,of,away of|off topic = not about the subject.|fuera de tema = off topic.
OK, let's get ___ to the main point. (volver)|back|backed,behind,return|get back to a topic.|volvamos a = let's get back to.
We only have five minutes, so please ___ it short. (sé breve)|keep|do,be,stay|keep it short = speak for only a little time.|sé breve = keep it short.
We're running ___ of time, so let's be quick. (se nos acaba)|out|off,away,low|running out of time.|se nos acaba el tiempo = we're running out of time.
Who's taking ___ today? (tomar apuntes, el acta)|notes/the minutes/minutes|note,apuntes,a note|take notes / take the minutes.|tomar apuntes = take notes.
`},
 {n:2, t:"Online meetings", sub:"on mute, share your screen, you're breaking up, breakout rooms, frozen…", why:"Online meetings: on mute · share your screen · you're breaking up (bad connection) · can you hear me? · turn on your camera · the link · breakout rooms · hybrid · frozen · the chat.", es:"on mute (silenciado) · share your screen (compartir pantalla) · you're breaking up (se te corta) · turn on your camera · breakout rooms (salas) · hybrid (híbrida) · frozen (congelado).", q:`
Sorry, I was on ___! Can you hear me now? (silenciado)|mute|muted,silence,mutes|on mute = your microphone is off.|silenciado = on mute.
Can you ___ your screen so we can see the slides? (compartir)|share|shared,divide,sharing|share your screen.|compartir pantalla = share your screen.
Sorry, you're breaking ___. Can you say that again? (se te corta)|up|down,off,out|you're breaking up = your voice keeps cutting out.|se te corta = you're breaking up.
Can you ___ me? (¿me oyes?)|hear|listen,listen to,heard|Can you hear me? (your ears notice).|¿me escuchas? = can you hear me?
Can you turn ___ your camera? We can't see you. (encender)|on|in,up,at|turn on your camera.|encender la cámara = turn on your camera.
I'll send you the ___ for the meeting by email. (enlace)|link|enlace,lynk,linking|link.|enlace = link.
Now we'll split into breakout ___ for ten minutes. (salas)|rooms|room,salas,halls|breakout rooms.|salas = breakout rooms.
It's a ___ meeting: half of us are in the office and half are at home. (híbrida)|hybrid|hibrid,hybride,hybridly|hybrid.|híbrida = hybrid.
Your video ___. Can you turn your camera off and on again? (se congeló)|froze/is frozen/has frozen|freezed,frozed,freeze|freeze → froze, frozen.|se congeló = it froze.
Please write your questions in the ___. (chat)|chat|chats,shat,chit|the chat.|el chat = the chat.
`},
 {n:3, t:"Giving your opinion politely", sub:"in my opinion, I agree, I see your point, sorry to interrupt, what do you mean…", why:"In my opinion · I agree (never \"I am agree\") · I see your point, but… · I'm not sure about that · Sorry to interrupt · Could you repeat that? · What do you mean by…? · Can I just finish? · That's a good point · To be honest.", es:"In my opinion · I agree (nunca \"I am agree\") · I see your point (entiendo) · Sorry to interrupt (perdón por interrumpir) · What do you mean? (¿qué quieres decir?).", q:`
___ my opinion, we need more time. (en mi opinión)|In|On,For,At|In my opinion.|en mi opinión = in my opinion.
I ___ with you. (estoy de acuerdo)|agree|am agree,am agreed,according|agree is a verb: I agree (never "I am agree").|estoy de acuerdo = I agree.
I see your ___, but I think it's too expensive. (entiendo lo que dices)|point|punto,pointed,pointing|I see your point.|entiendo tu punto = I see your point.
I'm not ___ about that. (no estoy seguro)|sure|secure,safe,sured|I'm not sure about that.|no estoy seguro = I'm not sure.
Sorry to ___, but can I add something? (interrumpir)|interrupt|interrupting,interrupted,interruption|Sorry to interrupt.|perdón por interrumpir = sorry to interrupt.
Could you ___ that, please? I didn't catch it. (repetir)|repeat/say|repit,return,replay|Could you repeat that?|¿puedes repetir? = could you repeat that?
What do you ___ by "soon"? Next week? (quieres decir)|mean|say,want say,meaning|What do you mean by…?|¿qué quieres decir? = what do you mean?
Sorry, can I just ___? I haven't finished my idea. (terminar)|finish|ending,finishing,terminate|Can I just finish?|¿puedo terminar? = can I just finish?
That's a good ___. I hadn't thought of that. (buen punto)|point|punto,pointed,dot|That's a good point.|buen punto = good point.
___ honest, I don't think it will work. (para ser honesto)|To be|For be,To being,For being|To be honest.|para ser honesto = to be honest.
`},
 {n:4, t:"Wrapping up", sub:"sum up, action items, Q&A, hand over to, wrap up, next steps…", why:"Ending a meeting or a talk: sum up · action items · Q&A · take questions · hand over to · wrap up · follow-up email · next steps · any other business · thank you for coming.", es:"sum up (resumir) · action items (tareas pendientes) · Q&A (preguntas) · hand over to (pasar la palabra) · wrap up (terminar) · next steps (próximos pasos).", q:`
To ___ up, we need more time and more money. (resumir)|sum|some,summary,resume|sum up = say the main points again.|resumiendo = to sum up.
Before we finish, let's go over the action ___. (tareas pendientes)|items/~points|itemes,things,actions|action items = the tasks after a meeting.|tareas pendientes = action items.
We'll have a short ___ after the presentation. (preguntas y respuestas)|Q&A|QA,Q&Q,A&Q|Q&A = questions and answers.|ronda de preguntas = Q&A.
I'll ___ questions at the end of the talk. (responder)|take/answer|make,do,give|take questions.|responder preguntas = take questions.
Now I'll hand ___ to Pablo for the next part. (le paso la palabra)|over|on,off,out|hand over to someone.|le paso la palabra = I'll hand over to.
Let's ___ up here. Thanks, everyone! (terminar)|wrap|warp,rap,end|wrap up = finish a meeting.|terminemos = let's wrap up.
I'll send a ___ email with the next steps. (de seguimiento)|follow-up/follow up|following,follower,continue|a follow-up email.|correo de seguimiento = follow-up email.
What are the next ___? (próximos pasos)|steps|stairs,passes,paces|next steps.|próximos pasos = next steps.
Does anyone have any other ___? (puntos varios)|business|businesses,bussiness,trades|any other business (AOB).|puntos varios = any other business.
Thank you all for ___. (venir)|coming|come,came,to come|thank you for + -ing.|gracias por venir = thank you for coming.
`},
 {n:5, adv:true, t:"Advanced: meeting diplomacy", sub:"I take your point, can I come in here?, let's park that, circle back…", why:"B2 meeting phrases: I take your point, but… · Can I just come in here? · Let's park that · circle back · to build on what X said · with all due respect · take it offline · for the record · play devil's advocate · reach a consensus.", es:"I take your point (entiendo, pero) · come in (intervenir) · park that (dejarlo para después) · circle back (retomar) · with all due respect (con todo respeto) · take it offline (fuera de la reunión).", q:`
I take your ___, but I still think it's risky. (entiendo tu punto)|point|idea,view,opinion|I take your point, but…|entiendo tu punto = I take your point.
Can I just come ___ here? (intervenir)|in|on,into,at|come in = join the conversation.|¿puedo intervenir? = can I just come in?
Good idea, but let's ___ that for now and talk about it later. (dejar aparcado)|park|parking,parked,garage|park an idea = leave it for later.|dejarlo para después = park it.
I don't have the numbers now. Can I circle ___ to you tomorrow? (volver a contactarte)|back|around,again,return|circle back = come back to a topic later.|retomar = circle back.
To ___ on what Ana said, I think we should also ask the clients. (sumándome a lo que dijo)|build|built,construct,building|build on what someone said.|sumándome a = to build on.
With all due ___, I don't agree. (con todo respeto)|respect|respects,regard,respecting|with all due respect.|con todo respeto = with all due respect.
This is a long discussion. Let's take it ___ and talk after the meeting. (fuera de la reunión)|offline|online,outline,outside|take it offline = discuss it later, not in the meeting.|conversarlo aparte = take it offline.
Just for the ___, I said this would happen. (que quede claro)|record|registry,recording,register|for the record.|que quede claro = for the record.
Let me play devil's ___: what if the client says no? (abogado del diablo)|advocate|lawyer,attorney,defender|play devil's advocate.|abogado del diablo = devil's advocate.
We need to reach a ___ before Friday. (acuerdo de todos)|consensus/decision/conclusion/compromise|consense,acuerdo,consent|reach a consensus.|consenso = consensus.
`}
];
const VMT_TEST=VP_MK("vmt",VMT_STAGES,`
The first item on the ___ is the budget.|agenda|agenda.
Let's get ___. Everyone's here.|started|let's get started.
Sure, go ___. We're listening.|ahead/on|go ahead.
Let's move ___ to the next item.|on|move on.
We're going off ___.|topic|off topic.
Sorry, I was on ___.|mute|on mute.
Can you share your ___?|screen|share your screen.
You're breaking ___. Can you repeat that?|up|you're breaking up.
I ___ with you.|agree|I agree.
Sorry to ___, but I have a question.|interrupt|sorry to interrupt.
What do you ___ by that?|mean|what do you mean?
To sum ___, we need more time.|up|sum up.
Let's go over the action ___.|items/points|action items.
Let's wrap ___ here. Thanks, everyone!|up|wrap up.
With all due ___, I disagree.|respect|with all due respect.
`);
