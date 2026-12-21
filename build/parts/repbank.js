/* ---------- Reported speech question bank (B1–B2) · Noa, Dec 20 2026 (CEFR review batch 2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const REP_STAGES=[
 {n:1, t:"say and tell", sub:"She said (that)… · She told me (that)…", why:"say + what (She said that she was tired). tell + WHO + what (She told me that she was tired). Never “said me” or “told that” without a person.", es:"say = decir (sin persona). tell = decirle a alguien (con persona): She told me… Nunca “said me”.", q:`
She ___ that she was tired.|said|told,told that,said me|No person after it → said.|Dijo que estaba cansada = She said.
She ___ me that she was tired.|told|said,said to,told to|A person after it (me) → told.|Me dijo = She told me.
He ___ us the class was cancelled.|told|said,said to,talked|told + us.|Nos dijo = He told us.
What did the doctor ___?|say|tell,told,said|No person → say.|¿Qué dijo el doctor? = What did the doctor say?
Can you ___ me the time, please?|tell|say,say to,talk|tell + person.|¿Me puedes decir la hora? = tell me.
They ___ they would be late.|said|told,said us,told that|No person → said.|Dijeron que llegarían tarde = They said.
I ___ him to call me back.|told|said,said to him,talked|tell someone to do something.|Le dije que me llamara = I told him to.
She ___ goodbye and left.|said|told,talked,spoke|say goodbye / hello / sorry.|Se despidió = said goodbye.
Don't ___ anyone, it's a secret!|tell|say,say to,talk|tell + person.|No le digas a nadie = Don't tell anyone.
He always ___ the truth.|tells|says,tell,talks|tell the truth / a lie / a story.|Siempre dice la verdad = tells the truth.
`},
 {n:2, t:"Present → past", sub:"“I'm tired” → She said she was tired", why:"When you report something someone said before, the verb usually moves one step back: am / is → was, are → were, do / does → did, I'm working → she was working. Pronouns change too: I → she, my → her.", es:"Al reportar, el verbo retrocede: is → was, like → liked, I'm working → she was working. Y los pronombres cambian: I → she.", q:`
“I'm tired.” → She said she ___ tired.|was/~is|is being,were,has|am → was.|Dijo que estaba cansada = she was tired.
“I like sushi.” → He said he ___ sushi.|liked/~likes|like,was like,has liked|like → liked.|Dijo que le gustaba = he liked.
“We live in Viña.” → They said they ___ in Viña.|lived/~live|was living there,lives,were live|live → lived.|Dijeron que vivían = they lived.
“I'm working from home.” → She said she ___ from home.|was working/~is working|is work,were working,worked at|am working → was working.|Dijo que estaba trabajando = she was working.
“I don't have time.” → He said he ___ time.|didn't have/did not have/~doesn't have|don't have,hasn't,didn't had|don't have → didn't have.|Dijo que no tenía tiempo = he didn't have.
“It's raining.” → She said it ___.|was raining/~is raining|is rain,were raining,rained it|is raining → was raining.|Dijo que estaba lloviendo = it was raining.
“My English is getting better.” → He said ___ English was getting better.|his|he's,him,he|my → his.|Dijo que su inglés = his English.
“We're ready.” → They said ___ were ready.|they|them,their,there|we → they.|Dijeron que estaban listos = they were ready.
“I need help.” → She said she ___ help.|needed/~needs|need,was need,has needed|need → needed.|Dijo que necesitaba = she needed.
“The class starts at 8.” → He said the class ___ at 8.|started/~starts|start,was start,has started|starts → started.|Dijo que la clase empezaba = started.
`},
 {n:3, t:"will, can, past → one step back", sub:"will → would · can → could · went → had gone", why:"will → would, can → could, is going to → was going to. Past simple → past perfect (or stays the same): “I saw it” → she said she had seen it. have done → had done.", es:"will → would, can → could, went → had gone, have done → had done.", q:`
“I'll call you.” → He said he ___ call me.|would/~will|will be,would to,wills|will → would.|Dijo que me llamaría = he would call.
“I can swim.” → She said she ___ swim.|could/~can|can to,could to,was can|can → could.|Dijo que sabía nadar = she could swim.
“I'm going to quit.” → He said he ___ going to quit.|was/~is|is being,were,has|am going to → was going to.|Dijo que iba a renunciar = he was going to.
“I saw the movie.” → She said she ___ the movie.|had seen/'d seen/~saw/~has seen|have seen,had saw,was seen|saw → had seen.|Dijo que había visto = she had seen.
“We've finished.” → They said they ___.|had finished/'d finished|has finished,finished had,was finished|have finished → had finished.|Dijeron que habían terminado = had finished.
“I won't be late.” → He promised he ___ be late.|wouldn't/would not/~won't/~will not|didn't,doesn't,wasn't|won't → wouldn't.|Prometió que no llegaría tarde = wouldn't.
“I can't come.” → She said she ___ come.|couldn't/could not/~can't|can not to,didn't can,wasn't can|can't → couldn't.|Dijo que no podía venir = couldn't.
“I lost my keys.” → He told me he ___ his keys.|had lost/'d lost/~lost/~has lost|have lost,had lose,was lost|lost → had lost.|Me dijo que había perdido = had lost.
“I've never been to Peru.” → She said she ___ been to Peru.|had never/'d never/~has never|have never,never had,was never|have never been → had never been.|Dijo que nunca había ido = had never been.
“It will be fun.” → They said it ___ be fun.|would/~will|will to,would to,wills|will → would.|Dijeron que sería divertido = would be.
`},
 {n:4, t:"Reported questions", sub:"She asked where I lived · He asked if I was OK", why:"Reported questions use NORMAL word order (subject + verb), no do / does / did, and no question mark: “Where do you live?” → She asked where I lived. Yes / no questions use if or whether: “Are you OK?” → He asked if I was OK.", es:"Pregunta reportada = orden normal (sujeto + verbo), sin do / did y sin signo de pregunta. Sí/no → if / whether.", q:`
“Where do you live?” → She asked me where I ___.|lived/~live|did live,do live,was live|Normal order, no did: where I lived.|Me preguntó dónde vivía = where I lived.
“Are you OK?” → He asked ___ I was OK.|if/whether|that,what,do|Yes / no question → if / whether.|Me preguntó si estaba bien = if I was OK.
“What time is it?” → She asked what time ___.|it was|was it,is it,it is it|Normal order: it was.|Preguntó qué hora era = what time it was.
“Do you like spicy food?” → He asked if I ___ spicy food.|liked/~like|did like,do like,was like|No did: if I liked.|Me preguntó si me gustaba = if I liked.
“Can you help me?” → She asked ___ I could help her.|if/whether|that,can,what|Yes / no → if.|Me preguntó si podía ayudarla = if I could help.
“Why are you late?” → My boss asked me why I ___ late.|was|am I,was I,were|Normal order: why I was late.|Me preguntó por qué llegué tarde = why I was late.
“Have you finished?” → The teacher asked if we ___.|had finished/'d finished|have we finished,did finish,had we finished|Normal order + back-shift: if we had finished.|Preguntó si habíamos terminado = if we had finished.
“Where is the station?” → I asked where the station ___.|was|is it,was it,did be|Normal order: where the station was.|Pregunté dónde estaba la estación = where the station was.
“How old are you?” → She asked how old ___.|I was|was I,am I,I am I|Normal order: how old I was.|Me preguntó cuántos años tenía = how old I was.
“Did you call Ana?” → He asked me ___ I had called Ana.|if/whether|did,that,what|Yes / no → if.|Me preguntó si había llamado = if I had called.
`},
 {n:5, t:"Asking and telling people to do things", sub:"She told me to wait · He asked me not to call", why:"Orders and requests: tell / ask + person + to + verb (She told me to wait). Negative: not to + verb (He asked me not to call). No “that”, no -ing.", es:"tell / ask + persona + to + verbo: She told me to wait (me dijo que esperara). Negativo: not to.", q:`
“Wait here.” → She told me ___ here.|to wait|wait,waiting,that I wait|tell someone to + verb.|Me dijo que esperara = told me to wait.
“Please call me back.” → He asked me ___ him back.|to call|call,calling,for call|ask someone to + verb.|Me pidió que lo llamara = asked me to call.
“Don't be late.” → My boss told me ___ late.|not to be|to not be late,don't be,not be|not to + verb.|Me dijo que no llegara tarde = not to be late.
“Can you close the window?” → She asked me ___ the window.|to close|close,closing,that I close|ask someone to + verb.|Me pidió que cerrara = asked me to close.
“Don't touch it!” → He told the kids ___ it.|not to touch|don't touch,to not touching,not touch|not to + verb.|Les dijo que no lo tocaran = not to touch.
“Send me the report.” → My manager told me ___ him the report.|to send|send,sending,sent|tell someone to + verb.|Me dijo que le mandara = to send.
“Please don't tell anyone.” → She asked me ___ anyone.|not to tell|don't tell,to not telling,not tell|not to + verb.|Me pidió que no le dijera a nadie = not to tell.
“Speak more slowly, please.” → I asked him ___ more slowly.|to speak|speak,speaking,that speak|ask someone to + verb.|Le pedí que hablara más lento = to speak.
“Turn off your cameras.” → The teacher told us ___ off our cameras.|to turn|turn,turning,turned|tell someone to + verb.|Nos dijo que apagáramos = to turn off.
“Don't worry.” → She told me ___.|not to worry|don't worry,to not worrying,not worry|not to + verb.|Me dijo que no me preocupara = not to worry.
`},
 {n:6, t:"Real life mix", sub:"tomorrow → the next day · here → there · messages from work", why:"Time and place words change when you report later: today → that day, tomorrow → the next day, yesterday → the day before, here → there, this → that. And the verb moves one step back.", es:"today → that day, tomorrow → the next day, yesterday → the day before, here → there.", q:`
“I'll see you tomorrow.” → He said he would see me the ___ day.|next/following|after,tomorrow,other|tomorrow → the next day.|al día siguiente = the next day.
“I called you yesterday.” → She said she had called me the day ___.|before|after,ago,yesterday|yesterday → the day before.|el día anterior = the day before.
“I'm busy today.” → He said he was busy ___ day.|that|this,today,the|today → that day.|ese día = that day.
“Meet me here.” → She told me to meet her ___.|there|where,this,their|here → there.|Me dijo que nos juntáramos ahí = there.
“The client wants a discount.” → My boss said the client ___ a discount.|wanted/~wants|want,was want,wanting|wants → wanted.|Dijo que el cliente quería = wanted.
“Are you coming tonight?” → They asked me if I ___ coming that night.|was|am I,were,did|Normal order + back-shift: if I was coming.|Me preguntaron si iba = if I was coming.
“I'll finish it this week.” → He promised he would finish it ___ week.|that|the,those,these|this week → that week.|esa semana = that week.
“Don't forget your passport.” → My mom told me ___ my passport.|not to forget|don't forget,to not forgetting,not forget|not to + verb.|Me dijo que no olvidara = not to forget.
“Where did you buy it?” → She asked me where I ___ it.|had bought/'d bought/~bought|did buy,have bought,had buy|Normal order + past perfect.|Me preguntó dónde lo había comprado = where I had bought it.
“I can't hear you.” → He said he ___ hear me.|couldn't/could not/~can't|can not to,didn't can,wasn't can|can't → couldn't.|Dijo que no me escuchaba = couldn't hear me.
`},
 {n:7, adv:true, t:"Advanced: suggest, promise, apologize…", sub:"She suggested going · He promised to call · I apologized for being late", why:"Reporting verbs give the meaning in one word: suggest + -ing (She suggested going out), promise / agree / refuse + to (He promised to call), apologize for + -ing, admit + -ing, deny + -ing, warn someone not to.", es:"suggest + -ing · promise / agree / refuse + to · apologize for + -ing · admit / deny + -ing · warn someone not to.", q:`
“Let's go to the beach.” → She suggested ___ to the beach.|going/~that we go/~that we went|to go,go,we go|suggest + -ing.|Sugirió ir a la playa = suggested going.
“I'll call you, I promise.” → He promised ___ me.|to call|calling,call,that call|promise + to.|Prometió llamarme = promised to call.
“Sorry I'm late.” → She apologized for ___ late.|being|to be,be,was|apologize for + -ing.|Se disculpó por llegar tarde = for being late.
“Yes, I broke the vase.” → He admitted ___ the vase.|breaking/having broken/~that he had broken|to break,break,broke|admit + -ing.|Admitió haber roto = admitted breaking.
“No, I didn't take the money!” → She denied ___ the money.|taking/having taken/~that she had taken|to take,take,took|deny + -ing.|Negó haber tomado = denied taking.
“I won't do it.” → He refused ___ it.|to do|doing,do,that do|refuse + to.|Se negó a hacerlo = refused to do it.
“Don't swim there, it's dangerous.” → The guide warned us ___ there.|not to swim|to not swimming,don't swim,not swimming|warn someone not to + verb.|Nos advirtió que no nadáramos = warned us not to swim.
“OK, I'll help you.” → She agreed ___ me.|to help|helping,help,that help|agree + to.|Aceptó ayudarme = agreed to help.
“You should see a doctor.” → My friend advised me ___ a doctor.|to see|seeing,see,that see|advise someone to + verb.|Me aconsejó ir al médico = advised me to see.
“Congratulations on your new job!” → They congratulated me ___ my new job.|on|with,about,to|congratulate someone on something.|Me felicitaron por = congratulated me on.
`}
];
REP_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"rep"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const REP_TEST=`
She ___ me she was busy.|told|tell + person.
He ___ that he was tired.|said|say, no person.
“I'm hungry.” → She said she ___ hungry.|was/is|am → was.
“I'll help you.” → He said he ___ help me.|would/will|will → would.
“I saw it.” → She said she ___ it.|had seen/'d seen/saw|saw → had seen.
“Where do you work?” → He asked me where I ___.|worked/work|Normal order, no do.
“Are you tired?” → She asked ___ I was tired.|if/whether|Yes / no question → if.
“Sit down.” → The teacher told us ___ down.|to sit|tell someone to + verb.
“Don't call me.” → He asked me ___ him.|not to call|not to + verb.
“Let's eat out.” → She suggested ___ out.|eating|suggest + -ing.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"rept-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
