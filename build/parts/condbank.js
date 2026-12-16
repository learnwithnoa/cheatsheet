/* ---------- Conditionals question bank (B1–B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   zero, first, second, third, a real-life mix + the ⭐ Advanced one (idea from Felipe Torres's classes: the 3rd conditional; Noa asked for all of them, Dec 7 2026) */
const COND_STAGES=[
 {n:1, t:"Zero: if you heat ice, it melts", sub:"facts and habits: if + present, present", why:"Zero conditional = things that are always true, or habits: if + present, present. (when works too).", es:"Condicional cero = cosas que siempre son ciertas o hábitos: if + presente, presente. (when también sirve).", q:`
If you heat ice, it ___. (melt)|melts/~will melt|melt,melted,melting|Always true → if + present, present: it melts.|Siempre es cierto → if + presente, presente: it melts.
If I drink coffee at night, I ___ sleep. (not / can)|can't/cannot/~can not|not can,don't can,no can|can → can't. Never "don't can".|can → can't. Nunca "don't can".
Plants ___ if they don't get water. (die)|die/~will die|dies,died,dying|Plants → die (present).|Plants → die (presente).
If my boss ___ angry, he shouts. (get)|gets|get,got,will get|He → gets (present).|He → gets (presente).
If you ___ water to 100°C, it boils. (heat)|heat|heats,heated,will heat|If + present → heat.|If + presente → heat.
When it ___, the streets get flooded. (rain)|rains|rain,rained,will rain|It → rains (present).|It → rains (presente).
If you press this button, the machine ___. (start)|starts/~will start|start,started,starting|The machine → starts.|The machine → starts.
If I ___ tired, I take a nap. (be)|am/'m/~get|is,are,was|I → am.|I → am.
Babies cry if they ___ hungry. (be)|are/'re/~get|is,am,were|They → are.|They → are.
If you mix red and blue, you ___ purple. (get)|get/~will get|gets,got,getting|You → get (present).|You → get (presente).
My dog barks if someone ___ on the door. (knock)|knocks|knock,knocked,will knock|Someone → knocks.|Someone → knocks.
If it ___ below zero, water freezes. (go)|goes/~drops/~gets|go,went,will go|It → goes (present).|It → goes (presente).
`},
 {n:2, t:"First: if it rains, I'll stay home", sub:"real future: if + present, will", why:"First conditional = a real possibility in the future: if + PRESENT, will + verb. Never “if it will rain”.", es:"Primer condicional = algo posible en el futuro: if + PRESENTE, will + verbo. Nunca “if it will rain”.", q:`
If it rains tomorrow, I ___ at home. (stay)|'ll stay/will stay|stay,stayed,would stay|Result → will + verb.|Resultado → will + verbo.
If you ___ now, you'll catch the bus. (leave)|leave|will leave,left,leaving|After if → present (not will).|Después de if → presente (no will).
If she ___ the exam, she'll be so happy. (pass)|passes|pass,will pass,passed|After if → present: she passes.|Después de if → presente: she passes.
I ___ you if I hear anything. (call)|'ll call/will call|call,called,would call|Result → will call.|Resultado → will call.
If we don't hurry, we ___ late. (be)|'ll be/will be|are,were,would be|Result → will be.|Resultado → will be.
If you ___ me, I'll help you. (help)|help|will help,helped,helps|After if → present.|Después de if → presente.
What ___ you do if they say no?|will/~would|have,did,are|What will you do if…? (real possibility)|What will you do if…? (posibilidad real)
If it ___ sunny, we'll go to the beach. (be)|is/'s|will be,was,be|After if → present: it is.|Después de if → presente: it is.
He won't come if you ___ him. (not / invite)|don't invite/do not invite|won't invite,didn't invite,not invite|After if → present: don't invite.|Después de if → presente: don't invite.
If I ___ time, I'll call you tonight. (have)|have|will have,had,has|After if → present.|Después de if → presente.
You'll get better if you ___ every day. (practice)|practice/practise|will practice,practiced,practices|After if → present.|Después de if → presente.
If they ___ the price, I'll buy it. (lower)|lower|will lower,lowered,lowers|After if → present.|Después de if → presente.
`},
 {n:3, t:"Second: if I had money, I would travel", sub:"imaginary now: if + past, would", why:"Second conditional = something imaginary or unlikely NOW: if + PAST, would + verb. If I were you = si yo fuera tú (were for everybody is the classic form; was is OK in conversation).", es:"Segundo condicional = algo imaginario o poco probable AHORA: if + PASADO, would + verbo. If I were you = si yo fuera tú (were para todos es lo clásico; was se acepta al hablar).", q:`
If I ___ rich, I would travel the world. (be)|were/was|am,will be,would be|Imaginary → if + past: were.|Imaginario → if + pasado: were.
If I had more time, I ___ more. (read)|would read/'d read|will read,read,had read|Result → would + verb.|Resultado → would + verbo.
What would you do if you ___ the lottery? (win)|won|win,will win,would win|After if → past: won.|Después de if → pasado: won.
If she ___ English, she could get that job. (speak)|spoke|speaks,will speak,would speak|After if → past: spoke.|Después de if → pasado: spoke.
I ___ him if I were you. (call)|would call/'d call|will call,call,called|Advice → I would call him if I were you.|Consejo → I would call him if I were you.
If we ___ a car, we wouldn't need the metro. (have)|had|have,will have,would have|After if → past: had.|Después de if → pasado: had.
If I lived in London, I ___ to the theater every week. (go)|would go/'d go|will go,go,went|Result → would go.|Resultado → would go.
She ___ happier if she changed jobs. (be)|would be/'d be|will be,is,was|Result → would be.|Resultado → would be.
If it ___ so expensive, I'd buy it. (not / be)|weren't/wasn't/were not/was not|isn't,won't be,wouldn't be|After if → past: weren't.|Después de if → pasado: weren't.
If you could live anywhere, where ___ you live?|would|will,do,did|Imaginary → would.|Imaginario → would.
I wouldn't do that if I ___ you. (be)|were/~was|am,will be,would be|If I were you = si yo fuera tú.|If I were you = si yo fuera tú.
If he ___ harder, he'd pass. (study)|studied|studies,will study,would study|After if → past: studied.|Después de if → pasado: studied.
`},
 {n:4, t:"Third: if I had studied, I would have passed", sub:"imaginary past: if + had done, would have done", why:"Third conditional = imagining a different PAST (it's too late to change it): if + HAD + past participle, WOULD HAVE + past participle.", es:"Tercer condicional = imaginar un PASADO distinto (ya no se puede cambiar): if + HAD + participio, WOULD HAVE + participio.", q:`
If I had studied, I ___ the exam. (pass)|would have passed/'d have passed|would pass,will pass,had passed|Result → would have + participle.|Resultado → would have + participio.
If she ___ earlier, she would have caught the bus. (leave)|had left/'d left|left,would leave,has left|After if → had + participle: had left.|Después de if → had + participio: had left.
We ___ lost if we had taken a map. (not / get)|wouldn't have got/wouldn't have gotten/would not have got/would not have gotten|won't get,didn't get,wouldn't get|Result → wouldn't have + participle.|Resultado → wouldn't have + participio.
If you ___ me, I would have helped you. (tell)|had told/'d told|told,would tell,have told|After if → had told.|Después de if → had told.
What would you have done if you ___ the job? (lose)|had lost/'d lost|lost,would lose,have lost|After if → had lost.|Después de if → had lost.
If it hadn't rained, we ___ to the beach. (go)|would have gone/'d have gone|would go,will go,had gone|Result → would have gone.|Resultado → would have gone.
I ___ you if I had known you were in town. (call)|would have called/'d have called|would call,will call,had called|Result → would have called.|Resultado → would have called.
If they ___ the ad, they wouldn't have come. (not / see)|hadn't seen/had not seen|didn't see,wouldn't see,haven't seen|After if → hadn't seen.|Después de if → hadn't seen.
She would have been angry if she ___. (find out)|had found out/'d found out|found out,would find out,has found out|After if → had found out.|Después de if → had found out.
If I hadn't missed the bus, I ___ late. (not / be)|wouldn't have been/would not have been|won't be,wasn't,hadn't been|Result → wouldn't have been.|Resultado → wouldn't have been.
If he ___ harder, he would have passed. (study)|had studied/'d studied|studied,would study,has studied|After if → had studied.|Después de if → had studied.
We ___ more if we had had more time. (see)|would have seen/'d have seen|would see,will see,had seen|Result → would have seen.|Resultado → would have seen.
`},
 {n:5, t:"Real life mix: which one?", sub:"always true · possible · imaginary now · imaginary past", why:"Always true → if + present, present. Possible future → if + present, will. Imaginary now → if + past, would. Imaginary past → if + had done, would have done.", es:"Siempre cierto → if + presente, presente. Futuro posible → if + presente, will. Imaginario ahora → if + pasado, would. Pasado imaginario → if + had + participio, would have + participio.", q:`
If you ___ water, it boils at 100°C. (heat)|heat|heated,will heat,would heat|Always true → present.|Siempre cierto → presente.
If it ___ tomorrow, we'll cancel the trip. (snow)|snows|snowed,will snow,would snow|Possible future → if + present.|Futuro posible → if + presente.
If I ___ you, I'd take the job. (be)|were/~was|am,will be,had been|Advice → If I were you.|Consejo → If I were you.
If I had known, I ___ you. (tell)|would have told/'d have told|would tell,will tell,told|Imaginary past → would have told.|Pasado imaginario → would have told.
I ___ you a text when I arrive. (send)|'ll send/will send|send,would send,sent|Future → will send.|Futuro → will send.
If she had more money, she ___ a house. (buy)|would buy/'d buy|will buy,buys,had bought|Imaginary now → would buy.|Imaginario ahora → would buy.
If we ___ earlier, we wouldn't have missed the flight. (leave)|had left/'d left|left,leave,would leave|Imaginary past → had left.|Pasado imaginario → had left.
Unless you hurry, you ___ the bus. (miss)|'ll miss/will miss|miss,would miss,missed|unless = if not → will.|unless = si no → will.
If you ___ the red button, the alarm goes off. (press)|press|pressed,will press,would press|Always true → present.|Siempre cierto → presente.
What ___ you do if you saw a ghost?|would|will,do,did|Imaginary → would.|Imaginario → would.
If they ___ us, we would have come. (invite)|had invited/'d invited|invited,would invite,invite|Imaginary past → had invited.|Pasado imaginario → had invited.
If I see her, I ___ her your message. (give)|'ll give/will give|give,would give,gave|Possible future → will give.|Futuro posible → will give.
`},
 {n:6, adv:true, t:"Advanced: unless, I wish, mixed conditionals", sub:"unless you study · I wish I had · If I had taken that job, I'd be…", why:"B2–C1: unless = if not · I wish + past (now) / had done (past) · mixed: if + had done, would + verb (past cause, present result) · Had I known = If I had known · as long as / provided = only if.", es:"B2–C1: unless = si no · I wish + pasado (ahora) / had + participio (pasado) · mixto: if + had + participio, would + verbo (causa pasada, resultado ahora) · Had I known = If I had known · as long as / provided = solo si.", q:`
___ you study, you won't pass.|Unless|If,When,Without|unless = if not.|unless = si no.
I wish I ___ more time. (have)|had|have,will have,would have|I wish + past = I'd like it now.|I wish + pasado = me gustaría ahora.
I wish I ___ to the party last night. (go)|had gone/'d gone|went,would go,have gone|I wish + had done = a regret about the past.|I wish + had + participio = arrepentimiento del pasado.
If I had taken that job, I ___ in Madrid now. (live)|would be living/'d be living/would live/'d live|will live,lived,would have lived|Mixed: past cause (had taken), present result (would live now).|Mixto: causa pasada, resultado ahora (would live now).
If she weren't so shy, she ___ the presentation yesterday. (give)|would have given/'d have given|would give,will give,gave|Mixed: present cause, past result → would have given.|Mixto: causa presente, resultado pasado → would have given.
___ I known, I would have come.|Had|If,Have,Would|Had I known = If I had known (formal).|Had I known = If I had known (formal).
You can borrow my car ___ you drive carefully. (on condition that)|as long as/provided/providing/~if/~so long as/~provided that/~providing that|unless,without,except|as long as = siempre que.|as long as = siempre que.
If only I ___ his number! (know)|knew|know,will know,would know|If only + past = ojalá (now).|If only + pasado = ojalá (ahora).
Should you need help, ___ me. (call)|call|calling,to call,called|Should you need… = If you need… (formal) → call me.|Should you need… = If you need… (formal).
I'd rather you ___ here. (not / smoke)|didn't smoke/did not smoke|don't smoke,won't smoke,not smoke|I'd rather you + past.|I'd rather you + pasado.
It's time we ___. (go)|went/~left|go,will go,going|It's time + past = ya es hora de.|It's time + pasado = ya es hora de.
If it hadn't been for your help, I ___. (not / finish)|wouldn't have finished/would not have finished|won't finish,didn't finish,hadn't finished|Imaginary past → wouldn't have finished.|Pasado imaginario → wouldn't have finished.
`}
];
COND_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cond"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const COND_TEST=`
If you heat ice, it ___. (melt)|melts/~will melt|Always true → present.
If I'm tired, I ___ a nap. (take)|take|Habit → present.
If it rains, I ___ at home. (stay)|'ll stay/will stay|Possible future → will.
If you ___ now, you'll be on time. (leave)|leave|After if → present.
I'll call you if I ___ news. (get)|get|After if → present.
If she ___ late, we'll start without her. (be)|is/'s|After if → present.
If I ___ rich, I'd buy a boat. (be)|were/was|Imaginary now → past.
If I had a car, I ___ to work. (drive)|would drive/'d drive|Imaginary now → would.
What would you do if you ___ a million dollars? (have)|had|After if → past.
If I were you, I ___ that. (not / do)|wouldn't do/would not do|Advice → wouldn't.
If we ___ more time, we could visit more places. (have)|had|After if → past.
If I had studied, I ___. (pass)|would have passed/'d have passed|Imaginary past → would have passed.
If she ___ the bus, she would have arrived on time. (catch)|had caught/'d caught|After if → had + participle.
We ___ if we had known. (come)|would have come/'d have come|Imaginary past → would have come.
If you ___ me, I would have helped. (ask)|had asked/'d asked|After if → had asked.
If they hadn't helped us, we ___. (not / finish)|wouldn't have finished/would not have finished|Imaginary past → wouldn't have finished.
___ you hurry, you'll miss the train.|Unless|unless = if not.
I wish I ___ taller. (be)|were/was|I wish + past.
I wish I ___ that. (not / say)|hadn't said/had not said|Regret → I wish I hadn't said.
If you mix yellow and blue, you ___ green. (get)|get/~will get|Always true → present.
If it ___ tomorrow, we'll stay in. (rain)|rains|After if → present.
She'd be happier if she ___ less. (work)|worked|After if → past.
If I'd known about the party, I ___. (go)|would have gone/'d have gone|Imaginary past.
If I hadn't met my partner, I ___ in Chile now. (not / live)|wouldn't live/wouldn't be living/would not live/would not be living|Mixed: past cause, present result.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"condt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });
