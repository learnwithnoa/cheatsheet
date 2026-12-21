/* ---------- Word packs as stage modules (Noa, Dec 21 2026: "turn all 7 into stages like Confused words") ----------
   Same format as the grammar banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish
   ~ = also correct English, not the word this stage practices (never marked wrong). The (hint) in Spanish pins the meaning,
   because half of every round is typed. VP_MK turns a bank into stage items + the test (ids: <module><stage>-<n>, <module>t-<n>; never change them). */
const VP_MK=(pre,stages,test)=>{
  stages.forEach(st=>{ st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:pre+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; }); delete st.q; });
  return test.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:pre+"t-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
};
/* Everyday expressions (was the "expr" word pack) */
const VEX_STAGES=[
 {n:1, t:"Making plans", sub:"feel like, I'm in, sounds good, hang out, catch up…", why:"Plans with friends: feel like + -ing (want to now) · I'm in (I'll join) · sounds good (I agree) · hang out (spend time together) · catch up (talk after a long time) · on my way · take your time · how about + -ing? · count me out · let's + verb.", es:"Planes: feel like (tener ganas) · I'm in (me apunto) · sounds good (me parece bien) · hang out (juntarse) · catch up (ponerse al día).", q:`
I don't ___ cooking tonight. Let's order pizza. (tener ganas de)|feel like|feel,want,like to|feel like + -ing = want to do something now.|tener ganas de = feel like (+ -ing).
"Pizza and a movie on Friday?" "___! What time?" (me apunto)|I'm in/I am in/~Count me in/~Sounds good|I'm into,I'm at,I'm for|I'm in = I want to join.|me apunto = I'm in.
"Let's meet at 7." "___." (me parece bien)|Sounds good/~Sounds great/~Sounds perfect/~Good idea|Sounds well,Sound good,It sounds well|Sounds good = I agree with the plan (never "sounds well").|me parece bien = sounds good.
Do you want to ___ this weekend? (juntarnos a pasar el rato)|hang out/~meet up/~get together|hang on,hang up,hang around with|hang out = spend free time together.|juntarse a pasar el rato = hang out.
We haven't talked in months! Let's get coffee and ___. (ponernos al día)|catch up|catch on,catch out,get up|catch up = talk about what's new after a long time.|ponerse al día = catch up.
I'm ___. See you in ten minutes! (voy en camino)|on my way/~on the way|in my way,on the way of,in the road|on my way = going there now ("in my way" = blocking me).|voy en camino = I'm on my way.
No rush. ___. (tómate tu tiempo)|Take your time|Take your times,Take the time,Have your time|take your time = there's no hurry.|tómate tu tiempo = take your time.
___ going to the beach on Saturday? (¿qué tal si…?)|How about/What about|How if,What if we,Why not|How about / What about + -ing = a suggestion.|¿qué tal si…? = How about + -ing?
"Karaoke tonight?" "Not for me. Count me ___." (no cuenten conmigo)|out|off,in,away|count me out = I don't want to join.|no cuenten conmigo = count me out.
___ go for a walk. It's a beautiful day! (vamos a…)|Let's/Let us|Let,Lets,Let's to|Let's + verb (no "to").|vamos a + verbo = let's + verb.
`},
 {n:2, t:"Reacting in a conversation", sub:"no big deal, makes sense, it depends, by the way, never mind…", why:"Short reactions: no big deal (not important) · make sense · it depends (on) · by the way (new topic) · make up your mind (decide) · never mind (forget it) · fair enough (that's reasonable) · it's up to you (you decide) · I'm not sure · go for it.", es:"Reacciones: no big deal (no es para tanto) · make sense (tener sentido) · it depends (depende) · by the way (por cierto) · never mind (olvídalo) · fair enough (es razonable) · it's up to you (tú decides).", q:`
Don't worry about the coffee on your shirt. It's ___. (no es para tanto)|no big deal/not a big deal|no big problem,nothing big,a no deal|no big deal = not important.|no es para tanto = it's no big deal.
Does this explanation ___? (tiene sentido)|make sense|have sense,make a sense,do sense|make sense (never "have sense").|tener sentido = make sense.
"Do you like spicy food?" "___. Sometimes yes, sometimes no." (depende)|It depends|It depend,Depends of,It's depending|It depends (on…).|depende = it depends.
___, did you see the game last night? (por cierto)|By the way/btw|In the way,On the way,By the road|by the way = to add a new topic.|por cierto = by the way.
Chocolate or vanilla? You need to ___! (decidirte)|make up your mind/~decide|make your mind,do up your mind,make up your head|make up your mind = decide.|decidirse = make up your mind.
"Sorry, what did you say?" "Oh, ___. It's not important." (olvídalo)|never mind/~forget it|don't mind,never minds,no mind|never mind = forget it, it's not important.|olvídalo, no importa = never mind (no "don't mind").
"I can't come because I have to work." "___. Maybe next time." (es razonable, vale)|Fair enough|Fair enough of,Enough fair,Fairly enough|fair enough = OK, that's reasonable.|vale, es razonable = fair enough.
"Italian or Mexican food?" "I don't mind. ___." (tú decides)|It's up to you/It is up to you/~You decide/~You choose|It's on you,It's up for you,It's in you|it's up to you = you decide.|tú decides = it's up to you.
"Is the museum open on Mondays?" "___. Let me check." (no estoy seguro)|I'm not sure/I am not sure/~I don't know/~I do not know|I'm not secure,I don't sure,I'm no sure|not sure (never "not secure").|no estoy seguro = I'm not sure (secure = protegido).
"Should I apply for the job?" "Yes! ___!" (¡anímate, hazlo!)|Go for it|Go by it,Go off it,Make it for|go for it = do it, try it.|¡anímate! = go for it.
`},
 {n:3, t:"Friendly and polite", sub:"no worries, my bad, how's it going, take care, keep in touch…", why:"Small polite phrases: no worries (you're welcome) · my bad (my mistake) · how's it going? · take care · keep in touch · I'll let you know · nice to meet you · excuse me · I'm sorry to hear that · see you later.", es:"Frases amables: no worries (de nada) · my bad (culpa mía) · take care (cuídate) · keep in touch (sigamos en contacto) · I'll let you know (te aviso).", q:`
"Thank you so much!" "___!" (de nada)|No worries/You're welcome/You are welcome/No problem|No worry,Of nothing,For nothing|no worries / you're welcome (never "of nothing").|de nada = you're welcome / no worries.
"You took my coffee." "Oh, ___! Here's yours." (culpa mía)|my bad/~sorry/~my mistake|my wrong,my fault of,bad mine|my bad = my mistake (informal).|culpa mía = my bad.
"Hey Ana, how's it ___?" "Good, thanks!" (¿cómo va todo?)|going|go,doing,went|How's it going? = How are you?|¿cómo va? = how's it going?
"Bye! ___!" (cuídate)|Take care|Take caring,Care you,Take a care|take care = goodbye, look after yourself.|cuídate = take care.
I'm moving to Spain, but let's keep ___ touch! (sigamos en contacto)|in|on,at,with|keep in touch = stay in contact.|seguir en contacto = keep in touch.
I'm not sure if I can come. I'll ___ you know tomorrow. (te aviso)|let|make,tell,say|let someone know = tell them later.|te aviso = I'll let you know.
"Hi, I'm Carla." "Hi Carla, nice to ___ you!" (conocerte)|meet|know,see,knowing|nice to meet you = the first time ("nice to see you" = people you already know).|un gusto conocerte = nice to meet you (no "know you").
___ me, is this seat free? (disculpe, para preguntar)|Excuse|Sorry,Apologize,Excuses|excuse me = before you ask something or interrupt.|disculpe (para preguntar) = excuse me.
"My dog is sick." "Oh no, I'm sorry to ___ that." (lamento escuchar eso)|hear|listen,know,heard|I'm sorry to hear that.|lo lamento = I'm sorry to hear that.
See you ___! (¡nos vemos!)|later/soon/around/~tomorrow|after,lately,then later|see you later / soon / around.|nos vemos = see you later.
`},
 {n:4, t:"Real life mix", sub:"all the expressions together", why:"All the everyday expressions together: plans, reactions and polite phrases.", es:"Todas las expresiones juntas: planes, reacciones y frases amables.", q:`
"Do you ___ going for a run?" "Not today, I'm tired." (tienes ganas de)|feel like|feel,like to,want|feel like + -ing.|¿tienes ganas de…? = do you feel like…?
"I'm really sorry I'm late." "It's no big ___." (no es para tanto)|deal|deals,dealing,deel|no big deal.|no es para tanto = it's no big deal.
"Do you want tea or coffee?" "Hmm, ___ on the time. Is it late?" (depende)|it depends/that depends|it's depend,depends of,it depending|it depends on.|depende de = it depends on.
We should ___ more often. I miss you! (juntarnos)|hang out/get together/~meet up|hang up,hang on,hang in|hang out = spend time together.|juntarnos = hang out.
"Where are you?" "I'm ___ way. Five minutes!" (en camino)|on my|in my,by my,at my|on my way.|en camino = on my way.
"Thanks for helping me move!" "No ___!" (de nada)|worries/problem|worry,matter,mind|no worries / no problem.|de nada = no worries.
"I can't decide which phone to buy." "Well, ___ your mind soon. The sale ends today!" (decídete)|make up|make,do up,take up|make up your mind = decide.|decídete = make up your mind.
"That's too expensive for me." "___. Let's find a cheaper place." (es razonable)|Fair enough|Enough fair,Fair enough of,Fairly enough|fair enough = OK, that's reasonable.|vale = fair enough.
"I need a few minutes to finish." "Sure, take your ___." (tómate tu tiempo)|time|times,hour,moment|take your time.|tómate tu tiempo = take your time.
"Thanks for the party! Bye!" "Bye! Take ___!" (cuídate)|care|caring,cares,careful|take care.|cuídate = take care.
`},
 {n:5, adv:true, t:"Advanced: sound more natural", sub:"I'm up for it, not my cup of tea, I'll pass, it slipped my mind, it's on me…", why:"B2 expressions natives use every day: be up for (happy to do) · not my cup of tea · I'll pass · call it a day · to be honest · it slipped my mind · I can't make it · play it by ear · it's on me · the thing is.", es:"Expresiones B2: I'm up for it (me apunto) · not my cup of tea (no es lo mío) · I'll pass (paso) · it slipped my mind (se me pasó) · it's on me (yo invito).", q:`
"Want to try the new climbing gym?" "Sure, I'm up ___ it!" (me apunto)|for|to,on,with|be up for something = be happy to do it.|me apunto = I'm up for it.
Horror movies aren't my cup of ___. (no son lo mío)|tea|coffee,cake,glass|not my cup of tea = not something I like.|no es lo mío = it's not my cup of tea.
"Do you want dessert?" "I'll ___, thanks. I'm full." (paso)|pass|past,jump,miss|I'll pass = no, thank you.|paso = I'll pass.
We've worked for ten hours. Let's call it a ___. (demos por terminado el día)|day/~night|end,finish,time|call it a day = stop working for today.|demos por terminado = let's call it a day.
To be ___, I didn't like the movie. (para ser honesto)|honest/frank|honesty,honestly,true|to be honest.|para ser honesto = to be honest.
Sorry I didn't call you. It completely ___ my mind. (se me olvidó)|slipped|slip,went,fell|it slipped my mind = I forgot.|se me pasó = it slipped my mind.
I'm sorry, I can't ___ it to your party. I'm working. (no puedo ir)|make|do,go,get|can't make it = can't come.|no alcanzo a ir = I can't make it.
"What time should we leave?" "Let's play it by ___. We'll see how we feel." (ver sobre la marcha)|ear|eye,hand,heart|play it by ear = decide later, improvise.|ver sobre la marcha = play it by ear.
Put your wallet away. Dinner's ___ me tonight! (yo invito)|on|for,by,to|it's on me = I'm paying.|yo invito = it's on me.
I'd love to come. The ___ is, I have an exam tomorrow. (lo que pasa es que)|thing/~problem/~fact|think,stuff,affair|the thing is… = the problem is…|lo que pasa es que = the thing is.
`}
];
const VEX_TEST=VP_MK("vex",VEX_STAGES,`
I don't ___ going out tonight. (tener ganas)|feel like|feel like + -ing.
"Dinner at 8?" "Sounds ___!"|good/great/perfect|sounds good.
Let's grab a coffee and ___ up. I haven't seen you in ages!|catch|catch up.
I'm on my ___. See you soon!|way|on my way.
Does that make ___?|sense|make sense.
"Is it expensive?" "It ___ on the season."|depends|it depends on.
By the ___, Ana called you.|way|by the way.
Oh, never ___. I found my keys.|mind|never mind.
"Pizza or sushi?" "It's up to ___."|you|it's up to you.
"Thanks a lot!" "No ___!"|worries/problem|no worries.
I'll let you ___ tomorrow.|know|let someone know.
Nice to ___ you, Pablo!|meet|nice to meet you.
Let's keep in ___!|touch|keep in touch.
It's late. Let's call it a ___.|day/night|call it a day.
Sorry, I can't ___ it on Friday. (no puedo ir)|make|can't make it.
`);
