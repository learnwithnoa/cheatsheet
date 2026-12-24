window.__lzGot("banks",function(){
/* ---------- Past simple question bank ----------
   one question per line:  sentence with ___ | right answer(s) / ... | 3 wrong options , , | why (optional) | Spanish hint (optional)
   empty "why" / "es" use the stage's default. */
const PS_STAGES=[
 {n:1, t:"Regular verbs", sub:"worked, stopped, studied", why:"Regular verbs add -ed in the past.", es:"Los verbos regulares agregan -ed en pasado.", q:`
Yesterday I ___ late at the office. (work)|worked|work,workt,working
We ___ a movie last night. (watch)|watched|watch,watcht,watching
She ___ her mom on Sunday. (call)|called|call,calls,calld
They ___ in Valparaíso for two years. (live)|lived|liveed,live,lives|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
I ___ English at school. (study)|studied|studyed,studed,study|Consonant + y → change the y to -ied.|Consonante + y → cambia la y por -ied.
The bus ___ in front of my house. (stop)|stopped|stoped,stopt,stop|Short verbs like stop double the last letter: stopped.|Verbos cortos como stop duplican la última letra.
He ___ video games all weekend. (play)|played|plaied,plaid,play|Vowel + y → just add -ed: played.|Vocal + y → solo agrega -ed.
We ___ for the bus for 20 minutes. (wait)|waited|waitted,wait,waitid
My brother ___ me with my homework. (help)|helped|helpt,help,helpped
I ___ the dishes after dinner. (wash)|washed|washt,wash,washid
She ___ when she saw the photo. (smile)|smiled|smileed,smile,smild|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
They ___ to Spain in 2019. (travel)|traveled/travelled|traveld,travel,travelt|Both traveled (US) and travelled (UK) are correct.|traveled (EE.UU.) y travelled (UK) están bien.
I ___ to a podcast on the way to work. (listen)|listened|listen,listend,listenned
He ___ the email this morning. (answer)|answered|answerd,answer,answerred
We ___ the party a lot. (enjoy)|enjoyed|enjoied,enjoy,enjoyd|Vowel + y → just add -ed: enjoyed.|Vocal + y → solo agrega -ed.
The baby ___ all night. (cry)|cried|cryed,cry,cryied|Consonant + y → change the y to -ied.|Consonante + y → cambia la y por -ied.
I ___ my phone and broke the screen. (drop)|dropped|droped,drop,dropt|Short verbs like drop double the last letter: dropped.|Verbos cortos como drop duplican la última letra.
She ___ to buy a new phone. (decide)|decided|decideed,decide,decidid|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
We ___ the whole apartment on Saturday. (clean)|cleaned|clean,cleand,cleanned
He ___ a new job last month. (start)|started|startted,start,startid
I ___ my grandparents in the south. (visit)|visited|visitted,visit,visitid|Visit doesn't double the t, because the stress is at the start: VIS-it.|Visit no duplica la t.
They ___ about the problem for hours. (talk)|talked|talk,talkt,talkked
The class ___ at 7 p.m. (finish)|finished|finisht,finish,finishd
We ___ a trip to the south. (plan)|planned|planed,plan,plannd|Short verbs like plan double the last letter: planned.|Verbos cortos como plan duplican la última letra.
She ___ the exam! (pass)|passed|past,pass,passd|"Past" isn't a verb. The past of pass is passed.|"Past" no es un verbo: el pasado de pass es passed.
He ___ me his new car. (show)|showed|showd,show,shown
They ___ the house blue. (paint)|painted|paintted,paint,paintid
I ___ off the light and went to sleep. (turn)|turned|turnned,turn,turnd
She ___ a pizza for dinner. (order)|ordered|orderred,order,orderd
We ___ the bus to the airport. (miss)|missed|mist,miss,missd|"Mist" sounds the same, but the past of miss is missed.|"Mist" suena igual, pero el pasado de miss es missed.
He ___ the door very quietly. (close)|closed|closeed,close,clossed|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
Someone ___ on the door. (knock)|knocked|knockt,knock,knoked
The kids ___ into the pool. (jump)|jumped|jumpt,jump,jumpped
She ___ really hard for the exam. (try)|tried|tryed,try,tryied|Consonant + y → change the y to -ied.|Consonante + y → cambia la y por -ied.
They ___ a new restaurant downtown. (open)|opened|openned,open,opend|Open doesn't double the n, because the stress is at the start: O-pen.|Open no duplica la n.
We ___ a lot at the party. (dance)|danced|danceed,dance,dancd|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
I ___ my phone last night. (charge)|charged|chargeed,charge,chargd|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
The dog ___ its tail when it saw me. (wag)|wagged|waged,wag,wagd|Short verbs like wag double the last letter: wagged.|Verbos cortos como wag duplican la última letra.
We ___ in a beautiful hotel. (stay)|stayed|staied,stay,stayd|Vowel + y → just add -ed: stayed.|Vocal + y → solo agrega -ed.
My friend ___ me to her party. (invite)|invited|inviteed,invite,invitted|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
She ___ her old clothes to charity. (donate)|donated|donateed,donate,donatted
The train ___ at 6 o'clock. (arrive)|arrived|arriveed,arrive,arrivd|If the verb ends in -e, just add -d.|Si el verbo termina en -e, solo agrega -d.
`},
 {n:2, t:"Irregular verbs", sub:"went, had, saw, made", why:"This verb is irregular, so it doesn't use -ed.", es:"Este verbo es irregular: no lleva -ed.", q:`
Last summer we ___ to the beach. (go)|went|goed,gone,go
I ___ a great time at the party. (have)|had|haved,has,have
She ___ a delicious cake for my birthday. (make)|made|maked,make,maded
They ___ a famous actor at the mall. (see)|saw|seed,seen,sawed
I ___ breakfast at 8. (eat)|ate|eated,eaten,eat
He ___ me a message last night. (send)|sent|sended,send,sented
We ___ the 10 o'clock bus. (take)|took|taked,taken,tooked
I ___ a new laptop. (buy)|bought|buyed,boughted,brought|Careful: bought comes from buy, brought comes from bring.|Ojo: bought = compré, brought = traje.
She ___ "hello" and smiled. (say)|said|sayed,say,sayd
My parents ___ me a bike for Christmas. (give)|gave|gived,given,gaved
I ___ really tired after work. (feel)|felt|feeled,feel,fell|Felt comes from feel. Fell is the past of fall.|felt = me sentí, fell = me caí.
He ___ home at midnight. (come)|came|comed,come,camed
We ___ an email to the company. (write)|wrote|writed,written,wroted
I ___ the answer! (know)|knew|knowed,known,new
She ___ her keys on the table. (leave)|left|leaved,leave,lefted
They ___ a lot of money on the trip. (spend)|spent|spended,spend,spented
I ___ my wallet at the restaurant. (lose)|lost|losed,loose,lose
He ___ the whole book in two days. (read)|read|readed,red,reads|The past of read is written "read" but it sounds like "red".|Se escribe read pero suena como "red".
We ___ on a bench at the park. (sit)|sat|sitted,set,sit
I ___ my best friend at a concert. (meet)|met|meeted,meet,metted
She ___ a beautiful song. (sing)|sang|singed,sung,sing
I ___ about you yesterday. (think)|thought|thinked,taught,think|Thought comes from think. Taught is the past of teach.|thought = pensé, taught = enseñé.
Our teacher ___ us a new grammar rule. (teach)|taught|teached,thought,teach|Taught comes from teach. Thought is the past of think.|taught = enseñó, thought = pensó.
He ___ his car to work. (drive)|drove|drived,driven,drive
The movie ___ at 9. (begin)|began|begined,begun,begin
I ___ really well last night. (sleep)|slept|sleeped,sleep,slep
We ___ coffee after class. (drink)|drank|drinked,drunk,drink
They ___ the match 3–1. (win)|won|winned,win,wined
I ___ my keys under the sofa. (find)|found|finded,find,founded
She ___ a beautiful dress to the wedding. (wear)|wore|weared,worn,wear
He ___ his leg skiing. (break)|broke|breaked,broken,brake
The kids ___ in the lake all afternoon. (swim)|swam|swimmed,swum,swim
I ___ the news on the radio. (hear)|heard|heared,hear,herd
She ___ me a funny story. (tell)|told|telled,tell,toll
We ___ the last train home. (catch)|caught|catched,catch,cought
He ___ really fast to catch the bus. (run)|ran|runned,run,runs
I ___ asleep on the sofa. (fall)|fell|falled,fallen,felt|Fell comes from fall. Felt is the past of feel.|fell = me caí / me quedé, felt = me sentí.
They ___ a new house last year. (build)|built|builded,build,builted
She ___ her bike to work. (ride)|rode|rided,ridden,ride
I ___ my umbrella at the café. (forget)|forgot|forgetted,forgotten,forget
He ___ the ball to the dog. (throw)|threw|throwed,thrown,through|"Through" sounds the same, but it isn't a verb.|"Through" suena igual, pero no es un verbo.
We ___ our tickets online. (get)|got|getted,gotten,get
I finally ___ the joke. (understand)|understood|understanded,understand,understooded
We ___ the red one. (choose)|chose|choosed,chosen,choose
`},
 {n:3, t:"Was / were", sub:"I was, they were", why:"I / he / she / it → was. You / we / they → were.", es:"I, he, she, it → was. You, we, they → were.", q:`
I ___ tired yesterday. (be)|was|were,am,be
They ___ at the party last night. (be)|were|was,are,been
You ___ so funny at the party last night! (be)|were|was,are,be|With "you", always use were, even for one person.|Con "you" siempre es were.
The movie last night ___ really boring. (be)|was|were,is,been
We ___ very hungry after the hike yesterday. (be)|were|was,are,be
My parents ___ in Chile last year. (be)|were|was,are,be
It ___ cold yesterday morning. (be)|was|were,is,be
She ___ born in 1995. (be)|was|were,is,has|"Be born" uses was / were: I was born, she was born.|"Nací" = I was born.
There ___ a lot of people at the concert last night. (be)|were|was,are,had|There were + plural (people).|There were + plural.
There ___ a problem with my phone yesterday. (be)|was|were,is,had|There was + singular (a problem).|There was + singular.
I ___ at home, I was at work. (not)|wasn't/was not|weren't,didn't,not was|The negative is wasn't (was not).|Negativo: wasn't = was not.
They ___ happy with the hotel last summer. (not)|weren't/were not|wasn't,didn't,not were|The negative is weren't (were not).|Negativo: weren't = were not.
___ you at home last night? (be)|Were|Was,Did,Are|In questions, put was / were first: Were you…?|En preguntas, was / were va primero.
___ yesterday's test difficult? (be)|Was|Were,Did,Is|In questions, put was / were first: Was the test…?|En preguntas, was / were va primero.
Where ___ you yesterday? (be)|were|was,did,are
Why ___ she so angry yesterday? (be)|was|were,did,is
The restaurant ___ open last Monday. (not)|wasn't/was not|weren't,didn't,isn't
My friends and I ___ late for class yesterday. (be)|were|was,are,did|"My friends and I" = we → were.|"My friends and I" = we → were.
How ___ your weekend? Did you do anything fun? (be)|was|were,did,is
The concert tickets ___ really expensive last year. (be)|were|was,are,did
I ___ born in Santiago. (be)|was|were,am,did|"Be born" uses was / were: I was born.|"Nací" = I was born.
___ your parents at the wedding last Saturday? (be)|Were|Was,Did,Are
He ___ at the meeting, he was sick. (not)|wasn't/was not|weren't,didn't,isn't
We ___ really excited before the trip. (be)|were|was,are,did
Yesterday I ___ to the gym. (go)|went|was go,was went,goed|For actions, use the past verb (went), not was + verb.|Para acciones usa el verbo en pasado, no "was go".
She ___ very nervous before her interview yesterday. (be)|was|were,did,is
The weather ___ perfect yesterday. (be)|was|were,is,did
My sister and her partner ___ in Spain last month. (be)|were|was,are,did|"My sister and her partner" = they → were.|"My sister and her partner" = they → were.
I ___ really happy with my results last semester. (be)|was|were,am,did
___ your last vacation expensive? (be)|Was|Were,Did,Is|In questions, put was / were first: Was it…?|En preguntas, was / were va primero.
The shops ___ closed last Sunday. (be)|were|was,are,did
We ___ late, we arrived on time. (not)|weren't/were not|wasn't,didn't,not were|The negative is weren't (were not).|Negativo: weren't = were not.
Who ___ at the door last night? (be)|was|were,did,is
How ___ your exams last week? (be)|were|was,did,are|Exams is plural → were.|Exams es plural → were.
___ your new classmates nice on the first day? (be)|Were|Was,Did,Are|In questions, put was / were first: Were your friends…?|En preguntas, was / were va primero.
She ___ at work yesterday, she was sick. (not)|wasn't/was not|weren't,didn't,isn't|The negative is wasn't (was not).|Negativo: wasn't = was not.
There ___ two cats in the garden yesterday. (be)|were|was,are,had|There were + plural (two cats).|There were + plural.
There ___ any milk in the fridge. (not)|wasn't/was not|weren't,didn't,isn't|Milk is uncountable → there wasn't.|Milk es incontable → wasn't.
What ___ the weather like yesterday? (be)|was|were,did,is
I ___ so tired that I went to bed at 9. (be)|was|were,did,am
The children ___ very quiet in class yesterday. (be)|were|was,did,are
It ___ my birthday last Saturday. (be)|was|were,did,is
`},
 {n:4, t:"Negatives", sub:"didn't go, didn't eat", why:"After didn't, use the base verb: didn't go, not didn't went.", es:"Después de didn't, el verbo va en forma base: didn't go.", q:`
I ___ to the party. (not / go)|didn't go/did not go|didn't went,don't went,not went
She ___ breakfast this morning. (not / eat)|didn't eat/did not eat|didn't ate,not ate,doesn't ate
We ___ the movie. (not / like)|didn't like/did not like|didn't liked,not liked,don't liked
They ___ the bus. (not / take)|didn't take/did not take|didn't took,not took,wasn't take
He ___ my message. (not / answer)|didn't answer/did not answer|didn't answered,not answered,wasn't answer
I ___ much last night. (not / sleep)|didn't sleep/did not sleep|didn't slept,wasn't sleep,not slept
You ___ me! (not / call)|didn't call/did not call|didn't called,not called,don't called
It ___ yesterday. (not / rain)|didn't rain/did not rain|didn't rained,wasn't rain,not rained
We ___ enough time. (not / have)|didn't have/did not have|didn't had,hadn't,not had
She ___ anything. (not / say)|didn't say/did not say|didn't said,not said,wasn't say
I ___ the answer. (not / know)|didn't know/did not know|didn't knew,not knew,wasn't know
They ___ to the meeting. (not / come)|didn't come/did not come|didn't came,not came,wasn't come
He ___ his homework. (not / do)|didn't do/did not do|didn't did,not did,wasn't do
I ___ any souvenirs. (not / buy)|didn't buy/did not buy|didn't bought,not bought,wasn't buy
We ___ each other at the concert. (not / see)|didn't see/did not see|didn't saw,not saw,wasn't see
She ___ the job. (not / get)|didn't get/did not get|didn't got,not got,wasn't get
My team ___ the game. (not / win)|didn't win/did not win|didn't won,not won,wasn't win
I ___ to bring my umbrella. (not / remember)|didn't remember/did not remember|didn't remembered,not remembered,wasn't remember
He ___ the lesson. (not / understand)|didn't understand/did not understand|didn't understood,not understood,wasn't understand
Fix it: "I didn't went to work." → I didn't ___ to work.|go|went,gone,goes
Fix it: "She didn't saw me." → She didn't ___ me.|see|saw,seen,sees
Fix it: "We not watched the game." → We ___ the game.|didn't watch/did not watch|not watched,don't watched,didn't watched|Use didn't + base verb, not just "not".|Usa didn't + verbo base, no solo "not".
I ___ my phone all day yesterday. (not / use)|didn't use/did not use|didn't used,not used,don't used
They ___ me about the party. (not / tell)|didn't tell/did not tell|didn't told,not told,don't told
She ___ well, so she stayed home. (not / feel)|didn't feel/did not feel|didn't felt,not felt,wasn't feel
I ___ the movie. It was boring. (not / enjoy)|didn't enjoy/did not enjoy|didn't enjoyed,not enjoyed,wasn't enjoy
She ___ to the gym last week. (not / go)|didn't go/did not go|didn't went,not went,wasn't go
We ___ dinner last night, we ordered sushi. (not / cook)|didn't cook/did not cook|didn't cooked,not cooked,wasn't cook
He ___ his keys anywhere. (not / find)|didn't find/did not find|didn't found,not found,wasn't find
They ___ the driving test. (not / pass)|didn't pass/did not pass|didn't passed,not passed,wasn't pass
I ___ you with your new haircut! (not / recognize)|didn't recognize/did not recognize/didn't recognise/did not recognise|didn't recognized,not recognized,wasn't recognize
The phone ___ all day yesterday. (not / ring)|didn't ring/did not ring|didn't rang,not rang,wasn't ring
We ___ a taxi, we walked. (not / take)|didn't take/did not take|didn't took,not took,wasn't take
He ___ time for breakfast today. (not / have)|didn't have/did not have|didn't had,hadn't,not had
I ___ to be rude. (not / want)|didn't want/did not want|didn't wanted,not wanted,wasn't want
Fix it: "He didn't knew the answer." → He didn't ___ the answer.|know|knew,known,knows
Fix it: "They didn't went home." → They didn't ___ home.|go|went,gone,goes
Fix it: "I no understood." → I ___.|didn't understand/did not understand|no understood,not understood,didn't understood|In English, use didn't + base verb, not "no".|En inglés se usa didn't + verbo base, no "no".
My parents ___ TV last night. (not / watch)|didn't watch/did not watch|didn't watched,not watched,wasn't watch
The hotel ___ much money. (not / cost)|didn't cost/did not cost|didn't costed,not cost,wasn't cost
She ___ me about the change. (not / tell)|didn't tell/did not tell|didn't told,not told,wasn't tell
`},
 {n:5, t:"Questions", sub:"Did you…? Where did you…?", why:"Questions: Did + person + base verb. Did you go? Where did you go?", es:"Preguntas: Did + persona + verbo base.", q:`
___ you go to the gym yesterday?|Did|Do,Was,Were
Did she ___ the email? (send)|send|sent,sends,sending|After Did, use the base verb: Did she send…?|Después de Did, el verbo va en forma base.
___ they like the food at the party?|Did|Do,Were,Was
Did you ___ a good time? (have)|have|had,has,having|After Did, use the base verb: Did you have…?|Después de Did, el verbo va en forma base.
Where ___ last summer? (you / go)|did you go|did you went,you went,were you go
What ___ for dinner? (you / eat)|did you eat|did you ate,you ate,were you eat
When ___? (the movie / start)|did the movie start|did the movie started,the movie started,was the movie start
Who ___ at the party? (you / see)|did you see|did you saw,you saw,were you see
Why ___ early? (she / leave)|did she leave|did she left,she left,was she leave
How ___ there? (they / get)|did they get|did they got,they got,were they get
___ he call you back yesterday?|Did|Was,Does,Were
Did they ___ the game? (win)|win|won,wins,winned|After Did, use the base verb: Did they win…?|Después de Did, el verbo va en forma base.
What time ___ up? (you / wake)|did you wake|did you woke,you woke,were you wake
Did you ___ my message? (get)|get|got,gets,getting|After Did, use the base verb: Did you get…?|Después de Did, el verbo va en forma base.
___ you tired after the trip last weekend? (be)|Were|Did,Was,Do|With be (tired, happy, at home…), don't use did: Were you tired?|Con "be" no se usa did: Were you…?
___ the hotel nice last summer? (be)|Was|Did,Were,Does|With be (nice, big, open…), don't use did: Was the hotel nice?|Con "be" no se usa did: Was it…?
What ___ you do last weekend?|did|do,were,was
Where ___ you born? (be)|were|did,was,are|"Be born" uses was / were: Where were you born?|"¿Dónde naciste?" = Where were you born?
How long ___ there? (you / stay)|did you stay|did you stayed,you stayed,were you stay
Did she ___ you about her new job? (tell)|tell|told,tells,telling|After Did, use the base verb: Did she tell…?|Después de Did, el verbo va en forma base.
Fix it: "Did you saw the news?" → Did you ___ the news?|see|saw,seen,sees|After Did, use the base verb: Did you see…?|Después de Did, el verbo va en forma base.
Fix it: "Where you went?" → Where ___?|did you go|you went,did you went,went you
___ it rain yesterday?|Did|Was,Does,Were
What ___ she say yesterday?|did|was,does,were
How much ___? (it / cost)|did it cost|did it costed,it cost,was it cost
Which restaurant ___? (you / choose)|did you choose|did you chose,you chose,were you choose
___ you sleep well last night?|Did|Do,Were,Was
Did you ___ the movie? (like)|like|liked,likes,liking|After Did, use the base verb: Did you like…?|Después de Did, el verbo va en forma base.
What ___ you buy at the store yesterday?|did|do,were,was
Where ___ you first meet your best friend?|did|were,do,was
Who ___ you go with last night?|did|were,do,was
Did they ___ on time? (arrive)|arrive|arrived,arrives,arriving|After Did, use the base verb: Did they arrive…?|Después de Did, el verbo va en forma base.
How ___ the trip last month? (be)|was|did,were,is|With be (how was…), don't use did.|Con "be" no se usa did.
When ___? (you / arrive)|did you arrive|did you arrived,you arrived,were you arrive
What ___ for your birthday? (you / get)|did you get|did you got,you got,were you get
Why ___ his job? (he / quit)|did he quit|did he quitted,he quit,was he quit
How many people ___ to the party? (come)|came|did come,come,comes|"How many people" is the subject here, so no did: How many people came?|Si preguntas por quién hizo la acción, no usas did.
Did it ___ a lot in the mountains? (snow)|snow|snowed,snows,snowing|After Did, use the base verb: Did it snow…?|Después de Did, el verbo va en forma base.
___ you at the meeting yesterday? (be)|Were|Did,Was,Do|With be (at the meeting), use Were you…?, not Did.|Con "be" no se usa did.
Fix it: "Did she went to class?" → Did she ___ to class?|go|went,goes,gone|After Did, use the base verb.|Después de Did, el verbo va en forma base.
Fix it: "What you did last night?" → What ___ last night?|did you do|you did,did you did,you do
Where ___ your vacation? (you / spend)|did you spend|did you spent,you spent,were you spend
`},
 {n:6, t:"Mix it up", sub:"everything together + fix the mistake", why:"", es:"", q:`
Last year I ___ to Peru. (travel)|traveled/travelled|travel,was travel,traveling|Regular verb: add -ed.|Verbo regular: agrega -ed.
She ___ the bus this morning. (not / take)|didn't take/did not take|didn't took,wasn't take,not took|After didn't, use the base verb.|Después de didn't, el verbo va en forma base.
___ you at work yesterday? (be)|Were|Did,Was,Do|With be (at work), use Were you…?, not Did.|Con "be" no se usa did.
We visited the museum three days ___.|ago|before,last,past|Use "ago" after an amount of time: three days ago.|"three days ago" = hace tres días.
I ___ him last week. (meet)|met|meeted,meet,was meet|Meet is irregular: met.|Meet es irregular: met.
What did you do ___ weekend?|last/this/that|the last,past,ago|Say "last weekend", not "the last weekend".|"el fin de semana pasado" = last weekend.
They ___ very happy with the results last year. (be)|were|was,did,are|They → were.|They → were.
He ___ his keys yesterday. (lose)|lost|losed,was lose,loosed|Lose is irregular: lost.|Lose es irregular: lost.
___ she like the gift you gave her yesterday?|Did|Was,Does,Is|Did + person + base verb: Did she like…?|Did + persona + verbo base.
I ___ busy, so I didn't call you. (be)|was|were,did,am|I → was.|I → was.
We ___ dinner at home last night. (have)|had|haved,have,was have|Have is irregular: had.|Have es irregular: had.
Fix it: "I was go to the supermarket." → I ___ to the supermarket.|went|was go,was went,goed|For actions, use the past verb (went), not was + verb.|Para acciones usa el verbo en pasado, no "was go".
Fix it: "He didn't came to class." → He didn't ___ to class.|come|came,comed,comes|After didn't, use the base verb.|Después de didn't, el verbo va en forma base.
Fix it: "Did you enjoyed the trip?" → Did you ___ the trip?|enjoy|enjoyed,enjoys,was enjoy|After Did, use the base verb.|Después de Did, el verbo va en forma base.
Fix it: "They was at the beach." → They ___ at the beach. (be)|were|was,did,are|They → were.|They → were.
Fix it: "I studyed a lot." → I ___ a lot.|studied|studyed,study,studed|Consonant + y → -ied: studied.|Consonante + y → -ied.
I ___ English when I was a kid. (not / study)|didn't study/did not study|didn't studied,wasn't study,not studied|After didn't, use the base verb.|Después de didn't, el verbo va en forma base.
How ___ the concert last night? (be)|was|did,were,is|The concert (it) → was.|The concert (it) → was.
She sent me a message ___ night.|last/that|yesterday,ago,the last|Say "last night" (but "yesterday morning").|anoche = last night.
I ___ you at the party! Where were you? (not / see)|didn't see/did not see|didn't saw,wasn't see,not saw|After didn't, use the base verb.|Después de didn't, el verbo va en forma base.
Where ___ before Santiago? (you / live)|did you live|did you lived,you lived,were you live|Where + did + person + base verb.|Where + did + persona + verbo base.
It ___ a great day at the beach yesterday. (be)|was|were,did,is|It → was.|It → was.
My sister ___ a new car last month. (buy)|bought|buyed,brought,was buy|Buy is irregular: bought (brought comes from bring).|bought = compró, brought = trajo.
___ they finish the project on time last month?|Did|Were,Was,Do|Did + person + base verb: Did they finish…?|Did + persona + verbo base.
We ___ to the radio while we cooked. (listen)|listened/~were listening|listen,were listen,listenned|Regular verb: add -ed.|Verbo regular: agrega -ed.
I finished my homework ___ evening.|yesterday/this/that|before,ago,past|Say "yesterday evening", "yesterday morning" (but "last night").|ayer en la tarde = yesterday evening.
I ___ to the party because I was sick. (not / go)|didn't go/did not go|didn't went,wasn't go,not went|After didn't, use the base verb.|Después de didn't, el verbo va en forma base.
We ___ really tired after the trip last weekend. (be)|were|was,did,are|We → were.|We → were.
She ___ me a gift for my birthday. (give)|gave|gived,given,was give|Give is irregular: gave.|Give es irregular: gave.
___ you enjoy the concert last night?|Did|Were,Was,Do|Did + person + base verb: Did you enjoy…?|Did + persona + verbo base.
They moved to Chile ten years ___.|ago|before,last,past|Use "ago" after an amount of time: ten years ago.|"ten years ago" = hace diez años.
He ___ English very fast. (learn)|learned/learnt|learn,was learn,learnd|Learned (US) and learnt (UK) are both correct.|learned y learnt están bien.
How ___ your first day at work yesterday? (be)|was|did,were,is|Your first day (it) → was.|Your first day (it) → was.
Fix it: "Yesterday I go to the beach." → Yesterday I ___ to the beach.|went|go,goed,was go|With yesterday, use the past: went.|Con yesterday, usa el pasado: went.
Fix it: "We was at home." → We ___ at home. (be)|were|was,did,are|We → were.|We → were.
Fix it: "Did they won the game?" → Did they ___ the game?|win|won,wins,winned|After Did, use the base verb.|Después de Did, el verbo va en forma base.
I ___ the email, so I didn't know about the meeting. (not / read)|didn't read/did not read|didn't readed,wasn't read,not read|After didn't, use the base verb.|Después de didn't, el verbo va en forma base.
Where ___ your parents born? (be)|were|did,was,are|"Be born" uses was / were: Where were your parents born?|"¿Dónde nacieron?" = Where were they born?
We stayed at home ___ weekend because it rained.|last/this/that|the last,past,ago|Say "last weekend", not "the last weekend".|el fin de semana pasado = last weekend.
It ___ two hours to get there. (take)|took|taked,was take,takes|Take is irregular: took.|Take es irregular: took.
What ___ you think of the movie last night?|did|were,was,do|What + did + person + base verb.|What + did + persona + verbo base.
I ___ my homework before dinner. (finish)|finished|finish,was finish,finisht|Regular verb: add -ed.|Verbo regular: agrega -ed.
`},
 {n:7, t:"Tell the story", sub:"real stories with 10 blanks", story:true, why:"Read the whole sentence: the story tells you which form you need.", es:"Lee toda la oración: la historia te dice qué forma necesitas.", q:`
#A weekend in Valparaíso
Last weekend, my friends and I ___ to Valparaíso. (go)|went|goed,go,was go
We ___ the bus from Santiago at 8 a.m. (take)|took|taked,take,taken
The trip ___ about two hours. (be)|was|were,did,is
When we arrived, it ___ a little cold. (be)|was|were,did,is
First, we ___ around the hills and took photos. (walk)|walked|walk,walkt,was walk
At lunch, we ___ seafood at a small restaurant. (eat)|ate|eated,eaten,eat
I ___ the empanadas, they were too spicy for me. (not / like)|didn't like/did not like|didn't liked,not liked,wasn't like
In the afternoon, we ___ a funicular to the top of a hill. (ride)|rode|rided,ridden,ride
My friend asked me, "___ you enjoy the day?"|Did|Were,Do,Was
We ___ home late, tired but happy. (get)|got|getted,gotten,get
#My first job interview
Last month, I ___ my first job interview in English. (have)|had|haved,has,have
I ___ very nervous before it started. (be)|was|were,did,am
The night before, I ___ a lot about the company. (read)|read|readed,red,reads
I ___ much that night. (not / sleep)|didn't sleep/did not sleep|didn't slept,wasn't sleep,not slept
In the morning, I ___ my best shirt. (wear)|wore|weared,worn,wear
The interviewer ___ me about my last job. (ask)|asked|askt,ask,askd
"Why ___ that job?" she asked. (you / leave)|did you leave|did you left,you left,were you leave
I ___ her the truth: I wanted to grow. (tell)|told|telled,tell,toll
The interview ___ really well. (go)|went|goed,gone,was go
Two days later, they ___ me with good news! (call)|called|call,calld,was call
#The lost dog
On Saturday morning, my neighbor's dog ___ away. (run)|ran|runned,run,runs
The gate ___ open, so he escaped. (be)|was|were,did,is
My neighbor ___ really worried. (be)|was|were,did,is
We ___ for him everywhere in the neighborhood. (look)|looked|lookt,look,was look
We ___ him at the park or at the shops. (not / find)|didn't find/did not find|didn't found,not found,wasn't find
Then, a woman ___ a photo of him on Instagram. (post)|posted|postted,post,postid
She ___ him near the bakery. (see)|saw|seed,seen,sawed
"Where ___ him?" my neighbor asked her. (you / see)|did you see|did you saw,you saw,were you see
We ___ to the bakery as fast as we could. (drive)|drove|drived,driven,drive
The dog ___ there, eating a croissant! (be)|was|were,did,is
#A really bad day
Yesterday ___ a terrible day. (be)|was|were,did,is
My alarm ___, so I woke up late. (not / ring)|didn't ring/did not ring|didn't rang,not rang,wasn't ring
I ___ breakfast because I was in a hurry. (not / have)|didn't have/did not have|didn't had,hadn't,not had
I ___ all the way to the metro station. (run)|ran|runned,run,was run
When I ___ at work, my boss was waiting for me. (arrive)|arrived|arrive,arrivd,was arrive
"Why ___ late?" he asked. (you / be)|were you|did you,was you,you were
At lunch, I ___ coffee on my new shirt. (spill)|spilled/spilt|spill,spilld,was spill
In the afternoon, my computer ___ working. (stop)|stopped|stoped,stop,stopt
I ___ home at 8 p.m., really tired. (get)|got|getted,gotten,get
But then my roommate ___ pizza for dinner, so the day ended well! (make)|made|maked,make,maded
`},
 {n:8, adv:true, t:"Advanced: used to, wishes & polite past", sub:"used to vs would, If I had…, I was wondering…", why:"Past forms at B2–C1: past habits, the earlier past and the 'unreal' past.", es:"Formas del pasado nivel B2–C1: hábitos pasados, el pasado anterior y el pasado 'irreal'.", q:`
When I was a kid, I ___ play outside every day. (past habit)|used to/would|use to,was used to,am used to|Past habits: used to (or would).|Hábitos del pasado: used to (o would).
I ___ have long hair, but now it's short. (past state)|used to|would,use to,was used to|For past states (have, be, live), use used to, not would.|Para estados del pasado (have, be, live), usa used to, no would.
___ you use to live in Valparaíso?|Did|Do,Were,Have|Question: Did you use to…? (no -d on use).|Pregunta: Did you use to…? (use sin -d).
It's late. It's time we ___ home. (go)|went|will go,going,gone|It's time + person + past simple = we should do it now.|It's time + persona + past simple = deberíamos hacerlo ya.
If I ___ more time, I'd travel more. (have)|had|have,would have,will have|Second conditional: if + past simple, would + verb.|Segundo condicional: if + past simple, would + verbo.
I wish I ___ how to swim. (know)|knew|know,would know,have known|Wish about now → past simple.|Wish sobre el presente → past simple.
I'd rather you ___ tell anyone.|didn't|doesn't,won't,not|I'd rather + person + past simple.|I'd rather + persona + past simple.
I ___ if you could help me with something. (wonder, polite)|was wondering/wondered/~wonder|am wonder,wonders,was wonder|Past forms sound more polite: I was wondering if…|El pasado suena más amable: I was wondering if…
I ___ to call you, but I forgot. (mean)|meant|meaned,mean,have meant|Mean → meant.|Mean → meant.
She ___ her keys, so she couldn't get in. (lose)|had lost/lost|has lost,loses,was lose|Something that happened before another past moment → past perfect (or past simple).|Algo que pasó antes de otro momento pasado → past perfect (o past simple).
By the time we arrived, the movie ___. (start)|had started/had already started/~started|has started,starts,was start|Before another past moment → past perfect.|Antes de otro momento pasado → past perfect.
I ___ dinner when the lights went out. (cook)|was cooking|cooked,am cooking,have cooked|Background action (in progress) → past continuous; the interruption → past simple.|Acción de fondo (en progreso) → past continuous; la interrupción → past simple.
`}
];
PS_STAGES.forEach(st=>{
  if(st.story){ st.stories=[]; let cur=null, k=0; st.items=[]; st.q.trim().split("\n").forEach(l=>{ if(l.startsWith("#")){ cur={title:l.slice(1).trim(),items:[]}; st.stories.push(cur); return; } const p=l.split("|").map(x=>x.trim()); const it={id:"ps"+st.n+"-"+(k++), st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es, story:cur.title}; cur.items.push(it); st.items.push(it); }); delete st.q; return; }
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"ps"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
/* ---------- Test out: tricky questions (all typed) ---------- */
const PS_TEST=`
Who ___ you last night? (call)|called|When "who" is the person doing the action, don't use did: Who called you?
What ___ at the meeting? (happen)|happened|"What" is the subject here, so no did: What happened?
Who ___ the cake? It was delicious! (make)|made|"Who" is the person doing the action, so no did: Who made the cake?
There ___ a lot of traffic yesterday morning. (be)|was|Traffic is uncountable, so: there was.
Everybody ___ really happy at the party last night. (be)|was|Everybody is singular: everybody was.
The news last night ___ really surprising. (be)|was|News is uncountable: the news was.
My new jeans ___ too small, so I returned them. (be)|were|Jeans are plural: they were.
She ___ coffee to tea when she was younger. (prefer)|preferred|The stress is at the end (pre-FER), so double the r: preferred.
The accident ___ on a Monday night. (occur)|occurred|The stress is at the end (oc-CUR), so double the r: occurred.
He ___ when he saw the spider. (panic)|panicked|Verbs that end in -ic add -ked: panicked.
I ___ the bill last week. (pay)|paid|Pay is irregular: paid (not payed).
The police ___ the thief two blocks away. (catch)|caught|catch → caught.
They ___ for their rights for many years. (fight)|fought|fight → fought.
She ___ with the problem really well yesterday. (deal)|dealt|deal → dealt.
The price of the tickets ___ a lot last year. (rise)|rose|rise → rose (risen is the participle).
I'm sorry, I ___ to hurt you. (not / mean)|didn't mean/did not mean|After didn't, use the base verb: didn't mean.
She ___ the bus because she woke up late. (not / catch)|didn't catch/did not catch|After didn't, use the base verb: didn't catch.
Why ___ me back? (you / not / call)|didn't you call/did you not call|Negative questions: Why didn't you call me back?
How long ago ___ to Santiago? (you / move)|did you move|Did + person + base verb: How long ago did you move…?
What time ___ yesterday? (the store / close)|did the store close|Did + subject + base verb: did the store close.
I ___ my keys on the table, and now they're gone! (put)|put|Put doesn't change: put – put – put.
That shirt ___ a lot of money, so I didn't buy it. (cost)|cost|Cost doesn't change: cost – cost – cost.
The baby ___ at 3 a.m. and didn't go back to sleep. (wake up)|woke up|wake up → woke up.
We ___ the whole night talking. (spend)|spent|spend → spent.
She ___ me she was tired. (tell)|told|tell → told.
He ___ his phone into the pool by accident. (drop)|dropped|Short verbs like drop double the last letter: dropped.
The kids ___ in the garden all afternoon. (lie)|lay/~were lying|lie (= acostarse) → lay. Tricky!
I ___ English for three years when I was at school. (study)|studied|Consonant + y → -ied: studied.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pst-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Present perfect question bank (same format as the past simple) ---------- */
const PP_STAGES=[
 {n:1, t:"Have / has + verb", sub:"I have worked, she has finished", why:"Present perfect = have / has + past participle. I / you / we / they have, he / she / it has.", es:"have / has + participio. I have worked, she has worked.", q:`
I ___ in Santiago for ten years. (live)|have lived/~lived/have been living|has lived,have live,am live
She ___ her homework. (finish)|has finished/~finished|have finished,has finishing,has finish
We ___ this movie before. (watch)|have watched/~watched|has watched,have watching,have watch
He ___ a new job. (start)|has started/~started|have started,has starting,has start
They ___ to Chile three times. (travel)|have traveled/have travelled/~traveled/~travelled|has traveled,have traveling,have travel
I ___ my mind. (change)|have changed/~changed|has changed,have changing,have change
My sister ___ a cake for us. (bake)|has baked/~baked|have baked,has baking,has bake
You ___ a lot this year. (improve)|have improved/~improved|has improved,have improving,have improve
The train ___. (arrive)|has arrived/~arrived|have arrived,has arriving,has arrive
It ___ all week. (rain)|has rained/~rained/~has been raining/~'s been raining|have rained,has raining,has rain
We ___ the whole house. (clean)|have cleaned/~cleaned|has cleaned,have cleaning,have clean
My parents ___ a new sofa. (order)|have ordered/~ordered|has ordered,have ordering,have order
He ___ smoking. (stop)|has stopped/~stopped|have stopped,has stoped,has stop|Stop doubles the p: has stopped.|Stop duplica la p: stopped.
I ___ really hard for this exam. (study)|have studied/~studied|has studied,have studyed,have study|Consonant + y → -ied: studied.|Consonante + y → -ied.
She ___ us to her wedding. (invite)|has invited/~invited|have invited,has inviting,has invite
The kids ___ outside all afternoon. (play)|have played/~played/~have been playing|has played,have playing,have play
Our team ___ very hard this season. (try)|has tried/~tried|have tried,has tryed,has try|"Our team" is one group → has.|"Our team" = it → has.
I ___ to your message. (reply)|have replied/~replied|has replied,have replyed,have reply
Prices ___ a lot this year. (increase)|have increased/~increased|has increased,have increasing,have increase|Prices is plural → have.|Prices = they → have.
The company ___ ten new people. (hire)|has hired/~hired|have hired,has hiring,has hire
You ___ the right answer! (guess)|have guessed/~guessed|has guessed,have guessing,have guess
My brother ___ to Canada. (move)|has moved/~moved|have moved,has moving,has move
We ___ three trips this year. (plan)|have planned/~planned|has planned,have planed,have plan|Plan doubles the n: planned.|Plan duplica la n: planned.
She ___ English for two years. (learn)|has learned/has learnt/~learned/~learnt/~has been learning|have learned,has learning,has learn
I ___ my grandmother twice this week. (call)|have called/~called|has called,have calling,have call
The weather ___ a lot today. (change)|has changed/~changed|have changed,has changing,has change
They ___ the date of the party. (confirm)|have confirmed/~confirmed|has confirmed,have confirming,have confirm
He ___ about this for weeks. (talk)|has talked/~talked/~has been talking|have talked,has talking,has talk
I ___ to this song a hundred times. (listen)|have listened/~listened|has listened,have listening,have listen
My dog ___ the sofa again! (destroy)|has destroyed/~destroyed|have destroyed,has destroying,has destroy
We ___ for this moment for so long. (wait)|have waited/~waited/~have been waiting|has waited,have waiting,have wait
Someone ___ the window. (open)|has opened/~opened|have opened,has open,has openned
You ___ me so much! (help)|have helped/~helped|has helped,have helping,have help
The shop on the corner ___. (close)|has closed/~closed|have closed,has closing,has close
I ___ two new apps. (download)|have downloaded/~downloaded|has downloaded,have downloading,have download
She ___ in three marathons. (compete)|has competed/~competed|have competed,has competing,has compete
They ___ really well together. (work)|have worked/~worked|has worked,have working,have work
It ___ since this morning. (snow)|has snowed/~has been snowing/~'s been snowing|have snowed,snowed,has snow
I ___ to learn the guitar. (decide)|have decided/~decided|has decided,have deciding,have decide
My friends ___ me a lot. (support)|have supported/~supported|has supported,have supporting,have support
`},
 {n:2, t:"Irregular participles", sub:"seen, gone, eaten, done", why:"This verb is irregular: use its past participle (the 3rd form).", es:"Verbo irregular: usa el participio (la 3ª forma).", q:`
I ___ that movie three times. (see)|have seen/~saw|have saw,has seen,have seed
She ___ to Europe twice. (be)|has been|has be,have been,has was
We ___ lunch already. (eat)|have eaten/~ate|have ate,has eaten,have eated
He ___ to the bank. He'll be back soon. (go)|has gone/~went|has went,has go,have gone|Has gone = he's there now. Has been = he went and came back.|has gone = está allá ahora.
I ___ my homework. (do)|have done/~did|have did,has done,have doed
They ___ a new house. (buy)|have bought/~bought|have buyed,has bought,have brought|Bought comes from buy. Brought comes from bring.|bought = comprado, brought = traído.
She ___ three books this year. (write)|has written/~wrote|has wrote,have written,has writed
I ___ my keys! (lose)|have lost/~lost|have losed,has lost,have loose
You ___ so much! (grow)|have grown/~grew|have grew,has grown,have growed
He ___ his leg. (break)|has broken/~broke|has broke,have broken,has breaked
We ___ a lot of money this month. (spend)|have spent/~spent|have spended,has spent,have spend
I ___ him for years. (know)|have known/~knew|have knew,has known,have knowed
She ___ me a message. (send)|has sent/~sent|has sended,have sent,has send
They ___ the match! (win)|have won/~won|have winned,has won,have win
I ___ a decision. (make)|have made/~made|have maked,has made,have make
He ___ a lot of coffee today. (drink)|has drunk/~drank|has drank,have drunk,has drinked
I ___ that song before. (hear)|have heard/~heard|have heared,has heard,have hear
We ___ our tickets. (get)|have got/have gotten/~got|have getted,has got,have get|Got (UK) and gotten (US) are both correct.|got y gotten están bien.
She ___ her car. (sell)|has sold/~sold|has selled,have sold,has sell
I ___ the news. (read)|have read/~read|have readed,has read,have red|Read, read, read: same spelling, but the participle sounds like "red".|Se escribe read, suena "red".
They ___ to visit us. (come)|have come/~came|have came,has come,have comed
You ___ my favorite shirt again! (wear)|have worn/~wore|have wore,has worn,have weared
He ___ his phone at home. (leave)|has left/~left|has leaved,have left,has leave
I ___ really tired lately. (feel)|have felt/~have been feeling/~'ve been feeling|have feeled,has felt,have fell
She ___ English for ten years. (teach)|has taught/~taught/~has been teaching|has teached,have taught,has thought|Taught comes from teach. Thought comes from think.|taught = enseñado.
We ___ a lot of new people here. (meet)|have met/~met|have meeted,has met,have meet
I ___ my bike to work all week. (ride)|have ridden/~rode/~have been riding|have rode,has ridden,have rided
The baby ___ asleep. (fall)|has fallen/~fell|has fell,have fallen,has falled
I ___ in the sea today. (swim)|have swum/~swam|have swam,has swum,have swimmed
He ___ me his secret. (tell)|has told/~told|has telled,have told,has tell
We ___ the wrong bus! (take)|have taken/~took|have took,has taken,have taked
She ___ a beautiful dress for the wedding. (choose)|has chosen/~chose|has chose,have chosen,has choosed
I ___ the answer. (forget)|have forgotten/~forgot|have forgetted,has forgotten,have forgeted
They ___ a new bridge. (build)|have built/~built|have builded,has built,have build
The price of coffee ___ again. (rise)|has risen/~rose|has rose,have risen,has rised
I ___ the cat some food. (give)|have given/~gave|have gave,has given,have gived
I ___ my old glasses! (find)|have found/~found|have finded,has found,have find
He ___ the whole cake! (eat)|has eaten/~ate|has ate,have eaten,has eated
We ___ here before. (be)|have been/~were|have be,has been,have was
She ___ a lot of photos. (take)|has taken/~took|has took,have taken,has taked
`},
 {n:3, t:"Negatives & questions", sub:"I haven't seen… Have you ever…?", why:"Negative: haven't / hasn't + past participle. Questions: Have / Has + person + past participle.", es:"Negativo: haven't / hasn't + participio. Pregunta: Have / Has + persona + participio.", q:`
I ___ my homework yet. (not / finish)|haven't finished/have not finished/~didn't finish|don't finished,haven't finish,hasn't finished
She ___ the movie. (not / see)|hasn't seen/has not seen/~didn't see|hasn't saw,haven't seen,didn't seen
We ___ lunch. (not / eat)|haven't eaten/have not eaten/~didn't eat|haven't ate,hasn't eaten,didn't eaten
He ___ me back. (not / call)|hasn't called/has not called/~didn't call|haven't called,hasn't call,didn't called
They ___ yet. (not / arrive)|haven't arrived/have not arrived/~didn't arrive|hasn't arrived,haven't arrive,didn't arrived
It ___ for weeks. (not / rain)|hasn't rained/has not rained|haven't rained,didn't rained,hasn't rain
I ___ him for years. (not / see)|haven't seen/have not seen|haven't saw,hasn't seen,didn't seen
My boss ___ my email. (not / answer)|hasn't answered/has not answered/~didn't answer|haven't answered,hasn't answer,didn't answered
___ you ever been to Peru?|Have|Has,Did,Are
___ she finished the report?|Has|Have,Did,Is
___ they called you?|Have|Has,Did,Are
Have you ___ my keys? (see)|seen|saw,see,seeing
Has he ___ the tickets? (buy)|bought|buyed,buy,buying
___ it stopped raining?|Has|Have,Did,Is
What ___ you done today?|have|has,did,are
Where ___ she gone?|has|have,did,is
How many countries ___ you visited?|have|has,did,are
___ your parents met your new partner?|Have|Has,Did,Are|Your parents = they → Have.|Your parents = they → Have.
___ anyone seen my phone?|Has|Have,Did,Is|Anyone is singular → Has.|Anyone es singular → Has.
We ___ a decision yet. (not / make)|haven't made/have not made/~didn't make|haven't make,hasn't made,didn't made
She ___ to me since Monday. (not / speak)|hasn't spoken/has not spoken|hasn't spoke,haven't spoken,didn't spoken
I ___ that book. (not / read)|haven't read/have not read/~didn't read|hasn't read,haven't readed,didn't readed
Have you ___ lunch yet? (have)|had|have,has,having
Has she ___ home? (go)|gone|went,go,goes
Has your brother ___ a job? (find)|found|finded,find,finding
The kids ___ their vegetables. (not / eat)|haven't eaten/have not eaten/~didn't eat|hasn't eaten,haven't ate,didn't ate
___ you tried the new café?|Have|Has,Did,Do
Why ___ he answered my messages? (not)|hasn't|haven't,didn't,isn't
Fix it: "Have you saw this movie?" → Have you ___ this movie?|seen|saw,see,seeing
Fix it: "She haven't called." → She ___ called.|hasn't/has not|haven't,didn't,isn't
Fix it: "Has they finished?" → ___ they finished?|Have|Has,Did,Are
Fix it: "I don't have finished." → I ___ finished.|haven't/have not|don't,didn't,hasn't|Use haven't, not "don't have".|Usa haven't, no "don't have".
___ he ever ridden a horse?|Has|Have,Did,Is
Have they ___ the news? (hear)|heard|heared,hear,hearing
How long ___ you worked here?|have|has,did,are
I ___ my password. (not / change)|haven't changed/have not changed/~didn't change|hasn't changed,haven't change,didn't changed
Has the package ___? (arrive)|arrived|arrive,arriving,arrives
My sister ___ her new car yet. (not / drive)|hasn't driven/has not driven/~didn't drive|hasn't drove,haven't driven,didn't drove
___ we met before?|Have|Has,Did,Are
What ___ he done to his hair?!|has|have,did,is
`},
 {n:4, t:"Ever, never, already, yet, just", sub:"Have you ever…? I've just…", why:"", es:"", q:`
Have you ___ been to Japan?|ever|yet,since,for|Use ever in questions about your whole life.|ever = alguna vez.
Have you ___ eaten sushi?|ever|yet,since,for|Use ever in questions about your whole life.|ever = alguna vez.
Has she ___ met a famous person?|ever|yet,since,for|Use ever in questions about your whole life.|ever = alguna vez.
Have they ___ seen snow?|ever|yet,since,for|Use ever in questions about your whole life.|ever = alguna vez.
Is this the best movie you've ___ seen?|ever|yet,since,for|After "the best…", use ever.|the best… I've ever seen = el mejor que he visto.
Has your dog ___ bitten anyone?|ever|yet,since,for|Use ever in questions about your whole life.|ever = alguna vez.
I've ___ been to Japan, but I'd love to go.|never|ever,yet,since|never = not at any time in your life.|never = nunca.
She's ___ eaten sushi. She doesn't like fish.|never|ever,yet,since|never = not at any time in your life.|never = nunca.
We've ___ seen snow. We live in the desert.|never|ever,yet,since|never = not at any time in your life.|never = nunca.
He's ___ been late to class. Not once!|never|ever,yet,since|never = not at any time.|never = nunca.
I've ___ tried surfing. Is it hard?|never|ever,yet,since|never = not at any time in your life.|never = nunca.
They've ___ met my parents. I'm nervous about Sunday.|never|ever,yet,since|never = not at any time.|never = nunca.
Have you finished ___?|yet/already|since,for,ever|Use yet at the end of questions.|yet = ya (en preguntas), al final.
I haven't eaten ___.|yet|already,ever,just|Use yet at the end of negatives.|yet = todavía (en negativo), al final.
Has the bus come ___?|yet/already|since,for,ever|Use yet at the end of questions.|yet = ya (en preguntas), al final.
She hasn't called ___.|yet/~since|already,ever,just|Use yet at the end of negatives.|yet = todavía, al final.
We haven't decided ___.|yet|already,ever,just|Use yet at the end of negatives.|yet = todavía, al final.
Have you done your homework ___?|yet/already|since,for,ever|Use yet at the end of questions.|yet = ya (en preguntas), al final.
They haven't arrived ___.|yet|already,ever,just|Use yet at the end of negatives.|yet = todavía, al final.
She's ___ finished. That was fast!|already/just|yet,ever,since|already = sooner than expected. It goes between has and the participle.|already = ya.
We've ___ seen this movie. Let's watch something else.|already/just|yet,ever,since|already goes between have and the participle.|already = ya.
I've ___ paid. You don't need to pay.|already/just|yet,ever,since|already goes between have and the participle.|already = ya.
He's ___ told me the news.|already/just|yet,ever,since|already goes between has and the participle.|already = ya.
They've ___ left. They're on the bus now.|already/just|yet,ever,since|already goes between have and the participle.|already = ya.
I've ___ had lunch, thanks.|already/just|yet,ever,since|already goes between have and the participle.|already = ya.
He's ___ left. You missed him by one minute.|just/already|yet,ever,since|just = a moment ago.|just = recién, acaba de.
I've ___ woken up. Give me five minutes.|just|yet,ever,since|just = a moment ago.|just = recién, acabo de.
The movie has ___ started. Hurry!|just/already|yet,ever,since|just = a moment ago.|just = recién, acaba de.
She's ___ called me. She's on her way.|just/already|yet,ever,since|just = a moment ago.|just = recién, acaba de.
We've ___ arrived at the airport.|just/already|yet,ever,since|just = a moment ago.|just = recién, acabamos de.
I've ___ seen the news. Wow!|just/already|yet,ever,since|just = a moment ago.|just = recién, acabo de.
Fix it: "I have finished yet." → I have ___ finished.|already/just|yet,ever,since|In positive sentences, use already, not yet.|En afirmativo: already.
Fix it: "She has yet arrived." → She has ___ arrived.|already/just|yet,ever,since|In positive sentences, use already or just, not yet.|En afirmativo: already o just.
Fix it: "I don't have ever been to Peru." → I have ___ been to Peru.|never|ever,yet,since|Say "I have never been", not "don't have ever".|"Nunca he ido" = I have never been.
Have you ___ been here before?|ever|yet,since,for|Use ever in questions about your whole life.|ever = alguna vez.
I've ___ had a better coffee!|never|ever,yet,since|never = not at any time.|never = nunca.
Has he sent the email ___?|yet/already|since,for,ever|Use yet at the end of questions.|yet = ya (en preguntas), al final.
Wow, you've ___ finished the whole book!|already/just|yet,ever,since|already = sooner than expected.|already = ya.
The baby has ___ fallen asleep, so be quiet.|just/already|yet,ever,since|just = a moment ago.|just = recién, acaba de.
I haven't told anyone ___.|yet|already,ever,just|Use yet at the end of negatives.|yet = todavía, al final.
`},
 {n:5, t:"For & since", sub:"for two years, since 2020, How long…?", why:"for + a period of time (for two years). since + a starting point (since 2020, since Monday).", es:"for = durante (un período). since = desde (un momento).", q:`
I've lived here ___ ten years.|for|since,ago,during
I've lived here ___ 2015.|since|for,ago,during
She's worked there ___ March.|since|for,ago,from
We've known each other ___ a long time.|for|since,ago,from
He's been sick ___ Monday.|since|for,ago,from
They've been married ___ five years.|for|since,ago,during
I haven't seen her ___ last summer.|since|for,ago,from
It's rained ___ three days.|for|since,ago,during
I've had this phone ___ two months.|for|since,ago,during
She's been a teacher ___ she was 25.|since|for,ago,from
We've waited ___ an hour!|for|since,ago,during
He hasn't eaten ___ breakfast.|since|for,ago,from
I've studied English ___ I was a kid.|since|for,ago,from
They've lived in Chile ___ ages.|for|since,ago,during
I haven't slept well ___ weeks.|for|since,ago,during
She's had her dog ___ Christmas.|since|for,ago,from
How long ___ you lived here?|have|has,did,are|How long + have / has + person + past participle.|How long + have / has + persona + participio.
How long ___ she known him?|has|have,did,is|How long + have / has + person + past participle.|How long + have / has + persona + participio.
How long have you ___ a teacher? (be)|been|be,was,being|The participle of be is been.|El participio de be es been.
How long ___ they been together?|have|has,did,are|How long + have / has + person + past participle.|How long + have / has + persona + participio.
I ___ here for three years. (work)|have worked/have been working|work,am working,has worked|Until now + for → present perfect.|Hasta ahora + for → present perfect.
She ___ him since 2010. (know)|has known|knows,is knowing,have known|Until now + since → present perfect.|Hasta ahora + since → present perfect.
We ___ in this house since 2019. (live)|have lived/have been living|live,are living,has lived|Until now + since → present perfect.|Hasta ahora + since → present perfect.
He ___ that car for ten years. (have)|has had|has,is having,have had|Until now + for → present perfect.|Hasta ahora + for → present perfect.
They ___ friends since school. (be)|have been|are,are being,has been|Until now + since → present perfect.|Hasta ahora + since → present perfect.
I ___ to the gym since January. (not / go)|haven't been/have not been/haven't gone/have not gone|don't go,didn't go,hasn't gone|Until now + since → present perfect.|Hasta ahora + since → present perfect.
Fix it: "I live here since 2015." → I ___ here since 2015.|have lived|live,lived,am living|With since and for (until now), use the present perfect.|"Vivo aquí desde 2015" = I have lived here since 2015.
Fix it: "I know her for ten years." → I ___ her for ten years.|have known|know,knew,am knowing|With for (until now), use the present perfect.|"La conozco hace diez años" = I have known her for ten years.
Fix it: "She works here since May." → She ___ here since May.|has worked|works,worked,is work|With since (until now), use the present perfect.|"Trabaja aquí desde mayo" = She has worked here since May.
Fix it: "How long do you live here?" → How long ___ you lived here?|have|do,did,are|How long + have + person + past participle.|"¿Cuánto tiempo llevas viviendo aquí?" = How long have you lived here?
Fix it: "We are married for five years." → We ___ married for five years.|have been|are,were,has been|With for (until now), use the present perfect.|"Llevamos cinco años casados" = We have been married for five years.
It's been a long time ___ I saw you!|since|for,ago,from
I've been awake ___ 6 a.m.|since|for,ago,from
She's played the piano ___ most of her life.|for|since,ago,from
We haven't talked ___ the party.|since|for,ago,from
He's been in the meeting ___ two hours.|for|since,ago,during
I've wanted this ___ a long time.|for|since,ago,during
They haven't called ___ yesterday.|since|for,ago,from
How long ___ your sister lived in Spain?|has|have,did,is|Your sister = she → has.|Your sister = she → has.
I've known about it ___ this morning.|since|for,ago,from
`},
 {n:6, t:"Present perfect or past simple?", sub:"I've been… vs I went…", why:"Finished time (yesterday, last week, in 2019, ago) → past simple. Life until now, no specific time → present perfect.", es:"Tiempo terminado (yesterday, last…, ago) → pasado simple. Hasta ahora, sin fecha → present perfect.", q:`
I ___ to Brazil last year. (go)|went|have gone,have been,go
I ___ to Brazil twice. (be)|have been|was,am,be
She ___ me yesterday. (call)|called|has called,have called,calls
She ___ me three times today. (call)|has called/~called|have called,calls,call|Today isn't finished yet → present perfect.|Hoy no ha terminado → present perfect.
We ___ the movie on Friday. (see)|saw|have seen,has seen,seen
___ you ever eaten sushi?|Have|Did,Do,Has|Life experience (ever) → present perfect.|Experiencia de vida (ever) → present perfect.
___ you eat sushi last night?|Did|Have,Do,Has|Last night is finished → past simple.|Last night → pasado simple.
He ___ here since 2020. (work)|has worked/~has been working/~'s been working|worked,works,have worked|Since + until now → present perfect.|Since → present perfect.
He ___ here from 2015 to 2020. (work)|worked|has worked,have worked,works|From… to… is a finished period → past simple.|Período terminado → pasado simple.
I ___ my keys. I can't find them! (lose)|have lost/~lost|lose,loses,has lost|The result is now (I can't find them) → present perfect.|El resultado es ahora → present perfect.
I ___ my keys yesterday, but I found them. (lose)|lost|have lost,has lost,lose
When ___ you arrive?|did|have,has,do|With "when", use the past simple.|Con "when" → pasado simple.
They ___ married in 2018. (get)|got|have got,have gotten,get
They ___ married for five years. (be)|have been|were,are,was|For + until now → present perfect.|For → present perfect.
I ___ breakfast at 7 a.m. (have)|had|have had,has had,have
___ you finished your homework yet?|Have|Did,Do,Has|Yet → present perfect.|Yet → present perfect.
I ___ him two days ago. (see)|saw|have seen,has seen,seen|With "ago", use the past simple.|Con "ago" → pasado simple.
I ___ him since Monday. (not / see)|haven't seen/have not seen|didn't see,don't see,hasn't seen|Since + until now → present perfect.|Since → present perfect.
She ___ a book in 2021. (write)|wrote|has written,have written,writes
She ___ three books so far. (write)|has written|wrote,writes,have written|"So far" = until now → present perfect.|"So far" = hasta ahora → present perfect.
We ___ to that restaurant last weekend. (go)|went|have gone,have been,go
Shakespeare ___ many plays. (write)|wrote|has written,have written,writes|His life is finished → past simple.|Su vida terminó → pasado simple.
My grandma ___ 30 countries, and she's still traveling! (visit)|has visited|visit,visits,have visited|Her life experience until now → present perfect.|Hasta ahora → present perfect.
___ you see the game last night?|Did|Have,Do,Has|Last night is finished → past simple.|Last night → pasado simple.
I've never ___ a horse. (ride)|ridden|rode,ride,riding|After have / has, use the past participle: ridden.|Después de have / has: participio.
I ___ a horse when I was ten. (ride)|rode|have ridden,ridden,ride|"When I was ten" is finished time → past simple.|"When I was ten" → pasado simple.
What time ___ you get up today?|did|have,has,do|"What time" asks for a specific time → past simple.|Hora específica → pasado simple.
It ___ a lot this year. (rain)|has rained/~rained|rains,have rained,rain|This year isn't finished → present perfect.|Este año no ha terminado → present perfect.
It ___ a lot last year. (rain)|rained|has rained,rains,have rained
Fix it: "I have seen him yesterday." → I ___ him yesterday.|saw|have seen,seen,see|With yesterday, use the past simple.|Con yesterday → pasado simple.
Fix it: "Did you ever go to Europe?" → ___ you ever been to Europe?|Have|Did,Do,Has
Fix it: "When have you arrived?" → When ___ you arrive?|did|have,has,do
Fix it: "I have finished school in 2015." → I ___ school in 2015.|finished|have finished,finish,has finished|"In 2015" is finished time → past simple.|"In 2015" → pasado simple.
Fix it: "She lived here since 2010." → She ___ here since 2010.|has lived|lived,lives,have lived|Since + until now → present perfect.|Since → present perfect.
Look! Someone ___ my car! (scratch)|has scratched/~scratched|scratches,scratch,have scratched|You can see the result now → present perfect.|Se ve el resultado ahora → present perfect.
Last night I ___ until 2 a.m. (study)|studied|have studied,has studied,study
How many times ___ you been to the dentist this year?|have|did,has,do|This year isn't finished → present perfect.|Este año → present perfect.
I ___ to the dentist on Tuesday. (go)|went|have gone,have been,go
We ___ each other since we were kids. (know)|have known|knew,know,has known|Since + until now → present perfect.|Since → present perfect.
We ___ in school, in 2005. (meet)|met|have met,has met,meet
`},
 {n:7, t:"Tell the story", sub:"real stories with 10 blanks", story:true, why:"Read the whole sentence: the time words tell you which tense you need.", es:"Lee toda la oración: las palabras de tiempo te dicen qué tiempo verbal usar.", q:`
#Moving to a new city
I ___ in Santiago for two years now. (live)|have lived/have been living|lived,live,has lived
I ___ here from Valdivia in 2024. (move)|moved|have moved,has moved,move
Since then, I ___ a lot of new friends. (make)|have made|make,makes,has made
I ___ my first job here three months after I arrived. (get)|got|have got,have gotten,get
I ___ at the same company since then. (work)|have worked/have been working|work,works,has worked
I ___ every neighborhood yet. (not / visit)|haven't visited/have not visited/~didn't visit|don't visited,don't visit,hasn't visited
Last weekend, I ___ Cerro San Cristóbal for the first time. (climb)|climbed|have climbed,has climbed,climb
"___ you ever seen the city from up there?" my friend asked.|Have|Did,Do,Has
"I've never ___ anything so beautiful," I said. (see)|seen|saw,see,seeing
I ___ really happy here so far. (be)|have been|am,be,has been
#Job interview prep
I've just ___ an email from a big company. (get)|got/gotten|get,getting,gets
They ___ me twice this week. (write)|have written/~wrote|write,writes,has written
I ___ this job for months. (want)|have wanted|want,wants,has wanted
I ___ three interviews this year, and none of them went well. (have)|have had/~had|has had,having,have
At my last interview, I ___ really nervous. (be)|was|have been,has been,am
I ___ the questions at that interview. (not / understand)|didn't understand/did not understand|don't understand,hasn't understood,not understood
But since then, I ___ English every day. (practice)|have practiced/have practised/have been practicing/have been practising|practice,practices,has practiced
I've already ___ my answers to the common questions. (write)|written|wrote,write,writing
Yesterday, my teacher ___ a practice interview with me. (do)|did|has done,have done,does
"You ___ so much!" she told me. (improve)|have improved/~improved|improve,improves,has improved
#My grandma's adventures
My grandma ___ 80 years old last month. (turn)|turned|has turned,have turned,turns
She ___ to more than 20 countries in her life. (be)|has been|is,be,have been
When she was young, she ___ in Italy for a year. (live)|lived|has lived,have lived,lives
She ___ Italian there, and she still speaks it. (learn)|learned/learnt|has learn,learn,have learned
She has never ___ on a cruise. (be)|been|was,be,being
This year, she has already ___ three trips. (take)|taken|took,take,taking
In March, she ___ to Mexico with her friends. (fly)|flew|has flown,have flown,flies
"___ you ever tried skydiving?" I asked her.|Have|Did,Do,Has
"Not yet," she said. "But I ___ about it a lot!" (think)|have thought/have been thinking/~think|have think,thinks,has thought
I've never ___ anyone like her. (meet)|met|meet,meeting,meets
#A busy morning
It's 9 a.m., and I've already ___ a lot. (do)|done|did,do,doing
I ___ up at 6 today. (wake)|woke|have woken,has woken,wake
Then I ___ for a run before breakfast. (go)|went|have gone,has gone,go
I ___ all my emails, but I haven't answered them yet. (read)|have read/~read|has read,reading,am read
My roommate ___ up yet. (not / get)|hasn't got/has not got/hasn't gotten/has not gotten/~didn't get|didn't got,don't get,haven't got
He ___ to bed at 3 a.m. last night. (go)|went|has gone,have gone,goes
I ___ two coffees so far. (drink)|have drunk/have had|drink,drinks,has drunk
Oh no, I ___ my keys! I can't find them anywhere. (lose)|have lost/~lost|lose,loses,has lost
Wait, I've ___ them! They were in my bag. (find)|found|finded,find,finding
I've just ___ the door, and now I'm ready for work. (lock)|locked|lock,locking,locks
`},
 {n:8, adv:true, t:"Advanced: been, gone & -ing", sub:"been vs gone, I've been waiting, the first time I've…", why:"Present perfect at B2–C1: been vs gone, the continuous form and fixed patterns.", es:"Present perfect nivel B2–C1: been vs gone, la forma continua y estructuras fijas.", q:`
She isn't here. She ___ to the dentist. (go)|has gone/'s gone|has been,have gone,has went|Gone to = she went and she's there now.|Gone to = fue y está allá ahora.
I ___ to Japan three times. I love it! (be)|have been/'ve been|have gone,has been,am|Been to = you went and came back.|Been to = fuiste y volviste.
I'm exhausted. I ___ all morning. (clean)|have been cleaning/'ve been cleaning/~have cleaned|am cleaning,have cleaning,has been cleaning|An activity until now, with a result you can see (tired) → present perfect continuous.|Una actividad hasta ahora con un resultado que se nota (cansado) → present perfect continuous.
I ___ her for ten years. (know)|have known/'ve known|have been knowing,know,am knowing|Know is a state verb: no -ing, even with "for".|Know es un verbo de estado: sin -ing, aunque haya "for".
It's the first time I ___ octopus. (eat)|have eaten/'ve eaten|eat,am eating,have eat|It's the first time + present perfect.|It's the first time + present perfect (en español usamos presente).
That's the best pizza I've ever ___. (have)|had|have,having,has|After "I've ever", use the participle.|Después de "I've ever", usa el participio.
I've lived here since I ___ a kid. (be)|was|have been,am,were|Since + a moment in the past → past simple after since.|Since + un momento pasado → past simple después de since.
It ___ two years since we last met. (be)|has been/'s been|have been,is being,be|It's been + time + since…|It's been + tiempo + since… = han pasado…
Call me as soon as you ___ the report. (finish)|have finished/'ve finished/~finish|finished,will finish,are finishing|After as soon as / when (future), use the present perfect (or the present), not will.|Después de as soon as / when (futuro), usa present perfect (o presente), no will.
Breaking news: the president ___. He announced it at 9 a.m. (resign)|has resigned|resigning,have resigned,was resigned|News → present perfect first; details (when) → past simple.|Noticia → primero present perfect; detalles (cuándo) → past simple.
How long ___ you been waiting?|have|did,are,has|How long + have you been + -ing?|How long + have you been + -ing?
I ___ three emails this morning, and it's only 10 a.m. (write)|have written/'ve written/~wrote|have been writing,am writing,write|How many → simple form, not continuous. The morning isn't over.|Cuántos → forma simple, no continua. La mañana no ha terminado.
We ___ for an hour, and we still haven't found the street. (walk)|have been walking/'ve been walking/~have walked|are walking,walk,have been walk|How long an activity has been going on → present perfect continuous.|Cuánto tiempo lleva una actividad → present perfect continuous.
`}
];
PP_STAGES.forEach(st=>{
  if(st.story){ st.stories=[]; let cur=null, k=0; st.items=[]; st.q.trim().split("\n").forEach(l=>{ if(l.startsWith("#")){ cur={title:l.slice(1).trim(),items:[]}; st.stories.push(cur); return; } const p=l.split("|").map(x=>x.trim()); const it={id:"pp"+st.n+"-"+(k++), st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es, story:cur.title}; cur.items.push(it); st.items.push(it); }); delete st.q; return; }
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pp"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PP_TEST=`
I ___ here since I was a child. (live)|have lived/have been living|Since + until now → present perfect.
She ___ to Paris. She'll be back next week. (go)|has gone/~went|Has gone = she's there now. Has been = she went and came back.
She ___ to Paris twice. She loved it. (be)|has been|Has been = she went and came back (experience).
How long ___ you known her?|have|How long + have + person + past participle.
I ___ him since we were in school. (know)|have known|Know → known. Since → present perfect.
When ___ you start working here?|did|With "when", use the past simple.
I ___ my wallet. Can you help me look for it? (lose)|have lost/~lost|The result is now → present perfect.
We ___ each other in 2019. (meet)|met|"In 2019" is finished time → past simple.
This is the best pizza I have ever ___. (eat)|eaten|Eat → eaten.
She hasn't called ___.|yet/~since|Yet goes at the end of negatives.
I've ___ seen him. He was here a minute ago.|just/already|Just = a moment ago.
Have you ___ been to Easter Island?|ever|Ever is for life experience questions.
I haven't seen her ___ ages.|for|For + a period of time (ages).
It's been two years ___ we moved.|since|Since + the starting point (when we moved).
He ___ three cups of coffee today. (drink)|has drunk/has had/~drank|Today isn't finished. Drink → drunk.
They ___ married for ten years. (be)|have been|For + until now → present perfect.
Fix it: "I am here since Monday." → I ___ here since Monday.|have been|Since + until now → present perfect, not "am".
Fix it: "Have you went to the bank?" → Have you ___ to the bank?|gone/been|After have, use the participle: gone or been.
Fix it: "She has wrote a book." → She has ___ a book.|written|Write → wrote → written.
Fix it: "I have seen that movie last week." → I ___ that movie last week.|saw|Last week is finished → past simple.
Fix it: "How long are you studying English?" → How long ___ you studied English?|have|How long + have + person + past participle.
Fix it: "Did you ever try sushi?" → ___ you ever tried sushi?|Have|Life experience (ever) → present perfect.
The price of gas ___ a lot this year. (rise)|has risen/~rose|Rise → rose → risen.
Someone ___ the last cookie! (eat)|has eaten/~ate|You see the result now → present perfect.
My phone ___ again. I need a new one. (break)|has broken/~broke|Break → broke → broken.
I ___ to Mendoza in 2022. (drive)|drove|"In 2022" is finished time → past simple.
He has ___ his bike to work every day this week. (ride)|ridden|Ride → rode → ridden.
We ___ a word since the argument. (not / speak)|haven't spoken/have not spoken|Since → present perfect. Speak → spoken.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"ppt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- -ed endings (pronunciation) question bank ----------
   word | t / d / id | how it sounds | extra note (optional)
   Every stage is multiple choice with a 🔊 button; the test out is typed (/t/, /d/ or /ɪd/). */
const ED_SND={t:"/t/",d:"/d/",id:"/ɪd/ (extra syllable)"};
const ED_RULE={
  t:["The verb ends in a quiet sound (p, k, f, s, sh, ch, x), so -ed sounds like a soft /t/. No extra syllable.","El verbo termina en un sonido sordo (p, k, f, s, sh, ch, x): la -ed suena como /t/, sin sílaba extra."],
  d:["The verb ends in a voiced sound (a vowel, or b, g, j, l, m, n, r, v, z…), so -ed sounds like /d/. No extra syllable.","El verbo termina en un sonido sonoro (vocal, o b, g, j, l, m, n, r, v, z…): la -ed suena como /d/, sin sílaba extra."],
  id:["The verb ends in a /t/ or /d/ sound, so -ed adds an extra syllable: /ɪd/.","El verbo termina en sonido /t/ o /d/: la -ed agrega una sílaba extra, /ɪd/."]
};
const ED_STAGES=[
 {n:1, t:"Extra syllable or not?", sub:"wanted vs worked", kind:"syl", q:`
wanted|id|WAN-tid
needed|id|NEE-did
worked|t|workt
played|d|playd
decided|id|de-SY-did
started|id|STAR-tid
waited|id|WAY-tid
ended|id|EN-did
loved|d|luvd
helped|t|helpt
added|id|AD-did
called|d|cawld
looked|t|lookt
painted|id|PAIN-tid
invited|id|in-VY-tid
opened|d|O-pend|Two syllables, but the -ed doesn't add a new one: o-pen → o-pened.
cleaned|d|cleend
rested|id|RES-tid
missed|t|mist|It ends in s, not t, so there's no extra syllable.
finished|t|FIN-isht|Two syllables, like finish. The -ed doesn't add a third.
mixed|t|mikst
visited|id|VIS-i-tid
hated|id|HAY-tid
landed|id|LAN-did
`},
 {n:2, t:"The /t/ sound", sub:"worked, stopped, laughed", q:`
worked|t|workt
stopped|t|stopt
helped|t|helpt
watched|t|watcht
washed|t|washt
kissed|t|kist
cooked|t|cookt
liked|t|laikt
hoped|t|houpt
jumped|t|jumpt
talked|t|tawkt
walked|t|wawkt
danced|t|danst|Ends in a /s/ sound (the -ce sounds like s).
passed|t|past|It sounds exactly like the word "past".
relaxed|t|ri-LAKST
asked|t|askt|Native speakers often say it fast: "ast".
dropped|t|dropt
shopped|t|shopt
laughed|t|laft|The -gh sounds like f, a quiet sound.
picked|t|pikt
played|d|playd|Careful: play ends in a vowel sound, so it's /d/.
wanted|id|WAN-tid|Careful: want ends in t, so it's /ɪd/.
called|d|cawld|Careful: call ends in l, a voiced sound.
`},
 {n:3, t:"The /d/ sound", sub:"played, loved, cleaned", q:`
played|d|playd
loved|d|luvd
called|d|cawld
cleaned|d|cleend
opened|d|O-pend
lived|d|livd
moved|d|moovd
changed|d|chaynjd
enjoyed|d|en-JOYD
tried|d|traid
studied|d|STUH-deed
listened|d|LIS-end
arrived|d|a-RAIVD
smiled|d|smaild
hugged|d|hugd
answered|d|AN-serd
cried|d|craid
stayed|d|stayd
rained|d|raynd
showed|d|shoud
planned|d|pland
worked|t|workt|Careful: work ends in k, a quiet sound, so it's /t/.
needed|id|NEE-did|Careful: need ends in d, so it's /ɪd/.
`},
 {n:4, t:"Mix it up", sub:"/t/, /d/ or /ɪd/?", q:`
watched|t|watcht
waited|id|WAY-tid
cleaned|d|cleend
decided|id|de-SY-did
stopped|t|stopt
enjoyed|d|en-JOYD
started|id|STAR-tid
helped|t|helpt
travelled|d|TRA-veld
counted|id|COWN-tid
fixed|t|fikst
married|d|MA-reed
pointed|id|POIN-tid
followed|d|FO-loud
touched|t|tucht
needed|id|NEE-did
learned|d|lernd
checked|t|chekt
graduated|id|GRA-ju-ay-tid
ordered|d|OR-derd
attended|id|a-TEN-did
pushed|t|pusht
explained|d|ex-PLAYND
completed|id|com-PLEE-tid
`},
 {n:5, t:"Spelling tricks", sub:"fixed, closed, laughed", q:`
fixed|t|fikst|The x sounds like "ks", a quiet sound.
laughed|t|laft|The -gh sounds like f.
coughed|t|coft|The -gh sounds like f.
danced|t|danst|The -ce sounds like s.
raced|t|rayst|The -ce sounds like s.
closed|d|cloazd|The s in close sounds like z, a voiced sound.
used|d|yoozd|The s in use sounds like z. (In "I used to", it's /t/: "yoost to".)
raised|d|rayzd|The s sounds like z.
refused|d|ri-FYOOZD|The s sounds like z.
surprised|d|ser-PRAIZD|The s sounds like z.
changed|d|chaynjd|The -ge sounds like j, a voiced sound.
judged|d|jujd|The -dge sounds like j, not d. So no extra syllable!
typed|t|taipt|The e is silent: the last sound is p.
baked|t|baykt|The e is silent: the last sound is k.
hoped|t|houpt|The e is silent: the last sound is p.
hated|id|HAY-tid|The e is silent, the last sound is t: extra syllable.
voted|id|VOU-tid|The last sound is t: extra syllable.
excited|id|ex-SAI-tid|The last sound is t: extra syllable.
breathed|d|breethd|The -the sounds like a buzzing th, a voiced sound.
crashed|t|crasht|The -sh is a quiet sound.
boxed|t|bokst|The x sounds like "ks".
tired|d|TAI-erd|Ends in an r sound, voiced.
missed|t|mist|Double s, still just one quiet s sound.
faxed|t|fakst
`},
 {n:6, t:"Odd one out", sub:"which one sounds different?", kind:"odd", q:`
worked, watched, played, kissed|played|played has /d/; the others have /t/.
loved, called, wanted, cleaned|wanted|wanted has /ɪd/ (WAN-tid); the others have /d/.
needed, started, decided, helped|helped|helped has /t/; the others have the extra syllable /ɪd/.
stopped, lived, cooked, laughed|lived|lived has /d/; the others have /t/.
opened, rained, jumped, smiled|jumped|jumped has /t/; the others have /d/.
waited, ended, missed, visited|missed|missed has /t/ (mist); the others have /ɪd/.
fixed, danced, closed, washed|closed|closed has /d/ (the s sounds like z); the others have /t/.
changed, judged, painted, hugged|painted|painted has /ɪd/; the others have /d/ (judged is "jujd", no extra syllable).
asked, hated, voted, counted|asked|asked has /t/; the others have /ɪd/.
tried, cried, studied, typed|typed|typed has /t/; the others have /d/.
relaxed, finished, enjoyed, talked|enjoyed|enjoyed has /d/; the others have /t/.
used, refused, raced, surprised|raced|raced has /t/ (the -ce sounds like s); the others have /d/ (the s sounds like z).
landed, added, laughed, rested|laughed|laughed has /t/ (laft); the others have /ɪd/.
showed, followed, listened, pushed|pushed|pushed has /t/; the others have /d/.
`},
 {n:7, t:"Feelings: -ed adjectives", sub:"tired, excited, stressed", q:`
tired|d|TAI-erd
bored|d|bord
excited|id|ex-SAI-tid
interested|id|IN-tres-tid|Most people say it in 3 syllables: IN-tres-tid.
relaxed|t|ri-LAKST
stressed|t|strest
worried|d|WUH-reed
surprised|d|ser-PRAIZD
shocked|t|shokt
embarrassed|t|em-BA-rast
frustrated|id|frus-TRAY-tid
exhausted|id|ig-ZAWS-tid
disappointed|id|dis-a-POIN-tid
amazed|d|a-MAYZD
scared|d|skerd
confused|d|con-FYOOZD
annoyed|d|a-NOYD
depressed|t|di-PREST
overwhelmed|d|o-ver-WELMD
motivated|id|MO-ti-vay-tid
naked|id|NAY-kid|A rule-breaker! As an adjective, naked has the extra syllable.
wicked|id|WI-kid|A rule-breaker! As an adjective, wicked has the extra syllable.
`},
 {n:8, adv:true, t:"Advanced: rule-breakers & used to", sub:"naked, beloved, crooked, used to", q:`
naked|id|NAY-kid|An adjective rule-breaker: it keeps the extra syllable.
beloved|id|bi-LUV-id|Before a noun (my beloved dog), it's usually bi-LUV-id.
a learned professor|id|LER-nid|As an adjective (very educated), it's LER-nid. The verb (I learned) is "lernd".
an aged parent|id|AY-jid|As an adjective (old), it's AY-jid. The verb (he aged) is "ayjd".
crooked|id|KRU-kid|An adjective rule-breaker (not straight).
ragged|id|RA-gid|An adjective rule-breaker (old and torn).
rugged|id|RU-gid|An adjective rule-breaker (rough, strong).
wretched|id|RE-chid|An adjective rule-breaker (very unhappy or bad).
I used to swim|t|yoost-tuh|In "used to", the -ed is a /t/ that joins the "to": "yoost-tuh".
coughed|t|koft|The -gh sounds like f, a quiet sound.
breathed|d|breethd|The th in breathe is voiced (like "the"), so -ed is /d/.
mixed|t|mikst|The x sounds like "ks", a quiet sound.
`}
];
ED_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,k)=>{ const p=l.split("|").map(x=>x.trim()); const id="ed"+st.n+"-"+k;
    if(st.kind==="odd"){ const ws=p[0].split(",").map(x=>x.trim()); return {id, st:st.n, mco:true, q:"Which one has a different -ed sound? "+ws.join(" · "), a:[p[1]], o:ws.filter(w=>w!==p[1]), why:p[2], es:"Di cada palabra en voz alta y escucha el final.", say:ws.join(", ")}; }
    const w=p[0], s=p[1], rs=p[2]||"", note=p[3]||"";
    const why=w+" sounds like “"+rs+"”. "+ED_RULE[s][0]+(note?" "+note:"");
    if(st.kind==="syl") return {id, st:st.n, mco:true, q:"“"+w+"”: does the -ed add an extra syllable?", a:[s==="id"?"Yes, an extra syllable (/ɪd/)":"No extra syllable"], o:[s==="id"?"No extra syllable":"Yes, an extra syllable (/ɪd/)"], why, es:ED_RULE[s][1], say:w};
    return {id, st:st.n, mco:true, q:"“"+w+"”: how does the -ed sound?", a:[ED_SND[s]], o:Object.keys(ED_SND).filter(k2=>k2!==s).map(k2=>ED_SND[k2]), why, es:ED_RULE[s][1], say:w};
  });
  st.why=ED_RULE.id[0]; st.es=ED_RULE.id[1]; delete st.q;
});
const ED_ANS={t:["t","/t/"],d:["d","/d/"],id:["ɪd","id","/ɪd/","/id/","ed","/ed/","i d","ɪ d"]};
const ED_TEST=`
watched|t|watcht
needed|id|NEE-did
arrived|d|a-RAIVD
fixed|t|fikst|The x sounds like "ks".
closed|d|cloazd|The s sounds like z.
excited|id|ex-SAI-tid
laughed|t|laft|The -gh sounds like f.
judged|d|jujd|The -dge sounds like j: no extra syllable.
stressed|t|strest
pointed|id|POIN-tid
breathed|d|breethd
danced|t|danst
attended|id|a-TEN-did
enjoyed|d|en-JOYD
typed|t|taipt
voted|id|VOU-tid
refused|d|ri-FYOOZD
coughed|t|coft
exhausted|id|ig-ZAWS-tid
planned|d|pland
crashed|t|crasht
graduated|id|GRA-ju-ay-tid
changed|d|chaynjd
relaxed|t|ri-LAKST
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"edt-"+i, st:0, q:"“"+p[0]+"”: the -ed sounds like /___/ (write t, d or id)", a:ED_ANS[p[1]], o:[], why:p[0]+" sounds like “"+p[2]+"”. "+ED_RULE[p[1]][0]+(p[3]?" "+p[3]:""), es:ED_RULE[p[1]][1], say:p[0]}; });

/* ---------- Present simple question bank (A1-A2 friendly, Spanish help on every question) ----------
   same format as the past simple bank: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint */
const PRS_STAGES=[
 {n:1, t:"I, you, we, they", sub:"I work, they live", why:"With I, you, we and they, use the verb as it is: no -s.", es:"Con I, you, we y they, el verbo va sin cambios: sin -s.", q:`
I ___ in Santiago. (live)|live|lives,living,am live
We ___ English on Mondays. (study)|study|studies,studys,studying
They ___ coffee every morning. (drink)|drink|drinks,drinking,are drink
You ___ really fast! (walk)|walk/~are walking|walks,walking,are walk
I ___ my mom every Sunday. (call)|call|calls,calling,am call
My friends ___ football on Saturdays. (play)|play|plays,playing,are play|My friends = they, so no -s.|My friends = they: el verbo va sin -s.
We ___ at 9 a.m. (start)|start|starts,starting,are start
I ___ cats. (love)|love|loves,loving,am love
You ___ a lot of questions. (ask)|ask|asks,asking,are ask
My parents ___ in Viña del Mar. (live)|live|lives,living,are live|My parents = they, so no -s.|My parents = they: sin -s.
I ___ to music on the metro. (listen)|listen|listens,listening,am listen
They ___ dinner at 9 p.m. (eat)|eat|eats,eating,are eat
We ___ the same TV shows. (like)|like|likes,liking,are like
I ___ in an office. (work)|work|works,working,am work
You and Ana ___ very well. (dance)|dance|dances,dancing,are dance|You and Ana = you (plural), so no -s.|You and Ana = ustedes: sin -s.
Many people ___ the metro in Santiago. (take)|take|takes,taking,are take|Many people = they, so no -s.|Many people = ellos: sin -s.
`},
 {n:2, t:"He, she, it + -s", sub:"she works, it opens", why:"With he, she and it, add -s to the verb.", es:"Con he, she e it, agrega -s al verbo.", q:`
She ___ in a bank. (work)|works|work,working,is work
He ___ coffee every morning. (drink)|drinks|drink,drinking,is drink
My sister ___ in Concepción. (live)|lives|live,living,is live|My sister = she: add -s.|My sister = she: agrega -s.
The store ___ at 10 a.m. (open)|opens|open,opening,is open|The store = it: add -s.|The store = it: agrega -s.
Pedro ___ the guitar. (play)|plays/~is playing|play,playing,is play|Pedro = he: add -s.|Pedro = he: agrega -s.
My dog ___ a lot. (sleep)|sleeps|sleep,sleeping,is sleep|My dog = it: add -s.|My dog = it: agrega -s.
She ___ English very well. (speak)|speaks|speak,speaking,is speak
He ___ the bus to work. (take)|takes|take,taking,is take
It ___ a lot in winter. (rain)|rains|rain,raining,is rain
My boss ___ long emails. (write)|writes|write,writing,is write
Ana ___ pizza. (love)|loves|love,loving,is love
The class ___ at 8 p.m. (start)|starts|start,starting,is start|The class = it: add -s.|The class = it: agrega -s.
My brother ___ video games all day. (play)|plays/~is playing|play,playing,is play
She ___ her mom every day. (call)|calls|call,calling,is call
He ___ at a restaurant. (cook)|cooks|cook,cooking,is cook
My phone ___ a lot of money. (cost)|costs|cost,costing,is cost
`},
 {n:3, t:"Spelling: -es, -ies, has", sub:"watches, studies, has, goes", why:"Some verbs change: -es after ch, sh, s, x, o; consonant + y → -ies; have → has.", es:"Algunos verbos cambian: -es después de ch, sh, s, x, o; consonante + y → -ies; have → has.", q:`
She ___ TV every night. (watch)|watches|watchs,watch,watchies|After -ch, add -es: watches.|Después de -ch, agrega -es.
He ___ English at university. (study)|studies|studys,study,studyes|Consonant + y → -ies: studies.|Consonante + y → -ies.
My mom ___ two cats. (have)|has|haves,have,hass|have → has with he, she, it.|have → has con he, she, it.
He ___ to the gym on Mondays. (go)|goes|gos,go,goies|go → goes.|go → goes.
She ___ her homework after dinner. (do)|does|dos,do,doies|do → does.|do → does.
Tom ___ the dishes. (wash)|washes|washs,wash,washies|After -sh, add -es.|Después de -sh, agrega -es.
The baby ___ a lot at night. (cry)|cries|crys,cry,cryes|Consonant + y → -ies.|Consonante + y → -ies.
He ___ cars. (fix)|fixes|fixs,fix,fixies|After -x, add -es.|Después de -x, agrega -es.
She always ___ the bus. (miss)|misses|miss,misss,missies|After -ss, add -es.|Después de -ss, agrega -es.
My dad ___ to work at 7. (drive)|drives|drivees,drive,drivies|Normal verb: just add -s.|Verbo normal: solo agrega -s.
She ___ very hard. (try)|tries/~is trying|trys,try,tryes|Consonant + y → -ies.|Consonante + y → -ies.
He ___ to music in the car. (listen)|listens|listenes,listen,listenies|Normal verb: just add -s.|Verbo normal: solo agrega -s.
My friend ___ a big house. (have)|has|haves,have,is have|have → has.|have → has.
The movie ___ at 9. (finish)|finishes|finishs,finish,finishies|After -sh, add -es.|Después de -sh, agrega -es.
She ___ video games. (play)|plays|plaies,play,playes|Vowel + y → just -s: plays.|Vocal + y → solo -s: plays.
He ___ his teeth twice a day. (brush)|brushes|brushs,brush,brushies|After -sh, add -es.|Después de -sh, agrega -es.
`},
 {n:4, t:"Negatives: don't / doesn't", sub:"I don't, she doesn't", why:"I/you/we/they + don't + verb. He/she/it + doesn't + verb (no -s after doesn't).", es:"I/you/we/they + don't + verbo. He/she/it + doesn't + verbo (sin -s después de doesn't).", q:`
I ___ coffee. (not / like)|don't like/do not like|doesn't like,not like,don't likes
She ___ meat. (not / eat)|doesn't eat/does not eat|don't eat,doesn't eats,not eat|She → doesn't, and the verb has no -s.|She → doesn't, y el verbo va sin -s.
We ___ on Sundays. (not / work)|don't work/do not work|doesn't work,not work,don't works
He ___ English at home. (not / speak)|doesn't speak/does not speak|don't speak,doesn't speaks,not speak
They ___ in Santiago. (not / live)|don't live/do not live|doesn't live,not live,don't lives
My dog ___ cats. (not / like)|doesn't like/does not like|don't like,doesn't likes,not like|My dog = it → doesn't.|My dog = it → doesn't.
I ___ how to swim. (not / know)|don't know/do not know|doesn't know,not know,don't knows
The bus ___ here. (not / stop)|doesn't stop/does not stop|don't stop,doesn't stops,not stop|The bus = it → doesn't.|The bus = it → doesn't.
You ___ to come. (not / need)|don't need/do not need|doesn't need,not need,don't needs
My brother ___ TV. (not / watch)|doesn't watch/does not watch|don't watch,doesn't watches,not watch|After doesn't, the verb has no -s or -es.|Después de doesn't, el verbo va sin -s ni -es.
She ___ a car. (not / have)|doesn't have/does not have|doesn't has,don't have,not have|After doesn't, use have (not has).|Después de doesn't, usa have (no has).
We ___ much time. (not / have)|don't have/do not have|doesn't have,don't has,not have
He ___ on weekends. (not / study)|doesn't study/does not study|doesn't studies,don't study,not study
I ___ the answer. (not / understand)|don't understand/do not understand|doesn't understand,not understand,don't understands
It ___ much in summer. (not / rain)|doesn't rain/does not rain|don't rain,doesn't rains,not rain
My parents ___ English. (not / speak)|don't speak/do not speak|doesn't speak,not speak,don't speaks|My parents = they → don't.|My parents = they → don't.
`},
 {n:5, t:"Questions: do / does", sub:"Do you…? Does she…?", why:"Do + I/you/we/they + verb? Does + he/she/it + verb? (no -s after does).", es:"Do + I/you/we/they + verbo? Does + he/she/it + verbo? (sin -s después de does).", q:`
___ you like pizza? (do)|Do|Does,Are,Is
___ she work on Saturdays? (do)|Does|Do,Is,Are
___ they live near here? (do)|Do|Does,Are,Is
Where ___ you work? (do)|do|does,are,is
What time ___ the class start? (do)|does|do,is,are|The class = it → does.|The class = it → does.
___ your brother play football? (do)|Does|Do,Is,Are|Your brother = he → does.|Your brother = he → does.
Does he ___ English? (speak)|speak|speaks,speaking,spoke|After does, the verb has no -s.|Después de does, el verbo va sin -s.
Do you ___ a dog? (have)|have|has,having,haves
Does she ___ coffee? (drink)|drink|drinks,drinking,drank|After does, the verb has no -s.|Después de does, el verbo va sin -s.
What ___ you do on weekends? (do)|do|does,are,is
How ___ he go to work? (do)|does|do,is,are
Does it ___ a lot here? (rain)|rain|rains,raining,rained
Do you like tea? Yes, I ___.|do|does,am,like|Short answer: Yes, I do.|Respuesta corta: Yes, I do.
Does she live here? No, she ___.|doesn't|don't,isn't,not|Short answer: No, she doesn't.|Respuesta corta: No, she doesn't.
___ your parents speak English? (do)|Do|Does,Are,Is|Your parents = they → do.|Your parents = they → do.
Where does your sister ___? (live)|live|lives,living,lived|After does, the verb has no -s.|Después de does, el verbo va sin -s.
`},
 {n:6, t:"Mix it up", sub:"routines with always, never…", why:"Check the subject first: he/she/it → -s; and always/usually/never go before the verb.", es:"Mira primero el sujeto: he/she/it → -s; y always/usually/never van antes del verbo.", q:`
She always ___ breakfast. (eat)|eats|eat,eating,is eat
I never ___ late. (arrive)|arrive|arrives,arriving,am arrive
My dad usually ___ at 7. (get up)|gets up|get up,gets ups,is get up|Phrasal verbs: the -s goes on the verb: gets up.|En los verbos con partícula, la -s va en el verbo: gets up.
We sometimes ___ out on Fridays. (go)|go|goes,going,are go
He ___ coffee. (not / drink)|doesn't drink/does not drink|don't drink,doesn't drinks,not drink
___ you usually cook at home? (do)|Do|Does,Are,Is
Ana often ___ her grandma. (visit)|visits|visit,visiting,is visit
My kids ___ TV in the morning. (not / watch)|don't watch/do not watch|doesn't watch,not watch,don't watches
The metro ___ very full at 8 a.m. (be)|is|are,be,does|Be is different: I am, you/we/they are, he/she/it is.|Be es distinto: I am, you/we/they are, he/she/it is.
I ___ tired on Mondays. (be)|am|is,are,be|I → am.|I → am.
She ___ the dishes after lunch. (wash)|washes|wash,washs,washing
What time ___ your class finish? (do)|does|do,is,are
He ___ two jobs. (have)|has|have,haves,is have
They usually ___ the bus. (take)|take|takes,taking,are take
My cat never ___ on the bed. (sleep)|sleeps|sleep,sleeping,is sleep
___ he like his new job? (do)|Does|Do,Is,Are
`},
 {n:7, t:"Tell the story", sub:"a normal day, 10 blanks", story:true, why:"Read the whole sentence: who does it? He/she/it → -s.", es:"Lee toda la oración: ¿quién lo hace? He/she/it → -s.", q:`
#Camila's normal day
Camila ___ in Santiago with her dog, Toby. (live)|lives|live,living,is live
She ___ up at 7 every morning. (get)|gets|get,getting,is get
First, she ___ a big cup of coffee. (drink)|drinks|drink,drinking,is drink
Then she ___ the metro to work. (take)|takes|take,taking,is take
She ___ in an office near Plaza de Armas. (work)|works|work,working,is work
She ___ her job, but it's a little boring. (like)|likes|like,liking,is like
At lunch, she and her friends ___ completos. (eat)|eat|eats,eating,are eat
After work, she ___ to the gym. (go)|goes|go,gos,going
Toby ___ the gym, so he waits at home. (not / like)|doesn't like/does not like|don't like,doesn't likes,not like
At night, Camila and Toby ___ TV together. (watch)|watch|watches,watching,are watch
#My weekend
On Saturdays, I ___ late. (wake up)|wake up|wakes up,waking up,am wake up
My roommate ___ pancakes for breakfast. (make)|makes|make,making,is make
We ___ breakfast on the balcony. (have)|have|has,having,are have
In the afternoon, my roommate ___ football with his friends. (play)|plays|play,playing,is play
I ___ football, so I stay home. (not / play)|don't play/do not play|doesn't play,not play,don't plays
I usually ___ a series in bed. (watch)|watch|watches,watching,am watch
On Sundays, we ___ my grandma. (visit)|visit|visits,visiting,are visit
She ___ the best empanadas in Chile! (cook)|cooks|cook,cooking,is cook
She always ___: “Eat more!” (say)|says|say,saying,is say
___ you have a favorite day of the week? (do)|Do|Does,Are,Is
`},
 {n:8, adv:true, t:"Advanced: future, states & emphasis", sub:"The train leaves at 8, when I get home, I do like it", why:"Present simple at B2–C1: timetables, future time clauses, state verbs and emphatic do.", es:"Presente simple nivel B2–C1: horarios, oraciones de tiempo futuro, verbos de estado y do enfático.", q:`
The train ___ at 7:45 tomorrow morning. (leave)|leaves/~is leaving/~will leave|is leave,will leaving,leave|Timetables → present simple, even for the future.|Horarios → presente simple, aunque sea futuro.
I'll call you when I ___ home. (get)|get|will get,getting,gets|After when (talking about the future), use the present simple, not will.|Después de when (hablando del futuro), presente simple, no will.
This soup ___ amazing! (taste)|tastes|is tasting,taste,tasting|Taste (how the soup is) is a state → no -ing.|Taste (cómo es la sopa) es un estado → sin -ing.
I ___ you're right about that. (think)|think|am thinking,thinks,am think|Think = my opinion → present simple.|Think = mi opinión → presente simple.
I don't eat meat, but I ___ like fish. (do, for emphasis)|do|does,am,doing|Emphatic do: "I do like fish" = I really like it.|Do enfático: "I do like fish" = sí me gusta.
If it ___ tomorrow, we'll stay home. (rain)|rains|will rain,raining,rain|First conditional: if + present simple, will + verb.|Primer condicional: if + presente simple, will + verbo.
Here ___ the bus! Run! (come)|comes|come,is come,coming|"Here comes…" uses the present simple for what's happening right now.|"Here comes…" usa presente simple para lo que pasa justo ahora.
As soon as the class ___, I'll send you the link. (end)|ends|will end,ending,end|After as soon as (future), present simple.|Después de as soon as (futuro), presente simple.
This bag ___ to my sister, not me. (belong)|belongs|is belonging,belong,belonging|Belong is a state verb: no -ing.|Belong es un verbo de estado: sin -ing.
What ___ this word mean?|does|do,is,means|Mean is a state verb: What does it mean?|Mean es un verbo de estado: What does it mean?
I ___ (not / understand) what you mean.|don't understand/do not understand|am not understanding,doesn't understand,not understand|Understand is a state verb: no -ing.|Understand es un verbo de estado: sin -ing.
She ___ (have) breakfast right now, so call her later.|is having/'s having|has,have,is have|Have = eat is an action, so it can take -ing. Have = own can't.|Have = comer es una acción, así que puede ir con -ing. Have = tener, no.
`}
];
PRS_STAGES.forEach(st=>{
  if(st.story){ st.stories=[]; let cur=null, k=0; st.items=[]; st.q.trim().split("\n").forEach(l=>{ if(l.startsWith("#")){ cur={title:l.slice(1).trim(),items:[]}; st.stories.push(cur); return; } const p=l.split("|").map(x=>x.trim()); const it={id:"prs"+st.n+"-"+(k++), st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es, story:cur.title}; cur.items.push(it); st.items.push(it); }); delete st.q; return; }
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prs"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PRS_TEST=`
My sister ___ in a hospital. (work)|works|My sister = she: works.
They ___ near the beach. (live)|live|They: no -s.
He ___ English at night. (study)|studies|Consonant + y → -ies.
She ___ a red car. (have)|has|have → has.
My dad ___ to work by bike. (go)|goes|go → goes.
The shop ___ at 9. (close)|closes|The shop = it: closes.
I ___ spicy food. (not / like)|don't like/do not like|I → don't + verb.
He ___ meat. (not / eat)|doesn't eat/does not eat|He → doesn't + verb (no -s).
We ___ a car. (not / have)|don't have/do not have|We → don't have.
She ___ a dog. (not / have)|doesn't have/does not have|After doesn't: have, not has.
___ you speak Spanish? (do)|Do|You → Do.
___ he work here? (do)|Does|He → Does.
Where ___ she live? (do)|does|She → does.
Does your mom ___ coffee? (drink)|drink|After does: no -s.
He always ___ his keys. (forget)|forgets|He → -s; always goes before the verb.
My kids ___ TV after school. (watch)|watch|My kids = they: no -s.
She ___ the dishes every night. (wash)|washes|After -sh: -es.
I ___ happy today. (be)|am|I → am.
My friends ___ very funny. (be)|are|They → are.
The baby ___ at night. (cry)|cries|Consonant + y → -ies.
He usually ___ up at 6. (get)|gets|He → gets up.
Do you like tea? Yes, I ___. (do)|do|Short answer: Yes, I do.
Does he play guitar? No, he ___. (do)|doesn't/does not|Short answer: No, he doesn't.
My cat ___ a lot. (sleep)|sleeps|My cat = it: sleeps.
What time ___ the movie start? (do)|does|The movie = it → does.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prst-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Verb + -ing question bank (B1 friendly, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint */
const ING_STAGES=[
 {n:1, t:"Before, after, without + -ing", sub:"before leaving, after work", why:"After a preposition (before, after, without, by, instead of, for…), use verb + -ing.", es:"Después de una preposición (before, after, without, by…), va verbo + -ing: antes de salir → before leaving.", q:`
Always check your email before ___ it. (send)|sending|send,to send,sent
I usually have a coffee after ___ lunch. (have)|having|have,to have,had
She left without ___ goodbye. (say)|saying|say,to say,said|without + -ing.|without + -ing: sin decir → without saying.
Turn off the lights before ___ the office. (leave)|leaving|leave,to leave,leaveing|Drop the -e: leave → leaving.|Se quita la -e: leave → leaving.
After ___ the report, I sent it to my boss. (finish)|finishing/having finished|finish,to finish,finished
You can improve your English by ___ every day. (practice)|practicing/practising|practice,to practice,practiced|by + -ing = how you do something.|by + -ing = cómo lo haces: practicando.
Instead of ___ a taxi, we took the metro. (take)|taking|take,to take,took
Wash your hands before ___. (eat)|eating|eat,to eat,ate
He got the job without ___ any experience. (have)|having|have,to have,had
I'm sorry for ___ late. (be)|being|be,to be,was
Think carefully before ___ a decision. (make)|making|make,to make,makeing|Drop the -e: make → making.|Se quita la -e: make → making.
Read the contract before ___ it. (sign)|signing|sign,to sign,signed
Thanks for ___ me! (help)|helping|help,to help,helped
Before ___ to bed, I read a little. (go)|going|go,to go,went
After ___ in Chile for years, she speaks perfect Spanish. (live)|living/having lived|live,to live,lived
We talked about ___ to Peru. (travel)|traveling/travelling|travel,to travel,traveled
`},
 {n:2, t:"Verbs that take -ing", sub:"enjoy cooking, avoid eating", why:"Some verbs are always followed by -ing: enjoy, finish, avoid, mind, keep, miss, practice, consider, imagine, give up.", es:"Algunos verbos siempre van con -ing: enjoy, finish, avoid, mind, keep, miss, practice, consider…", q:`
I really enjoy ___ for my friends. (cook)|cooking|cook,to cook,cooked
Have you finished ___ the email? (write)|writing|write,to write,writeing|Drop the -e: write → writing.|Se quita la -e: write → writing.
Try to avoid ___ late at night. (eat)|eating|eat,to eat,ate
Do you mind ___ a few minutes? (wait)|waiting|wait,to wait,waited
He keeps ___ me in meetings. (interrupt)|interrupting|interrupt,to interrupt,interrupted|keep + -ing = keep doing it again and again.|keep + -ing = no parar de: no para de interrumpirme.
I miss ___ near the beach. (live)|living|live,to live,lived
You need to practice ___ every day. (speak)|speaking|speak,to speak,spoke
We're considering ___ to a new office. (move)|moving|move,to move,moved
Imagine ___ in Japan for a year! (work)|working|work,to work,worked
She stopped ___ because it was bad for her. (smoke)|smoking|smoke,to smoke,smoked|stop + -ing = quit doing it.|stop + -ing = dejar de: dejó de fumar.
I can't stand ___ in long lines. (wait)|waiting/to wait|wait,to waiting,waited
He admitted ___ a mistake. (make)|making|make,to make,made
Don't give up ___ English! (learn)|learning|learn,to learn,learned
I spent the whole weekend ___. (study)|studying|study,to study,studied|spend time + -ing.|pasar tiempo + -ing: pasé el fin de semana estudiando.
I don't mind ___ in cold water. (swim)|swimming|swiming,swim,to swim|Short verb: double the last letter: swim → swimming.|Verbo corto: se duplica la última letra: swimming.
They delayed ___ the project until March. (start)|starting|start,to start,started
`},
 {n:3, t:"suggest, recommend, propose", sub:"I recommend going", why:"After suggest, recommend and propose, use -ing. Never 'suggest to go'. (Or use that + person + verb: I suggest that you go.)", es:"Después de suggest, recommend y propose va -ing. Nunca 'suggest to go'. (O usa that + persona + verbo: I suggest that you go.)", q:`
I recommend ___ the early train. (take)|taking|to take,take,took|recommend + -ing.|recommend + -ing: te recomiendo tomar → I recommend taking.
She suggested ___ out for dinner. (go)|going|to go,go,went|suggest + -ing. Never "suggest to go".|suggest + -ing. Nunca "suggest to go".
We proposed ___ two more people for the team. (hire)|hiring|hire,to hire,hired|propose + -ing: We proposed hiring…|propusimos contratar → we proposed hiring.
The doctor recommended ___ more water. (drink)|drinking|to drink,drink,drank
I suggest ___ the meeting to Friday. (move)|moving|to move,move,moved
They recommended ___ the tickets online. (buy)|buying|to buy,buy,bought
My manager suggested ___ a short break. (take)|taking|to take,take,took
Do you recommend ___ this hotel? (book)|booking|to book,book,booked
He proposed ___ the price by 10%. (lower)|lowering|to lower,lower,lowered
I'd suggest ___ with the easy questions. (start)|starting|to start,start,started
Experts recommend ___ at least 7 hours a night. (sleep)|sleeping|to sleep,sleep,slept
We recommend ___ early to get a good seat. (arrive)|arriving|to arrive,arrive,arriveing|Drop the -e: arrive → arriving.|Se quita la -e: arrive → arriving.
I recommend that you ___ early. (arrive)|arrive/should arrive|arriving,to arrive,arrives|With "that + person", use the normal verb: I recommend that you arrive.|Con "that + persona", va el verbo normal: that you arrive.
She suggested that we ___ a taxi. (take)|take/should take|taking,to take,takes|suggest that + person + verb (no -ing, no to).|suggest that + persona + verbo (sin -ing, sin to).
I suggest ___ a short email instead of calling. (send)|sending|to send,send,sent
Someone proposed ___ the office on Fridays. (close)|closing|to close,close,closeing|propose + -ing. Drop the -e: closing.|propose + -ing. Se quita la -e: closing.
`},
 {n:4, t:"good at, interested in, look forward to", sub:"word + preposition + -ing", why:"Many words come with a preposition: good at, interested in, tired of, thinking about, look forward to. After the preposition: -ing.", es:"Muchas palabras van con preposición: good at, interested in, tired of, look forward to. Después de la preposición: -ing.", q:`
I'm really interested in ___ more about AI. (learn)|learning|learn,to learn,learned
She's very good at ___ problems. (solve)|solving|solve,to solve,solveing|good at + -ing. Drop the -e: solving.|good at + -ing. Se quita la -e: solving.
I'm looking forward to ___ you next week. (see)|seeing|see,to see,saw|look forward to + -ing: here "to" is a preposition!|En look forward to, el "to" es preposición: va -ing.
I'm tired of ___ the same thing every day. (do)|doing|do,to do,did
We're thinking about ___ a house. (buy)|buying|buy,to buy,bought
He's afraid of ___ in public. (speak)|speaking|speak,to speak,spoke
Thank you for ___ so patient. (be)|being|be,to be,been
I'm used to ___ up early. (get)|getting|get,to get,geting|be used to + -ing = it's normal for me. Double the t: getting.|be used to + -ing = estar acostumbrado a. Se duplica la t: getting.
She apologized for ___ the deadline. (miss)|missing|miss,to miss,missed
They're excited about ___ the new office. (open)|opening|open,to open,opened
I'm not very good at ___ names. (remember)|remembering|remember,to remember,remembered
He insisted on ___ for dinner. (pay)|paying|pay,to pay,paid
Are you interested in ___ our team? (join)|joining|join,to join,joined
I'm worried about ___ my job. (lose)|losing|lose,to lose,loseing|Drop the -e: lose → losing.|Se quita la -e: lose → losing.
We look forward to ___ from you. (hear)|hearing|hear,to hear,heard|A classic email ending: We look forward to hearing from you.|Cierre típico de email: We look forward to hearing from you.
She's in charge of ___ new staff. (train)|training|train,to train,trained
`},
 {n:5, t:"-ing or to?", sub:"enjoy doing vs want to do", why:"Some verbs take -ing (enjoy, avoid, finish, suggest, mind). Others take to + verb (want, need, decide, hope, plan, agree).", es:"Algunos verbos van con -ing (enjoy, avoid, finish, suggest). Otros con to + verbo (want, need, decide, hope, plan).", q:`
I want ___ English fluently. (speak)|to speak|speaking,speak,to speaking|want + to + verb.|want + to + verbo.
I enjoy ___ English with friends. (speak)|speaking|to speak,speak,spoke|enjoy + -ing.|enjoy + -ing.
We decided ___ the meeting. (cancel)|to cancel|canceling,cancel,cancelled|decide + to + verb.|decide + to + verbo.
She avoids ___ her phone at dinner. (use)|using|to use,use,used|avoid + -ing.|avoid + -ing.
I hope ___ you soon. (see)|to see|seeing,see,saw|hope + to + verb.|hope + to + verbo.
He suggested ___ a break. (take)|taking|to take,take,took|suggest + -ing.|suggest + -ing.
They agreed ___ the contract. (sign)|to sign|signing,sign,signed|agree + to + verb.|agree + to + verbo.
I need ___ this report today. (finish)|to finish|finishing,finish,finished|need + to + verb.|need + to + verbo.
I've finished ___ the report. (write)|writing|to write,write,wrote|finish + -ing.|finish + -ing.
We're planning ___ in December. (travel)|to travel|traveling,travel,traveled|plan + to + verb.|plan + to + verbo.
Do you mind ___ the window? (open)|opening|to open,open,opened|mind + -ing.|mind + -ing.
I can't afford ___ a new car. (buy)|to buy|buying,buy,bought|afford + to + verb.|afford + to + verbo.
She managed ___ the problem. (fix)|to fix|fixing,fix,fixed|manage + to + verb = lograr.|manage + to + verbo = lograr.
I'd like ___ a table for two. (book)|to book|booking,book,booked|would like + to + verb.|would like + to + verbo.
He keeps ___ the same mistake. (make)|making|to make,make,made|keep + -ing.|keep + -ing.
I learned ___ when I was 30. (drive)|to drive|driving,drive,drove|learn + to + verb.|learn + to + verbo.
`},
 {n:6, t:"Mix it up", sub:"all of it, mixed", why:"After a preposition or verbs like enjoy/suggest/recommend: -ing. After want, need, decide, hope: to + verb.", es:"Después de preposición o verbos como enjoy/suggest/recommend: -ing. Después de want, need, decide, hope: to + verbo.", q:`
Before ___ the call, check your notes. (start)|starting|to start,start,started
I recommend ___ this book. (read)|reading|to read,read,readed
I'd love ___ with you on this project. (work)|to work|working,work,worked|would love + to + verb.|would love + to + verbo.
She left the meeting without ___ anything. (say)|saying|to say,say,said
We proposed ___ a new system. (use)|using|to use,use,used
I'm looking forward to ___ on holiday. (go)|going|to go,go,went
He refused ___ for the damage. (pay)|to pay|paying,pay,paid
Have you considered ___ jobs? (change)|changing|to change,change,changeing
I'm good at ___ under pressure. (work)|working|to work,work,worked
It's important ___ every day. (practice)|to practice/to practise|practicing,practice,practiced|After an adjective (important, easy, hard): to + verb.|Después de un adjetivo (important, easy): to + verbo.
After ___ the news, we all went quiet. (hear)|hearing|to hear,hear,heard
She promised ___ me back. (call)|to call|calling,call,called
Instead of ___, let's find a solution. (complain)|complaining|to complain,complain,complained
I suggest ___ the client first. (call)|calling|to call,call,called
Do you feel like ___ out tonight? (go)|going|to go,go,went
They expect ___ by Friday. (finish)|to finish|finishing,finish,finished
`},
 {n:7, t:"Tell the story", sub:"at work, 10 blanks", story:true, why:"Look at the word before the blank: a preposition, enjoy/suggest/recommend → -ing. want/need/decide → to + verb.", es:"Mira la palabra antes del espacio: preposición, enjoy/suggest/recommend → -ing. want/need/decide → to + verbo.", q:`
#Marta's first week
Before ___ her new job, Marta was nervous. (start)|starting|to start,start,started
Her boss suggested ___ the whole team on day one. (meet)|meeting|to meet,meet,met
She really enjoyed ___ to everyone. (talk)|talking|to talk,talk,talked
After ___ lunch together, they showed her the office. (have)|having|to have,have,had
On Tuesday, she decided ___ notes in English. (take)|to take|taking,take,took
Her manager recommended ___ a short online course. (do)|doing|to do,do,did
She's interested in ___ her presentation skills. (improve)|improving|to improve,improve,improved
She tries to avoid ___ too fast in meetings. (speak)|speaking|to speak,speak,spoke
On Friday, she left without ___ her laptop! (take)|taking|to take,take,took
She's looking forward to ___ back on Monday. (go)|going|to go,go,went
#The team meeting
Thanks for ___ to the meeting, everyone. (come)|coming|to come,come,came
Today I want ___ about our sales. (talk)|to talk|talking,talk,talked
Sales went down after ___ the price. (raise)|raising|to raise,raise,raised
Carlos suggested ___ a new ad campaign. (try)|trying|to try,try,tried
Ana proposed ___ two new salespeople. (hire)|hiring|to hire,hire,hired
I think it's worth ___ about. (think)|thinking|to think,think,thought
We need ___ a decision soon. (make)|to make|making,make,made
Let's avoid ___ too much money. (spend)|spending|to spend,spend,spent
Does anyone mind ___ the notes? (write)|writing|to write,write,wrote
Great! I look forward to ___ the results. (see)|seeing|to see,see,saw
`},
 {n:8, adv:true, t:"Advanced: remember doing vs remember to do", sub:"stop, try, regret, be used to, it's worth", why:"-ing at B2–C1: verbs that change meaning, be used to, and fixed -ing patterns.", es:"-ing nivel B2–C1: verbos que cambian de significado, be used to y estructuras fijas con -ing.", q:`
I remember ___ him at a party years ago. (meet)|meeting|to meet,meet,met|remember + -ing = a memory of something you did.|remember + -ing = un recuerdo de algo que hiciste.
Remember ___ the door when you leave! (lock)|to lock|locking,lock,locked|remember + to = don't forget to do it.|remember + to = no olvides hacerlo.
He stopped ___ two years ago. He feels great now. (smoke)|smoking|to smoke,smoke,smoked|stop + -ing = quit doing it.|stop + -ing = dejar de hacerlo.
I'm not used to ___ up so early. (get)|getting|get,got,to get|be used to + -ing = be accustomed to.|be used to + -ing = estar acostumbrado a.
This museum is worth ___. (visit)|visiting|to visit,visit,visited|It's worth + -ing = it's a good idea to do it.|It's worth + -ing = vale la pena.
I can't help ___ when I see that video. (laugh)|laughing|to laugh,laugh,laughed|can't help + -ing = I can't stop myself.|can't help + -ing = no puedo evitarlo.
I regret ___ to the party last night. I'm so tired today. (go)|going/having gone|to go,go,went|regret + -ing = I'm sorry I did it.|regret + -ing = me arrepiento de haberlo hecho.
If the computer freezes, try ___ it off and on again. (turn)|turning/~to turn|turned,turn to,turns|try + -ing = do it as an experiment to see if it works.|try + -ing = probar a ver si funciona.
She doesn't like ___ what to do. (tell, passive)|being told|telling,be told,been told|Passive -ing: being + participle.|-ing pasivo: being + participio.
After ___ the whole book, I watched the movie. (read)|having read/reading|to read,read,have read|After + -ing ("having + participle" stresses it finished first).|After + -ing ("having + participio" recalca que terminó antes).
Would you mind ___ the music down? (turn)|turning|to turn,turn,turned|mind + -ing.|mind + -ing.
My car needs ___. It's so dirty. (wash)|washing/to be washed|to wash,wash,washed|need + -ing = it needs to be done (passive meaning).|need + -ing = necesita que lo hagan (sentido pasivo).
I have trouble ___ new words. (remember)|remembering|to remember,remember,remembered|have trouble / difficulty + -ing.|have trouble / difficulty + -ing = me cuesta.
`}
];
ING_STAGES.forEach(st=>{
  if(st.story){ st.stories=[]; let cur=null, k=0; st.items=[]; st.q.trim().split("\n").forEach(l=>{ if(l.startsWith("#")){ cur={title:l.slice(1).trim(),items:[]}; st.stories.push(cur); return; } const p=l.split("|").map(x=>x.trim()); const it={id:"ing"+st.n+"-"+(k++), st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es, story:cur.title}; cur.items.push(it); st.items.push(it); }); delete st.q; return; }
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"ing"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const ING_TEST=`
Call me before ___ the office. (leave)|leaving|Before + -ing. Drop the -e.
She left without ___ a word. (say)|saying|without + -ing.
I enjoy ___ in the morning. (run)|running|enjoy + -ing. Double the n.
We recommend ___ the tickets early. (buy)|buying|recommend + -ing.
He suggested ___ a meeting. (have)|having|suggest + -ing, never "suggest to".
We proposed ___ more staff. (hire)|hiring|propose + -ing.
I want ___ a new job. (find)|to find|want + to + verb.
They decided ___ the trip. (cancel)|to cancel|decide + to + verb.
I'm looking forward to ___ you. (meet)|meeting|look forward to + -ing.
She's good at ___ people. (manage)|managing|good at + -ing.
I'm interested in ___ abroad. (study)|studying|interested in + -ing.
Do you mind ___ me? (help)|helping|mind + -ing.
I need ___ my boss. (call)|to call|need + to + verb.
He keeps ___ late. (arrive)|arriving|keep + -ing.
After ___ the email, she felt better. (send)|sending|after + -ing.
I'm tired of ___ for the bus. (wait)|waiting|tired of + -ing.
We hope ___ soon. (finish)|to finish|hope + to + verb.
I suggest that you ___ a break. (take)|take/should take|suggest that + person + verb.
She avoided ___ the question. (answer)|answering|avoid + -ing.
Thanks for ___ me. (invite)|inviting|for + -ing.
I'm used to ___ in English. (work)|working|be used to + -ing.
It's worth ___ the movie. (see)|seeing|it's worth + -ing.
I'd like ___ a coffee. (order)|to order|would like + to + verb.
Instead of ___, he went home. (stay)|staying|instead of + -ing.
She managed ___ on time. (arrive)|to arrive|manage + to + verb.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"ingt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Could vs was able to question bank (B1 friendly, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint */
const COU_STAGES=[
 {n:1, t:"can, could, be able to", sub:"I can, I could, I'll be able to", why:"Ability now: can. Ability in the past: could. Future: will be able to (never 'will can').", es:"Habilidad ahora: can. En el pasado: could. En el futuro: will be able to (nunca 'will can').", q:`
I ___ speak three languages. (now)|can/am able to|could,am able,can to|Now → can.|Ahora → can.
When I was ten, I ___ run really fast. (then)|could/was able to|can,could to,was can|Past → could.|Pasado → could.
Next year, I ___ drive. (future)|will be able to/'ll be able to/~can|will can,will able to,could|Future: will be able to. 'Will can' doesn't exist.|Futuro: will be able to. 'Will can' no existe.
My grandma ___ read without glasses, even at 90. (now)|can/is able to|cans,could to,is can|Now → can (no -s, even with she).|Ahora → can (sin -s, aunque sea she).
Before the accident, he ___ play the piano. (then)|could/was able to|can,coulds,could to|Past → could.|Pasado → could.
After a few more lessons, I ___ swim across the pool. (future)|will be able to/'ll be able to|will can,can,could to|Future: will be able to.|Futuro: will be able to.
She ___ swim, but she doesn't like it. (now)|can/is able to|can to,cans,is able|Now → can + verb (no 'to').|Ahora → can + verbo (sin 'to').
At university, we ___ sleep until noon. (then)|could/were able to|can,could to,were can|Past → could.|Pasado → could.
After this course, you ___ write better emails. (future)|will be able to/'ll be able to/~can|will can,will able to,could|Future: will be able to.|Futuro: will be able to.
He ___ cook, but he can bake great bread. (now, negative)|can't/cannot/isn't able to/is not able to|couldn't,can not to,doesn't can|Now, negative → can't.|Ahora, negativo → can't.
When I was a baby, I ___ talk. (then, negative)|couldn't/could not/wasn't able to/was not able to|can't,didn't could,couldn't to|Past, negative → couldn't.|Pasado, negativo → couldn't.
Don't worry, by next month you ___ do it without help. (future)|will be able to/'ll be able to|will can,can,could to|Future: will be able to.|Futuro: will be able to.
My dog ___ open the door by himself. It's scary. (now)|can/is able to|cans,could to,is can|Now → can.|Ahora → can.
Ten years ago, I ___ eat anything and not get fat. (then)|could/was able to|can,could to,was can|Past → could.|Pasado → could.
`},
 {n:2, t:"could: ability in general", sub:"when I was a kid, I could…", why:"For a general ability in the past (something you could do any time), use could. Was/were able to is also correct here.", es:"Para una habilidad general en el pasado (algo que podías hacer siempre), usa could. Was/were able to también está bien aquí.", q:`
When I was five, I ___ already read. (read)|could/was able to|can,could to,could read|General past ability → could.|Habilidad general en el pasado → could.
My grandpa ___ fix anything in the house. (fix)|could/was able to|can,could fixed,could to|Something he could always do → could.|Algo que siempre podía hacer → could.
As a teenager, she ___ dance for hours. (dance)|could/was able to|can,could danced,could to|General past ability → could.|Habilidad general en el pasado → could.
In my old job, I ___ work from home on Fridays. (work)|could/was able to|can,could worked,could to|It was possible every Friday → could.|Era posible todos los viernes → could.
Before the surgery, he ___ walk very well. (walk, negative)|couldn't/could not/wasn't able to/was not able to|can't,didn't could,couldn't walked|General, negative → couldn't.|General, negativo → couldn't.
In the 90s, you ___ smoke in restaurants. (smoke)|could/were able to|can,could smoked,could to|It was allowed back then → could.|Estaba permitido en esa época → could.
My sister ___ speak French when she lived in Paris. (speak)|could/was able to|can,could spoke,could to|General past ability → could.|Habilidad general en el pasado → could.
When we were kids, we ___ play in the street all day. (play)|could/were able to|can,could played,could to|General past ability → could.|Habilidad general en el pasado → could.
I ___ understand my teacher at first. She talked so fast! (understand, negative)|couldn't/could not/wasn't able to/was not able to|can't,didn't could,couldn't understood|Negative → couldn't.|Negativo → couldn't.
Our old house was on a hill. We ___ see the ocean from the kitchen. (see)|could/were able to|can,could saw,could to|See, hear, smell → could, even for one moment.|Con see, hear, smell → could, incluso para un momento.
From my window I ___ hear the neighbours every night. (hear)|could/was able to|can,could heard,could to|Senses (hear, see) → could.|Con los sentidos (hear, see) → could.
He was a great student. He ___ remember everything. (remember)|could/was able to|can,could remembered,could to|General past ability → could.|Habilidad general en el pasado → could.
When I lived in Chile, I ___ eat avocado every day. (eat)|could/was able to|can,could ate,could to|General past ability → could.|Habilidad general en el pasado → could.
At 20, my mom ___ already drive a truck. (drive)|could/was able to|can,could drove,could to|General past ability → could.|Habilidad general en el pasado → could.
`},
 {n:3, t:"was able to: one specific moment", sub:"I was able to fix it", why:"For ONE specific success in the past (you did it, maybe it was difficult), use was/were able to or managed to. Not could.", es:"Para UN logro específico en el pasado (lo lograste, quizás con esfuerzo), usa was/were able to o managed to. No could.", q:`
The exam was hard, but I ___ pass it. (pass)|was able to/managed to|could,can,could to|One specific success → was able to.|Un logro específico → was able to: logré aprobar.
The door was stuck, but finally we ___ open it. (open)|were able to/managed to|could,can,was able to|One specific moment + we → were able to.|Un momento específico + we → were able to.
There was a lot of traffic, but she ___ arrive on time. (arrive)|was able to/managed to|could,can,were able to|She did it that day → was able to.|Lo logró ese día → was able to.
The fire spread fast, but everyone ___ escape. (escape)|was able to/managed to|could,can,were able|One specific success → was able to.|Un logro específico → was able to.
I lost my keys yesterday, but I ___ find them in the car. (find)|was able to/managed to|could,can,could to|Yesterday, one success → was able to.|Ayer, un logro → was able to.
After three hours, the mechanic ___ fix my car. (fix)|was able to/managed to|could,can,could fixed|One specific success → was able to.|Un logro específico → was able to.
The flight was full, but we ___ get two seats together. (get)|were able to/managed to|could,can,was able to|We + one success → were able to.|We + un logro → were able to.
I ___ talk to the manager and solve the problem. (talk)|was able to/managed to|could,can,could to|One specific success → was able to.|Un logro específico → was able to.
It was raining all day, but they ___ finish the race. (finish)|were able to/managed to|could,can,was able to|They + one success → were able to.|They + un logro → were able to.
My phone died, but I ___ call you from a friend's phone. (call)|was able to/managed to|could,can,could called|One specific moment → was able to.|Un momento específico → was able to.
The interview was in English, and I ___ answer every question. (answer)|was able to/managed to|could,can,could answered|One specific success → was able to.|Un logro específico → was able to.
The concert was sold out, but Ana ___ buy a ticket online. (buy)|was able to/managed to|could,can,were able to|One specific success → was able to.|Un logro específico → was able to.
The ice was thin, but the kids ___ cross the lake. (cross)|were able to/managed to|could,can,was able to|The kids = they → were able to.|The kids = they → were able to.
I was really tired, but I ___ stay awake until the end of the movie. (stay)|was able to/managed to|could,can,could to|One specific success → was able to.|Un logro específico → was able to.
`},
 {n:4, t:"Negatives: couldn't", sub:"I couldn't open it", why:"In the negative, couldn't works for everything: general ability AND one specific moment. Wasn't/weren't able to is also correct.", es:"En negativo, couldn't sirve para todo: habilidad general Y un momento específico. Wasn't/weren't able to también está bien.", q:`
I tried and tried, but I ___ open the jar. (open)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't to|Negative → couldn't works, even for one moment.|Negativo → couldn't sirve, incluso para un momento.
She ___ come to the party. She was sick. (come)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't came|Negative → couldn't.|Negativo → couldn't.
We ___ find a parking spot, so we went home. (find)|couldn't/could not/weren't able to/were not able to|didn't could,can't,couldn't found|Negative → couldn't (+ verb in base form).|Negativo → couldn't (+ verbo en forma base).
I ___ sleep last night. The neighbours were so loud! (sleep)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't slept|Negative → couldn't + base verb.|Negativo → couldn't + verbo base.
They ___ understand the instructions. (understand)|couldn't/could not/weren't able to/were not able to|didn't could,can't,couldn't understood|Negative → couldn't.|Negativo → couldn't.
He ___ swim until he was 30. (swim)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't swam|General, negative → couldn't.|General, negativo → couldn't.
Sorry, I ___ answer your call. I was in a meeting. (answer)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't answered|Negative → couldn't.|Negativo → couldn't.
The wifi was terrible, so I ___ join the class. (join)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't joined|Negative → couldn't.|Negativo → couldn't.
My parents ___ afford a car when I was a kid. (afford)|couldn't/could not/weren't able to/were not able to|didn't could,can't,couldn't afforded|Negative → couldn't.|Negativo → couldn't.
I ___ believe it when I heard the news! (believe)|couldn't/could not|didn't could,can't,couldn't believed|Common expression: I couldn't believe it.|Expresión común: I couldn't believe it (no lo podía creer).
The doctor ___ see me until Friday. (see)|couldn't/could not/wasn't able to/was not able to/~can't/~cannot|didn't could,can't to,couldn't saw|Negative → couldn't.|Negativo → couldn't.
We ___ hear you. Can you repeat that? (hear)|couldn't/could not/can't/cannot|didn't could,can't heard,couldn't heard|Negative → couldn't + base verb.|Negativo → couldn't + verbo base.
She ___ remember his name at the meeting. (remember)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't remembered|Negative → couldn't.|Negativo → couldn't.
I ___ say no. He looked so sad! (say)|couldn't/could not|didn't could,can't said,couldn't said|Negative → couldn't + base verb.|Negativo → couldn't + verbo base.
`},
 {n:5, t:"Questions: Could you…? Were you able to…?", sub:"Were you able to fix it?", why:"Question about general past ability: Could you…? About one specific moment: Were you able to…? (Could you…? now is also a polite request.)", es:"Pregunta sobre habilidad general pasada: Could you…? Sobre un momento específico: Were you able to…? (Could you…? en presente también es una petición amable.)", q:`
___ you swim when you were a kid? (general)|Could|Were,Did,Can|General past ability → Could you…?|Habilidad general pasada → Could you…?
___ you able to fix the printer yesterday? (one moment)|Were|Could,Did,Was|One specific moment → Were you able to…?|Un momento específico → Were you able to…?
Was she ___ to get a ticket? (one moment)|able|could,can,possible|Was she able to…?|Was she able to…?
___ you speak English when you moved to London? (general)|Could|Were,Did,Can|General past ability → Could you…?|Habilidad general pasada → Could you…?
___ they able to finish the project on time? (one moment)|Were|Could,Did,Was|They + one moment → Were they able to…?|They + un momento → Were they able to…?
___ you pass me the salt, please? (polite request)|Could/Can/Would|Were,Did,Are|Polite request → Could you…?|Petición amable → Could you…?
Were you able to ___ him? (call)|call|called,calling,to call|After 'able to' → base verb.|Después de 'able to' → verbo base.
Could you ___ the music from your room? (hear)|hear|heard,hearing,to hear|After could → base verb.|Después de could → verbo base.
___ he able to come to the meeting? (one moment)|Was|Could,Did,Were|He + one moment → Was he able to…?|He + un momento → Was he able to…?
___ you help me with this box? (polite request)|Could/Can/Would|Were,Did,Was|Polite request → Could you…?|Petición amable → Could you…?
Was your dad able to ___ the car? (fix)|fix|fixed,fixing,to fix|After 'able to' → base verb.|Después de 'able to' → verbo base.
Were you able to sleep on the plane? Yes, I ___. (short answer)|was|could,did,were|Short answer: Yes, I was.|Respuesta corta: Yes, I was.
Could she read when she was four? No, she ___. (short answer)|couldn't/could not|wasn't,didn't,can't|Short answer: No, she couldn't.|Respuesta corta: No, she couldn't.
___ you able to find the restaurant OK last night? (one moment)|Were|Could,Did,Was|One specific moment → Were you able to…?|Un momento específico → Were you able to…?
`},
 {n:6, t:"will be able to, have been able to", sub:"other tenses: use be able to", why:"Can and could only have these two forms. For the future, the present perfect or after another modal, use be able to: will be able to, have been able to, might be able to.", es:"Can y could solo tienen esas dos formas. Para el futuro, el present perfect o después de otro modal, usa be able to: will be able to, have been able to, might be able to.", q:`
In two months, you ___ have basic conversations. (future)|will be able to/'ll be able to/~can|will can,will able to,could|Future → will be able to.|Futuro → will be able to.
I ___ sleep well since I moved. (present perfect, negative)|haven't been able to/have not been able to|didn't can,haven't could,couldn't been|Present perfect → have been able to.|Present perfect → have been able to.
She ___ finish the report yet. (present perfect, negative)|hasn't been able to/has not been able to|hasn't could,didn't can,isn't able|Present perfect → has been able to.|Present perfect → has been able to.
I'm busy now, but I ___ help you later. (might)|might be able to|might can,might could,might able to|After another modal (might) → be able to.|Después de otro modal (might) → be able to.
I'd love ___ play the guitar. (would love + to)|to be able to|to can,can,could|After 'love to', 'want to' → be able to.|Después de 'love to', 'want to' → be able to.
Have you ___ talk to your boss? (present perfect)|been able to|could,can,be able to|Present perfect → have you been able to…?|Present perfect → have you been able to…?
When the new metro line opens, we ___ get to work in 20 minutes. (future)|will be able to/'ll be able to/~can|will can,will able to,could to|Future → will be able to.|Futuro → will be able to.
Since I started practicing, I ___ understand movies without subtitles. (present perfect)|'ve been able to/have been able to|could,can,have could|Present perfect → have been able to.|Present perfect → have been able to.
You need ___ speak English for this job. (need to)|to be able to|to can,can,could|After 'need to' → be able to.|Después de 'need to' → be able to.
If you practice every day, you ___ speak with more confidence. (future)|will be able to/'ll be able to/~can|will can,will able to,could|Future → will be able to.|Futuro → will be able to.
We ___ meet next week. I'll let you know. (may)|may be able to|may can,may could,may able to|After may → be able to.|Después de may → be able to.
They ___ fix the problem yet. (present perfect, negative)|haven't been able to/have not been able to|didn't can,haven't could,couldn't been|Present perfect → have been able to.|Present perfect → have been able to.
I hate not ___ sleep. (not + -ing)|being able to|can,could,be able|After a preposition or 'not' + -ing → being able to.|Con -ing → being able to.
One day, robots ___ do all the housework. (future)|will be able to/'ll be able to|will can,can,could|Future → will be able to.|Futuro → will be able to.
`},
 {n:7, t:"Tell the story", sub:"a hard day, 10 blanks", story:true, why:"General past ability → could. One specific success → was/were able to. Negative → couldn't. Future → will be able to.", es:"Habilidad general pasada → could. Un logro específico → was/were able to. Negativo → couldn't. Futuro → will be able to.", q:`
#The job interview
When I was at school, I ___ speak English very well. (speak, negative)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't spoke
But I practiced a lot, and now I ___ have long conversations. (now)|can/am able to|could,can to,am able
Last Monday, I had a big job interview in English. My bus was late, but I ___ arrive on time. (arrive)|was able to/managed to|could,can,could arrived
The first question was hard, but I ___ answer it. (answer)|was able to/managed to|can,could answered,could to
Then they asked a technical question, and I ___ remember the word "budget"! (remember, negative)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't remembered
I stayed calm and ___ explain the idea with other words. (explain)|was able to/managed to|could,can,could explained
They asked: "___ you start next month?" (polite question)|Could/Can|Were,Did,Are
I said: "Yes, I'll ___ start on the 1st." (future)|be able to|can,could,able to
Yesterday they called me. I ___ believe it: I got the job! (believe, negative)|couldn't/could not|didn't could,can't,couldn't believed
Now I'm sure I ___ work in English every day. (future)|will be able to/'ll be able to/~can|will can,will able to,could
#My grandma's village
My grandma grew up in a small village. As a girl, she ___ climb any tree. (climb)|could/was able to|can,could climbed,could to
There was no school nearby, so she ___ read until she was twelve. (read, negative)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't read to
From her house, she ___ hear the river at night. (hear)|could/was able to|can,could heard,could to
One winter, a big storm came, but her family ___ save all the animals. (save)|was able to/managed to/were able to|could,can,could to
Her brother ___ find the road home for two days. (find, negative)|couldn't/could not/wasn't able to/was not able to|didn't could,can't,couldn't found
Finally, he ___ get home with help from a neighbour. (get)|was able to/managed to|could,can,could got
Today she's 85, and she ___ still cook for twenty people. (now)|can/is able to|could,can to,is able
Last month she ___ walk to the river by herself! (one success)|was able to/managed to|could,can,were able to
By next summer, I ___ talk to her neighbours in their dialect. (future)|will be able to/'ll be able to|will can,can,could
I'm sure I ___ understand her stories better then. (future)|will be able to/'ll be able to|will can,can,could
`},
 {n:8, adv:true, t:"Advanced: managed to, could have…", sub:"I managed to, you could have called, it can't have been", why:"Ability and possibility at B2–C1: managed to, could have, can't have and being able to.", es:"Habilidad y posibilidad nivel B2–C1: managed to, could have, can't have y being able to.", q:`
The exam was hard, but I ___ to pass. (succeed)|managed/~was able|manage,could,was manage|One specific success → managed to (or was able to), not could.|Un logro puntual → managed to (o was able to), no could.
You ___ called me! I would have helped.|could have/could've|can have,could has,could of|Could have + participle = it was possible, but you didn't do it.|Could have + participio = era posible, pero no lo hiciste.
He ___ stolen it. He was with me all day. (impossible)|can't have/couldn't have|mustn't have,can't has,couldn't of|Can't / couldn't have = I'm sure it didn't happen.|Can't / couldn't have = estoy seguro de que no pasó.
I'd love ___ speak English without thinking.|to be able to|to can,being able,can|After love / want / need → to be able to (never "to can").|Después de love / want / need → to be able to (nunca "to can").
___ able to work from home is a big advantage.|Being/~To be|Be,To can,Can|As the subject of a sentence → being able to.|Como sujeto de la oración → being able to.
We were so tired that we ___ stay awake.|couldn't/could not|can't,didn't could,couldn't to|General past inability → couldn't.|Incapacidad en el pasado → couldn't.
I ___ have finished earlier if you'd helped me.|could/~would/~might|can,would can,could to|Could have + participle = an unreal past possibility.|Could have + participio = una posibilidad que no se dio.
___ you possibly close the window? (very polite)|Could|Should,Must,Did|"Could you possibly…?" is a very polite request.|"Could you possibly…?" es una petición muy amable.
The firefighters ___ to rescue everyone. (one specific success)|were able/managed|could,can,are able|One specific success in the past → were able to / managed to.|Un logro puntual en el pasado → were able to / managed to.
I haven't ___ to sleep well since I moved. (be able)|been able|could,be able,can|Present perfect: haven't been able to.|Present perfect: haven't been able to.
They ___ have gotten lost. Let's call them. (maybe)|might/may/could|can,must to,should of|Might / may / could have = maybe it happened.|Might / may / could have = tal vez pasó.
You should ___ to see the mountains from the hotel. (be able)|be able|can,able,could|After a modal (should, might, will) → be able to.|Después de un modal (should, might, will) → be able to.
`}
];
COU_STAGES.forEach(st=>{
  if(st.story){ st.stories=[]; let cur=null, k=0; st.items=[]; st.q.trim().split("\n").forEach(l=>{ if(l.startsWith("#")){ cur={title:l.slice(1).trim(),items:[]}; st.stories.push(cur); return; } const p=l.split("|").map(x=>x.trim()); const it={id:"cou"+st.n+"-"+(k++), st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es, story:cur.title}; cur.items.push(it); st.items.push(it); }); delete st.q; return; }
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cou"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const COU_TEST=`
I ___ ride a bike. I learned last year. (now)|can/am able to|Now → can.
When I was six, I ___ already swim. (general past)|could/was able to|General past ability → could.
The test was hard, but I ___ pass it. (one success)|was able to/managed to|One specific success → was able to, not could.
We ___ find the hotel, so we asked for help. (negative)|couldn't/could not/weren't able to/were not able to|Negative → couldn't.
Next year I ___ drive. (future)|will be able to/'ll be able to/~can|Future → will be able to.
I ___ sleep well lately. (present perfect, negative)|haven't been able to/have not been able to|Present perfect → haven't been able to.
___ you able to call him yesterday? (one moment)|Were|One moment → Were you able to…?
___ you play an instrument when you were a kid? (general)|Could|General → Could you…?
The traffic was crazy, but they ___ arrive on time. (one success)|were able to/managed to|They + one success → were able to.
She ___ come yesterday. She was working. (negative)|couldn't/could not/wasn't able to/was not able to|Negative → couldn't.
From the hotel we ___ see the mountains. (senses)|could/were able to|See, hear → could.
I might ___ help you on Friday. (might)|be able to|After might → be able to.
After many tries, he ___ open the box. (one success)|was able to/managed to|One success → was able to.
My grandpa ___ fix anything. (general past)|could/was able to|General past ability → could.
___ you help me, please? (polite request)|Could/Can/Would|Polite request → Could you…?
Were you able to fix it? Yes, I ___. (short answer)|was|Yes, I was.
I want ___ speak English fluently. (want to)|to be able to|After want to → be able to.
She ___ finish the project yet. (present perfect, negative)|hasn't been able to/has not been able to|Present perfect → hasn't been able to.
I ___ believe my eyes! (negative)|couldn't/could not|I couldn't believe it.
The fire was big, but everyone ___ get out. (one success)|was able to/managed to|One success → was able to.
In two weeks, you ___ use these words. (future)|will be able to/'ll be able to/~can|Future → will be able to.
Could you ___ the music? (hear)|hear|After could → base verb.
They ___ afford a house when they were young. (negative)|couldn't/could not/weren't able to/were not able to|Negative → couldn't.
Have you ___ talk to her? (present perfect)|been able to|Have you been able to…?
My sister ___ speak Japanese now. (now)|can/is able to|Now → can (no -s).
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cout-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Indirect questions question bank (B1+ to B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   6 core stages + the ⭐ Advanced one (a module can have any number of stages) */
const IQ_STAGES=[
 {n:1, t:"Back to normal order", sub:"Do you know where the station is? · what he has done", why:"Inside a polite question, the question goes back to normal order: subject + verb.", es:"Dentro de una pregunta educada, la pregunta vuelve al orden normal: sujeto + verbo.", q:`
Do you know where ___? (the station / be)|the station is|is the station,the station be,does the station is|After "Do you know", normal order: the station is.|Después de "Do you know", orden normal: the station is.
Can you tell me what time ___? (it / be)|it is/it's|is it,it be,does it be|Normal order: what time it is (not "what time is it").|Orden normal: what time it is (no "what time is it").
I don't know who ___. (that man / be)|that man is|is that man,that man does,does that man be|Normal order: who that man is.|Orden normal: who that man is.
Do you know when ___ open? (the bank / will)|the bank will|will the bank,the bank wills,does the bank will|Subject first, then will.|Primero el sujeto, después will.
Could you tell me where ___ park? (I / can)|I can|can I,I could to,do I can|Subject first, then can: where I can park.|Primero el sujeto, después can: where I can park.
Do you know what ___ done? (he / have)|he has/he's|has he,he have,did he has|Subject first, then has: what he has done.|Primero el sujeto, después has: what he has done.
I'm not sure how old ___. (she / be)|she is/she's|is she,she be,does she is|Normal order: how old she is.|Orden normal: how old she is.
Can you tell me how much ___? (this jacket / be)|this jacket is|is this jacket,this jacket does,does this jacket is|Normal order: how much this jacket is.|Orden normal: how much this jacket is.
I wonder what ___ doing right now. (they / be)|they are/they're|are they,they be,do they are|Normal order: what they are doing.|Orden normal: what they are doing.
Do you know when ___ be back? (she / will)|she will/she'll|will she,she wills,does she will|Subject first, then will: when she will be back.|Primero el sujeto, después will: when she will be back.
Can you tell me where ___ been? (you / have)|you have/you've|have you,you has,did you have|Subject first, then have: where you have been.|Primero el sujeto, después have: where you have been.
I have no idea why ___ so angry. (he / be)|he is/he's/~he was|is he,he be,does he is|Normal order: why he is so angry.|Orden normal: why he is so angry.
Do you know how long ___ stay? (we / can)|we can|can we,we could to,do we can|Subject first, then can: how long we can stay.|Primero el sujeto, después can: how long we can stay.
`},
 {n:2, t:"do, does, did disappear", sub:"where she lives · what time it starts · where he went", why:"In an indirect question, do / does / did disappear. The tense moves onto the verb: lives, starts, went.", es:"En una pregunta indirecta, do / does / did desaparecen. El tiempo pasa al verbo: lives, starts, went.", q:`
Do you know where ___? (she / live)|she lives|does she live,she live,she living|No does: the -s goes on the verb. Where she lives.|Sin does: la -s va en el verbo. Where she lives.
Can you tell me what time ___? (the movie / start)|the movie starts|does the movie start,the movie start,did the movie starts|No does: what time the movie starts.|Sin does: what time the movie starts.
I don't know where ___ last night. (he / go)|he went|did he go,he go,he did went|No did: the verb goes to the past. Where he went.|Sin did: el verbo pasa a pasado. Where he went.
Do you know how much ___? (it / cost, now)|it costs|does it cost,it cost,it does costs|No does: how much it costs.|Sin does: how much it costs.
Could you tell me when ___? (the last bus / leave)|the last bus leaves|does the last bus leave,the last bus leave,did the last bus leaves|No does: when the last bus leaves.|Sin does: when the last bus leaves.
Do you remember what ___ for dinner? (we / eat, past)|we ate|did we eat,we eated,we did ate|No did: what we ate.|Sin did: what we ate.
I'm not sure why ___ early. (she / leave, past)|she left|did she leave,she leaved,she did left|No did: why she left.|Sin did: why she left.
Do you know what ___ for a living? (your brother / do)|your brother does|does your brother do,your brother do,your brother doing|"Do" is the main verb here, so it stays: what your brother does.|Aquí "do" es el verbo principal, así que se queda: what your brother does.
Can you tell me where ___ these shoes? (you / buy, past)|you bought|did you buy,you buyed,you did bought|No did: where you bought them.|Sin did: where you bought them.
Do you know what ___? (this word / mean)|this word means|does this word mean,this word mean,this word meaning|No does: what this word means.|Sin does: what this word means.
I have no idea what ___ yesterday. (she / say)|she said|did she say,she sayed,she did said|No did: what she said.|Sin did: what she said.
Do you know how often ___? (the bus / come)|the bus comes|does the bus come,the bus come,the bus coming|No does: how often the bus comes.|Sin does: how often the bus comes.
I wonder how ___ so fast. (they / learn, past)|they learned/they learnt|did they learn,they learn,they did learned|No did: how they learned.|Sin did: how they learned.
`},
 {n:3, t:"Yes/no questions: if or whether", sub:"Do you know if it's open? · I wonder whether they'll remember", why:"A yes/no question has no question word, so you add if (or whether) and use normal order.", es:"Una pregunta de sí o no no tiene palabra interrogativa, así que agregas if (o whether) y usas orden normal.", q:`
Do you know ___ open on Sundays? (Is the museum open…?)|if the museum is/whether the museum is|is the museum,if is the museum,does the museum be|Yes/no question → if + normal order.|Pregunta de sí o no → if + orden normal.
Can you tell me ___ a bathroom here? (Is there…?)|if there is/whether there is/if there's/whether there's|is there,if is there,there is if|Yes/no question → if there is.|Pregunta de sí o no → if there is.
I'm not sure ___ coming. (Is he coming?)|if he is/whether he is/if he's/whether he's|is he,if is he,he if is|If + normal order: if he is coming.|If + orden normal: if he is coming.
Do you know ___ the meeting? (Did she go to…?)|if she went to/whether she went to|did she go to,if did she go to,if she go to|No did: if she went.|Sin did: if she went.
I wonder ___ remember me. (Will they remember me?)|if they will/whether they will/if they'll/whether they'll|will they,if will they,they will if|If + normal order: if they will remember me.|If + orden normal: if they will remember me.
Could you tell me ___ breakfast? (Does the room include…?)|if the room includes/whether the room includes|does the room include,if does the room include,if the room include|No does: if the room includes.|Sin does: if the room includes.
Do you know ___ any brothers? (Does Laura have…?)|if Laura has/whether Laura has|does Laura have,if does Laura have,if Laura have|No does: if Laura has.|Sin does: if Laura has.
Can you check ___ the door? (Did I lock…?)|if I locked/whether I locked|did I lock,if did I lock,if I locking|No did: if I locked the door.|Sin did: if I locked the door.
Do you know ___? (Has the class started?)|if the class has started/whether the class has started|has the class started,if has the class started,if the class have started|If + normal order: if the class has started.|If + orden normal: if the class has started.
Do you know ___ speak English? (Can she…?)|if she can/whether she can|can she,if can she,she can if|If + normal order: if she can speak.|If + orden normal: if she can speak.
Let me know ___ come to the party. (Can you…?)|if you can/whether you can|can you,if can you,you can if|If + normal order: if you can come.|If + orden normal: if you can come.
I'm not sure ___ right. (Am I right?)|if I am/whether I am/if I'm/whether I'm|am I,if am I,I am if|If + normal order: if I am right.|If + orden normal: if I am right.
I don't know ___ she likes coffee. (yes/no)|if/whether|does,what,is|Yes/no question → if or whether.|Pregunta de sí o no → if o whether.
`},
 {n:4, t:"Polite openers", sub:"I wonder… · Would you mind telling me… · I have no idea…", why:"Many openers work the same way: I wonder, I'd like to know, I can't remember, Would you mind telling me. After all of them: normal order.", es:"Muchas frases funcionan igual: I wonder, I'd like to know, I can't remember, Would you mind telling me. Después de todas: orden normal.", q:`
I wonder where ___. (Where is he?)|he is/he's|is he,he does be,does he is|I wonder + normal order. It's a statement, so it ends with a period.|I wonder + orden normal. Es una afirmación, así que termina con punto.
Would you mind telling me how old ___? (How old are you?)|you are/you're|are you,you be,do you are|Normal order: how old you are.|Orden normal: how old you are.
I'd like to know why ___ late. (Why was the train late?)|the train was|was the train,did the train be,the train did be|Normal order: why the train was late.|Orden normal: why the train was late.
I can't remember what ___. (What's her name?)|her name is|is her name,her name does,does her name is|Normal order: what her name is.|Orden normal: what her name is.
Do you have any idea how ___ there? (How do I get there?)|I get/I can get|do I get,I getting,did I get|No do: how I get there.|Sin do: how I get there.
I'm not sure what ___. (What does he want?)|he wants|does he want,he want,he does wants|No does: what he wants.|Sin does: what he wants.
Who knows when ___? (When will it end?)|it will end/it'll end|will it end,it wills end,does it will end|Normal order: when it will end.|Orden normal: when it will end.
Nobody told me where ___. (Where did they go?)|they went|did they go,they go,they did went|No did: where they went.|Sin did: where they went.
Could you explain how ___? (How does this machine work?)|this machine works|does this machine work,this machine work,this machine working|No does: how this machine works.|Sin does: how this machine works.
I'd love to know what ___ about me. (What did she say?)|she said|did she say,she say,she did said|No did: what she said.|Sin did: what she said.
Tell me what ___. (What do you need?)|you need|do you need,you needing,you does need|No do: what you need.|Sin do: what you need.
I have no idea where ___. (Where are my glasses?)|my glasses are|are my glasses,my glasses is,do my glasses are|Normal order: where my glasses are.|Orden normal: where my glasses are.
I wonder ___. (Is it going to rain?)|if it is going to rain/whether it is going to rain/if it's going to rain/whether it's going to rain|is it going to rain,if is it going to rain,it is going to rain if|Yes/no question → if + normal order.|Pregunta de sí o no → if + orden normal.
`},
 {n:5, t:"The who / what trap", sub:"Do you know who called? · what happened?", why:"When who or what is the subject of the question, the order is already normal. Nothing moves: Who called? → Do you know who called?", es:"Cuando who o what es el sujeto de la pregunta, el orden ya es normal. Nada se mueve: Who called? → Do you know who called?", q:`
Do you know who ___? (Who called?)|called|call,did called,calling|Who is the subject, so nothing changes: who called.|Who es el sujeto, así que nada cambia: who called.
Do you know who ___? (Who did you call?)|you called|did you call,you did call,you did called|Here who is the object, so did disappears: who you called.|Aquí who es el objeto, así que did desaparece: who you called.
Can you tell me what ___? (What happened?)|happened|happen,was happened,happening|What is the subject, so nothing changes: what happened.|What es el sujeto, así que nada cambia: what happened.
I wonder who ___ the cake. (Who made the cake?)|made|make,maked,did made|Who is the subject: who made the cake.|Who es el sujeto: who made the cake.
I don't know what ___ yesterday. (What did she buy?)|she bought|did she buy,she buyed,bought she|What is the object, so did disappears: what she bought.|What es el objeto, así que did desaparece: what she bought.
Do you know who ___ the party? (Who is organizing the party?)|is organizing/is organising|organizing,organize,does organize|Who is the subject: who is organizing (same order as the question).|Who es el sujeto: who is organizing (mismo orden que la pregunta).
Can you tell me who ___ to? (Who should I talk to?)|I should talk|should I talk,I should to talk,should talk I|Who is the object: who I should talk to.|Who es el objeto: who I should talk to.
Do you know what ___ in the box? (What is in the box?)|is|does,are being,be|What is the subject: what is in the box.|What es el sujeto: what is in the box.
Do you know whose bag ___? (Whose bag is this?)|this is|is this,this does,does this be|Normal order: whose bag this is.|Orden normal: whose bag this is.
I wonder what ___ to her. (What happened to her?)|happened|happen,was happen,happens did|What is the subject: what happened to her.|What es el sujeto: what happened to her.
Do you know who ___ the most? (Who earns the most?)|earns|earn,earning,is earn|Who is the subject: who earns the most.|Who es el sujeto: who earns the most.
Do you know who ___? (Who did they invite?)|they invited|did they invite,invited they,they did invited|Who is the object: who they invited.|Who es el objeto: who they invited.
Tell me which team ___. (Which team won?)|won|win,winned,did won|Which team is the subject: which team won.|Which team es el sujeto: which team won.
`},
 {n:6, t:"Real life mix", sub:"at a hotel, in an interview, in an email", why:"Indirect questions sound polite and professional. Mix everything: normal order, no do/does/did, if for yes/no.", es:"Las preguntas indirectas suenan educadas y profesionales. Mezcla todo: orden normal, sin do/does/did, if para sí o no.", q:`
(At a hotel) Could you tell me what time ___? (What time is breakfast served?)|breakfast is served|is breakfast served,breakfast does served,does breakfast is served|Normal order: what time breakfast is served.|Orden normal: what time breakfast is served.
(Job interview) Can I ask why ___ this position? (Why did you apply for…?)|you applied for|did you apply for,you did applied for,did you applied for|No did: why you applied for.|Sin did: why you applied for.
(Email) Could you let me know when ___ the report? (When will you send…?)|you will send/you'll send|will you send,you will sending,do you will send|Normal order: when you will send.|Orden normal: when you will send.
(On the street) Excuse me, do you know where ___? (Where is the nearest pharmacy?)|the nearest pharmacy is|is the nearest pharmacy,the nearest pharmacy does be,does the nearest pharmacy is|Normal order: where the nearest pharmacy is.|Orden normal: where the nearest pharmacy is.
(On the phone) Do you know ___ the shop is still open?|if/whether|is,does,what|Yes/no question → if or whether.|Pregunta de sí o no → if o whether.
(Job interview) Would you mind telling me how many people ___ the team? (How many people are on…?)|are on|is on,do are on,on are|"How many people" is the subject: how many people are on the team.|"How many people" es el sujeto: how many people are on the team.
(Restaurant) Could you tell me what ___ in this dish? (What is in this dish?)|is|does,are being,be|What is the subject: what is in this dish.|What es el sujeto: what is in this dish.
(Email) I was wondering if ___ help me with this. (Could you…?)|you could/~you can|could you,you can to,do you could|If + normal order: if you could help me.|If + orden normal: if you could help me.
(Airport) Do you know which gate ___ from? (Which gate does the flight leave from?)|the flight leaves|does the flight leave,the flight leave,did the flight leaves|No does: which gate the flight leaves from.|Sin does: which gate the flight leaves from.
(With a friend) I can't remember where ___ my phone. (Where did I leave…?)|I left|did I leave,I leaved,I did left|No did: where I left my phone.|Sin did: where I left my phone.
(At work) Do you happen to know who ___ charge of this? (Who is in charge?)|is in|in is,does in,are in|Who is the subject: who is in charge.|Who es el sujeto: who is in charge.
(At the doctor's) Can you tell me how long ___ taking this? (How long should I keep…?)|I should keep|should I keep,I should to keep,should keep I|Normal order: how long I should keep taking it.|Orden normal: how long I should keep taking it.
(In a shop) Do you know how much ___? (How much do these cost?)|these cost|do these cost,these costs,these does cost|No do: how much these cost.|Sin do: how much these cost.
`},
 {n:7, adv:true, t:"Advanced: reported questions & whether", sub:"She asked where I was going · I don't know what to say", why:"Indirect questions at B2–C1: reported questions, whether (or not), question word + to, and what… is why….", es:"Preguntas indirectas nivel B2–C1: preguntas reportadas, whether (or not), palabra interrogativa + to, y what… is why….", q:`
She asked me where ___. (Where are you going?)|I was going|was I going,I going,did I go|Reported question: normal order, and the tense moves back: where I was going.|Pregunta reportada: orden normal y el tiempo retrocede: where I was going.
He asked if ___ help him. (Can you help me?)|I could/~I can|could I,can I,I could to|Reported: if + normal order, can → could.|Reportada: if + orden normal, can → could.
They wanted to know when ___ ready. (When will the results be ready?)|the results would be/~the results will be|would the results be,the results will ready,did the results be|Reported: will → would, normal order.|Reportada: will → would, orden normal.
I don't know what ___. (What should I say?)|to say|to saying,saying,should say|Question word + to + verb: what to say.|Palabra interrogativa + to + verbo: what to say.
Can you show me how ___ this? (How do I use it?)|to use|to using,using,use to|Question word + to + verb: how to use it.|Palabra interrogativa + to + verbo: how to use it.
I can't decide ___ to go or not.|whether|if,what,that|Before to + verb, only whether (not if): whether to go.|Antes de to + verbo, solo whether (no if): whether to go.
___ he'll come or not doesn't matter.|Whether|If,What,That|At the start of a sentence, use whether (not if).|Al comienzo de la oración, usa whether (no if).
What I don't understand is why ___. (Why did she leave?)|she left|did she leave,she leaved,left she|What… is why + normal order: why she left.|What… is why + orden normal: why she left.
The question is whether ___ enough time. (Do we have…?)|we have|do we have,we has,have we|Whether + normal order: whether we have.|Whether + orden normal: whether we have.
I asked her how long ___ there. (How long have you lived there?)|she had lived/she'd lived/~she has lived|had she lived,has she lived,she have lived|Reported: have lived → had lived, normal order.|Reportada: have lived → had lived, orden normal.
Nobody knows how ___. (How did it happen?)|it happened|did it happen,it happen,happened it|No did: how it happened.|Sin did: how it happened.
He wondered whether or not ___ her the truth. (Should he tell…?)|he should tell|should he tell,he should to tell,should tell he|Whether or not + normal order: whether he should tell.|Whether or not + orden normal: whether he should tell.
The teacher asked us what ___ during the holidays. (What did you do?)|we had done/we'd done/~we did|had we done,did we do,we have did|Reported: did → had done, normal order.|Reportada: did → had done, orden normal.
`}
];
IQ_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"iq"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const IQ_TEST=`
Do you know where ___? (the bank / be)|the bank is|Normal order: where the bank is.
Can you tell me what time ___? (it / be)|it is/it's|Normal order: what time it is.
I don't know where ___. (he / live)|he lives|No does: where he lives.
Do you know when ___? (the train / leave)|the train leaves|No does: when the train leaves.
I can't remember what ___. (she / say, past)|she said|No did: what she said.
Do you know ___ open today? (Is the pharmacy open?)|if the pharmacy is/whether the pharmacy is|Yes/no → if + normal order.
Could you tell me where ___ park? (I / can)|I can|Normal order: where I can park.
Do you know who ___? (Who called?)|called|Who is the subject: nothing changes.
Do you know who ___? (Who did you see?)|you saw|Who is the object: no did.
I wonder ___ remember me. (Will they…?)|if they will/whether they will/if they'll/whether they'll|If + normal order.
Can you tell me how much ___? (How much does it cost?)|it costs|No does: how much it costs.
I'd like to know why ___ late. (Why were you late?)|you were|Normal order: why you were late.
Do you know what ___? (What happened?)|happened|What is the subject: nothing changes.
I have no idea where ___. (Where are my keys?)|my keys are|Normal order: where my keys are.
Do you know what ___ done? (he / have)|he has/he's|Normal order: what he has done.
Would you mind telling me how old ___? (How old are you?)|you are/you're|Normal order: how old you are.
Do you know ___ speak Spanish? (Can he…?)|if he can/whether he can|If + normal order.
I'm not sure what ___. (What does it mean?)|it means|No does: what it means.
Could you let me know when ___ arrive? (When will you…?)|you will/you'll|Normal order: when you will arrive.
I wonder what ___ doing now. (they / be)|they are/they're|Normal order: what they are doing.
Do you know where ___ my phone? (Where did I put…?)|I put|No did: where I put my phone.
Do you know which bus ___ to the airport? (Which bus goes…?)|goes|Which bus is the subject: which bus goes.
Can you check ___ the email? (Did she send…?)|if she sent/whether she sent|No did: if she sent.
Tell me what ___. (What do you want?)|you want|No do: what you want.
I wonder how long ___ here. (How long has she worked here?)|she has worked/she's worked|Normal order: how long she has worked.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"iqt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Talking about the future question bank (B1 to B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   6 core stages + the ⭐ Advanced one */
const FUT_STAGES=[
 {n:1, t:"will: decide now, offer, promise", sub:"I'll get it! · I'll help you · I won't tell anyone", why:"Use will ('ll) when you decide in the moment, offer help or make a promise.", es:"Usa will ('ll) cuando decides en el momento, ofreces ayuda o haces una promesa.", q:`
The phone's ringing! Don't worry, ___ it. (I / get)|I'll get/I will get|I will getting,I will to get,I'm get|You decide right now → will: I'll get it.|Lo decides en el momento → will: I'll get it.
It's cold in here. ___ the window. (I / close)|I'll close/I will close|I will closing,I will to close,I closing|A quick decision → will: I'll close it.|Una decisión rápida → will: I'll close it.
(At a restaurant) ___ the chicken, please. (I / have)|I'll have/I will have/~I'm going to have|I will having,I having,I'm have|Ordering food: I'll have… is the classic.|Para pedir comida: I'll have… es lo típico.
That bag looks heavy. ___ you. (I / help)|I'll help/I will help|I will helping,I helping,I'm help|An offer → will: I'll help you.|Una oferta de ayuda → will: I'll help you.
I promise ___ anyone. (I / not tell)|I won't tell/I will not tell|I won't to tell,I not will tell,I don't will tell|A promise → will not = won't.|Una promesa → will not = won't.
Are you thirsty? ___ you a glass of water. (I / get)|I'll get/I will get|I will getting,I'm get,I getting|An offer → will.|Una oferta → will.
Don't worry, ___ your secret. (I / keep)|I'll keep/I will keep|I will keeping,I keeping,I'm keep|A promise → will.|Una promesa → will.
You forgot your wallet? No problem, ___ for lunch. (I / pay)|I'll pay/I will pay|I will paying,I'm pay,I paying|You decide right now → will.|Lo decides en el momento → will.
___ me a favor? (you / do)|Will you do/~Can you do/~Could you do/~Would you do|Do you will do,Will you doing,Will you to do|A request → Will you…?|Un pedido → Will you…?
Hmm, the blue one or the red one? ___ the blue one. (I / take)|I'll take/I will take|I will taking,I taking,I'm take|Deciding in a shop → I'll take it.|Decidiendo en una tienda → I'll take it.
Thanks for the book! ___ it back next week. (I / give)|I'll give/I will give/~I'm going to give|I will giving,I giving,I'm give|A promise → will.|Una promesa → will.
It's late. I think ___ home now. (I / go)|I'll go/I will go/~I'm going to go|I will going,I'm go,I going|You decide right now → will.|Lo decides en el momento → will.
Don't worry about the dishes. ___ them later. (I / do)|I'll do/I will do|I will doing,I'm do,I doing|An offer → will.|Una oferta → will.
`},
 {n:2, t:"going to: plans you already made", sub:"I'm going to study Japanese · We're going to visit Paris", why:"Use be going to for plans and intentions: you decided before you speak.", es:"Usa be going to para planes e intenciones: ya lo decidiste antes de hablar.", q:`
I've decided: ___ Japanese next year. (I / study)|I'm going to study/I am going to study/~I'll study/~I will study|I going to study,I'm going study,I'm going to studying|A plan you already made → going to.|Un plan que ya hiciste → going to.
We bought the tickets! ___ Paris in July. (we / visit)|We're going to visit/We are going to visit/~We're visiting/~We are visiting|We going to visit,We're going visit,We're go to visit|A plan → be going to + verb.|Un plan → be going to + verbo.
She's saved a lot of money. ___ a car. (she / buy)|She's going to buy/She is going to buy|She going to buy,She's going buy,She's go to buy|Her plan → she's going to buy.|Su plan → she's going to buy.
What ___ this weekend? (you / do)|are you going to do/~are you doing|you are going to do,are you going do,do you going to do|Question: are you going to + verb.|Pregunta: are you going to + verbo.
___ my grandma on Sunday. It's her birthday. (I / visit)|I'm going to visit/I am going to visit/~I'm visiting/~I am visiting|I going to visit,I'm going visit,I'm go to visit|A plan → I'm going to visit.|Un plan → I'm going to visit.
They ___ married next spring. They've found a place. (get)|are going to get/~are getting|going to get,are going get,are go to get|Their plan → are going to get married.|Su plan → are going to get married.
___ the kitchen this year. We already chose the color. (we / paint)|We're going to paint/We are going to paint/~We're painting/~We are painting|We going to paint,We're going paint,We're going to painting|A plan → going to + verb (no -ing).|Un plan → going to + verbo (sin -ing).
___ coffee anymore. I've decided. (I / not drink)|I'm not going to drink/I am not going to drink/~I won't drink/~I will not drink|I not going to drink,I'm not going drink,I don't going to drink|Negative plan → I'm not going to.|Plan negativo → I'm not going to.
___ to the gym after work? (you / go)|Are you going to go/~Are you going|You going to go,Are you going go,Do you going to go|Question about plans → Are you going to…?|Pregunta sobre planes → Are you going to…?
He ___ his job. He told his boss yesterday. (quit)|is going to quit/~is quitting|going to quit,is going quit,is go to quit|His plan → he's going to quit.|Su plan → he's going to quit.
My sister ___ a cake for the party. She bought everything. (make)|is going to make/~is making|going to make,is going make,is go to make|A plan → is going to make.|Un plan → is going to make.
When ___ him the news? (you / tell)|are you going to tell/~will you tell|you are going to tell,are you going tell,do you going to tell|Question about a plan → are you going to…?|Pregunta sobre un plan → are you going to…?
`},
 {n:3, t:"Predictions: going to or will", sub:"Look at those clouds, it's going to rain · I think you'll love it", why:"You can SEE it coming → going to. You THINK or believe it → will (I think, I'm sure, maybe, probably).", es:"Lo VES venir → going to. Lo CREES u opinas → will (I think, I'm sure, maybe, probably).", q:`
Look at those black clouds! ___ rain. (it)|It's going to/It is going to/~It'll/~It will|It will to,It going to,It's going|You can see it → going to.|Lo puedes ver → going to.
Careful! That glass ___ fall! (be going to)|is going to|going to,is going,are going to|You can see it → is going to.|Lo puedes ver → is going to.
I think Chile ___ the match. (win)|will win/~is going to win|will winning,will to win,is win|I think… → will.|I think… → will.
She's yawning a lot. She ___ asleep soon. (fall)|is going to fall/~will fall|going to fall,is going fall,will falling|You can see it → going to.|Lo puedes ver → going to.
Don't worry, I'm sure you ___ the exam. (pass)|will pass/~are going to pass|will passing,are going pass,will to pass|I'm sure… → will.|I'm sure… → will.
Watch out! You ___! (fall)|are going to fall/~will fall|going to fall,are going fall,will falling|You can see it → going to.|Lo puedes ver → going to.
I don't think ___ today. (it / rain)|it will rain/it'll rain/~it's going to rain/~it is going to rain|it will raining,it going to rain,it's going rain|I don't think… → will.|I don't think… → will.
In 2050, people ___ on Mars. (live)|will live/~will be living/~are going to live|will living,will to live,are live|A guess about the far future → will.|Una suposición sobre el futuro lejano → will.
The traffic is terrible. We ___ late! (be)|are going to be/~will be|going to be,are going be,will being|You can see it → going to.|Lo puedes ver → going to.
Maybe she ___ us later. (call)|will call/~is going to call|will calling,will to call,is call|Maybe… → will.|Maybe… → will.
Look, the baby's face is red. He ___ cry. (be going to)|is going to|going to,is going,are going to|You can see it → going to.|Lo puedes ver → going to.
Try this cake. I'm sure you ___ it. (love)|will love/~are going to love|will loving,will to love,are love|I'm sure… → will.|I'm sure… → will.
`},
 {n:4, t:"Present continuous: arrangements", sub:"I'm meeting Ana tomorrow · What are you doing tonight?", why:"For things already arranged with other people, with a time or place, English often uses the present continuous: I'm meeting Ana at 6.", es:"Para cosas ya acordadas con otras personas, con hora o lugar, el inglés suele usar el presente continuo: I'm meeting Ana at 6.", q:`
___ Ana for lunch tomorrow. We booked a table. (I / meet)|I'm meeting/I am meeting/~I'm going to meet/~I am going to meet|I meeting,I'm meet,I am meet|An arrangement → I'm meeting.|Algo acordado → I'm meeting.
What ___ tonight? (you / do)|are you doing/~are you going to do|you are doing,do you doing,are you do|Asking about plans → What are you doing tonight?|Para preguntar por planes → What are you doing tonight?
___ to Lima on Friday. I have my ticket. (we / fly)|We're flying/We are flying/~We're going to fly/~We are going to fly|We flying,We're fly,We are fly|Arranged, with a ticket → we're flying.|Acordado, con pasaje → we're flying.
My parents ___ dinner with us on Sunday. (have)|are having/~are going to have|having,are have,is having|An arrangement → are having.|Algo acordado → are having.
___ the dentist at 4 tomorrow. (I / see)|I'm seeing/I am seeing/~I'm going to see/~I am going to see|I seeing,I'm see,I am see|An appointment → I'm seeing.|Una hora agendada → I'm seeing.
She ___ tonight. She has a party. (not work)|isn't working/is not working/~isn't going to work/~is not going to work|not working,doesn't working,isn't work|Negative arrangement → isn't working.|Negativo → isn't working.
___ anything this weekend? (you / do)|Are you doing/~Are you going to do|You doing,Do you doing,Are you do|Question → Are you doing…?|Pregunta → Are you doing…?
Tom ___ to the party with us on Saturday. (come)|is coming/~is going to come|coming,is come,are coming|An arrangement → is coming.|Algo acordado → is coming.
When ___ for Spain? (you / leave)|are you leaving/~are you going to leave|you are leaving,do you leaving,are you leave|Question about an arrangement → When are you leaving?|Pregunta sobre algo acordado → When are you leaving?
We ___ married in June! (get)|are getting/~are going to get|getting,are get,is getting|An arrangement → we're getting married.|Algo acordado → we're getting married.
___ a party next Saturday. Can you come? (we / have)|We're having/We are having/~We're going to have/~We are going to have|We having,We are have,We're have|An arrangement → we're having a party.|Algo acordado → we're having a party.
I can't go out tomorrow. ___ my cousin at the airport. (I / pick up)|I'm picking up/I am picking up/~I'm going to pick up/~I am going to pick up|I picking up,I'm pick up,I am pick up|An arrangement → I'm picking up.|Algo acordado → I'm picking up.
`},
 {n:5, t:"Present simple: timetables", sub:"The train leaves at 7 · What time does the movie start?", why:"For timetables and schedules (trains, flights, classes, shows), use the present simple, even for the future.", es:"Para horarios (trenes, vuelos, clases, funciones), usa el presente simple, aunque sea futuro.", q:`
The train ___ at 7:15 tomorrow. (leave)|leaves/~will leave/~is leaving|leave,is leave,leaving|A timetable → present simple: leaves.|Un horario → presente simple: leaves.
The movie ___ at 8, so let's meet at 7:30. (start)|starts/~will start/~is starting|start,is start,starting|A schedule → starts.|Un horario → starts.
What time ___ tomorrow? (the shop / open)|does the shop open/~will the shop open/~is the shop opening|the shop opens,do the shop open,does the shop opens|Timetable question → What time does it open?|Pregunta de horario → What time does it open?
My flight ___ in Santiago at 6 a.m. (land)|lands/~will land/~is landing|land,is land,landing|A flight time → lands.|Hora de un vuelo → lands.
Classes ___ next Monday. (begin)|begin/~will begin/~are beginning|begins,are begin,beginning|A school calendar → begin.|Un calendario escolar → begin.
When ___? (the next train / leave)|does the next train leave/~is the next train leaving/~will the next train leave|the next train leaves,do the next train leave,does the next train leaves|Timetable question → does… leave?|Pregunta de horario → does… leave?
Hurry up! The film ___ in five minutes. (start)|starts/~is starting/~will start|start,is start,starting|A schedule → starts.|Un horario → starts.
The museum ___ at 6 p.m. today. (close)|closes/~will close/~is closing|close,is close,closing|Opening hours → closes.|Horario de atención → closes.
The meeting ___ at 3 p.m. tomorrow. It's in the calendar. (be)|is/~will be|are,be,being|In the calendar → is.|En el calendario → is.
Our holiday ___ on July 2nd. (start)|starts/~will start/~is starting|start,is start,starting|A fixed date → starts.|Una fecha fija → starts.
What time ___ tomorrow? (your plane / arrive)|does your plane arrive/~will your plane arrive/~is your plane arriving|your plane arrives,do your plane arrive,does your plane arrives|Timetable question → does… arrive?|Pregunta de horario → does… arrive?
The concert ___ until midnight. (not finish)|doesn't finish/does not finish/~won't finish/~will not finish/~isn't finishing/~is not finishing|don't finish,not finishes,doesn't finishes|Schedule, negative → doesn't finish.|Horario, negativo → doesn't finish.
`},
 {n:6, t:"Real life mix", sub:"at a restaurant, at work, with friends", why:"Choose by the situation: decision now/offer/promise → will · plan → going to · arrangement → present continuous · timetable → present simple · you can see it → going to.", es:"Elige según la situación: decisión ahora/oferta/promesa → will · plan → going to · algo acordado → presente continuo · horario → presente simple · lo ves venir → going to.", q:`
(Waiter: What would you like?) ___ the soup, please. (I / have)|I'll have/I will have/~I'm going to have|I having,I will having,I'm have|Ordering → I'll have.|Para pedir → I'll have.
(Why did you buy paint?) ___ my room. (I / paint)|I'm going to paint/I am going to paint/~I'm painting/~I am painting|I going to paint,I'm going paint,I will painting|A plan → I'm going to paint.|Un plan → I'm going to paint.
(Are you free on Friday?) Sorry, ___ my cousin. (I / see)|I'm seeing/I am seeing/~I'm going to see/~I am going to see|I seeing,I'm see,I will seeing|An arrangement → I'm seeing.|Algo acordado → I'm seeing.
Hurry! The bus ___ in five minutes. (leave)|leaves/~is leaving/~will leave|leave,is leave,leaving|A timetable → leaves.|Un horario → leaves.
Look at the score! We ___! (win)|are going to win/~will win|going to win,are going win,will winning|You can see it → going to.|Lo puedes ver → going to.
___ late again, I promise. (I / not be)|I won't be/I will not be|I don't will be,I won't to be,I not will be|A promise → won't.|Una promesa → won't.
Those boxes look heavy. ___ you. (I / help)|I'll help/I will help|I will helping,I helping,I'm help|An offer → I'll help.|Una oferta → I'll help.
Do you think she ___ the job? (get)|will get/~is going to get|will getting,will to get,is get|Do you think…? → will.|Do you think…? → will.
(Work email) ___ you the report tomorrow. (I / send)|I'll send/I will send/~I'm going to send/~I am going to send/~I'm sending/~I am sending|I sending,I will sending,I'm send|A promise in an email → I'll send.|Una promesa en un correo → I'll send.
Where do you think ___ in five years? (you / be)|you will be/you'll be/~you are going to be/~you're going to be|will you be,you be,you will being|Opinion → will, and normal order after "do you think".|Opinión → will, y orden normal después de "do you think".
Next year ___ a master's degree. It's all planned. (I / start)|I'm going to start/I am going to start/~I'm starting/~I am starting|I going to start,I'm going start,I will starting|A plan → I'm going to start.|Un plan → I'm going to start.
___ a barbecue on Saturday. Want to come? (we / have)|We're having/We are having/~We're going to have/~We are going to have|We having,We're have,We will having|An arrangement → we're having.|Algo acordado → we're having.
What time ___? (the game / start)|does the game start/~is the game starting/~will the game start|the game starts,do the game start,does the game starts|A schedule → does… start?|Un horario → does… start?
`},
 {n:7, adv:true, t:"Advanced: future continuous, future perfect & more", sub:"This time tomorrow I'll be flying · By June I'll have finished", why:"Future at B2–C1: will be + -ing (in progress at a future time), will have + past participle (done before a future time), be about to, be due to, be bound to, and the present after when / as soon as.", es:"El futuro nivel B2–C1: will be + -ing (en progreso en un momento futuro), will have + participio (terminado antes de un momento futuro), be about to, be due to, be bound to, y el presente después de when / as soon as.", q:`
This time tomorrow, ___ on a beach. (I / lie)|I'll be lying/I will be lying|I'll lying,I will be lie,I'm lie|In progress at a future time → will be + -ing.|En progreso en un momento futuro → will be + -ing.
Don't call at 8. ___ dinner then. (we / have)|We'll be having/We will be having/~We're having/~We are having|We'll having,We will be have,We having|In progress at 8 → will be having.|En progreso a las 8 → will be having.
By the time you arrive, ___ the cake. (we / finish)|we'll have finished/we will have finished|we'll finished,we will have finish,we have will finished|Done before a future moment → will have + past participle.|Terminado antes de un momento futuro → will have + participio.
By next June, ___ English for two years. (she / study)|she'll have been studying/she will have been studying/~she'll have studied/~she will have studied|she'll been studying,she will have be studying,she will has been studying|How long, up to a future moment → will have been + -ing.|Cuánto tiempo, hasta un momento futuro → will have been + -ing.
Quick, get in! The train ___ leave. (be about to)|is about to|about to,is about,are about to|Very soon → be about to.|Muy pronto → be about to.
___ through Santiago tomorrow? I need a ride. (you / pass)|Will you be passing/~Are you passing/~Are you going to pass|Will you passing,Will you be pass,Do you will pass|A polite question about plans → Will you be + -ing?|Una pregunta educada sobre planes → Will you be + -ing?
The report ___ on Friday. (be due)|is due/~will be due|are due,due,is due for|Scheduled → be due.|Programado → be due.
She's so talented. She ___ succeed. (be bound to)|is bound to/~will|bound to,is bound,are bound to|Almost certain → be bound to.|Casi seguro → be bound to.
Don't worry, ___ it by tomorrow. (I / finish)|I'll have finished/I will have finished/~I'll finish/~I will finish|I'll finished,I will have finish,I have will finished|Done before tomorrow → will have finished.|Terminado antes de mañana → will have finished.
I'll call you when I ___ home. (get)|get|will get,gets,getting|After when (future): present simple, not will.|Después de when (futuro): presente simple, no will.
As soon as she ___, we'll start. (arrive)|arrives|will arrive,arrive,arriving|After as soon as: present simple.|Después de as soon as: presente simple.
We ___ leave when it started to rain. (be about to, past)|were about to|was about to,are about to,were about|Past of be about to → were about to.|Pasado de be about to → were about to.
`}
];
FUT_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"fut"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const FUT_TEST=`
The phone's ringing! ___ it. (I / get)|I'll get/I will get|You decide right now → will.
I've already decided: ___ a new phone. (I / buy)|I'm going to buy/I am going to buy/~I'll buy/~I will buy|A plan → going to.
Look at those clouds! It ___ rain. (be going to)|is going to|You can see it → going to.
I think you ___ this movie. (like)|will like/'ll like/~are going to like|I think… → will.
___ Pedro at 6 tomorrow. (I / meet)|I'm meeting/I am meeting/~I'm going to meet/~I am going to meet|An arrangement → present continuous.
The train ___ at 9:30. (leave)|leaves/~will leave/~is leaving|A timetable → present simple.
I promise ___ late. (I / not be)|I won't be/I will not be|A promise → won't.
What ___ this weekend? (you / do)|are you doing/are you going to do|Plans → are you doing / going to do.
That box looks heavy. ___ you. (I / help)|I'll help/I will help|An offer → will.
What time ___? (the class / start)|does the class start/~will the class start/~is the class starting|A schedule → does… start?
Careful! You ___! (fall)|are going to fall/'re going to fall/~will fall|You can see it → going to.
We ___ a party on Saturday. Can you come? (have)|are having/'re having/~are going to have|An arrangement → we're having.
Maybe ___ later. (it / snow)|it will snow/it'll snow/~it's going to snow/~it is going to snow|Maybe… → will.
(At a café) ___ a coffee, please. (I / have)|I'll have/I will have/~I'm going to have|Ordering → I'll have.
She ___ a doctor. She starts university in March. (be going to / be)|is going to be/'s going to be|A plan → going to.
I'm sure ___ the interview. (you / pass)|you will pass/you'll pass/~you're going to pass/~you are going to pass|I'm sure… → will.
The shop ___ at 10 tomorrow. (open)|opens/~will open/~is opening|Opening hours → present simple.
When ___ for Brazil? (you / leave)|are you leaving/~are you going to leave|An arrangement → are you leaving?
Don't worry, ___ anyone. (I / not tell)|I won't tell/I will not tell|A promise → won't.
They ___ married next year. They've booked the place. (get)|are getting/'re getting/are going to get/'re going to get|An arrangement or plan.
I'll text you when I ___. (arrive)|arrive|After when: present simple.
___ the dishes later, don't worry. (I / do)|I'll do/I will do|An offer → will.
Do you think it ___ expensive? (be)|will be/'ll be/~is going to be|Do you think…? → will.
My flight ___ at 11 p.m. (land)|lands/~will land/~is landing|A flight time → present simple.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"futt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Past continuous vs present perfect continuous question bank (B1, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   6 core stages + the ⭐ Advanced one (from Noa's Ideas to build, Dec 4 2026) */
const PCC_STAGES=[
 {n:1, t:"Past continuous: was / were + -ing", sub:"At 8 last night I was cooking · They were playing", why:"Use was / were + -ing for an action in progress at a moment in the past.", es:"Usa was / were + -ing para una acción en progreso en un momento del pasado.", q:`
At 8 last night, ___ dinner. (I / cook)|I was cooking/~I cooked|I were cooking,I cooking,I have been cooking|In progress at a past moment → was + -ing.|En progreso en un momento del pasado → was + -ing.
At 10 a.m. yesterday, the kids ___ in the garden. (play)|were playing|was playing,were play,are playing|They → were + -ing.|They → were + -ing.
What ___ at 9 last night? I called you twice. (you / do)|were you doing|was you doing,you were doing,were you do|Question: were + you + -ing.|Pregunta: were + you + -ing.
She ___ a red dress at the party last night. (wear)|was wearing/~wore|were wearing,was wear,is wearing|Describing a past scene → was wearing.|Para describir una escena pasada → was wearing.
___ when I left the house this morning. (it / rain)|It was raining|It were raining,It raining,Was raining|Weather in progress in the past → it was raining. Don't forget "it".|Clima en progreso en el pasado → it was raining. No olvides "it".
We ___ to music, so we didn't hear the doorbell. (listen)|were listening|was listening,were listen,are listening|We → were + -ing.|We → were + -ing.
Sorry, I ___ attention. Can you repeat that? (not pay)|wasn't paying/was not paying/~haven't been paying/~have not been paying|weren't paying,didn't paying,wasn't pay|Negative → wasn't + -ing.|Negativo → wasn't + -ing.
This time last year, ___ in Spain. (we / live)|we were living/~we lived|we was living,we living,we are living|A past period → were living.|Un período del pasado → were living.
Why ___ ? You looked so happy. (you / laugh)|were you laughing|was you laughing,you were laughing,did you laughing|Question → were you + -ing?|Pregunta → were you + -ing?
The sun ___ and the birds were singing. It was a perfect morning. (shine)|was shining|were shining,was shine,shining|Setting the scene in a story → was shining.|Para describir la escena de una historia → was shining.
He ___ during the whole movie yesterday. (sleep)|was sleeping/~slept|were sleeping,was sleep,is sleeping|In progress the whole time → was sleeping.|En progreso todo el rato → was sleeping.
My phone ___ all night. I couldn't sleep! (buzz)|was buzzing/~buzzed/~kept buzzing|were buzzing,was buzz,is buzzing|Again and again in the past → was buzzing.|Una y otra vez en el pasado → was buzzing.
`},
 {n:2, t:"Interrupted: when and while", sub:"I was cooking when the phone rang · While I was walking, I saw Ana", why:"The long action in progress → was / were + -ing. The short action that interrupts it → past simple. while + the long action, when + the short one.", es:"La acción larga en progreso → was / were + -ing. La acción corta que la interrumpe → pasado simple. while + la acción larga, when + la corta.", q:`
I ___ a shower when the phone rang. (take)|was taking|were taking,am taking,was take|The long action → was taking. The short one → rang.|La acción larga → was taking. La corta → rang.
While I was walking home, I ___ an old friend. (see)|saw|seen,see,have seen|The short action that interrupts → past simple: saw.|La acción corta que interrumpe → pasado simple: saw.
She ___ dinner when the lights went out. (cook)|was cooking|were cooking,cooking,is cooking|In progress, then interrupted → was cooking.|En progreso y luego interrumpida → was cooking.
When you called, ___ . Sorry! (I / drive)|I was driving|I were driving,I driving,I am driving|In progress when you called → I was driving.|En progreso cuando llamaste → I was driving.
We were watching a movie when someone ___ on the door. (knock)|knocked|has knocked,knock,knocking|The short action → past simple: knocked.|La acción corta → pasado simple: knocked.
I cut my finger while I ___ vegetables. (chop)|was chopping/~chopped|were chopping,am chopping,was chop|while + the long action → was chopping.|while + la acción larga → was chopping.
What ___ when the accident happened? (you / do)|were you doing|was you doing,you were doing,were you do|Question about the long action → were you doing?|Pregunta por la acción larga → were you doing?
He fell asleep while he ___ TV. (watch)|was watching/~watched|were watching,watching,is watching|while + the long action → was watching.|while + la acción larga → was watching.
When I arrived at the party, everyone ___. (dance)|was dancing|is dancing,dancing,was dance|In progress when I arrived → was dancing. (everyone = singular)|En progreso cuando llegué → was dancing. (everyone = singular)
It ___ when we left the restaurant. (snow)|was snowing|were snowing,snowing,is snowing|In progress at that moment → was snowing.|En progreso en ese momento → was snowing.
While they ___ in the park, it started to rain. (walk)|were walking/~walked|was walking,walking,are walking|while + the long action → were walking.|while + la acción larga → were walking.
I ___ my keys while I was running for the bus. (lose)|lost|was lose,lose,losed|The short action → past simple: lost.|La acción corta → pasado simple: lost.
`},
 {n:3, t:"Present perfect continuous: how long", sub:"I've been waiting for an hour · How long have you been living here?", why:"Use have / has been + -ing for an action that started in the past and is still going now. Often with for, since, all day, how long.", es:"Usa have / has been + -ing para una acción que empezó en el pasado y sigue hasta ahora. Muchas veces con for, since, all day, how long.", q:`
___ for you for 30 minutes! Where are you? (I / wait)|I've been waiting/I have been waiting|I'm waiting,I was waiting,I've been wait|Started 30 minutes ago and still waiting → I've been waiting.|Empezó hace 30 minutos y sigo esperando → I've been waiting.
She ___ English since 2022. (study)|has been studying/~has studied|have been studying,is studying,was studying|Since 2022 and still → has been studying (not "is studying since").|Desde 2022 y sigue → has been studying (no "is studying since").
How long ___ here? You know everyone! (you / work)|have you been working/~have you worked|are you working,you have been working,have you been work|How long, up to now → have you been working?|Cuánto tiempo, hasta ahora → have you been working?
It ___ all day. I hope it stops soon. (rain)|has been raining|have been raining,was raining,has been rain|All day, up to now → has been raining.|Todo el día, hasta ahora → has been raining.
We ___ in this apartment for five years, and we love it. (live)|have been living/~have lived|are living,were living,has been living|For five years, still → have been living (not "are living for").|Hace cinco años, todavía → have been living (no "are living for").
___ to call you all morning! Is your phone off? (I / try)|I've been trying/I have been trying/~I was trying|I'm trying,I try,I've been try|All morning, up to now → I've been trying.|Toda la mañana, hasta ahora → I've been trying.
He ___ for this company since he finished university. (work)|has been working/~has worked|is working,was working,have been working|Since…, still → has been working.|Desde…, todavía → has been working.
How long ___ to play the guitar? (she / learn)|has she been learning|is she learning,does she learn,have she been learning|How long, up to now → has she been learning?|Cuánto tiempo, hasta ahora → has she been learning?
I ___ well lately. (not sleep)|haven't been sleeping/have not been sleeping/~haven't slept/~have not slept/~am not sleeping|wasn't sleeping,don't been sleeping,haven't been sleep|Lately → haven't been sleeping.|Últimamente → haven't been sleeping.
The kids ___ video games since lunch. (play)|have been playing|are playing,were playing,has been playing|Since lunch, still → have been playing.|Desde el almuerzo, todavía → have been playing.
My neighbor ___ his house for months. The noise is terrible! (renovate)|has been renovating|is renovating,was renovating,have been renovating|For months, still → has been renovating.|Hace meses, todavía → has been renovating.
I ___ about your idea since yesterday. (think)|have been thinking|am thinking,was thinking,has been thinking|Since yesterday, still → have been thinking.|Desde ayer, todavía → have been thinking.
`},
 {n:4, t:"You can see the result: Have you been running?", sub:"You're wet! Have you been swimming? · Her eyes are red, she's been crying", why:"Use have / has been + -ing for an activity that just stopped (or almost) and you can see the result now.", es:"Usa have / has been + -ing para una actividad que recién terminó (o casi) y cuyo resultado se ve ahora.", q:`
You're all wet! ___ ? (you / swim)|Have you been swimming/~Were you swimming|Are you swimming,Have you been swim,Has you been swimming|Result you can see now → Have you been swimming?|Un resultado que se ve ahora → Have you been swimming?
Her eyes are red. She ___. (cry)|has been crying|have been crying,has been cry,has crying|Result you can see now → she's been crying.|Un resultado que se ve ahora → she's been crying.
Sorry I'm so sweaty. ___ . (I / run)|I've been running/I have been running/~I was running|I'm run,I running,I've been run|The result is the sweat → I've been running.|El resultado es el sudor → I've been running.
The kitchen smells amazing! What ___ ? (you / cook)|have you been cooking/~are you cooking|has you been cooking,you have been cooking,have you been cook|You can smell the result → have you been cooking?|Se siente el resultado → have you been cooking?
Your hands are dirty. ___ in the garden? (you / work)|Have you been working/~Were you working|Has you been working,Are you work,Have you been work|Result you can see → Have you been working?|Un resultado que se ve → Have you been working?
I'm exhausted. ___ all day. (I / clean)|I've been cleaning/I have been cleaning|I'm cleaning,I been cleaning,I've been clean|I'm tired now because of it → I've been cleaning.|Estoy cansado ahora por eso → I've been cleaning.
Why is the street wet? ___ ? (it / rain)|Has it been raining/~Was it raining/~Did it rain/~Is it raining|Have it been raining,Has it raining,Has it been rain|Result you can see → Has it been raining?|Un resultado que se ve → Has it been raining?
You look tired. ___ late? (you / work)|Have you been working/~Were you working|Has you been working,Have you been work,Are you been working|Result you can see → Have you been working late?|Un resultado que se ve → Have you been working late?
Look at the mess! The kids ___ with paint. (play)|have been playing/~were playing|has been playing,have been play,are play|Result you can see → have been playing.|Un resultado que se ve → have been playing.
My legs hurt. ___ all morning. (I / walk)|I've been walking/I have been walking/~I was walking|I'm walk,I been walking,I've been walk|The result is the pain → I've been walking.|El resultado es el dolor → I've been walking.
Your voice sounds strange. ___ ? (you / shout)|Have you been shouting|Has you been shouting,Are you shout,Have you been shout|Result you can hear → Have you been shouting?|Un resultado que se escucha → Have you been shouting?
He's covered in flour. He ___ bread. (make)|has been making/~was making|have been making,has been make,has making|Result you can see → he's been making bread.|Un resultado que se ve → he's been making bread.
`},
 {n:5, t:"Then or up to now?", sub:"I was working at 6 · I've been working since 9", why:"A finished moment in the past (at 6 yesterday, when you called) → was / were + -ing. From the past up to now (for, since, all day, lately) → have / has been + -ing.", es:"Un momento terminado del pasado (at 6 yesterday, when you called) → was / were + -ing. Desde el pasado hasta ahora (for, since, all day, lately) → have / has been + -ing.", q:`
At 6 p.m. yesterday, ___ . (I / work)|I was working|I've been working,I have been working,I'm working|A finished moment in the past → I was working.|Un momento terminado del pasado → I was working.
___ here since 9 a.m. and I'm hungry. (I / work)|I've been working/I have been working/~I've worked/~I have worked|I was working,I'm working,I work|Since 9, up to now → I've been working.|Desde las 9, hasta ahora → I've been working.
When you called, ___ a shower. (I / have)|I was having|I've been having,I have been having,I'm having|At that moment in the past → I was having.|En ese momento del pasado → I was having.
___ for two hours and I'm still not finished! (I / write)|I've been writing/I have been writing|I was writing,I'm writing,I write|Two hours up to now → I've been writing.|Dos horas hasta ahora → I've been writing.
She ___ in London when she met her partner. (live)|was living/~lived|has been living,have been living,is living|At that time in the past → was living.|En ese tiempo del pasado → was living.
She ___ in London for ten years. She loves it there. (live)|has been living/~has lived|was living,is living,lives|Ten years, and still there → has been living.|Diez años, y sigue ahí → has been living.
What ___ when I saw you yesterday? (you / do)|were you doing|have you been doing,are you doing,was you doing|Yesterday, at that moment → were you doing?|Ayer, en ese momento → were you doing?
What ___ lately? I haven't seen you for ages! (you / do)|have you been doing/~have you done|were you doing,are you doing,did you doing|Lately, up to now → have you been doing?|Últimamente, hasta ahora → have you been doing?
It ___ when I woke up this morning. (snow)|was snowing|has been snowing,is snowing,have been snowing|At that moment → was snowing.|En ese momento → was snowing.
It ___ since I woke up. Will it ever stop? (snow)|has been snowing|was snowing,is snowing,snows|Since…, still → has been snowing.|Desde…, todavía → has been snowing.
We ___ TV when the power went off. (watch)|were watching|have been watching,are watching,was watching|In progress at that moment → were watching.|En progreso en ese momento → were watching.
We ___ this series for weeks. Don't tell me the ending! (watch)|have been watching|were watching,are watching,has been watching|For weeks, and still watching → have been watching.|Hace semanas, y seguimos → have been watching.
Sorry, ___ . What did you say? (I / not listen)|I wasn't listening/I was not listening/~I haven't been listening/~I have not been listening|I didn't listening,I'm not listen,I wasn't listen|At the moment you spoke → I wasn't listening.|En el momento en que hablaste → I wasn't listening.
`},
 {n:6, t:"Real life mix", sub:"at work, with friends, at the doctor's", why:"In progress at a past moment → was / were + -ing. From the past up to now, or a result you can see → have / has been + -ing.", es:"En progreso en un momento pasado → was / were + -ing. Desde el pasado hasta ahora, o un resultado que se ve → have / has been + -ing.", q:`
(Job interview) ___ as a nurse for six years. (I / work)|I've been working/I have been working/~I've worked/~I have worked|I'm working,I was working,I work|Six years up to now → I've been working.|Seis años hasta ahora → I've been working.
(Doctor) How long ___ these headaches? (you / have)|have you been having/~have you had|are you having,were you having,do you have|How long, up to now → have you been having?|Cuánto tiempo, hasta ahora → have you been having?
(Text message) Sorry I missed your call. ___ . (I / drive)|I was driving/~I've been driving/~I have been driving|I were driving,I driving,I've been drive|In progress when you called → I was driving.|En progreso cuando llamaste → I was driving.
(Work) ___ on this report all week. It's almost done. (we / work)|We've been working/We have been working|We're working,We working,We've been work|All week, up to now → we've been working.|Toda la semana, hasta ahora → we've been working.
(At a party) How long ___ in Chile? (you / live)|have you been living/~have you lived|are you living,were you living,do you live|How long, up to now → have you been living? (not "are you living")|Cuánto tiempo, hasta ahora → have you been living? (no "are you living")
(Police) What ___ at 11 p.m. on Friday? (you / do)|were you doing|have you been doing,are you doing,did you doing|A moment in the past → were you doing?|Un momento del pasado → were you doing?
(Neighbor) Your dog ___ all morning. Is everything OK? (bark)|has been barking/~was barking|is barking,have been barking,barks|All morning, up to now → has been barking.|Toda la mañana, hasta ahora → has been barking.
(Teacher) Your English is so much better! ___ ? (you / practice)|Have you been practicing/Have you been practising|Has you been practicing,Are you practice,Have you been practice|You can hear the result → Have you been practicing?|Se nota el resultado → Have you been practicing?
(Story) It was a beautiful night. The stars ___ and we were sitting by the fire. (shine)|were shining|have been shining,was shining,are shining|Setting a past scene → were shining.|Para describir una escena pasada → were shining.
(Email) ___ to reach you all week. Please call me back. (I / try)|I've been trying/I have been trying/~I was trying|I'm trying,I try,I've been try|All week, up to now → I've been trying.|Toda la semana, hasta ahora → I've been trying.
(Gym) No wonder you're tired! ___ for three hours! (you / exercise)|You've been exercising/You have been exercising|You're exercising,You exercising,You've been exercise|Three hours up to now → you've been exercising.|Tres horas hasta ahora → you've been exercising.
(Friend) I ___ much lately. Work is crazy. (not sleep)|haven't been sleeping/have not been sleeping/~haven't slept/~have not slept|wasn't sleeping,don't sleeping,haven't been sleep|Lately → haven't been sleeping.|Últimamente → haven't been sleeping.
(Friend) Guess what? We ___ about you! (just talk)|were just talking/~have just been talking|was just talking,are just talk,just talking|In progress a moment ago → were just talking.|En progreso hace un momento → were just talking.
`},
 {n:7, adv:true, t:"Advanced: past perfect continuous, know vs knowing & more", sub:"I'd been waiting for an hour when… · How long have you known her?", why:"B2: had been + -ing (in progress up to a past moment), verbs like know, have (own), believe don't use -ing, and have done (how many) vs have been doing (how long).", es:"B2: had been + -ing (en progreso hasta un momento del pasado), verbos como know, have (tener), believe no usan -ing, y have done (cuántos) vs have been doing (cuánto tiempo).", q:`
I ___ for an hour when the bus finally came. (wait)|had been waiting|have been waiting,has been waiting,had been wait|Up to a moment in the past → had been waiting.|Hasta un momento del pasado → had been waiting.
She was tired because she ___ all night. (study)|had been studying/~had studied/~was studying|has been studying,have been studying,had been study|Before a past moment, with a past result → had been studying.|Antes de un momento pasado, con un resultado pasado → had been studying.
How long ___ each other? (you / know)|have you known|have you been knowing,are you knowing,do you know|know doesn't take -ing → have you known.|know no lleva -ing → have you known.
I ___ this car since 2019. (have)|have had/'ve had|have been having,am having,had been have|have (= own) doesn't take -ing → have had.|have (= tener) no lleva -ing → have had.
___ three books this month. (I / read)|I've read/I have read/~I read|I've been reading,I'm reading,I've been read|How many (a number) → have read, not have been reading.|Cuántos (un número) → have read, no have been reading.
___ this book all week, but I haven't finished it. (I / read)|I've been reading/I have been reading|I've read,I'm reading,I've been read|Not finished, how long → have been reading.|No terminado, cuánto tiempo → have been reading.
She ___ ten emails this morning. (write)|has written/~wrote|has been writing,have written,has wrote|How many → has written.|Cuántos → has written.
I've always ___ in ghosts. (believe)|believed|been believing,believe,believing|believe doesn't take -ing → I've always believed.|believe no lleva -ing → I've always believed.
They ___ for hours when they finally found the hotel. (drive)|had been driving|have been driving,has been driving,had been drive|Up to a moment in the past → had been driving.|Hasta un momento del pasado → had been driving.
___ for a new job lately? (you / look)|Have you been looking|Had you been looking,Has you been looking,Have you been look|Lately, up to now → have you been looking?|Últimamente, hasta ahora → have you been looking?
I ___ you for years! How are you? (not see)|haven't seen/have not seen|haven't been seeing,don't see,wasn't seeing|see (with your eyes) → haven't seen.|see (ver) → haven't seen.
When I got home, I could tell someone ___ in my bed. (sleep)|had been sleeping/~was sleeping|has been sleeping,have been sleeping,had been sleep|Before I got home, with a result I saw → had been sleeping.|Antes de que llegara, con un resultado que vi → had been sleeping.
`}
];
PCC_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pcc"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PCC_TEST=`
At 9 last night, ___ TV. (I / watch)|I was watching/~I watched|In progress at a past moment → was + -ing.
___ for you for an hour! (I / wait)|I've been waiting/I have been waiting|Started in the past, still going → have been + -ing.
What ___ when I called? (you / do)|were you doing|At a past moment → were you doing?
How long ___ English? (you / study)|have you been studying/~have you studied|How long, up to now → have you been studying?
I was cooking when the phone ___. (ring)|rang|The short action that interrupts → past simple.
It ___ all day. (rain)|has been raining/'s been raining|All day, up to now → has been raining.
You're wet! ___ ? (you / swim)|Have you been swimming/~Were you swimming|Result you can see now → have you been + -ing.
While she ___ to work, she saw an accident. (drive)|was driving/~drove|while + the long action → was driving.
They ___ here since 2020. (live)|have been living/'ve been living/~have lived/~'ve lived|Since 2020, still → have been living.
Sorry, ___ . Can you say that again? (I / not listen)|I wasn't listening/I was not listening/~I haven't been listening/~I have not been listening|Not in progress at that moment → wasn't listening.
She's tired because she ___ all day. (work)|has been working/'s been working/~worked/~has worked|Result now → has been working.
We ___ dinner when the lights went out. (have)|were having|In progress, then interrupted → were having.
It ___ when I left home. (snow)|was snowing|At a past moment → was snowing.
How long ___ for this company? (she / work)|has she been working/~has she worked|How long, up to now → has she been working?
I ___ well lately. (not sleep)|haven't been sleeping/have not been sleeping/~haven't slept/~have not slept|Lately → haven't been sleeping.
The kids ___ in the garden when it started to rain. (play)|were playing|In progress, then interrupted → were playing.
Your eyes are red. ___ ? (you / cry)|Have you been crying|Result you can see → have you been crying?
I cut myself while I ___ . (shave)|was shaving/~shaved|while + the long action → was shaving.
___ to call you all morning! (I / try)|I've been trying/I have been trying/~I was trying|All morning, up to now → have been trying.
At this time last year, ___ in Peru. (we / travel)|we were traveling/we were travelling|A past moment → were traveling.
My neighbor ___ the piano since 7 a.m. (practice)|has been practicing/has been practising/'s been practicing/'s been practising|Since 7, still → has been practicing.
Why ___ when I came in? (you / laugh)|were you laughing|At a past moment → were you laughing?
We ___ this series for weeks. It's great! (watch)|have been watching/'ve been watching|For weeks, up to now → have been watching.
What ___ lately? (you / do)|have you been doing/~have you done|Lately → have you been doing?
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pcct-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- The verb GET question bank (B1, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   6 core stages + the ⭐ Advanced one (Noa promised Francisco a GET module on Nov 27; built Dec 4 2026) */
const GET_STAGES=[
 {n:1, t:"get = receive, buy, bring", sub:"I got your email · Can you get some bread? · I'll get you a coffee", why:"get often means receive (recibir), buy (comprar), obtain (conseguir) or bring (traer).", es:"get muchas veces significa recibir, comprar, conseguir o traer.", q:`
These days I ___ about fifty emails a day. (recibir)|get/~receive|gets,getting,to get|I → get (present).|I → get (presente).
She ___ a new job last month! (get)|got/~found|get,gets,getted|Past → got. Never "getted".|Pasado → got. Nunca "getted".
Can you ___ some bread on your way home? (buy)|get/~buy/~pick up|got,gets,getting|get = buy (comprar). After can → the base form.|get = comprar. Después de can → la forma base.
Where did you ___ that jacket? It's great. (buy)|get/~buy/~find|got,gets,gotten|After did → the base form: get.|Después de did → la forma base: get.
I ___ your message, but I was in a meeting. Sorry! (receive)|got/~received/~saw|get,gotten,getted|Past → got (recibí).|Pasado → got (recibí).
Did you ___ my email? (receive)|get/~receive/~see|got,gets,getting|After did → get.|Después de did → get.
He ___ a 7 on his English test. (get, past)|got|get,gotten,getted|Past → got (sacó un 7).|Pasado → got (sacó un 7).
I'll ___ you a coffee. What would you like? (buy for you)|get/~buy|got,getting,gets|get someone something = buy it for them.|get someone something = comprárselo.
We ___ a puppy last year! (get)|got/~adopted/~bought|get,gets,getted|Past → got.|Pasado → got.
Has he ___ the tickets yet? (get)|got/gotten/~bought|get,gets,getting|has + got (UK) / gotten (US).|has + got (Reino Unido) / gotten (EE.UU.).
Could you ___ me a glass of water, please? (bring)|get/~bring/~pour|got,gets,getting|get = bring (traer). After could → get.|get = traer. Después de could → get.
Can I ___ you something to drink? (offer)|get/~offer|got,gets,getting|Can I get you…? = a polite offer.|Can I get you…? = una oferta amable.
`},
 {n:2, t:"get = become: get tired, get better", sub:"It's getting dark · I get nervous · They got married", why:"get + an adjective = a change: you become that. get tired (cansarse), get better (mejorar), get married (casarse).", es:"get + adjetivo = un cambio: llegas a estar así. get tired (cansarse), get better (mejorar), get married (casarse).", q:`
It's ___ dark. Let's go home. (get)|getting|get,gets,to get|It's + getting = it's becoming dark now.|It's + getting = se está oscureciendo.
I always ___ nervous before a job interview. (ponerse)|get/~feel|gets,getting,to get|I → get. get nervous = ponerse nervioso.|I → get. get nervous = ponerse nervioso.
Don't ___ angry! It was just a joke. (ponerse)|get/~be|got,gets,getting|Don't + get. get angry = enojarse.|Don't + get. get angry = enojarse.
My English is ___ better every week. (get)|getting|get,got,gets|is + getting = it's improving now.|is + getting = está mejorando.
They ___ married in 2019. (get, past)|got/~were|get,gets,getting|get married = casarse. Past → got married.|get married = casarse. Pasado → got married.
She ___ sick after eating that sushi. (get, past)|got/~felt/~became|get,gets,getting|get sick = enfermarse. Past → got.|get sick = enfermarse. Pasado → got.
Hurry up, your food is ___ cold! (get)|getting|get,got,gets|is + getting = se está enfriando.|is + getting = se está enfriando.
I ___ tired very quickly when I run. (ponerse)|get|gets,getting,to get|I → get. get tired = cansarse.|I → get. get tired = cansarse.
Lately, prices ___ more and more expensive. (get)|are getting/have been getting/~have gotten/~have got|gets,getting,to get|A change happening now → are getting.|Un cambio que pasa ahora → are getting.
Don't worry, it will ___ easier. (ponerse)|get/~become|got,gets,getting|will + get. get easier = ponerse más fácil.|will + get. get easier = ponerse más fácil.
We ___ lost in the city center last night. (get, past)|got/~were|get,gets,getting|get lost = perderse. Past → got lost.|get lost = perderse. Pasado → got lost.
I'm ___ old! I need my glasses to read. (get)|getting|get,got,gets|I'm + getting = me estoy poniendo viejo.|I'm + getting = me estoy poniendo viejo.
`},
 {n:3, t:"get = arrive or move: get home, get up, get on", sub:"I got home at 11 · get up · get in the car · get off the bus", why:"get to + a place = arrive (llegar). get home / get there (no to). get up (levantarse), get in / out of a car, get on / off a bus, train or plane.", es:"get to + un lugar = llegar. get home / get there (sin to). get up (levantarse), get in / out of un auto, get on / off una micro, tren o avión.", q:`
What time do you usually ___ to work? (arrive)|get/~come/~go|arrive,reach,got|get to work = llegar al trabajo. (arrive AT, not arrive to)|get to work = llegar al trabajo. (se dice arrive AT, no arrive to)
I ___ home at 11 last night. (arrive, past)|got/~arrived/~came|got to,arrived to,get|get home, with no to → got home.|get home, sin to → got home.
How do I ___ to the station from here? (go)|get/~go|arrive,reach,got|get to = llegar a. After do I → get.|get to = llegar a. Después de do I → get.
On weekdays, I ___ up at 6:30. (levantarse)|get/~wake|gets,getting,get on|get up = levantarse. I → get.|get up = levantarse. I → get.
___ in the car, we're late! (subirse)|Get|Get on,Get up,Get at|A car or taxi → get in / get out of.|Un auto o taxi → get in / get out of.
You have to ___ off the bus at the next stop. (bajarse)|get|get out,get away,go out|A bus, train or plane → get on / get off.|Micro, tren o avión → get on / get off.
She ___ on the train at Baquedano. (get, past)|got|get,gets,getting|get on a train = subirse. Past → got on.|get on a train = subirse. Pasado → got on.
We ___ to the airport two hours early. (arrive, past)|got/~went/~came|arrived,reached,get|got to the airport = llegamos. (arrived AT, reached with no to)|got to the airport = llegamos. (arrived AT, reached sin to)
I can't ___ out of bed on Mondays! (salir)|get|go,take,leave|get out of bed = levantarse de la cama.|get out of bed = levantarse de la cama.
How long does it take to ___ there by car? (arrive)|get/~go/~drive|arrive,got,gets|get there = llegar ahí (no to).|get there = llegar ahí (sin to).
Text me when you ___ home. (arrive)|get/~arrive/~are|arrive to,will get,got to|when + present → get home. Not "will get".|when + presente → get home. No "will get".
Can you help me ___ the box down from the shelf? (bajar)|get/~take|got,gets,getting|get something down = bajar algo.|get something down = bajar algo.
`},
 {n:4, t:"Phrasal verbs: get along, get over, get back", sub:"I get along with my sister · get over a breakup · I'll get back to you", why:"get + a small word changes the meaning: get along (llevarse bien), get over (superar), get back (volver), get by (arreglárselas), get rid of (deshacerse de).", es:"get + una palabra pequeña cambia el significado: get along (llevarse bien), get over (superar), get back (volver), get by (arreglárselas), get rid of (deshacerse de).", q:`
I ___ along really well with my sister. (llevarse bien)|get|go,come,take|get along with = llevarse bien con.|get along with = llevarse bien con.
It took me months to ___ over the breakup. (superar)|get|go,take,come|get over = superar.|get over = superar.
When did you ___ back from your trip? (volver)|get/~come|got,gets,go|get back = volver. After did → get.|get back = volver. Después de did → get.
I don't earn much, but I ___ by. (arreglárselas)|get/~manage|go,come,make|get by = arreglárselas con poco.|get by = arreglárselas con poco.
We need to ___ rid of these old boxes. (deshacerse de)|get|make,take,do|get rid of = deshacerse de.|get rid of = deshacerse de.
Let's ___ together this weekend! (juntarse)|get|make,do,take|get together = juntarse.|get together = juntarse.
I'll ___ back to you tomorrow with the answer. (responder)|get|give,take,return|get back to someone = responderle más tarde.|get back to someone = responderle más tarde.
Don't let it ___ you down. (bajonear)|get|go,come,make|get someone down = bajonearlo.|get someone down = bajonear a alguien.
She ___ away with cheating on the test! (get, past)|got|went,came,took|get away with = salirse con la suya.|get away with = salirse con la suya.
Hurry up and ___ in! It's cold. (entrar)|get/~come|take,make,put|get in = entrar.|get in = entrar.
I can't ___ used to waking up so early. (acostumbrarse)|get|do,make,take|get used to = acostumbrarse a.|get used to = acostumbrarse a.
How are you ___ on with your new job? (get)|getting/~doing|going,coming,taking|How are you getting on? = ¿Cómo te va?|How are you getting on? = ¿Cómo te va?
`},
 {n:5, t:"Everyday expressions: get it, get ready", sub:"I don't get it · I'm getting ready · get the bus · get started", why:"Some very common expressions: get it (entender), get ready (prepararse), get a chance (tener la oportunidad), get the bus (tomar la micro), get started (empezar).", es:"Algunas expresiones muy comunes: get it (entender), get ready (prepararse), get a chance (tener la oportunidad), get the bus (tomar la micro), get started (empezar).", q:`
Sorry, I don't ___ it. Can you explain again? (understand)|get/~understand|take,make,have|I don't get it = no entiendo.|I don't get it = no entiendo.
Wait for me, I'm ___ ready! (get)|getting|get,got,gets|I'm getting ready = me estoy preparando.|I'm getting ready = me estoy preparando.
I didn't ___ a chance to call you. Sorry! (have)|get/~have/~find|got,make,catch|get a chance = tener la oportunidad. After didn't → get.|get a chance = tener la oportunidad. Después de didn't → get.
I usually ___ the bus to work. (take)|get/take/catch|go,drive,make|get / take / catch the bus = tomar la micro.|get / take / catch the bus = tomar la micro.
It's late, I should ___ going. (irse)|get/~be|go,make,do|get going = irse, ponerse en marcha.|get going = irse, ponerse en marcha.
Let's ___ started! We have a lot to do. (empezar)|get|go,make,take|get started = empezar.|get started = empezar.
Did you ___ the joke? (understand)|get/~understand|do,have,make|get a joke = entender un chiste.|get a joke = entender un chiste.
I'm going to ___ a haircut tomorrow. (hacerse)|get/~have|make,do,take|get a haircut = cortarse el pelo (en la peluquería).|get a haircut = cortarse el pelo (en la peluquería).
Can you ___ the door? Someone's knocking. (answer)|get/~answer/~open|take,make,do|get the door = abrir la puerta.|get the door = ir a abrir la puerta.
I'll ___ the phone! (answer)|get/~answer|catch,make,do|I'll get it = yo contesto.|I'll get it = yo contesto.
We ___ a lot of rain in winter here. (have)|get/~have|make,take,do|get rain / snow = tener lluvia / nieve (el clima).|get rain / snow = tener lluvia / nieve.
You ___ what you pay for. (recibir)|get|make,take,have|You get what you pay for = lo barato sale caro.|You get what you pay for = lo barato sale caro.
`},
 {n:6, t:"Real life mix", sub:"at work, with friends, traveling", why:"get = receive / buy, become (get tired), arrive (get home), phrasal verbs (get along) and expressions (get it).", es:"get = recibir / comprar, llegar a estar (get tired), llegar (get home), phrasal verbs (get along) y expresiones (get it).", q:`
Text me when you ___ there. (arrive)|get/~arrive/~are|got,arrive to,will get|when + present → get there.|when + presente → get there.
I ___ really bored in long meetings. (ponerse)|get/~feel|gets,getting,to get|get bored = aburrirse.|get bored = aburrirse.
Did you ___ my voice message? (receive)|get/~receive/~hear|got,gets,getting|After did → get.|Después de did → get.
We ___ lost on the way to the hotel. (get, past)|got/~were|get,gets,getting|get lost = perderse. Past → got.|get lost = perderse. Pasado → got.
I need to ___ some cash from the ATM. (sacar)|get/~take/~withdraw|make,do,give|get cash = sacar plata.|get cash = sacar plata.
She's ___ much better at English this year. (get)|gotten/got/~become|get,gets,getted|has + gotten (US) / got (UK).|has + gotten (EE.UU.) / got (Reino Unido).
Where did you ___ the idea from? (sacar)|get|got,gotten,gets|After did → get.|Después de did → get.
Let's ___ a taxi, it's raining. (take)|get/take/catch|make,go,do|get / take a taxi = tomar un taxi.|get / take a taxi = tomar un taxi.
I ___ up late on Sundays. (levantarse)|get/~wake|gets,getting,to get|get up = levantarse. I → get.|get up = levantarse. I → get.
My boss ___ angry when we're late. (get)|gets|get,getting,to get|He / she → gets.|He / she → gets.
It's ___ late. Let's call it a day. (get)|getting|get,gets,to get|It's getting late = se está haciendo tarde.|It's getting late = se está haciendo tarde.
I hope you ___ well soon! (ponerse)|get/~feel|gets,getting,got|get well = mejorarse.|get well = mejorarse.
`},
 {n:7, t:"Not get: reach, make, take", sub:"reach an agreement · make a decision · take advantage", why:"Spanish speakers often use get where English uses another verb: reach an agreement / a goal (llegar a, lograr), make a decision / a mistake / progress / friends (tomar, cometer, hacer), take advantage / an exam / notes (aprovechar, dar, tomar). Added Dec 7 2026 from Francisco's classes.", es:"En español usamos “conseguir/tomar/hacer”, pero en inglés va otro verbo: reach an agreement (llegar a un acuerdo), make a decision (tomar una decisión), take advantage (aprovechar), take an exam (dar un examen).", q:`
After two hours, we finally ___ an agreement. (llegar a)|reached/came to/~made|arrived,did,took|reach an agreement = llegar a un acuerdo. Not "arrive to an agreement".|reach an agreement = llegar a un acuerdo.
I need to ___ a decision about the job offer. (decidir)|make/~take|get,do,have|make a decision = tomar una decisión.|make a decision = tomar una decisión (no "get a decision").
You should ___ advantage of the sale this weekend. (aprovechar)|take|get,make,have|take advantage of = aprovechar.|take advantage of = aprovechar (no "get advantage").
She finally ___ her goal of running 10 km. (lograr)|reached/achieved/met/hit|got,arrived,did|reach / achieve a goal = lograr una meta.|reach / achieve a goal = lograr una meta (no "get a goal").
It's easy to ___ friends in the club. (hacer amigos)|make|get,do,win|make friends = hacer amigos.|make friends = hacer amigos (no "get friends").
I'm ___ the IELTS exam in March. (dar un examen)|taking/~doing/~sitting|getting,giving,making|take an exam = dar un examen.|take an exam = dar un examen (no "give" ni "get").
Everyone ___ mistakes when they speak a new language. (cometer)|makes|gets,does,has|make a mistake = cometer un error.|make a mistake = cometer un error.
You've ___ a lot of progress this month! (avanzar)|made|got,done,taken|make progress = avanzar, progresar.|make progress = avanzar (no "get progress").
It ___ me two hours to get here because of the traffic. (demorar)|took|got,made,had|It took me two hours = me demoré dos horas.|It took me two hours = me demoré dos horas.
The temperature ___ 35 degrees yesterday. (llegar a)|reached/hit/~got to|got,arrived,made|reach / hit a number = llegar a esa cifra.|reach / hit = llegar a esa cifra (no "arrive").
I need to ___ a quick call before the meeting. (hacer una llamada)|make|get,put,give|make a call = hacer una llamada.|make a call = hacer una llamada.
Remember to ___ notes during the class. (tomar apuntes)|take/~make|get,do,have|take notes = tomar apuntes.|take notes = tomar apuntes.
`},
 {n:8, adv:true, t:"Advanced: get it done, get used to, have got", sub:"I got my car fixed · I'm getting used to it · I've got a headache", why:"B2: get + thing + past participle (someone does it for you), get used to + -ing, get + past participle (got fired), and have got = have.", es:"B2: get + cosa + participio (otra persona lo hace por ti), get used to + -ing, get + participio (got fired) y have got = have.", q:`
I ___ my car fixed yesterday. (get, past)|got/~had|get,gets,getting|get + thing + fixed = a mechanic fixed it for me.|get + cosa + fixed = otra persona lo arregló.
You should ___ your eyes checked. (hacerse)|get/~have|make,do,take|get your eyes checked = que te revisen la vista.|get your eyes checked = que te revisen la vista.
I'm slowly ___ used to driving on the left. (get)|getting|get,got,gets|getting used to = acostumbrándome.|getting used to = acostumbrándome.
He ___ fired for being late every day. (get, past)|got/~was|get,gets,getting|got fired = lo despidieron.|got fired = lo despidieron.
I ___ a headache. Do you have any aspirin? (have got)|'ve got/have got/~have|'m got,'s got,have get|have got = have (tener).|have got = have (tener).
I finally ___ my brother to help me move. (get, past)|got|get,made to,gets|get someone to do something = convencerlo de hacerlo.|get someone to do something = convencer a alguien de hacer algo.
Have you ___ any plans for tonight? (got)|got|get,getted,getting|Have you got…? = Do you have…?|Have you got…? = Do you have…?
It took me a year to get used to ___ in English at work. (speak)|speaking|speak,spoke,spoken|get used to + -ing.|get used to + -ing.
Our flight ___ cancelled because of the snow. (get, past)|got/~was|get,gets,getting|get + past participle = something happened to it.|get + participio = algo le pasó.
You need to ___ your passport renewed. (mandar a)|get/~have|make,do,take|get + thing + renewed = someone renews it for you.|get + cosa + renewed = otra persona lo renueva.
She's ___ promoted twice this year! (get)|gotten/got/~been|get,getting,gets|has + gotten (US) / got (UK) + promoted.|has + gotten (EE.UU.) / got (Reino Unido) + promoted.
I can't ___ this window to open! (lograr)|get|do,take,let|get something to work = lograr que funcione.|get something to work = lograr que funcione.
`}
];
GET_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"get"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const GET_TEST=`
I ___ your email this morning. (receive)|got/~received|Past → got.
Can you ___ some milk on your way home? (buy)|get/~buy/~pick up|get = buy.
It's ___ cold. Close the window. (get)|getting|It's getting cold = se está poniendo frío.
They ___ married last summer. (get, past)|got/~were|get married → got married.
What time did you ___ home? (arrive)|get/~arrive/~come|get home, no to.
How do I ___ to the museum? (go)|get/~go|get to = llegar a.
I ___ up at 7 on weekdays. (levantarse)|get/~wake|get up = levantarse.
___ off the train at the next stop. (bajarse)|Get|get off a train.
Do you ___ along with your boss? (llevarse bien)|get|get along with = llevarse bien.
It took her a year to ___ over it. (superar)|get/~move|get over = superar.
I'll ___ back to you after lunch. (responder)|get|get back to someone = responderle.
Sorry, I don't ___ it. (understand)|get/~understand|I don't get it = no entiendo.
Hurry up, we need to ___ ready! (prepararse)|get|get ready = prepararse.
I didn't ___ a chance to finish it. (have)|get/~have/~find|get a chance = tener la oportunidad.
We ___ lost in the forest. (get, past)|got/~were|get lost → got lost.
My English is ___ better. (get)|getting|is getting better = está mejorando.
Can I ___ you anything? (offer)|get/~offer|Can I get you…? = a polite offer.
She ___ angry very easily. (get)|gets|She → gets.
Let's ___ started. (empezar)|get|get started = empezar.
I'm ___ tired. Let's stop for a bit. (get)|getting|I'm getting tired.
We need to ___ rid of the old sofa. (deshacerse de)|get|get rid of = deshacerse de.
I ___ my hair cut yesterday. (get, past)|got/~had|get + thing + cut.
I'm still ___ used to the new office. (get)|getting|getting used to = acostumbrándome.
Has she ___ the job? (get)|got/gotten|has + got / gotten.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"gett-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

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

/* ---------- Past simple vs present perfect question bank (B1–B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English (often American English uses the past simple here), but not the form this stage practices (never marked wrong)
   Noa asked for it, Dec 13 2026: 5 short stages + ⭐ Advanced (shorter than the big modules on purpose) */
const PSPP_STAGES=[
 {n:1, t:"Finished or not finished?", sub:"yesterday, last year, in 2019 · ever, so far, in my life", why:"Finished time (yesterday, last year, in 2019, ago) → past simple. Time that isn't finished or isn't said (ever, so far, in my life, before) → present perfect.", es:"Tiempo terminado (yesterday, last year, in 2019, ago) → past simple. Tiempo que no ha terminado o que no se dice (ever, so far, in my life, before) → present perfect.", q:`
I ___ to Mendoza last summer. (go)|went|have gone,go,have went|last summer = finished → past simple.|last summer = terminado → past simple.
I ___ sushi three times in my life. (eat)|'ve eaten/have eaten|ate,eat,have ate|in my life = not finished → present perfect.|en mi vida = no ha terminado → present perfect.
She ___ her job in 2019. (start)|started|has started,starts,have started|in 2019 → past simple.|in 2019 → past simple.
We ___ three movies so far this month. (watch)|'ve watched/have watched|watched,watch,has watched|so far → present perfect.|so far (hasta ahora) → present perfect.
___ you see the game yesterday?|Did|Have,Do,Has|yesterday → Did you see…?|yesterday → Did you see…?
My parents ___ married in 1985. (get)|got|have got,have gotten,get|in 1985 → past simple.|in 1985 → past simple.
So far, I ___ in three different countries. (live)|'ve lived/have lived|lived,live,am living|so far → present perfect.|so far → present perfect.
When ___ you arrive?|did|have,do,has|When…? asks for a moment → past simple.|When…? pregunta por un momento → past simple.
He ___ his keys two days ago. (lose)|lost|has lost,loses,have lost|ago → past simple.|ago (hace) → past simple.
I ___ that movie twice, so let's watch something else. (see)|'ve seen/have seen/~saw|see,seen,was seeing|Experience up to now → present perfect.|Experiencia hasta ahora → present perfect.
Shakespeare ___ 39 plays. (write)|wrote|has written,writes,have written|His life is over → past simple.|Su vida terminó → past simple.
Up to now, nobody ___ the problem. (solve)|has solved|solved,solve,have solved|up to now → present perfect (nobody → has).|up to now → present perfect (nobody → has).
`},
 {n:2, t:"Experience → details", sub:"Have you ever been…? → When did you go?", why:"Ask about the experience with the present perfect (Have you ever…?). As soon as you give details (when, where, how, with who), switch to the past simple.", es:"Preguntas por la experiencia con present perfect (Have you ever…?). Apenas das detalles (cuándo, dónde, cómo, con quién), cambias a past simple.", q:`
Have you ever ___ to Peru? (be)|been/~gone|went,was,be|Have + participle: been.|Have + participio: been.
Yes, I ___ there in 2022. (go)|went|have gone,have been,go|A detail (in 2022) → past simple.|Un detalle (in 2022) → past simple.
"Have you ever met someone famous?" "Yes, I ___ Pedro Pascal at the airport!" (meet)|met|have met,meet,was meeting|Telling what happened → past simple.|Contando lo que pasó → past simple.
Where ___ you meet him?|did|have,do,were|Details → past simple.|Detalles → past simple.
I've tried surfing once. I ___ it, but I fell a lot. (enjoy)|enjoyed|have enjoyed,enjoy,was enjoying|Details of that time → past simple.|Detalles de esa vez → past simple.
Have you ever ___ a horse? (ride)|ridden|rode,ride,riding|Have + participle: ridden.|Have + participio: ridden.
"I've been to Rapa Nui." "Really? How ___ it?" (be)|was|has been,is,have been|Asking about that trip → past simple.|Preguntando por ese viaje → past simple.
I've lost my phone twice this year. The last time, I ___ it on the bus. (leave)|left|have left,leave,was leaving|The last time → a specific moment.|The last time → un momento específico.
"Have you seen the new Star Wars?" "Yes, I ___ it last weekend." (see)|saw|have seen,see,was seeing|last weekend → past simple.|last weekend → past simple.
She has worked in three companies. She ___ at Falabella from 2018 to 2021. (work)|worked|has worked,works,have worked|A finished period → past simple.|Un periodo terminado → past simple.
"Have you ever broken a bone?" "Yes, I ___ my arm when I was ten." (break)|broke|have broken,break,broken|when I was ten → past simple.|when I was ten → past simple.
You went to Brazil? How long ___ you stay?|did|have,do,were|A finished trip → past simple.|Un viaje terminado → past simple.
`},
 {n:3, t:"Today, this week, this year", sub:"still going on → present perfect · already over → past simple", why:"today, this morning, this week, this year: if that time is still going on → present perfect. If it's already over (e.g. it's 6 pm and you talk about this morning) → past simple. In American English the past simple is also common here.", es:"today, this morning, this week, this year: si ese tiempo sigue → present perfect. Si ya terminó (por ejemplo, son las 6 pm y hablas de esta mañana) → past simple. En inglés americano también se usa mucho el past simple aquí.", q:`
(It's 10:00 am.) I ___ two coffees this morning. (drink)|'ve drunk/have drunk/~drank|drink,drunk,has drunk|The morning isn't over → present perfect.|La mañana no ha terminado → present perfect.
(It's 6:00 pm.) I ___ two coffees this morning. (drink)|drank|have drunk,drink,drunk|The morning is over → past simple.|La mañana ya terminó → past simple.
It ___ a lot this week, and it's only Wednesday. (rain)|'s rained/has rained/'s been raining/has been raining/~rained|rain,rains,have rained|The week isn't over → present perfect.|La semana no ha terminado → present perfect.
I ___ my sister last week. (see)|saw|have seen,see,seen|last week → past simple.|last week → past simple.
We ___ two new students this year. (get)|'ve got/have got/'ve gotten/have gotten/~got|gets,has got,getting|This year isn't over → present perfect.|Este año no ha terminado → present perfect.
I ___ anything today. I'm starving! (not / eat)|haven't eaten/have not eaten/~didn't eat|don't eat,haven't ate,didn't ate|Today isn't over → present perfect.|Hoy no ha terminado → present perfect.
She ___ to the gym three times this week. (go)|'s been/has been/'s gone/has gone/~went|have gone,goes,go|This week isn't over → present perfect.|Esta semana no ha terminado → present perfect.
(It's 8:00 pm.) ___ you see the news this morning?|Did|Have,Do,Has|The morning is over → past simple.|La mañana ya terminó → past simple.
In 2024, I ___ five countries. (visit)|visited|have visited,visit,has visited|2024 is over → past simple.|2024 ya terminó → past simple.
This year, I ___ a lot of new words. (learn)|'ve learned/have learned/'ve learnt/have learnt/~learned/~learnt|learn,has learned,have learn|This year isn't over → present perfect.|Este año no ha terminado → present perfect.
(December 31) It ___ a great year! Happy New Year! (be)|'s been/has been/~was|is,have been,be|The year is still going → present perfect.|El año todavía sigue → present perfect.
Last month, my company ___ me to Lima. (send)|sent|has sent,sends,have sent|Last month → past simple.|Last month → past simple.
`},
 {n:4, t:"News and results: just, already, yet", sub:"I've lost my keys! · I lost them at the party", why:"News or a result you can see now → present perfect (often with just, already, yet). When you tell the details (when, where, how) → past simple. In American English, just/already/yet also go with the past simple.", es:"Una noticia o un resultado que se ve ahora → present perfect (muchas veces con just, already, yet). Cuando cuentas los detalles (cuándo, dónde, cómo) → past simple. En inglés americano, just/already/yet también van con past simple.", q:`
Oh no, I ___ my keys! I can't get in. (lose)|'ve lost/have lost/~lost|lose,losed,have lose|A result now (I can't get in) → present perfect.|Un resultado ahora (no puedo entrar) → present perfect.
I ___ them at the party last night. (lose)|lost|have lost,lose,losed|last night → past simple.|last night → past simple.
___ you finished the report yet?|Have|Did,Do,Has|Have you finished…? (finished = participle).|Have you finished…? (finished = participio).
I've ___ arrived. Where are you?|just/~already|yet,ever,since|just = hace un momento.|just = recién, hace un momento.
She hasn't called me ___.|yet|already,just,ever|Negative + yet (at the end).|Negativo + yet (al final) = todavía.
"Do you want lunch?" "No thanks, I ___ eaten."|'ve already/have already/'ve just/have just|already,did already,'ve yet|I've already eaten = ya comí.|I've already eaten = ya comí.
Guess what? Sofía ___ a new job! (get)|'s got/has got/'s gotten/has gotten/~got|gets,have got,getting|News → present perfect.|Una noticia → present perfect.
"Where did she find it?" "She ___ it on LinkedIn." (find)|found|has found,finds,find|Details → past simple.|Detalles → past simple.
Look! Someone ___ my car. (scratch)|'s scratched/has scratched/~scratched|scratch,have scratched,scratching|You can see the result → present perfect.|Se ve el resultado → present perfect.
The meeting ___ yet. (not / start)|hasn't started/has not started/~didn't start|didn't started,not started,haven't started|not… yet → present perfect.|not… yet → present perfect.
I ___ the email an hour ago. (send)|sent|have sent,send,sended|an hour ago → past simple.|an hour ago → past simple.
"Is Diego here?" "No, he ___ home." (go)|'s gone/has gone/~went|have gone,go,goes|He's not here now → present perfect.|No está ahora → present perfect.
`},
 {n:5, t:"The Spanish trap: hace, desde, ya", sub:"Vivo aquí hace 2 años → I've lived here for 2 years", why:"“Vivo aquí hace 2 años” = I've lived here for 2 years (not “I live here since…”). “Llegué hace 2 días” = I arrived 2 days ago. for + a length of time, since + the starting point, ago + past simple.", es:"“Vivo aquí hace 2 años” = I've lived here for 2 years (no “I live here since…”). “Llegué hace 2 días” = I arrived 2 days ago. for + cantidad de tiempo, since + el punto de inicio, ago + past simple.", q:`
Vivo en Santiago hace dos años → I ___ in Santiago for two years. (live)|'ve lived/have lived/'ve been living/have been living|live,am living,have live|Still true now → present perfect + for.|Sigue siendo cierto → present perfect + for.
Llegué hace dos días → I ___ two days ago. (arrive)|arrived|have arrived,arrive,am arrived|ago → past simple.|ago → past simple.
I've known her ___ 2015.|since|for,from,ago|since + the starting point.|since + el punto de inicio (desde).
We've been friends ___ ten years.|for|since,from,during|for + a length of time.|for + cantidad de tiempo.
(You still work here.) How long ___ you worked here?|have|do,are,were|How long + present perfect = hace cuánto.|How long + present perfect = hace cuánto.
Cuándo empezaste a trabajar aquí? → When ___ you start working here?|did|have,do,has|When…? → past simple.|When…? → past simple.
Lo conozco hace años → I ___ him for years. (know)|'ve known/have known|know,am knowing,have know|Still true → present perfect + for.|Sigue siendo cierto → present perfect + for.
She moved to Chile five years ___.|ago|since,for,past|five years ago = hace cinco años.|five years ago = hace cinco años.
Nunca he estado en Europa → I ___ been to Europe. (never)|'ve never/have never|never,never have,didn't never|I've never been = nunca he estado.|I've never been = nunca he estado.
Ya lo hice → I ___ done it. (already)|'ve already/have already|already,did already,am already|I've already done it = ya lo hice.|I've already done it = ya lo hice.
Hace siglos que no te veo → I ___ you in ages! (not / see)|haven't seen/have not seen|don't see,didn't see,not seen|in ages → present perfect.|in ages (hace siglos) → present perfect.
Es la primera vez que vengo → It's the first time I ___ here. (be)|'ve been/have been|am,was,come|It's the first time + present perfect.|It's the first time + present perfect.
`},
 {n:6, adv:true, t:"Advanced: since I moved, been vs gone & more", sub:"since + past simple · the best I've ever… · been vs gone", why:"B2–C1: since I moved (since + past simple for the starting moment) · the best … I've ever… · It's been ages since + past simple · a finished period with for → past simple (He lived there for 3 years, then moved) · been = went and came back, gone = is still there.", es:"B2–C1: since I moved (since + past simple para el momento de inicio) · the best … I've ever… · It's been ages since + past simple · un periodo terminado con for → past simple · been = fue y volvió, gone = sigue allá.", q:`
I've lived here since I ___ from Lima. (move)|moved|have moved,move,was moving|since + past simple (the moment it started).|since + past simple (el momento en que empezó).
This is the best pisco I ___ ever tasted.|'ve/have|has,did,was|the best … I've ever + participle.|the best … I've ever + participio.
It's been ages since we last ___. (talk)|talked/spoke|talk,talking,were talk|It's been ages since + past simple.|It's been ages since + past simple.
How long ago ___ you graduate?|did|have,do,are|How long ago…? → past simple.|How long ago…? → past simple.
He ___ in Chile for three years, then he moved to Spain. (live)|lived|has lived,lives,has been living|Finished period (he moved) → past simple, even with for.|Periodo terminado (se fue) → past simple, aunque tenga for.
Since 2020, prices ___ a lot. (go up)|'ve gone up/have gone up|went up,go up,goes up|since 2020 → present perfect.|since 2020 → present perfect.
I've been to Cusco twice. The first time, I ___ altitude sickness. (get)|got|have got,have gotten,get|The first time → past simple.|The first time → past simple.
"Where's Maca?" "She ___ to the bank. She'll be back soon." (go)|'s gone/has gone/~went|'s been,goes,go|gone = she's there now; been = she went and came back.|gone = está allá ahora; been = fue y volvió.
That's the third time you ___ me that story! (tell)|'ve told/have told/~told|tells,tell,has told|the third time + present perfect.|the third time + present perfect.
I've worked here since I ___ 25. (be)|was|have been,am,were|since + past simple.|since + past simple.
Recently, I ___ a lot of podcasts in English. (listen to)|'ve listened to/have listened to/'ve been listening to/have been listening to|listen to,listened,has listened to|recently → present perfect.|recently → present perfect.
I ___ him since we left school. (not / see)|haven't seen/have not seen|didn't see,don't see,not seen|since + present perfect (main verb).|since → present perfect (verbo principal).
`}
];
PSPP_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pspp"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PSPP_TEST=`
I ___ to Cusco in 2023. (go)|went|in 2023 → past simple.
I ___ to Asia. (never / be)|'ve never been/have never been|Experience → present perfect.
___ you ever eaten octopus?|Have|Have you ever…?
"Yes, I ___ it in Spain." (eat)|ate|Details → past simple.
She ___ her phone yesterday. (break)|broke|yesterday → past simple.
We ___ two tests so far this week. (have)|'ve had/have had|so far → present perfect.
When ___ you buy that jacket?|did|When…? → past simple.
I ___ my homework yet. (not / finish)|haven't finished/have not finished|not… yet → present perfect.
He's just ___ home. (arrive)|arrived|He's just arrived → has + participle.
They ___ married ten years ago. (get)|got|ago → past simple.
I ___ here since March. (work)|'ve worked/have worked/'ve been working/have been working|since → present perfect.
I've known him ___ ten years.|for|for + a length of time.
I've known him ___ 2016.|since|since + the starting point.
(It's 7 pm.) I ___ a big breakfast this morning. (have)|had|The morning is over → past simple.
It's the first time I ___ snow. (see)|'ve seen/have seen|It's the first time + present perfect.
How long ___ you lived in Chile?|have|How long + present perfect.
Picasso ___ thousands of paintings. (paint)|painted|His life is over → past simple.
Look! It ___ snowing. (stop)|'s stopped/has stopped/~stopped|A result now → present perfect.
I lived in Lima for two years, then I ___ to Santiago. (move)|moved|Finished story → past simple.
She's ___ to the supermarket. She'll be back in 10 minutes.|gone|gone = she's still there.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"psppt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Word order and object pronouns question bank (A2 to B1, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   hints with " / " are the words to put in order; ~ = also correct English, but not the form this stage practices (never marked wrong)
   6 core stages + the ⭐ Advanced one (from Noa's Ideas to build, Nov 25 2026) */
const WO_STAGES=[
 {n:1, t:"Subject + verb + object", sub:"I drink coffee · She plays football · Where do you live?", why:"English order: subject + verb + object. The subject goes first, the object goes after the verb.", es:"El orden en inglés: sujeto + verbo + objeto. El sujeto va primero y el objeto va después del verbo.", q:`
___ every morning. (coffee / drink / I)|I drink coffee|I coffee drink,Drink I coffee,Coffee drink I|Subject + verb + object: I drink coffee.|Sujeto + verbo + objeto: I drink coffee.
My brother ___ every Saturday. (football / plays)|plays football|football plays,playing football,football playing|Verb first, then the object: plays football.|Primero el verbo, después el objeto: plays football.
Yesterday, ___. (a great movie / we / watched)|we watched a great movie|we a great movie watched,watched we a great movie,a great movie we watched|Subject + verb + object: we watched a great movie.|Sujeto + verbo + objeto: we watched a great movie.
My parents ___ in the south. (a house / have)|have a house|a house have,has a house,house have|Verb + object: have a house. (They have, not they has.)|Verbo + objeto: have a house. (They have, no they has.)
Every day, ___ to work. (the bus / takes / Ana)|Ana takes the bus|takes Ana the bus,Ana the bus takes,takes the bus Ana|The subject (Ana) goes before the verb.|El sujeto (Ana) va antes del verbo.
She has ___. (car / a / red)|a red car|a car red,red a car,a cars red|The adjective goes before the noun: a red car.|El adjetivo va antes del sustantivo: a red car (no "a car red").
I speak ___. (well / English)|English well|well English,English good,the English well|Verb + object + how: I speak English well.|Verbo + objeto + cómo: I speak English well.
We ___ last night. (pizza / ate)|ate pizza|pizza ate,eated pizza,pizza eat|Verb + object: we ate pizza.|Verbo + objeto: we ate pizza.
Where ___? (you / do / live)|do you live|you live,you do live,live you|Question: question word + do + subject + verb.|Pregunta: palabra de pregunta + do + sujeto + verbo.
What ___ for breakfast? (you / did / eat)|did you eat|you did eat,you ate,did you ate|Past question: did + subject + base verb.|Pregunta en pasado: did + sujeto + verbo base.
___. (very much / my job / I like)|I like my job very much|I like very much my job,Very much my job I like,I like my job much very|Very much goes at the end, after the object.|Very much va al final, después del objeto (no "I like very much my job").
She ___ every night. (to music / listens)|listens to music|to music listens,listens music,listen to music|Listen to + something. With she: listens.|Listen to + algo. Con she: listens.
Does ___ meat? (eat / your sister)|your sister eat|eat your sister,your sister eats,eats your sister|Question: does + subject + base verb.|Pregunta: does + sujeto + verbo base.
`},
 {n:2, t:"Never drop the subject: it and there", sub:"It's raining · It's important · There's a café", why:"English always needs a subject. Use it for weather, time, distance and opinions. Use there is / there are to say something exists.", es:"En inglés siempre necesitas un sujeto. Usa it para el clima, la hora, la distancia y las opiniones. Usa there is / there are para decir que algo existe (hay).", q:`
___ raining again! (be)|It's/It is|Is,Are,Its|Weather needs a subject: It's raining.|El clima necesita sujeto: It's raining (no "Is raining").
Look outside! ___ very cold today. (be)|It's/It is|Is,Makes,Has|Hace frío = It's cold. Never "makes cold".|Hace frío = It's cold. Nunca "makes cold".
What time is ___? (pronoun)|it|there,its,he|Time: What time is it?|La hora: What time is it?
___ ten o'clock. (be)|It's/It is|Is,Are,Its|Time: It's ten o'clock.|La hora: It's ten o'clock (son las diez).
___ important to practice every day. (be)|It's/It is|Is,Are,There is|Opinions: It's important to…|Opiniones: It's important to… (es importante…).
How far is ___ from your house to the beach? (pronoun)|it|there,he,its|Distance: How far is it?|La distancia: How far is it?
___ a lot of people at the party. (be, past)|There were|It was,Were,Had|Había = there was / there were.|Había = there was / there were (no "had").
___ a good restaurant near my house. (be)|There's/There is|It's,Is,Has|Hay = there is / there are.|Hay = there is / there are (no "has").
I love this song. ___ beautiful! (be)|It's/It is|Is,Its,There's|Opinion about a thing: It's beautiful.|Opinión sobre una cosa: It's beautiful (no "Is beautiful").
___ easy to get lost in Santiago. (be)|It's/It is|Is,Its,There is|It's + adjective + to…: It's easy to get lost.|It's + adjetivo + to…: It's easy to get lost.
Do you like the city? Yes, ___ very nice. (be)|it's/it is|is,its,there's|Short answer about a thing: Yes, it's very nice.|Respuesta sobre una cosa: Yes, it's very nice.
___ two bathrooms in my apartment. (be)|There are|It has,Has,Are|Hay (plural) = there are.|Hay (plural) = there are (no "has").
Is ___ a bank near here? (pronoun)|there|they,it's,has|Hay…? = Is there…?|¿Hay…? = Is there…?
`},
 {n:3, t:"Object pronouns: me, him, her, us, them", sub:"I call her · I saw him · Help me!", why:"After a verb or a preposition, use an object pronoun: me, you, him, her, it, us, them.", es:"Después de un verbo o una preposición, usa un pronombre de objeto: me, you, him, her, it, us, them.", q:`
I love my sister. I call ___ every day. (she)|her|she,hers,him|she → her (after a verb).|she → her (después del verbo). La llamo = I call her.
Where's Pedro? I need to talk to ___. (he)|him|he,his,her|he → him (after a preposition).|he → him (después de una preposición).
These are my new shoes. Do you like ___? (they)|them|they,their,it|they → them. Shoes = plural.|they → them. Shoes es plural.
Can you help ___, please? (I)|me|I,my,mine|I → me (after a verb).|I → me. Ayúdame = help me.
Our teacher gave ___ a lot of homework. (we)|us|we,our,ours|we → us.|we → us. Nos dio = gave us.
My keys! I can't find ___ anywhere. (they)|them|they,it,their|Keys = plural → them.|Keys es plural → them.
I bought a new phone, but I don't like ___. (it)|it|him,them,its|A thing → it (not him or her).|Una cosa → it (no him ni her, aunque en español sea "lo").
Ana and Tomás are coming. I'll wait for ___. (they)|them|they,their,theirs|they → them (after for).|they → them (después de for).
This gift is from Tomás and ___. (I)|me|I,my,mine|After a preposition (from) → me, even with "and": from Tomás and me.|Después de una preposición (from) → me, aunque haya "and": from Tomás and me.
My grandpa is 90. I visit ___ on Sundays. (he)|him|he,his,her|he → him.|he → him. Lo visito = I visit him.
Laura sent ___ a message last night. (I)|me|I,my,mine|I → me.|I → me. Me mandó = sent me.
Between you and ___, I don't like this. (I)|me|I,my,mine|After between: me.|Después de between: me.
Did you see Marta? Yes, I saw ___ at the gym. (she)|her|she,hers,him|she → her.|she → her. La vi = I saw her.
`},
 {n:4, t:"Where the pronoun goes: after the verb", sub:"I saw him (not I him saw) · Call me tomorrow", why:"In Spanish the pronoun often goes before the verb (lo vi). In English it goes after the verb: I saw him.", es:"En español el pronombre muchas veces va antes del verbo (lo vi). En inglés va después del verbo: I saw him.", q:`
Juan? Yes, ___ yesterday. (him / saw / I)|I saw him|I him saw,I saw he,Saw I him|Lo vi = I saw him. The pronoun goes after the verb.|Lo vi = I saw him. El pronombre va después del verbo.
Your book? ___ on the table. (it / left / I)|I left it|I it left,I left him,Left I it|Lo dejé = I left it.|Lo dejé = I left it.
My parents? ___ every week. (them / I / call)|I call them|I them call,I call they,I call their|Los llamo = I call them.|Los llamo = I call them.
I need your help. Can you ___? (me / help)|help me|me help,help I,helping me|Ayúdame = help me.|Ayúdame = help me.
That song is great. ___ every day. (I / to it / listen)|I listen to it|I it listen to,I listen it,I to it listen|Listen to it: the pronoun goes after to.|Listen to it: el pronombre va después de to.
Carla? ___ last week. (met / her / we)|We met her|We her met,We met she,We met hers|La conocimos = we met her.|La conocimos = we met her.
The kids are hungry. Can you ___? (them / feed)|feed them|them feed,feed they,feed their|Dales de comer = feed them.|Dales de comer = feed them.
Please ___. (me / call / tomorrow)|call me tomorrow|me call tomorrow,call tomorrow me,tomorrow me call|Verb + pronoun + time: call me tomorrow.|Verbo + pronombre + tiempo: call me tomorrow.
This cake is delicious. ___? (it / make / did you)|Did you make it|Did you it make,Did you make him,Did you made it|¿Lo hiciste tú? = Did you make it?|¿Lo hiciste tú? = Did you make it?
I like your shirt. Where ___? (buy / did you / it)|did you buy it|did you it buy,you bought it,did you bought it|¿Dónde la compraste? = Where did you buy it?|¿Dónde la compraste? = Where did you buy it?
My cat is sick, so ___ to the vet. (I'm taking / her)|I'm taking her/I am taking her|I'm her taking,I her am taking,I'm taking she|La llevo = I'm taking her.|La llevo al veterinario = I'm taking her to the vet.
The movie? ___. (it / didn't / I / like)|I didn't like it/I did not like it|I didn't it like,I it didn't like,I didn't like him|No me gustó = I didn't like it.|No me gustó = I didn't like it.
Our neighbors are nice. ___ to dinner. (invited / we / them)|We invited them|We them invited,We invited they,We invited their|Los invitamos = we invited them.|Los invitamos = we invited them.
`},
 {n:5, t:"Two objects: give her the book / give it to her", sub:"Send her an email · Give it to me · Explain it to me", why:"Two objects: give + person + thing (give her the book), or give + thing + to + person (give it to her). With it or them, use to: give it to her.", es:"Dos objetos: give + persona + cosa (give her the book), o give + cosa + to + persona (give it to her). Con it o them, usa to: give it to her.", q:`
Can you give ___? (me / the salt)|me the salt/~the salt to me|the salt me,to me the salt,me to the salt|give + person + thing: give me the salt.|give + persona + cosa: give me the salt.
I sent ___ yesterday. (an email / her)|her an email/~an email to her|an email her,to her an email,her to an email|send + person + thing: I sent her an email.|send + persona + cosa: I sent her an email.
That's my pen! Give ___, please. (it / to me)|it to me/~me it|it me,to me it,me to it|With it: give it to me.|Con it: give it to me. Dámelo = give it to me.
My dad bought ___ for my birthday. (a bike / me)|me a bike/~a bike for me|a bike me,me for a bike,for me a bike|buy + person + thing: he bought me a bike.|buy + persona + cosa: he bought me a bike.
Can you explain ___? (this / to me)|this to me|me this,to me this,me to this|explain + thing + to + person. Never "explain me".|explain + cosa + to + persona. Nunca "explain me".
I told ___. (the truth / him)|him the truth/~the truth to him|the truth him,to him the truth,him to the truth|tell + person + thing: I told him the truth.|tell + persona + cosa: I told him the truth.
She showed ___ on her phone. (us / the photos)|us the photos/~the photos to us|the photos us,to us the photos,us to the photos|show + person + thing: she showed us the photos.|show + persona + cosa: she showed us the photos.
Here's the book. Can you give ___? (it / Ana)|it to Ana|Ana it,it Ana,to Ana it|With it: give it to Ana.|Con it: give it to Ana. Dáselo a Ana = give it to Ana.
Don't forget to send ___! (them / to me)|them to me|to me them,them me,me to them|With them: send them to me.|Con them: send them to me. Mándamelos = send them to me.
Can you lend ___? (your car / me)|me your car/~your car to me|your car me,to me your car,me to your car|lend + person + thing: lend me your car.|lend + persona + cosa: lend me your car.
He said ___ that he was sorry. (to / I)|to me|me,for me,at me|say something to someone. Never "said me".|say algo to alguien. Nunca "said me" (me dijo = he told me / he said to me).
Can you tell ___ about the trip? (we)|us|to us,we,our|tell + person, no to: tell us.|tell + persona, sin to: tell us (no "tell to us").
I'll write ___ tomorrow. (a letter / them)|them a letter/~a letter to them|a letter them,to them a letter,them to a letter|write + person + thing: write them a letter.|write + persona + cosa: write them a letter.
`},
 {n:6, t:"Real life mix", sub:"Everything together, like in a real conversation", why:"Subject + verb + object, never drop the subject, and the pronoun after the verb.", es:"Sujeto + verbo + objeto, nunca omitas el sujeto y el pronombre va después del verbo.", q:`
___ hot today, right? (be)|It's/It is|Is,Makes,Its|Weather → It's hot.|El clima → It's hot (hace calor).
I miss my friends. I want to see ___ soon. (they)|them|they,their,theirs|they → them.|they → them. Quiero verlos = I want to see them.
The keys? ___ in the car. (them / left / I)|I left them|I them left,I left they,I left it|Las dejé = I left them. Keys = plural.|Las dejé = I left them. Keys es plural.
Where ___? (does / work / your sister)|does your sister work|your sister works,works your sister,does work your sister|Question: does + subject + verb.|Pregunta: does + sujeto + verbo.
My boss called ___ this morning. (I)|me|I,my,mine|I → me.|I → me. Me llamó = called me.
Can you send ___? (the report / me)|me the report/~the report to me|the report me,to me the report,me to the report|send + person + thing.|send + persona + cosa.
I love this city. ___ beautiful. (be)|It's/It is|Is,Its,There's|Never drop the subject: It's beautiful.|Nunca omitas el sujeto: It's beautiful.
My mom? ___ on Fridays. (her / visit / I)|I visit her|I her visit,I visit she,I visit hers|La visito = I visit her.|La visito = I visit her.
___ two dogs and a cat in our house. (be)|There are|It has,Has,Are|Hay = there are.|Hay = there are (no "has").
Explain ___ again, please. (it / to me)|it to me|me it,to me it,me to it|explain it to me. Never "explain me".|explain it to me. Nunca "explain me". Explícamelo = explain it to me.
She speaks ___. (very well / English)|English very well|very well English,English very good,English well very|Verb + object + how: speaks English very well.|Verbo + objeto + cómo: speaks English very well.
Did you call ___? (he)|him|he,his,he's|he → him.|he → him. ¿Lo llamaste? = Did you call him?
That movie was great. Did you like ___? (it)|it|him,its,them|A thing → it.|Una cosa → it.
`},
 {n:7, adv:true, t:"⭐ Advanced (bonus, B2–C1)", sub:"turn it off · I find it hard to… · Never have I…", why:"With phrasal verbs the pronoun goes in the middle (turn it off). English uses it as an empty object (I find it hard to…). After never, rarely, not only: question order.", es:"Con phrasal verbs el pronombre va al medio (turn it off). El inglés usa it como objeto vacío (I find it hard to…). Después de never, rarely, not only: orden de pregunta.", q:`
It's too loud. Can you ___? (turn off / it)|turn it off|turn off it,it turn off,turn it of|Phrasal verb + pronoun: the pronoun goes in the middle.|Phrasal verb + pronombre: el pronombre va al medio (turn it off).
That's my jacket! Please ___. (give back / it)|give it back|give back it,it give back,give it to back|Pronoun in the middle: give it back.|Pronombre al medio: give it back.
I don't know this word. I'll ___. (look up / it)|look it up|look up it,look it for,it look up|Pronoun in the middle: look it up.|Pronombre al medio: look it up (lo busco).
The kids are asleep. Don't ___! (wake up / them)|wake them up|wake up them,wake up they,them wake up|Pronoun in the middle: wake them up.|Pronombre al medio: wake them up.
Here's the form. Please ___ and send it back. (fill in / it)|fill it in/~fill it out|fill in it,fill out it,it fill in|Pronoun in the middle: fill it in.|Pronombre al medio: fill it in.
I find ___ hard to wake up early. (pronoun)|it|that,this,its|find it + adjective + to…: I find it hard to…|find it + adjetivo + to…: me cuesta = I find it hard to…
She made ___ clear that she wasn't happy. (pronoun)|it|that,this,its|make it clear that…|make it clear that… (dejó claro que…).
I'd appreciate ___ if you could call me back. (pronoun)|it|you,its,them|I'd appreciate it if… (a polite request).|I'd appreciate it if… (te lo agradecería si…).
Who did you go to the party ___? (preposition)|with|at,in,of|In questions, the preposition often goes at the end: Who did you go with?|En las preguntas la preposición suele ir al final: Who did you go with? (¿Con quién fuiste?)
What are you talking ___? (preposition)|about|at,in,by|Preposition at the end: What are you talking about?|Preposición al final: What are you talking about? (¿De qué hablas?)
Never ___ such a beautiful place. (I / have / seen)|have I seen|I have seen,I seen have,seen I have|After never at the start: question order (have I seen).|Después de never al comienzo: orden de pregunta (have I seen).
Not only ___ late, but he also forgot the tickets. (he / was)|was he|he was,he were,were he|After not only at the start: question order (was he).|Después de not only al comienzo: orden de pregunta (was he).
Rarely ___ coffee after 6 p.m. (I / drink / do)|do I drink|I drink,I do drink,drink I|After rarely at the start: do + subject + verb.|Después de rarely al comienzo: do + sujeto + verbo.
`}
];
WO_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"wo"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const WO_TEST=`
___ every morning. (coffee / drink / I)|I drink coffee|Subject + verb + object.
___ raining again. (be)|It's/It is|Weather needs a subject: It's raining.
I love my sister. I call ___ every day. (she)|her|she → her.
Pedro? ___ yesterday. (him / saw / I)|I saw him|The pronoun goes after the verb.
Can you give ___? (me / the salt)|me the salt/~the salt to me|give + person + thing.
___ a good café near my office. (be)|There's/There is|Hay = there is.
Where's my phone? I can't find ___. (pronoun)|it|A thing → it.
These shoes are great. I love ___. (they)|them|they → them.
Can you explain ___? (this / to me)|this to me|explain + thing + to + person.
Where ___? (you / do / work)|do you work|Question: do + subject + verb.
___ important to sleep well. (be)|It's/It is|It's important to…
My parents? ___ every Sunday. (them / visit / I)|I visit them|The pronoun goes after the verb.
Laura sent ___ a photo. (we)|us|we → us.
She has ___. (dog / a / big)|a big dog|Adjective before the noun.
Can you help ___? (I)|me|I → me.
That's my book. Give ___, please. (it / to me)|it to me/~me it|With it: give it to me.
___. (very much / this song / I like)|I like this song very much/~I very much like this song|Very much goes at the end.
___ a lot of people at the beach yesterday. (be, past)|There were|Había = there were.
How far is ___ to the airport? (pronoun)|it|Distance: How far is it?
I told ___ the truth. (he)|him|he → him.
My cat is sick. I'm taking ___ to the vet. (she)|her|she → her.
What time ___? (start / the class / does)|does the class start|Question: does + subject + verb.
He bought ___ for her birthday. (flowers / her)|her flowers/~flowers for her|buy + person + thing.
Our neighbors are lovely. We invited ___ to dinner. (they)|them|they → them.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"wot-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- There is / there are question bank (A1-A2 friendly, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint */
const TH_STAGES=[
 {n:1, t:"There is / there are", sub:"there's a park, there are two cafés", why:"'Hay' in English: there is + one thing (a/an), there are + two or more. Never 'has' or 'have' for 'hay'.", es:"'Hay' en inglés: there is + una cosa (a/an), there are + dos o más. Nunca uses 'has' o 'have' para decir 'hay'.", q:`
___ a park near my house. (one park)|There is/There's|There are,It has,Is|One thing → There is.|Una cosa → There is: hay un parque.
___ two supermarkets on my street. (two)|There are|There is,It has,Are|Two or more → There are.|Dos o más → There are: hay dos supermercados.
In my city, ___ a lot of museums. (many)|there are|there is,has,it have|Many museums (plural) → there are. Not 'has'.|Muchos museos (plural) → there are. No uses 'has' para 'hay'.
___ a cat on the sofa. (one)|There is/There's|There are,It has,Has|One cat → There is.|Un gato → There is.
___ some books on the table. (plural)|There are|There is,Has,Are|Books (plural) → There are.|Books (plural) → There are.
___ an apple in my bag. (one)|There is/There's|There are,Has,It is|One thing → There is.|Una cosa → There is.
___ three bedrooms in the apartment. (three)|There are|There is,It has three,Has|Three → There are.|Tres → There are.
___ some milk in the fridge. (milk = uncountable)|There is/There's|There are,Has,It have|Milk can't be counted → There is (some milk).|La leche no se cuenta → There is (some milk).
___ many people at the party. (many)|There are|There is,It has,Have|People is plural → There are.|People es plural → There are.
___ a problem with my computer. (one)|There is/There's|There are,Has,It has a|One problem → There is.|Un problema → There is.
___ two students from Brazil in my class. (two)|There are|There is,Have,Has|Two → There are.|Dos → There are.
___ a lot of traffic today. (traffic = uncountable)|There is/There's|There are,Has,It have|Traffic can't be counted → There is.|Traffic no se cuenta → There is.
___ a good restaurant in this neighborhood. (one)|There is/There's|There are,Has,It have|One → There is.|Uno → There is.
In Chile ___ many volcanoes. (many)|there are|there is,has,have|Many volcanoes → there are.|Muchos volcanes → there are.
`},
 {n:2, t:"Negatives: there isn't / there aren't", sub:"there isn't any milk", why:"There isn't (a/any) + one thing. There aren't (any) + plural. Use any in negatives.", es:"There isn't (a/any) + una cosa. There aren't (any) + plural. En negativo se usa any: no hay → there isn't / there aren't.", q:`
___ any milk in the fridge. (negative)|There isn't/There is not|There aren't,There don't,Hasn't|Milk (uncountable) → There isn't any.|Milk (no se cuenta) → There isn't any.
___ any chairs in the room. (negative)|There aren't/There are not|There isn't,There don't,Haven't|Chairs (plural) → There aren't any.|Chairs (plural) → There aren't any.
___ a bank near here. (negative)|There isn't/There is not|There aren't,There don't is,Hasn't|One bank → There isn't a.|Un banco → There isn't a.
___ many people today. (negative)|There aren't/There are not|There isn't,There don't,Hasn't|People (plural) → There aren't.|People (plural) → There aren't.
___ any problems. Everything is OK. (negative)|There aren't/There are not|There isn't,There don't,Haven't|Problems (plural) → There aren't any.|Problems (plural) → There aren't any.
There aren't ___ eggs. We need to buy some. (any / some)|any|some,a,no any|Negative → any.|En negativo → any.
There isn't ___ sugar in my coffee. (any / some)|any|some,a,an|Negative → any.|En negativo → any.
___ a supermarket in my village. (negative)|There isn't/There is not|There aren't,Hasn't,There don't|One → There isn't.|Uno → There isn't.
___ any good movies on TV tonight. (negative)|There aren't/There are not|There isn't,There don't,Hasn't|Movies (plural) → There aren't.|Movies (plural) → There aren't.
___ time to talk now. Sorry! (negative)|There isn't/There is not|There aren't,There don't,Hasn't|Time (uncountable) → There isn't.|Time (no se cuenta) → There isn't.
___ any windows in the bathroom. (negative)|There aren't/There are not|There isn't,Hasn't,There don't|Windows (plural) → There aren't.|Windows (plural) → There aren't.
There's no milk. = There isn't ___ milk. (same meaning)|any|some,no,a|There's no = There isn't any.|There's no = There isn't any: no hay leche.
___ a bus after midnight. (negative)|There isn't/There is not|There aren't,There don't,Hasn't|One bus → There isn't.|Un bus → There isn't.
___ enough chairs for everyone. (negative)|There aren't/There are not|There isn't,There don't,Haven't|Chairs (plural) → There aren't.|Chairs (plural) → There aren't.
`},
 {n:3, t:"Questions: Is there…? Are there…?", sub:"Is there a bank near here?", why:"Questions: Is there + one thing? Are there + plural? Short answers: Yes, there is. / No, there aren't.", es:"Preguntas: Is there + una cosa? Are there + plural? (¿Hay…?) Respuestas cortas: Yes, there is. / No, there aren't.", q:`
___ a bank near here? (one)|Is there|Are there,There is,Has|One bank → Is there…?|Un banco → Is there…? (¿Hay un banco…?)
___ any good restaurants in this area? (plural)|Are there|Is there,There are,Have|Restaurants (plural) → Are there…?|Restaurants (plural) → Are there…?
___ any milk left? (uncountable)|Is there|Are there,There is,Has|Milk → Is there…?|Milk → Is there…?
How many people ___ in your family? (question)|are there/~are|there are,is there,have|How many + plural → are there?|How many + plural → are there?
Is there a pharmacy on this street? Yes, ___. (short answer)|there is|there's,it is,is there|Short answer: Yes, there is. (Not 'there's'.)|Respuesta corta: Yes, there is. (No 'there's'.)
Are there any questions? No, ___. (short answer)|there aren't/there are not|there isn't,they aren't,aren't there|Short answer: No, there aren't.|Respuesta corta: No, there aren't.
___ a problem? You look worried. (one)|Is there|Are there,There is,Has|One problem → Is there…?|Un problema → Is there…?
___ any tickets for tonight? (plural)|Are there|Is there,There are,Have|Tickets (plural) → Are there…?|Tickets (plural) → Are there…?
How much water ___ in the bottle? (uncountable)|is there/~is|are there,there is,has|How much + uncountable → is there?|How much + no contable → is there?
Is there any coffee? No, ___. (short answer)|there isn't/there is not|there aren't,it isn't,isn't there|Short answer: No, there isn't.|Respuesta corta: No, there isn't.
___ a gym in your building? (one)|Is there|Are there,There is,Has|One gym → Is there…?|Un gimnasio → Is there…?
Are there many tourists in summer? Yes, ___. (short answer)|there are|there is,they are,are there|Short answer: Yes, there are.|Respuesta corta: Yes, there are.
___ any shops open on Sunday? (plural)|Are there|Is there,There are,Have|Shops (plural) → Are there…?|Shops (plural) → Are there…?
What ___ in the box? (one thing, unknown)|is there/~is|are there,there is,has|What + is there?|What is there…? (¿Qué hay…?)
`},
 {n:4, t:"Past: there was / there were", sub:"there was a party, there were 20 people", why:"'Había / hubo': there was + one thing, there were + plural. Negatives: wasn't / weren't. Questions: Was there…? Were there…?", es:"'Había / hubo': there was + una cosa, there were + plural. Negativo: wasn't / weren't. Preguntas: Was there…? Were there…?", q:`
___ a party at my house last night. (past, one)|There was|There were,There is,Had|Past + one → There was.|Pasado + uno → There was: hubo una fiesta.
___ twenty people at the party. (past, plural)|There were|There was,There are,Had|Past + plural → There were.|Pasado + plural → There were: había veinte personas.
___ a lot of traffic this morning. (past, uncountable)|There was|There were,There is,Had|Traffic → There was.|Traffic → There was.
When I was a kid, ___ a big tree in our garden. (past, one)|there was|there were,there is,had|Past + one → there was.|Pasado + uno → there was.
___ many cars in the 1950s. (past, negative, plural)|There weren't/There were not|There wasn't,There didn't,Didn't have|Past + plural, negative → There weren't.|Pasado + plural, negativo → There weren't.
___ any food left at the end. (past, negative, uncountable)|There wasn't/There was not|There weren't,There didn't,Didn't have|Food → There wasn't.|Food → There wasn't.
___ a problem with your flight? (past question, one)|Was there|Were there,There was,Had|Past question + one → Was there…?|Pregunta pasada + uno → Was there…?
___ many people at the concert? (past question, plural)|Were there|Was there,There were,Had|Past question + plural → Were there…?|Pregunta pasada + plural → Were there…?
Was there a lot of snow? Yes, ___. (short answer)|there was|there were,it was,was there|Short answer: Yes, there was.|Respuesta corta: Yes, there was.
Were there any messages for me? No, ___. (short answer)|there weren't/there were not|there wasn't,they weren't,weren't there|Short answer: No, there weren't.|Respuesta corta: No, there weren't.
___ an accident on the highway yesterday. (past, one)|There was|There were,There is,Had|Past + one → There was.|Pasado + uno → There was: hubo un accidente.
In my old school, ___ only two computers. (past, plural)|there were|there was,there are,had|Past + plural → there were.|Pasado + plural → there were.
___ any wifi at the hotel. (past, negative)|There wasn't/There was not|There weren't,There didn't,Didn't have|Wifi → There wasn't.|Wifi → There wasn't.
How many students ___ in your class last year? (past question)|were there/~were|there were,was there,had|How many + plural, past → were there?|How many + plural, pasado → were there?
`},
 {n:5, t:"Future: there will be", sub:"there will be a meeting, there won't be time", why:"'Habrá': there will be (one or many, it doesn't change!). Negative: there won't be. Question: Will there be…? Never 'there doesn't will be'.", es:"'Habrá': there will be (uno o muchos, ¡no cambia!). Negativo: there won't be. Pregunta: Will there be…? Nunca 'there doesn't will be'.", q:`
___ a meeting tomorrow at 10. (future)|There will be/There'll be|There is going,There will,Will be|Future → There will be.|Futuro → There will be: habrá una reunión.
___ a lot of people at the concert. (future, plural)|There will be/There'll be|There wills be,There will are,Will have|Future → There will be (even with plural!).|Futuro → There will be (¡también con plural!).
Don't worry, ___ a problem. (future, negative)|there won't be/there will not be|there doesn't will be,there won't,there isn't will be|Future negative → there won't be. Not 'there doesn't will be'.|Futuro negativo → there won't be. No 'there doesn't will be'.
___ time to see everything. The trip is too short. (future, negative)|There won't be/There will not be|There doesn't will be,There won't,There not will be|Future negative → There won't be.|Futuro negativo → There won't be.
___ food at the party? (future question)|Will there be|There will be,Will be there,Is there will|Future question → Will there be…?|Pregunta futura → Will there be…? (¿Habrá…?)
Will there be any tickets left? Yes, ___. (short answer)|there will|there will be,it will,will there|Short answer: Yes, there will.|Respuesta corta: Yes, there will.
I think ___ more electric cars in 2030. (future, plural)|there will be/there'll be|there will are,there are will,will have|Future → there will be.|Futuro → there will be.
___ any classes next Monday. It's a holiday. (future, negative)|There won't be/There will not be|There don't will be,There won't,There aren't will be|Future negative → There won't be.|Futuro negativo → There won't be.
Look at those clouds. There's going ___ a storm. (going to)|to be|be,to have,will be|There's going to be = there will be (when you can see it coming).|There's going to be = va a haber (cuando lo ves venir).
___ going to be a big party on Saturday. (going to)|There's/There is|It's,There are,Is|There is going to be…|There is going to be… (va a haber).
Will there be parking at the hotel? No, ___. (short answer)|there won't/there will not|there won't be,it won't,won't there|Short answer: No, there won't.|Respuesta corta: No, there won't.
___ a test at the end of the course? (future question)|Will there be|There will be,Will be there,Is there will|Future question → Will there be…?|Pregunta futura → Will there be…?
In the future, ___ flying cars. (future, plural)|there will be/there'll be|there will are,there wills be,will have|Future → there will be.|Futuro → there will be.
___ enough chairs for everyone? (future question)|Will there be|There will be,Will be there,Are there will|Future question → Will there be…?|Pregunta futura → Will there be…?
`},
 {n:6, t:"Mix it up", sub:"now, before and later", why:"Look at the time: now → is/are, past → was/were, future → will be. Then: one thing or many?", es:"Mira el tiempo: ahora → is/are, pasado → was/were, futuro → will be. Luego: ¿una cosa o varias?", q:`
Yesterday ___ a big storm. (past)|there was|there were,there is,had|Yesterday + one → there was.|Ayer + uno → there was.
Right now ___ three people in the office. (now)|there are|there is,there were,has|Now + plural → there are.|Ahora + plural → there are.
Tomorrow ___ a test. (future)|there will be/there'll be|there is will,there will,will have|Tomorrow → there will be.|Mañana → there will be.
Last year ___ any good concerts here. (past, negative)|there weren't/there were not|there wasn't,there didn't,there aren't|Past + plural, negative → there weren't.|Pasado + plural, negativo → there weren't.
Next week ___ a class on Friday. It's a holiday. (future, negative)|there won't be/there will not be|there doesn't will be,there isn't,there won't|Future negative → there won't be.|Futuro negativo → there won't be.
___ a doctor here? It's an emergency! (now, question)|Is there|Are there,Was there,Has|Now + one, question → Is there…?|Ahora + uno, pregunta → Is there…?
In 1990, ___ no cell phones. (past)|there were|there was,there are,had|Past + plural → there were.|Pasado + plural → there were.
___ a lot of noise last night. Did you hear it? (past)|There was|There were,There is,Had|Noise (uncountable), past → There was.|Noise (no se cuenta), pasado → There was.
How many people ___ at the wedding next month? (future question)|will there be/~will be|there will be,will be there,are there will|Future question → will there be?|Pregunta futura → will there be?
___ any coffee? I need some! (now, question)|Is there|Are there,Was there,Has|Coffee (uncountable) → Is there…?|Coffee (no se cuenta) → Is there…?
My city is small. ___ many things to do. (now, negative)|There aren't/There are not|There isn't,There don't,Hasn't|Now + plural, negative → There aren't.|Ahora + plural, negativo → There aren't.
When I arrived, ___ anyone at home. (past, negative)|there wasn't/there was not|there weren't,there didn't,there isn't|Anyone → singular → there wasn't.|Anyone → singular → there wasn't.
___ a new mall in my neighborhood next year. (future)|There will be/There'll be|There is will,There will,Will have|Next year → There will be.|El próximo año → There will be.
___ any problems with the order? (past question)|Were there|Was there,Are there,Had|Past + plural, question → Were there…?|Pasado + plural, pregunta → Were there…?
`},
 {n:7, t:"Tell the story", sub:"my neighborhood, 10 blanks", story:true, why:"Now → is/are, past → was/were, future → will be. One thing or many? Negatives with any.", es:"Ahora → is/are, pasado → was/were, futuro → will be. ¿Una cosa o varias? Negativos con any.", q:`
#My neighborhood
I live in Ñuñoa. ___ a big park near my apartment. (now, one)|There is/There's|There are,It has,Has
___ also many small cafés on my street. (now, plural)|There are|There is,Has,Have
Ten years ago, ___ any cafés here. (past, negative, plural)|there weren't/there were not|there wasn't,there didn't,there aren't
___ only an old bakery and a small shop. (past)|There were/There was|There had,There is,Had
___ a metro station either. (past, negative, one)|There wasn't/There was not|There weren't,There didn't,There isn't
Now ___ a new station, so it's easy to go downtown. (now, one)|there is/there's|there are,has,there was
But ___ a lot of traffic in the mornings. (now, uncountable)|there is/there's|there are,has,there were
Next year ___ a new library. (future)|there will be/there'll be|there is will,there will,will have
I hope ___ more trees too. (future, plural)|there will be/there'll be|there will are,there wills be,will have
And you? ___ a park near your house? (now, question)|Is there|Are there,There is,Has
#The party
Last Saturday ___ a party at Sofía's house. (past, one)|there was|there were,there is,had
___ about thirty people. (past, plural)|There were|There was,There are,Had
___ a lot of food: empanadas, pizza and cake. (past, uncountable)|There was|There were,There is,Had
But ___ any ice for the drinks! (past, negative)|there wasn't/there was not|there weren't,there didn't,there isn't
___ a shop open at that time? (past question, one)|Was there|Were there,Is there,Had
Yes, ___, so I went to buy some. (short answer)|there was|there were,it was,was there
When I came back, ___ music and everyone was dancing. (past, uncountable)|there was|there were,there is,had
___ a problem with the neighbors? No, they came to the party too! (past question)|Was there|Were there,Is there,Had
Sofía says ___ another party in December. (future)|there will be/there'll be|there is will,there will,will have
I'm sure ___ enough ice next time! (future)|there will be/there'll be|there will,there is will,will have
`},
 {n:8, adv:true, t:"Advanced: there seems to be, there's been…", sub:"there must be, there used to be, there's no point", why:"There is/are at B2–C1: with modals, seem, used to and the present perfect.", es:"There is/are nivel B2–C1: con modales, seem, used to y el present perfect.", q:`
There ___ to be a problem with the Wi-Fi. (seem)|seems|seem,are seem,seeming|There seems to be + singular.|There seems to be + singular = parece que hay.
There ___ a lot of changes since you left. (be, present perfect)|have been|has been,were being,are been|Present perfect + plural: there have been.|Present perfect + plural: there have been.
There ___ an accident on the highway. Traffic is terrible. (be)|has been/'s been/~was|have been,is been,was being|There has been = news with a result now.|There has been = noticia con un resultado ahora.
There ___ be a cinema here, but now it's a supermarket.|used to|use to,was used to,would|There used to be = it existed in the past, not now.|There used to be = antes había, ahora no.
There's no point ___ about it now. (worry)|worrying/in worrying|to worry,worry,worried|There's no point (in) + -ing.|There's no point (in) + -ing = no tiene sentido.
There ___ have been a mistake. My name isn't on the list. (I'm almost sure)|must|musts,must to,can|There must have been = I'm almost sure it happened.|There must have been = estoy casi seguro de que pasó.
There's bound ___ traffic at this time. (be)|to be|be,being,been|There's bound to be = there will definitely be.|There's bound to be = seguro que va a haber.
There ___ (not / be) enough time, so we stopped.|wasn't/was not|weren't,isn't,hasn't|Time is uncountable → there wasn't.|Time es incontable → there wasn't.
There ___ going to be a party on Friday.|is/'s|are,will,has|Future plan: there is going to be.|Plan futuro: there is going to be.
I don't think there ___ any milk left.|is/'s|are,has,have|Milk is uncountable → is.|Milk es incontable → is.
There ___ fewer people at the meeting than we expected.|were|was,had,is|People is plural, and it's the past → were.|People es plural y es pasado → were.
There ___ no way I'm going out in this rain.|is/'s|are,be,has|There's no way… = it won't happen.|There's no way… = de ninguna manera.
`}
];
TH_STAGES.forEach(st=>{
  if(st.story){ st.stories=[]; let cur=null, k=0; st.items=[]; st.q.trim().split("\n").forEach(l=>{ if(l.startsWith("#")){ cur={title:l.slice(1).trim(),items:[]}; st.stories.push(cur); return; } const p=l.split("|").map(x=>x.trim()); const it={id:"th"+st.n+"-"+(k++), st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es, story:cur.title}; cur.items.push(it); st.items.push(it); }); delete st.q; return; }
  st.items=st.q.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"th"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const TH_TEST=`
___ a supermarket near my house. (now, one)|There is/There's|One → There is.
___ two bathrooms in the apartment. (now, plural)|There are|Plural → There are.
In my city ___ many parks. (now, plural)|there are|Not 'has': there are.
___ any milk. (now, negative)|There isn't/There is not|Milk → There isn't any.
___ any eggs. (now, negative)|There aren't/There are not|Eggs → There aren't any.
___ a bank near here? (question, one)|Is there|One → Is there…?
___ any good cafés here? (question, plural)|Are there|Plural → Are there…?
Is there a gym? Yes, ___. (short answer)|there is|Yes, there is.
Are there any tickets? No, ___. (short answer)|there aren't/there are not|No, there aren't.
___ a party last night. (past, one)|There was|Past + one → There was.
___ a lot of people at the concert. (past, plural)|There were|Past + plural → There were.
___ any wifi at the hotel. (past, negative)|There wasn't/There was not|Past, negative → There wasn't.
___ many students in class yesterday. (past, negative, plural)|There weren't/There were not|Past + plural, negative → There weren't.
___ a problem with the flight? (past question)|Was there|Past + one → Was there…?
___ a meeting tomorrow. (future)|There will be/There'll be|Future → There will be.
___ a problem. Don't worry. (future, negative)|There won't be/There will not be|Not 'there doesn't will be' → There won't be.
___ food at the party? (future question)|Will there be|Future question → Will there be…?
Look at the sky. There's going ___ a storm. (going to)|to be|There's going to be.
How many people ___ in your family? (now, question)|are there/~are|How many + plural → are there?
___ some water in the bottle. (now, uncountable)|There is/There's|Water → There is.
Ten years ago ___ a metro station here. (past, negative)|there wasn't/there was not|Past + one, negative → there wasn't.
Next year ___ more buses. (future, plural)|there will be/there'll be|Future → there will be (same for plural).
___ time to finish. Hurry! (now, negative)|There isn't/There is not|Time → There isn't.
Were there any messages? Yes, ___. (short answer)|there were|Yes, there were.
How much money ___ in your wallet? (now, question)|is there/~is|How much → is there?
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"tht-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Job interviews (English for Specific Purposes) question bank (B1 to C1, Spanish help on every question) ----------
   same format as the grammar banks: sentence with ___ | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   a line that starts with * is always multiple choice (whole sentences to choose from); its wrong options never contain commas
   8 stages, no ⭐ Advanced stage and no buddy toy (Noa, Nov 21 2026: not everyone needs interview prep) */
const INT_STAGES=[
 {n:1, t:"Tell me about yourself", sub:"I've been working as… · I'm responsible for… · I'm currently…", why:"Talk about your career with the present simple (your job now), the present continuous (these days) and the present perfect (from the past until now).", es:"Habla de tu carrera con el presente simple (tu trabajo actual), el presente continuo (estos días) y el present perfect (desde el pasado hasta ahora).", q:`
I ___ as a project manager for three years. (work)|have been working/'ve been working/~have worked/~'ve worked|am working,work,have been work|Started in the past and still true → have been working + for.|Empezó en el pasado y sigue → have been working + for.
Currently, I ___ for a logistics company in Santiago. (work)|work/~am working/~'m working|worked,have work,working|Your job now → present simple: I work for…|Tu trabajo actual → presente simple: I work for…
I'm ___ for a team of five people. (responsable)|responsible|in charge,the responsible,responsable|Be responsible for + people or tasks (in charge takes "of").|Ser responsable de → be responsible for (in charge va con "of").
I ___ in marketing since 2019. (be)|have been/'ve been|am,was,have be|since + a year → present perfect.|since + un año → present perfect.
I ___ a degree in Civil Engineering. (have)|have/~'ve got/~have got|has,am having,having|Your degree → I have a degree in…|Tu título → I have a degree in…
*(Interviewer: "So, tell me about yourself.") ___|I'm a civil engineer with five years of experience in construction.|My name is Pedro and I have 30 years.,I am engineer since five years.,I have five years working of engineer.|Start with who you are professionally and your experience. Your age isn't needed (and in English you ARE 30, you don't HAVE 30).|Empieza con quién eres profesionalmente y tu experiencia. Tu edad no hace falta (y en inglés se dice I AM 30).
Right now, I ___ my Master's degree part-time. (do)|'m doing/am doing|do,doing,have do|Something in progress these days → present continuous.|Algo en progreso estos días → presente continuo.
I have experience ___ customer service. (en)|in/~with|on,at,about|experience in + an area.|experiencia en → experience in.
I ___ for this company since I finished university. (work)|have worked/'ve worked/have been working/'ve been working|work,worked,am working|since + a moment in the past → present perfect.|since + un momento del pasado → present perfect.
I have five years ___ experience in sales. (de)|of|with,in,the|years of experience (not "years working").|años de experiencia → years of experience.
I'm ___ in data analysis. (especializado)|specialized/specialised|specialist,special,speciality|I'm specialized in… (or: I specialize in…).|Estoy especializado en → I'm specialized in…
At the moment, I ___ for new opportunities in the tech industry. (look)|'m looking/am looking|look,looking,have look|Right now → present continuous.|Ahora mismo → presente continuo.
`},
 {n:2, t:"Your experience and results", sub:"I led a team · We increased sales by 20% · I've finished three projects", why:"A finished job or time → past simple (I led, I managed). Until now → present perfect (I've finished). Results: increase / reduce BY + a number.", es:"Un trabajo o tiempo terminado → pasado simple (I led, I managed). Hasta ahora → present perfect (I've finished). Resultados: increase / reduce BY + un número.", q:`
In my last job, I ___ a team of eight people. (lead)|led|leaded,have led,lead|A finished job → past simple. lead → led.|Un trabajo terminado → pasado simple. lead → led.
Last year, we ___ sales by 20%. (increase)|increased|have increased,increase,increased of|Last year → past simple. Increase BY + a percentage.|Last year → pasado simple. Increase BY + un porcentaje.
Sales went up ___ 20% after the campaign. (en)|by|in,of,on|go up / increase BY + a percentage.|subir un 20% → go up BY 20%.
I ___ three big projects so far this year. (finish)|have finished/'ve finished|finished,finish,am finishing|so far → present perfect.|so far (hasta ahora) → present perfect.
When I was at my last company, I ___ a new payment system. (implement)|implemented|have implemented,implement,implementing|A finished period (when I was at…) → past simple.|Un período terminado (when I was at…) → pasado simple.
I ___ with international clients many times. (work)|have worked/'ve worked/~worked|work,am working,working|Experience until now → present perfect.|Experiencia hasta ahora → present perfect.
*Which sounds stronger in an interview?|I managed a budget of $2 million.|I was in a budget of $2 million.,I made the budget of $2 million things.,I did a budget management of $2 million.|Use strong action verbs: managed, led, created, improved.|Usa verbos de acción fuertes: managed, led, created, improved.
I ___ the onboarding process, so new employees learned faster. (improve)|improved|improve,have improve,improving|A past action → improved.|Una acción pasada → improved.
We reduced costs ___ 15%. (en)|by|in,on,to the|reduce BY a percentage.|reducir un 15% → reduce BY 15%.
I ___ responsible for hiring new staff in 2022. (be)|was|have been,am,were|2022 → past simple.|2022 → pasado simple.
Since I joined the company, I ___ two promotions. (get)|have got/have gotten/'ve got/'ve gotten|got,get,am getting|Since I joined → present perfect.|Since I joined (desde que entré) → present perfect.
*A strong way to finish a story about a result:|As a result, customer complaints dropped by 30%.|As result the complaints dropped in 30%.,Like result complains dropped 30% less.,In result customer complaints went down of 30%.|"As a result" + a number makes your answer memorable.|"As a result" + un número hace tu respuesta memorable.
`},
 {n:3, t:"Telling a work story", sub:"At the time… · While I was working… · As a result…", why:"Tell a story in order: the situation (past simple and past continuous), what you did (first, then, after) and the result (as a result, in the end).", es:"Cuenta una historia en orden: la situación (pasado simple y continuo), lo que hiciste (first, then, after) y el resultado (as a result, in the end).", q:`
___ the time, I was working as a sales assistant. (En ese momento)|At|In,On,By|At the time = en ese momento.|En ese momento → At the time.
We had a big problem: the client ___ to cancel the contract. (want)|wanted|want,wanting,has wanted|A past story → past simple.|Una historia pasada → pasado simple.
While I ___ on the report, my manager called me. (work)|was working/~worked|am working,have worked,was work|Background action in progress → past continuous.|Una acción de fondo en progreso → pasado continuo.
___, I talked to the client to understand the problem. (primero)|First/First of all/Firstly|In first,Firstly of all,On first|First / First of all = primero (for steps).|Primero (para pasos) → First / First of all.
___ I offered a discount, they agreed to stay. (después de que)|After/~Once/~When|Before of,After of,Then|After + an action.|Después de que → After + acción.
___, we kept the client and sales grew 10%. (como resultado)|As a result/~In the end|As result,Like a result,For result|As a result = como resultado.|Como resultado → As a result (con "a").
I decided ___ a meeting with the whole team. (organize)|to organize/to organise|organize,organizing,for organize|decide + to + verb.|decide + to + verbo.
In the end, the project ___ on time. (finish)|finished/was finished|has finished,finish,finishing|In the end → past simple.|In the end (al final) → pasado simple.
The situation was difficult ___ we only had two weeks. (porque)|because/~as/~since|so,for that,why|because + the reason.|porque → because + la razón.
We only had two weeks, ___ I made a clear plan. (así que)|so|because,why,for|so = así que / por eso.|Así que / por eso → so.
*(Interviewer: "Tell me about a challenge you faced.") Best first sentence:|In my last job, we had a serious problem with a supplier.|In my last job we have had a serious problem with a supplier ago.,The last job I had a problem serious with a supplier.,When I was in my last job I am having a problem with supplier.|Start by setting the scene in the past simple.|Empieza describiendo la situación en pasado simple.
I ___ that experience a lot. It taught me to stay calm. (learn)|learned from/learnt from|learned of,learned,have learn from|learn FROM an experience.|aprender de una experiencia → learn FROM.
`},
 {n:4, t:"Strengths and weaknesses", sub:"I'm detail-oriented · I work well under pressure · I tend to…", why:"Describe yourself with the right words and prepositions (good at, under pressure, describe me as), then back it up with an example.", es:"Descríbete con las palabras y preposiciones correctas (good at, under pressure, describe me as) y luego dalo con un ejemplo.", q:`
I'm very ___. I always double-check my work. (detallista)|detail-oriented/detail oriented|detailist,detallist,detailed person|detallista → detail-oriented (not "detailist").|Detallista → detail-oriented (no "detailist").
One of my strengths ___ communication. (be)|is|are,it's,have|One of my strengths IS… (one = singular).|One of my strengths IS… (one = singular).
I work well ___ pressure. (bajo)|under|with,in,on|work well under pressure.|trabajar bien bajo presión → under pressure.
I'm good ___ solving problems. (en)|at|in,for,on|good AT + -ing.|bueno para → good AT.
I'm good at ___ with difficult customers. (deal)|dealing|deal,to deal,dealt|good at + verb-ing.|good at + verbo con -ing.
I tend ___ too much on details. (focus)|to focus|focus,for focus,focusing in|tend to + verb.|tiendo a → tend to + verbo.
I ___ on my public speaking. I joined a course last month. (work)|'ve been working/have been working/'m working/am working|working,works,have work|Something you're improving these days → present perfect continuous or present continuous.|Algo que estás mejorando estos días → present perfect continuous o presente continuo.
*Which is the best way to talk about a weakness?|Sometimes I find it hard to delegate, but I'm learning to trust my team.|My weakness is that I am too much perfectionist.,I have a weakness in delegate tasks.,Sometimes is difficult for me delegate.|Name one real weakness + what you're doing about it. Watch the grammar: too much + adjective is wrong, and "it" can't disappear.|Nombra una debilidad real + qué haces para mejorarla. Ojo: "too much perfectionist" está mal y el "it" no puede desaparecer.
I'm a fast ___. (learn)|learner|learn,learning,learned|I'm a fast learner = aprendo rápido.|Aprendo rápido → I'm a fast learner.
My colleagues would describe me ___ reliable and friendly. (como)|as|like,how,that|describe someone AS + adjective.|describir a alguien como → describe someone AS.
I'm a very ___ person. (responsable)|responsible|responsable,responsability,responsibly|English: responsible (with -ible).|En inglés: responsible (con -ible).
I always ___ problems before they become big. (try / anticipate)|try to anticipate|try anticipate,try for anticipate,am try to anticipate|try + to + verb.|try + to + verbo.
`},
 {n:5, t:"\"What would you do if…?\"", sub:"If a client was angry, I would… · If I were you, I'd…", why:"Hypothetical questions use the second conditional: If + past simple, … would + verb.", es:"Las preguntas hipotéticas usan el segundo condicional: If + pasado simple, … would + verbo.", q:`
If a client ___ angry, I would listen first. (be)|was/were|is,would be,will be|If + past (was / were), … would.|If + pasado (was / were), … would.
If I disagreed with my manager, I ___ to them in private. (talk)|would talk/'d talk|will talk,talk,talked|An imagined situation → would + verb.|Una situación imaginada → would + verbo.
What ___ if you missed a deadline? (you / do)|would you do|will you do,you would do,did you do|What would you do if…? (question order).|What would you do if…? (orden de pregunta).
If I ___ the answer, I would ask a colleague. (not know)|didn't know/did not know|don't know,wouldn't know,not knew|If + past negative → didn't know.|If + pasado negativo → didn't know.
If I were you, I ___ for more information. (ask)|would ask/'d ask|will ask,asked,ask|If I were you → would.|If I were you (yo que tú) → would.
I would tell my manager immediately if I ___ a mistake. (make)|made|make,would make,will make|… if + past simple.|… if + pasado simple.
If two colleagues ___, I'd help them find a solution together. (argue)|argued/were arguing|argue,would argue,will argue|If + past.|If + pasado.
*(Interviewer: "What would you do if you had too much work?") Best start:|I would prioritize the most urgent tasks.|I will prioritize the most urgent tasks if I would have.,I prioritize the urgents tasks.,I would to prioritize the most urgent tasks.|Answer with I would + base verb.|Responde con I would + verbo base.
If I ___ more time, I'd take a leadership course. (have)|had|have,would have,will have|If + past simple.|If + pasado simple.
___ were in that situation, I'd stay calm. (Si yo)|If I|If I'm,When I,If I would|If I were… (not "If I would").|Si yo estuviera… → If I were (no "If I would").
I wouldn't ___ the client anything without checking first. (promise)|promise|to promise,promised,promising|would / wouldn't + base verb.|would / wouldn't + verbo base.
In that case, I ___ my team leader for advice. (ask)|would ask/'d ask|will asked,would asked,asking|would + base verb.|would + verbo base.
`},
 {n:6, t:"Goals and the future", sub:"I'd like to… · I'm hoping to… · I see myself…", why:"Talk about your goals with I'd like to, I'm hoping to, I'm planning to and I see myself + -ing. Watch the small words: to, in, myself.", es:"Habla de tus metas con I'd like to, I'm hoping to, I'm planning to y I see myself + -ing. Ojo con las palabras chicas: to, in, myself.", q:`
In five years, I'd like ___ a team. (lead)|to lead|lead,leading,for lead|I'd like + to + verb.|I'd like + to + verbo.
I'm hoping ___ my English to C1. (improve)|to improve|improve,improving,for improve|hope + to + verb.|hope + to + verbo.
I see ___ in a management position. (me)|myself|me,my self,mine|I see myself… = me veo…|Me veo… → I see myself…
My goal is ___ an expert in cybersecurity. (become)|to become/~becoming|become,for become,to becoming|My goal is to + verb.|Mi meta es… → My goal is to + verbo.
I'm really interested ___ growing with this company. (en)|in|on,for,to|interested IN + -ing.|interesado en → interested IN.
I'd love to ___ more about the role. (learn)|learn|learning,learned,to learn|I'd love to + base verb.|I'd love to + verbo base.
I ___ available to start in January. (be)|am/'m/~would be/~will be|have,being,is|I am available to start…|Estoy disponible → I am available.
Long term, I want to ___ into a strategy role. (move)|move|moving,moved,to move|want to + base verb.|want to + verbo base.
*(Interviewer: "Where do you see yourself in five years?") Best start:|I'd like to be leading projects and growing with the company.|I will see me in a big position.,I see me working here five years more.,In five years I would like be a manager.|I'd like to be + -ing sounds natural and positive.|I'd like to be + -ing suena natural y positivo.
I'm looking forward to ___ from you. (hear)|hearing|hear,heard,hears|look forward to + -ing.|look forward to + verbo con -ing.
I'm planning ___ a certification next year. (get)|to get/~on getting|get,getting,for get|plan + to + verb.|plan + to + verbo.
This role would help me ___ my skills. (develop)|develop/to develop|developing,developed,for develop|help + (to) + verb.|help + (to) + verbo.
`},
 {n:7, t:"Buying time and staying calm", sub:"That's a great question · Could you rephrase that? · Just to make sure…", why:"It's OK not to answer immediately. Use a short phrase to think, ask them to repeat, or check that you understood.", es:"Está bien no responder al tiro. Usa una frase corta para pensar, pide que repitan o confirma que entendiste.", q:`
*You need a few seconds to think:|That's a great question. Let me think for a second.|Wait wait. I am thinking.,Is a good question. Let me to think.,Ehhh good question I think it.|Thank them for the question, then ask for a moment.|Agradece la pregunta y pide un momento.
*You didn't understand the question:|Sorry, could you repeat the question, please?|Can you say me again?,Repeat please the question.,What? Again please.|Could you repeat…, please? is polite and natural.|Could you repeat…, please? es educado y natural.
Could you ___ that? I'm not sure I understood. (decirlo de otra forma)|rephrase|rephrasing,re-say,explain me|rephrase = say it in other words.|Decirlo de otra forma → rephrase.
Just to make sure I ___, you mean the sales team? (understand)|understand/understood/~'ve understood|understanding,understands,am understand|Just to make sure I understand… = para asegurarme de que entendí…|Para asegurarme de que entendí → Just to make sure I understand.
___ me a moment to think about that. (dame)|Give|Let,Make,Leave|Give me a moment = dame un momento.|Dame un momento → Give me a moment.
*You want to add something you forgot:|I'd also like to add that I speak Portuguese.|I want to add other thing more that I speak Portuguese.,Also I would like add that I speak Portuguese.,I'd like to add too that speak Portuguese.|I'd also like to add that… = también me gustaría agregar que…|También me gustaría agregar que → I'd also like to add that…
That's a ___ question. (difícil, de forma amable)|tricky/good/great/~tough/~difficult|trickly,difficulty,hardly|That's a tricky question = buena pregunta (y difícil).|Una pregunta difícil → a tricky question.
*You don't know the answer:|I haven't worked with that tool yet, but I'm a fast learner.|I don't know nothing about that tool.,I never have worked with this tool before.,That tool I don't use it never.|Be honest and add something positive. Watch the double negatives.|Sé honesto y agrega algo positivo. Ojo con la doble negación.
Sorry, ___ do you mean by "stakeholders"? (qué)|what|how,which,that|What do you mean by…? = ¿qué quieres decir con…?|¿Qué quieres decir con…? → What do you mean by…?
Could you give me an ___? (ejemplo)|example|exemple,exampl,examples|an example (with an a).|un ejemplo → an example.
*The interviewer's video stops on a video call:|Sorry, I think you froze for a second. Could you say that again?|You are frozen so repeat.,Your video stopped and you need say again.,I lost you can you repeat?|You froze = se te congeló la imagen.|Se te congeló → you froze.
Can you hear me ___? (bien)|OK/okay/well/~all right/~alright|nice,correct,bien|Can you hear me OK? = ¿me escuchas bien?|¿Me escuchas bien? → Can you hear me OK?
`},
 {n:8, t:"Your questions for them", sub:"Could you tell me what a typical day looks like?", why:"At the end, ask polite indirect questions: Could you tell me / I'd like to know / I was wondering + normal word order (no do / does).", es:"Al final, haz preguntas indirectas y educadas: Could you tell me / I'd like to know / I was wondering + orden normal (sin do / does).", q:`
Could you tell me what a typical day ___ like? (look)|looks|does look,look,is looking|Indirect question → normal order: what a typical day looks like.|Pregunta indirecta → orden normal: what a typical day looks like.
I'd like to know how the team ___ organized. (be)|is|are,does,it is|the team = it → is (normal order).|the team = it → is (orden normal).
Can you tell me when I ___ hear back from you? (will)|will/might/~can|will to,do,am|Normal order: when I will hear back.|Orden normal: when I will hear back.
Could you tell me ___ the next steps are? (cuáles)|what|which,how,that|what the next steps are (not "which").|cuáles son los próximos pasos → what the next steps are.
I was wondering ___ there are opportunities for training. (si)|if/whether|that,what,are|I was wondering if / whether…|Me preguntaba si… → I was wondering if…
Do you know when the position ___? (start)|starts/will start/~is starting|does start,start,starting|Normal order after Do you know when…|Orden normal después de Do you know when…
*A good question to ask at the end:|What do you enjoy most about working here?|What you enjoy more of work here?,Which is the thing you like working here?,Why do you like to work here so much you?|Interviewers like questions about the team and the culture.|A los entrevistadores les gustan las preguntas sobre el equipo y la cultura.
Could you tell me how many people ___ in the team? (be)|there are/~are|are there,there is,is there|Indirect question → there are (normal order).|Pregunta indirecta → there are (orden normal).
I'd like to know what the biggest challenges for this role ___. (be)|are|is,are they,do|the challenges = they → are, at the end.|the challenges = they → are, al final.
*A polite way to ask about the salary:|Could you tell me what the salary range is for this position?|How much you pay?,Which is the salary for this position?,What is the money of this job?|Indirect + "salary range" sounds professional.|Indirecta + "salary range" suena profesional.
Can I ask how the team ___ success? (measure)|measures|does measure,measure,measuring|Normal order: how the team measures success.|Orden normal: how the team measures success.
I'd love to know ___ you enjoy working here. (por qué)|why|because,for what,porque|why = por qué (in questions).|por qué → why.
`}
];
INT_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").map((l,i)=>{ const mco=l.startsWith("*"); const p=(mco?l.slice(1):l).split("|").map(x=>x.trim()); const it={id:"int"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; if(mco) it.mco=true; return it; });
  delete st.q;
});
const INT_TEST=`
I ___ as a nurse for six years. (work)|have been working/'ve been working/have worked/'ve worked|For + a period until now → present perfect.
In my last job, I ___ a team of ten. (manage)|managed|A finished job → past simple.
We increased sales ___ 25%. (en)|by|increase BY a percentage.
I'm good ___ working with numbers. (en)|at|good AT + -ing.
I work well ___ pressure. (bajo)|under|work well under pressure.
One of my strengths ___ teamwork. (be)|is|One of my strengths IS…
I tend ___ too many tasks at once. (take on)|to take on|tend to + verb.
If a customer ___ rude, I would stay calm. (be)|was/were|If + past → would.
What ___ if you missed a deadline? (you / do)|would you do|What would you do if…?
If I were you, I ___ the manager. (call)|would call/'d call|If I were you → would.
In five years, I'd like ___ my own team. (have)|to have|I'd like to + verb.
I'm really interested ___ this role. (en)|in|interested IN.
I'm looking forward to ___ from you. (hear)|hearing|look forward to + -ing.
My colleagues describe me ___ organized. (como)|as|describe someone AS…
___ the time, I was working in a bank. (En ese momento)|At|At the time.
While I ___ on the report, my boss called. (work)|was working/~worked|Background in progress → past continuous.
We only had a week, ___ I made a clear plan. (así que)|so|so = así que.
Could you tell me what a typical day ___ like? (look)|looks|Indirect question → normal order.
I was wondering ___ there's room to grow. (si)|if/whether|I was wondering if…
Do you know when the position ___? (start)|starts/will start/~is starting|Normal order after Do you know…
I have five years ___ experience in sales. (de)|of|years of experience.
Could you ___ the question, please? (say it again)|repeat/~rephrase|Could you repeat…?
I'm a fast ___. (learn)|learner|I'm a fast learner.
Since I joined the company, I ___ two promotions. (get)|have got/have gotten/'ve got/'ve gotten|Since… → present perfect.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"intt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Prepositions question bank (A1–B2, Spanish help on every question) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong)
   Noa, Dec 20 2026: sized by content (CEFR Core Inventory: time/place A1–A2, movement A2, duration/deadlines B1,
   dependent prepositions B1–B2), not by the other modules. 9 core stages + ⭐ Advanced. */
const PREP_STAGES=[
 {n:1, t:"Time: at, on, in", sub:"at 8, on Monday, in July", why:"at + a time (at 8, at noon, at night) · on + a day or date (on Monday, on May 5th) · in + a month, season, year or part of the day (in July, in summer, in 2020, in the morning).", es:"at + hora (at 8) · on + día o fecha (on Monday) · in + mes, estación, año o parte del día (in July, in the morning).", q:`
The class starts ___ 8 o'clock.|at|on,in,to|Clock times → at.|Horas → at: a las 8.
My birthday is ___ March.|in|on,at,to|Months → in.|Meses → in: en marzo.
I have English class ___ Monday.|on|in,at,to|Days → on.|Días → on: el lunes.
We met ___ 2019.|in|on,at,to|Years → in.|Años → in: en 2019.
The party is ___ Friday night.|on|in,at,to|A specific day (even with night) → on Friday night.|Un día específico (aunque diga night) → on Friday night.
It's really hot here ___ summer.|in|on,at,to|Seasons → in.|Estaciones del año → in: en verano.
I'll see you ___ midnight.|at|in,on,to|Midnight, noon, lunchtime → at.|Medianoche, mediodía → at.
I was born ___ June 5th.|on|in,at,to|A date → on.|Una fecha → on: el 5 de junio.
We usually have lunch ___ 1:30.|at|on,in,to|Clock times → at.|Horas → at: a la 1:30.
Independence Day in Chile is ___ September.|in|on,at,to|Months → in.|Meses → in: en septiembre.
I go to the gym ___ the morning.|in|on,at,to|in the morning / in the afternoon / in the evening.|in the morning = en la mañana.
I can't sleep ___ night.|at|in,on,to|at night (not "in the night") for habits.|at night = en la noche (para hábitos, nunca "in the night").
My flight leaves ___ Tuesday morning.|on|in,at,to|Day + part of the day → on (on Tuesday morning).|Día + parte del día → on: el martes en la mañana.
The store closes ___ 9 p.m.|at|in,on,to|Clock times → at.|Horas → at: a las 9.
`},
 {n:2, t:"Time with no preposition", sub:"next week, last night, this morning, two days ago", why:"next, last, this, every, tomorrow, yesterday → NO preposition: last night, next week, this morning, every day. 'Hace dos días' = two days ago.", es:"next, last, this, every, tomorrow, yesterday → SIN preposición: last night, next week. 'Hace dos días' = two days ago.", q:`
I'm going to Brazil ___. (next month)|next month|in next month,on next month,at next month|next month → no preposition.|next month → sin preposición: el próximo mes.
I saw that movie ___. (last night)|last night|in last night,on last night,at last night|last night → no preposition.|last night → sin preposición: anoche.
She called me ___. (this morning)|this morning|in this morning,on this morning,at this morning|this morning → no preposition.|this morning → sin preposición: esta mañana.
I study English ___. (every day)|every day|in every day,every days,the every day|every day → no preposition.|every day → sin preposición: todos los días.
I'll call you ___. (tomorrow)|tomorrow|on tomorrow,in tomorrow,at tomorrow|tomorrow → no preposition.|tomorrow → sin preposición: mañana.
I visited my grandma ___. (hace dos días)|two days ago|before two days,in two days ago,ago two days|hace + time = time + ago.|hace dos días = two days ago (nunca "before two days").
What did you do ___? (last weekend)|last weekend|in last weekend,on the last weekend,at last weekend|last weekend → no preposition.|last weekend → sin preposición: el fin de semana pasado.
I'll be ready ___ five minutes. (5 minutes from now)|in|on,at,to|in + time = from now (en cinco minutos).|en cinco minutos = in five minutes.
I'll see you ___ the weekend.|on/at|in,to,from|on the weekend (US) · at the weekend (UK).|on the weekend (EE.UU.) · at the weekend (Reino Unido).
We open our presents ___ Christmas Day.|on|in,at,to|A specific day → on (on Christmas Day, on my birthday).|Un día específico → on: el día de Navidad.
She was born ___ the morning of May 3rd.|on|in,at,to|A specific morning → on.|Una mañana específica → on.
My parents got married ___. (hace 30 años)|30 years ago|before 30 years,ago 30 years,since 30 years|hace + time = time + ago.|hace 30 años = 30 years ago.
`},
 {n:3, t:"Place: in, on, at", sub:"in the box, on the table, at work, in Santiago", why:"in = inside (in the fridge, in Chile) · on = on a surface (on the table, on the wall, on the 5th floor) · at = a point or a place where you do something (at the bus stop, at work, at a party).", es:"in = dentro (in the fridge, in Chile) · on = sobre una superficie (on the table) · at = un punto o lugar donde haces algo (at work, at a party).", q:`
Your keys are ___ the table.|on|in,at,to|On a surface → on.|Sobre una superficie → on.
The milk is ___ the fridge.|in|on,at,to|Inside → in.|Dentro → in.
I'm ___ work right now.|at|in,on,to|at work · at home · at school.|at work = en el trabajo.
She lives ___ Valparaíso.|in|at,on,to|Cities and countries → in.|Ciudades y países → in.
Wait for me ___ the bus stop.|at|in,on,to|A point → at.|Un punto → at: en el paradero.
There's a picture ___ the wall.|on|in,at,to|On a surface (a wall too) → on.|Sobre una superficie (la pared también) → on.
I read it ___ a magazine.|in|on,at,to|Books, magazines, newspapers → in.|Libros, revistas, diarios → in.
We met ___ a party.|at|in,on,to|Events → at (at a party, at a concert, at a wedding).|Eventos → at: en una fiesta.
My apartment is ___ the 5th floor.|on|in,at,to|Floors → on.|Pisos de un edificio → on: en el 5º piso.
I left my phone ___ the car.|in|on,at,to|Cars and taxis → in.|Autos y taxis → in.
I'm ___ the bus. I'll be there soon.|on|in,at,to|Buses, trains, planes → on.|Buses, trenes, aviones → on.
Write your name ___ the top of the page.|at|in,to,for|at the top / at the bottom.|at the top = arriba.
I saw it ___ TV.|on|in,at,to|on TV · on the internet · on Instagram.|on TV = en la tele.
She's ___ the hospital. She's visiting her dad.|at/in|on,to,for|at the hospital (visiting) · in the hospital (as a patient).|at = de visita · in = internada.
`},
 {n:4, t:"Movement: to, into, arrive in / at", sub:"go to work, get into the car, arrive in Chile, go home", why:"go to a place · get into / out of a car · get on / off a bus · arrive in + a city or country, arrive at + a building or point. Never 'arrive to'. go home, no 'to'.", es:"go to un lugar · get into un auto · get on un bus · arrive in + ciudad o país, arrive at + edificio. Nunca 'arrive to'. go home, sin 'to'.", q:`
We arrived ___ Santiago at night.|in|to,at,on|arrive in + a city or country. Never "arrive to".|arrive in + ciudad o país. Nunca "arrive to".
What time did you arrive ___ the airport?|at|to,in,on|arrive at + a building or point.|arrive at + edificio o punto.
I go ___ work by bus.|to|at,in,on|go to + a place.|ir a = go to.
I'm tired. I'm going ___. (to my house)|home|to home,at home,in home|go home (no "to").|go home: sin "to".
She got ___ the taxi.|into/in|on,to,at|Car or taxi → get into (get in).|Auto o taxi → get into.
Get ___ the bus at the next stop.|off|out,away,to|Bus, train, plane → get on / get off.|Bus, tren, avión → get on (subir) / get off (bajar).
I'm going ___ bed.|to|at,in,on|go to bed (no "the").|irse a acostar = go to bed.
We drove from Santiago ___ Viña del Mar.|to|at,in,until|from … to …|de … a … = from … to …
Put the milk back ___ the fridge.|in/into|on,at,to|Inside → in / into.|Dentro → in / into.
She came ___ Chile in 2015.|to|at,in,on|come to / move to + a place.|venir a = come to.
Welcome ___ Chile!|to|at,in,on|Welcome to …|Bienvenido a … = Welcome to …
He walked ___ the room and sat down.|into/~in|at,to,on|Moving inside → into.|Entrar caminando a = walk into.
Give it ___ me, please.|to|at,for,on|give something to someone.|dárselo a alguien = give it to someone.
`},
 {n:5, t:"How long and by when: for, since, during, until, by", sub:"for five years, since 2020, during the meeting, until 6, by Friday", why:"for + a period (for two weeks) · since + a starting point (since 2020) · during + an event (during the movie) · until = up to that moment (until 6) · by = no later than (by Friday).", es:"for + duración (for two weeks) · since + desde cuándo (since 2020) · during + evento (during the movie) · until = hasta · by = a más tardar.", q:`
I've lived here ___ 2020.|since|for,from,during|A starting point → since.|Desde cuándo → since.
I've lived here ___ five years.|for|since,during,from|A period of time → for.|Duración → for.
My phone rang ___ the meeting.|during|for,while,since|during + an event (a noun).|during + evento: durante la reunión.
The store is open ___ 10 p.m.|until/till|by,for,during|until = up to that moment.|until = hasta.
Please send it ___ Friday. (Friday is the deadline)|by|until,since,during|by = no later than.|by = a más tardar.
I waited ___ midnight, but he never came.|until/till|by,for,since|until = up to that moment.|until = hasta.
We were in Peru ___ two weeks.|for|during,since,by|A period of time → for.|Duración → for.
I fell asleep ___ the movie.|during|for,while,since|during + an event (a noun). while + a sentence.|during + sustantivo · while + oración.
The office is open from Monday ___ Friday.|to/through/until/till|for,since,at|from … to …|de lunes a viernes = from Monday to Friday.
I'll be back ___ 6. Don't worry. (not later than 6)|by|until,since,for|by = no later than.|by = a más tardar.
She hasn't eaten anything ___ yesterday.|since|for,from,during|A starting point → since.|Desde cuándo → since.
I studied English ___ three hours last night.|for|during,since,by|A period of time → for.|Duración → for.
___ the summer, I worked in a café.|During/In|For,Since,While|During (or in) + a period.|During o in + un periodo.
`},
 {n:6, t:"After adjectives: good at, afraid of", sub:"good at, interested in, afraid of, married to", why:"Some adjectives always take the same preposition: good at, bad at, interested in, afraid of, tired of, proud of, married to, similar to, responsible for, worried about. Learn them as a pair.", es:"Algunos adjetivos van siempre con la misma preposición: good at, interested in, afraid of, married to. Apréndelos en pareja.", q:`
I'm good ___ math.|at|in,on,with|good at / bad at.|bueno para = good at.
She's interested ___ art.|in|on,for,about|interested in.|interesada en = interested in.
My son is afraid ___ dogs.|of|to,from,with|afraid of.|tener miedo a = be afraid of.
I'm tired ___ waiting.|of|from,with,to|tired of (+ -ing).|cansado de = tired of.
He's married ___ a doctor.|to|with,at,for|married to (never "married with" a person).|casado con = married to (nunca "married with").
Are you angry ___ me?|with/at|to,on,for|angry with / angry at a person.|enojado conmigo = angry with me.
I'm worried ___ the exam.|about|with,of,on|worried about.|preocupado por = worried about.
She's very different ___ her sister.|from/than/to|of,with,at|different from (or than in the US, to in the UK).|diferente de = different from.
I'm really bad ___ cooking.|at|in,on,with|bad at (+ -ing).|malo para = bad at.
Thanks, that's very kind ___ you.|of|from,for,to|kind of you · nice of you.|muy amable de tu parte = kind of you.
We're so proud ___ you!|of|for,with,about|proud of.|orgulloso de = proud of.
He's responsible ___ the project.|for|of,on,about|responsible for.|responsable de = responsible for.
I'm excited ___ the trip.|about/for|with,on,of|excited about (excited for is also common in the US).|emocionado por = excited about.
Is this phone similar ___ the old one?|to|with,as,than|similar to.|parecido a = similar to.
`},
 {n:7, t:"After verbs: depend on, wait for", sub:"depend on, wait for, listen to, look for, belong to", why:"Some verbs always take the same preposition: depend on, wait for, listen to, look for (buscar), look after (cuidar), agree with, pay for, dream about, belong to, apologize for.", es:"Algunos verbos van siempre con la misma preposición: depend on, wait for, listen to, look for (buscar), look after (cuidar).", q:`
It depends ___ the weather.|on|of,from,in|depend on (never "depend of").|depender de = depend on (nunca "of").
I'm waiting ___ the bus.|for|to,at,from|wait for.|esperar a / esperar el = wait for.
Listen ___ this song!|to|at,for,on|listen to.|escuchar algo = listen to something.
Can you look ___ my dog this weekend? (take care of)|after|for,at,on|look after = take care of.|look after = cuidar.
I'm looking ___ my keys. Have you seen them?|for|after,at,on|look for = try to find.|look for = buscar.
Let's talk ___ the plan.|about|on,in,from|talk about.|hablar de = talk about.
I don't agree ___ you.|with|to,on,at|agree with a person.|estar de acuerdo con = agree with.
She paid ___ dinner.|for|to,on,of|pay for something.|pagar algo = pay for something.
I dreamed ___ you last night.|about/of|with,on,in|dream about / dream of (never "dream with").|soñar con = dream about (nunca "with").
We have to think ___ a solution.|of/about|in,at,for|think of / think about.|pensar en = think of / about (nunca "think in" aquí).
Did you ask ___ the bill?|for|to,by,of|ask for = request.|pedir algo = ask for something.
He apologized ___ being late.|for|of,by,to|apologize for (+ -ing).|disculparse por = apologize for.
This bag belongs ___ my brother.|to|of,with,from|belong to.|pertenecer a = belong to.
I'll explain it ___ you.|to|with,at,on|explain something to someone (never "explain me").|explicarte = explain it to you.
`},
 {n:8, t:"The Spanish traps", sub:"married to, depend on, enter the room, discuss the plan", why:"Spanish adds or changes prepositions where English doesn't: enter the room (no to), discuss the plan (no about), call me (no to), explain it to me, married to, depends on, dream about, at night.", es:"El español agrega o cambia preposiciones: enter the room (sin to), discuss the plan (sin about), call me (sin to), explain it to me, married to, depends on.", q:`
I want to ___ the class now. (entrar a la clase)|enter/go into|enter to,enter in,enter at|enter + place, no preposition.|enter + lugar, sin preposición: entrar a = enter.
We need to ___ the problem. (discutir el problema)|discuss|discuss about,discuss of,discuss on|discuss + topic, no preposition.|discuss + tema, sin preposición.
She's ___ a Chilean guy. (casada con)|married to|married with,married of,married at|married to + a person.|casada con = married to.
Can you ___? I don't understand. (explicármelo)|explain it to me|explain me,explain me it,explain to me it|explain it to me (never "explain me").|explícamelo = explain it to me.
I ___ you last night. (soñé contigo)|dreamed about/dreamt about/dreamed of/dreamt of|dreamed with,dreamt with,dreamed on|dream about / of (never "with").|soñar con = dream about.
It ___ the price. (depende del precio)|depends on|depends of,depends from,depends in|depend on (never "of").|depende de = depends on.
I usually work ___. (en la noche)|at night|in the night,on the night,in night|at night for habits.|en la noche (hábito) = at night.
I'm ___ my birthday party. (pensando en)|thinking about/thinking of|thinking in,thinking on,thinking at|think about / of something.|pensar en algo = think about.
Please ___ tomorrow. (llámame)|call me|call to me,call at me,call for me|call + person, no "to".|llámame = call me (sin "to").
The book ___ five chapters. (consiste en)|consists of|consists on,consists by,consists with|consist of.|consiste en = consists of.
I ___ in 2015. (me casé)|got married|married me,married with,got marry|get married = casarse.|casarse = get married.
I'm going ___ the doctor tomorrow. (al médico)|to|at,in,for|go to the doctor.|ir al médico = go to the doctor.
`},
 {n:9, t:"Real life mix", sub:"time, place, movement and the classic pairs together", why:"Time: at 8, on Monday, in July · Place: in, on, at · Movement: to, into, arrive in/at · for/since/until/by · good at, depend on, married to.", es:"Tiempo: at, on, in · Lugar: in, on, at · Movimiento: to, into, arrive in/at · for/since/until/by · good at, depend on.", q:`
I'll meet you ___ the entrance of the mall.|at|in,on,to|A point → at.|Un punto → at.
I've known her ___ we were kids.|since|for,from,during|since + a starting point.|desde que = since.
She's really good ___ remembering names.|at|in,on,for|good at (+ -ing).|buena para = good at.
I'll finish the report ___ Monday. (Monday is the deadline)|by|until,since,on|by = no later than.|a más tardar = by.
My family lives ___ the south of Chile.|in|on,at,to|Regions → in.|Regiones → in: en el sur.
Can you turn ___ the lights? I can't see.|on|in,at,up|turn on / turn off.|prender = turn on.
Is there a pharmacy ___ this street?|on/~in|at,to,from|on a street (US) / in a street (UK) — here: on.|en una calle = on a street.
I'm so tired ___ this weather.|of|from,with,to|tired of.|cansado de = tired of.
It's my turn. Wait ___ me!|for|to,at,on|wait for.|espérame = wait for me.
We went ___ a concert last night.|to|at,in,on|go to + an event.|fuimos a un concierto = went to a concert.
The movie starts ___ ten minutes.|in|on,at,after|in + time = from now.|en diez minutos = in ten minutes.
I'm not interested ___ politics.|in|on,for,about|interested in.|interesado en = interested in.
`},
 {n:10, adv:true, t:"Advanced: at the end of the question, in time vs on time", sub:"Who are you talking to? · in time / on time · in the end / at the end", why:"B2: the preposition often goes at the END of questions and relative clauses (Who are you talking to? the city I grew up in) · on time = punctual, in time = early enough · at the end of = the final part, in the end = finally · by mistake, on purpose, in my opinion, on holiday.", es:"B2: la preposición va al FINAL de preguntas (Who are you talking to?) · on time = puntual, in time = a tiempo para algo · at the end of = al final de, in the end = finalmente.", q:`
Who are you talking ___?|to/with|in,for,of|The preposition goes at the end: Who are you talking to?|La preposición va al final: ¿Con quién hablas? = Who are you talking to?
What are you looking ___? (buscando)|for|in,on,to|looking for = buscando, at the end of the question.|¿Qué buscas? = What are you looking for?
This is the city I grew ___ in.|up|on,at,to|grow up in → the city I grew up in.|la ciudad donde crecí = the city I grew up in.
Where are you ___? (de dónde eres)|from|of,in,to|Where are you from? — the preposition goes at the end.|¿De dónde eres? = Where are you from?
We got there just ___ time to catch the train. (early enough)|in|on,at,for|in time = early enough (with a little time left).|in time = a tiempo (justo para algo).
The train left ___ time, at exactly 9:00.|on|in,at,by|on time = punctual, not late.|on time = puntual.
___ the end, we decided to stay home. (finalmente)|In|At,On,By|In the end = finally.|In the end = al final / finalmente.
___ the end of the movie, everyone cried.|At|In,On,By|At the end of + something.|At the end of = al final de.
You can stay ___ Sunday. Then you have to leave.|until/till|by,since,for|until = up to that moment.|hasta = until.
She's ___ holiday this week.|on|in,at,of|on holiday / on vacation.|de vacaciones = on holiday.
Sorry, I deleted it ___ mistake.|by|for,on,with|by mistake (not on purpose).|sin querer = by mistake.
He did it ___ purpose.|on|by,for,with|on purpose = intentionally.|a propósito = on purpose.
___ my opinion, it's too expensive.|In|On,For,By|In my opinion.|En mi opinión = In my opinion.
`}
];
PREP_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prep"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PREP_TEST=`
The meeting is ___ 10 a.m.|at|Clock times → at.
My birthday is ___ August.|in|Months → in.
We have class ___ Wednesday.|on|Days → on.
I'll see you ___. (next week)|next week|No preposition with next.
I moved here three years ___.|ago|hace tres años = three years ago.
The keys are ___ the kitchen table.|on|On a surface → on.
She lives ___ Lima.|in|Cities → in.
I'm ___ home tonight.|at|at home.
We arrived ___ the hotel late.|at|arrive at + a building.
I'm going ___. See you tomorrow. (to my house)|home|go home, no "to".
Get ___ the train at the next station.|off|get on / get off a train.
I've worked here ___ 2021.|since|A starting point → since.
I've worked here ___ two years.|for|A period → for.
Send it ___ Friday at the latest.|by|by = no later than.
I fell asleep ___ the movie.|during|during + an event.
I'm good ___ languages.|at|good at.
He's married ___ my cousin.|to|married to.
It depends ___ you.|on|depend on.
I'm waiting ___ a call.|for|wait for.
Can you explain it ___ me?|to|explain it to me.
We need to ___ the budget. (discutir)|discuss|discuss, no "about".
Who are you waiting ___?|for|The preposition goes at the end.
The bus was ___ time today, exactly at 8.|on|on time = punctual.
___ the end, everything worked out.|In|In the end = finally.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prept-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Confused words question bank (A2–B2, Spanish help on every question) ----------
   Noa, Dec 20 2026: pairs Spanish speakers mix up because Spanish uses one word for both
   (hacer, decir, prestar, recordar, ver/oír, ganar/perder). Sized by content: 7 core stages + ⭐ Advanced.
   format: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, not what this stage practices (never marked wrong) */
const CW_STAGES=[
 {n:1, t:"Make or do?", sub:"make a cake, do homework", why:"make = create or produce something (make a cake, make a mistake, make a decision, make money, make friends) · do = activities, tasks and work (do homework, do the dishes, do exercise, do your best, do a favor).", es:"make = crear o producir algo (make a cake, make a mistake) · do = actividades y tareas (do homework, do the dishes).", q:`
I need to ___ my homework.|do|make,doing,makes|Tasks and work → do.|Tareas → do: hacer la tarea.
She ___ a cake for my birthday.|made|did,maked,done|Creating something → make (made).|Crear algo → make: hizo una torta.
Don't worry, everybody ___ mistakes.|makes|does,do,make|make a mistake.|equivocarse = make a mistake.
Can you ___ me a favor?|do|make,give,doing|do someone a favor.|hacerme un favor = do me a favor.
I ___ exercise three times a week.|do|make,practice of,does|do exercise (or "exercise" as a verb).|hacer ejercicio = do exercise.
We have to ___ a decision today.|make|do,take a,doing|make a decision.|tomar una decisión = make a decision.
Who's going to ___ the dishes?|do|make,wash of,doing|do the dishes.|lavar la loza = do the dishes.
He ___ a lot of money in his new job.|makes|does,wins,earns of|make money.|ganar plata = make money (o earn money).
I'm going to ___ dinner tonight.|make/cook|do,doing,makes|make dinner (cook it).|hacer la comida = make dinner.
Just ___ your best!|do|make,give,doing|do your best.|haz lo mejor que puedas = do your best.
She ___ a lot of friends at university.|made|did,knew,won|make friends.|hacer amigos = make friends.
Can I ___ a phone call?|make|do,doing,take|make a call.|hacer una llamada = make a call.
I ___ the laundry on Sundays.|do|make,wash,does|do the laundry.|lavar la ropa = do the laundry.
Sorry, I ___ a mess in the kitchen.|made|did,done,maked|make a mess.|dejar la escoba = make a mess.
`},
 {n:2, t:"Say, tell, speak, talk", sub:"say something, tell someone, speak English, talk to a friend", why:"tell + PERSON (tell me, tell her the truth, tell a story/a joke/a lie) · say + WORDS (say hello, say something, say that…, say it to me) · speak + a language or formally (speak English) · talk = have a conversation (talk to someone, talk about something).", es:"tell + PERSONA (tell me) · say + palabras (say hello, say that…) · speak + idioma (speak English) · talk = conversar (talk to someone).", q:`
Can you ___ me the time?|tell|say,speak,talk|tell + person.|decirme la hora = tell me the time.
She ___ hello and left.|said|told,talked,spoke|say + words (say hello).|dijo hola = said hello.
Do you ___ English?|speak|talk,say,tell|speak + a language.|hablar inglés = speak English.
We ___ for hours last night.|talked|said,told,spoke to|talk = have a conversation.|conversamos = we talked.
He ___ me that he was tired.|told|said,talked,spoke|tell + person + that…|me dijo que… = he told me that…
He ___ that he was tired.|said|told,talked,spoke|say + that… (no person).|dijo que… = he said that…
Don't ___ lies!|tell|say,speak,talk|tell a lie / a joke / a story / the truth.|mentir = tell lies.
What did you ___? I didn't hear you.|say|tell,talk,speak|say + words.|¿Qué dijiste? = What did you say?
I need to ___ to my boss about the schedule.|talk/speak|say,tell,tell to|talk to / speak to someone.|hablar con alguien = talk to someone.
My grandpa loves to ___ stories.|tell|say,talk,speak|tell a story.|contar una historia = tell a story.
Can I ___ something?|say|tell,talk,speak|say + something.|¿puedo decir algo? = can I say something?
She ___ three languages.|speaks|talks,says,tells|speak + a language.|habla tres idiomas = speaks three languages.
___ me about your weekend!|Tell|Say,Speak,Talk|Tell me about…|Cuéntame de… = Tell me about…
`},
 {n:3, t:"Borrow / lend · bring / take", sub:"Can I borrow your pen? · Can you lend me $10? · bring it here, take it there", why:"borrow = you GET something for a while (Can I borrow your pen?) · lend = you GIVE it for a while (Can you lend me your pen?) · bring = come HERE with it · take = go THERE with it.", es:"borrow = pedir prestado (yo recibo) · lend = prestar (yo doy) · bring = traer (hacia acá) · take = llevar (hacia allá).", q:`
Can I ___ your pen? (pedirte prestado)|borrow|lend,loan me,take of|borrow = get something for a while.|pedir prestado = borrow.
Can you ___ me your pen? (prestarme)|lend/loan|borrow,borrowing,give of|lend = give something for a while.|prestar = lend.
I ___ my bike to my brother last week.|lent/loaned|borrowed,lended,borrow|lend → lent (past).|le presté = I lent.
She ___ a book from the library.|borrowed|lent,lended,loaned|borrow from a place or person.|sacó prestado = borrowed.
Don't forget to ___ your umbrella when you go out. (llevar)|take/~bring|carry of,brought|take = go there with it.|llevar = take.
Can you ___ some chips to the party at my house? (traer)|bring|take,carry,brought|bring = come here with it.|traer = bring.
I'll ___ you to the airport tomorrow.|take|bring,carry,drive of|take someone somewhere (there).|llevarte al aeropuerto = take you to the airport.
___ me a glass of water, please. (tráeme)|Bring|Take,Carry,Borrow|bring = to where I am.|tráeme = bring me.
Could you ___ me 5,000 pesos until Friday?|lend/loan|borrow,borrow to,lending|lend someone money.|prestarme plata = lend me money.
Can I ___ your phone for a second?|borrow/use|lend,loan,lending|borrow (or just "use" for a quick moment).|¿me prestas tu celular? = can I borrow your phone?
I always ___ my laptop to work.|take/~bring|carry of,brought,borrow|take = go there with it.|llevo mi computador al trabajo = I take my laptop to work.
He ___ his girlfriend to the party last night.|brought/took|borrowed,lent,carried of|bring (to where the speaker was) or take (from the speaker's place).|llevó / trajo a su polola = brought / took his girlfriend.
`},
 {n:4, t:"Remember or remind?", sub:"I remember your name · Remind me to call her", why:"remember = keep something in your own memory (I remember your name, remember to call) · remind = make SOMEONE ELSE remember (remind me to call, you remind me of my sister).", es:"remember = recordar tú mismo · remind = hacer que OTRA persona recuerde (recuérdame = remind me). remind someone of = recordarle a alguien (parecerse).", q:`
I can't ___ his name.|remember|remind,remind me,memory|remember = in your own memory.|no me acuerdo de su nombre = I can't remember his name.
Can you ___ me to call my mom? (recuérdame)|remind|remember,remember to,reminds|remind someone to do something.|recuérdame = remind me.
You ___ me of my sister. (te pareces a)|remind|remember,remembers,are remembering|remind someone of someone.|me recuerdas a mi hermana = you remind me of my sister.
Did you ___ to lock the door?|remember|remind,reminded,remind you|remember to do something.|¿te acordaste de cerrar? = did you remember to lock?
This song ___ me of summer.|reminds|remembers,remember,reminding|something reminds you of something.|esta canción me recuerda el verano = reminds me of summer.
I ___ that day very well.|remember|remind,reminded of,am reminding|remember something from the past.|recuerdo ese día = I remember that day.
Please ___ him about the meeting.|remind|remember,remember to,recall him|remind someone about something.|recuérdale la reunión = remind him about the meeting.
___ to bring your passport!|Remember|Remind,Remind you,Reminding|Remember to + verb.|Acuérdate de traer = Remember to bring.
I set an alarm to ___ me.|remind|remember,remember to,reminding|remind = make someone remember.|para que me recuerde = to remind me.
Do you ___ me? We met in Valparaíso.|remember|remind,remind of,reminds|remember someone.|¿te acuerdas de mí? = do you remember me?
`},
 {n:5, t:"Look, see, watch · hear, listen", sub:"look at, see, watch TV · hear a noise, listen to music", why:"see = your eyes just notice it · look (at) = you turn your eyes on purpose · watch = look at something that moves or changes for a while (TV, a movie, a game) · hear = your ears just notice it · listen (to) = you pay attention on purpose.", es:"see = ver (sin intención) · look at = mirar (a propósito) · watch = ver algo en movimiento (TV, película) · hear = oír · listen to = escuchar (a propósito).", q:`
Did you ___ the game last night? (en la tele)|watch/see|look,look at,hear|watch a game / TV / a movie.|ver un partido = watch a game.
___ at this photo!|Look|See,Watch,Listen|look at = turn your eyes on purpose.|mira esta foto = look at this photo.
I can't ___ anything. It's too dark.|see|look,watch,look at|see = your eyes notice.|no veo nada = I can't see anything.
Did you ___ that noise?|hear|listen,listen to,hearing|hear = your ears notice.|¿escuchaste ese ruido? = did you hear that noise?
I love ___ to podcasts.|listening|hearing,hear,listen|listen to = pay attention on purpose.|escuchar podcasts = listen to podcasts.
We ___ a movie on Netflix last night.|watched/saw|looked,looked at,heard|watch a movie (see a movie is fine too).|vimos una película = watched a movie.
___ to me, please. This is important.|Listen|Hear,Look,Watch|listen to = pay attention.|escúchame = listen to me.
I ___ Daniela at the supermarket yesterday.|saw|watched,looked,looked at|see someone (by chance).|vi a Daniela = I saw Daniela.
Can you ___ me? Is my microphone on?|hear|listen,listen to,listen me|hear = your ears notice (Zoom!).|¿me escuchas? = can you hear me?
She ___ out of the window for a long time.|looked|saw,watched of,listened|look out of the window.|miró por la ventana = looked out of the window.
I ___ the news every morning.|watch/listen to/read|look,look at,hear of|watch the news (TV), listen to it (radio).|veo las noticias = I watch the news.
I ___ what you mean.|see|look,watch,look at|I see = I understand.|entiendo = I see.
`},
 {n:6, t:"Win, earn · lose, miss", sub:"win a game, earn money · lose your keys, miss the bus", why:"win = a game, prize or competition · earn = get money for work (make money too) · lose = not find something, or not win · miss = not catch (a bus), not go (a class), or feel sad someone isn't here (I miss you).", es:"ganar → win (un juego) o earn (plata por trabajo) · perder → lose (llaves, un partido) o miss (el bus, una clase) · extrañar = miss.", q:`
Chile ___ the game 2–0!|won|earned,gained,winned|win a game.|ganó el partido = won the game.
How much do you ___ a month? (por trabajo)|earn/make|win,gain,winning|earn / make money from work.|¿cuánto ganas? = how much do you earn?
I ___ my keys again!|lost|missed,forgot of,loosed|lose something = can't find it.|perdí las llaves = I lost my keys.
Hurry or we'll ___ the bus!|miss|lose,lost,loose|miss the bus = not catch it.|perder el bus = miss the bus.
I ___ you so much! (extraño)|miss|lose,lost,am missing of|miss someone = feel sad they're not here.|te extraño = I miss you.
She ___ the lottery!|won|earned,gained,winned|win a prize / the lottery.|ganó la lotería = won the lottery.
Sorry, I ___ the class yesterday. I was sick.|missed|lost,losed,failed of|miss a class = not go.|me perdí la clase = I missed the class.
Our team ___ the final. We were so sad.|lost|missed,lose,losed|lose a game = not win.|perdimos la final = we lost the final.
He ___ a lot of money as a lawyer.|earns/makes|wins,gains of,earn|earn / make money from work.|gana mucha plata = earns a lot of money.
Don't ___ this opportunity!|miss|lose of,lost,loose|miss an opportunity / a chance.|no te pierdas esta oportunidad = don't miss this opportunity.
I ___ weight on vacation.|lost|missed,losed,lose of|lose weight.|bajé de peso = I lost weight.
Who ___ the race?|won|earned,gained,winned|win a race.|¿quién ganó la carrera? = who won the race?
`},
 {n:7, t:"Real life mix", sub:"all the pairs together", why:"make (create) / do (tasks) · tell (person) / say (words) / speak (language) / talk (conversation) · borrow (get) / lend (give) · bring (here) / take (there) · remember / remind · see / look / watch · hear / listen · win / earn · lose / miss.", es:"Todas las parejas juntas: make/do, say/tell, borrow/lend, bring/take, remember/remind, see/look/watch, hear/listen, win/earn, lose/miss.", q:`
I ___ a mistake in the email. Sorry!|made|did,done,maked|make a mistake.|me equivoqué = I made a mistake.
Can you ___ me how to get there?|tell|say,speak,talk|tell + person.|¿me dices cómo llegar? = can you tell me how to get there?
Can I ___ your charger? Mine is dead.|borrow|lend,loan,lending|borrow = get it for a while.|¿me prestas tu cargador? = can I borrow your charger?
That smell ___ me of my grandma's house.|reminds|remembers,remember,reminding|remind someone of something.|me recuerda = reminds me of.
We're going to ___ a series tonight.|watch|look,see of,look at|watch a series.|ver una serie = watch a series.
I ___ the 8:15 train, so I was late.|missed|lost,losed,loosed|miss a train.|perdí el tren = I missed the train.
Can you ___ me? The connection is bad.|hear|listen,listen to,listen me|hear = your ears notice.|¿me escuchas? = can you hear me?
Who's going to ___ the shopping today?|do|make,doing,makes|do the shopping.|hacer las compras = do the shopping.
She ___ that she would come later.|said|told,talked,spoke|say + that (no person).|dijo que vendría = she said that she would come.
Don't forget to ___ your ID to the exam. (llevar)|take/bring|borrow,lend,carry of|take (there) / bring (to the place you'll be).|lleva tu carnet = take your ID.
I ___ every word you said.|remember|remind,remind of,am reminding|remember something.|recuerdo cada palabra = I remember every word.
We ___ about everything: work, family, food…|talked|said,told,spoke of|talk about.|hablamos de todo = we talked about everything.
`},
 {n:8, adv:true, t:"Advanced: the tricky extras", sub:"rob/steal · raise/rise · lie/lay · actually · assist/attend · sensible/sensitive", why:"B2 false friends and look-alikes: rob a person or a place / steal a thing · rise (no object: prices rise) / raise (an object: raise your hand) · lie down / lay something down · actually = in fact (not 'actualmente' = currently) · attend = go to (asistir) / assist = help · sensitive = sensible (Spanish) / sensible = sensato.", es:"rob (persona/lugar) / steal (cosa) · rise (sube solo) / raise (subes algo) · actually = en realidad (actualmente = currently) · attend = asistir / assist = ayudar · sensitive = sensible / sensible = sensato.", q:`
Someone ___ my phone on the bus.|stole|robbed,stealed,stolen|steal a thing.|me robaron el celular = someone stole my phone.
They ___ a bank in the city center.|robbed|stole,stealed,steal|rob a place or a person.|asaltaron un banco = robbed a bank.
Prices ___ every year. (suben)|rise/go up|raise,raises,arise|rise = go up by itself (no object).|los precios suben = prices rise.
If you have a question, ___ your hand.|raise|rise,arise,rose|raise something (object).|levanta la mano = raise your hand.
I'm tired. I'm going to ___ down for a bit. (acostarme)|lie|lay,laid,lying|lie down (no object).|acostarme = lie down.
I ___ in Santiago now. (actualmente)|currently live/live|actually live,actual live,actually lives|actualmente = currently. actually = en realidad.|actualmente = currently (no "actually").
I thought he was Spanish, but ___ he's Argentinian. (en realidad)|actually|currently,actual,at the moment|actually = in fact.|en realidad = actually.
How many people ___ the conference? (asistieron)|attended|assisted,assisted to,attended to|attend = go to an event.|asistir = attend (assist = ayudar).
She cries at every movie. She's very ___. (sensible, en español)|sensitive|sensible,sensibly,sensitivity|sensitive = sensible (español).|sensible = sensitive.
Saving money for emergencies is a very ___ idea. (sensata)|sensible|sensitive,sensitively,sense|sensible = sensato.|sensato = sensible.
I ___ with you. (estoy de acuerdo)|agree|am agree,am agreed,agree to|agree is a verb: I agree — never "I am agree".|estoy de acuerdo = I agree (nunca "I am agree").
He ___ me to help with the move. (pidió)|asked|asked for,questioned,demanded|ask someone to do something.|me pidió que = he asked me to.
`}
];
CW_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cw"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const CW_TEST=`
I have to ___ my homework tonight.|do|Tasks → do.
She ___ a big mistake.|made|make a mistake.
He ___ me a funny story.|told|tell a story.
What did she ___?|say|say + words.
Do you ___ Portuguese?|speak|speak + a language.
Can I ___ your umbrella?|borrow|borrow = get it for a while.
Can you ___ me your umbrella?|lend|lend = give it for a while.
___ me a coffee when you come back. (tráeme)|Bring|bring = here.
Can you ___ me to send the email?|remind|remind someone to do something.
I don't ___ where I parked.|remember|remember = in your own memory.
We ___ a movie last night.|watched|watch a movie.
___ at that dog! It's so cute.|Look|look at = on purpose.
I love ___ to music while I cook.|listening|listen to.
Can you ___ me? My mic isn't working well.|hear|hear = your ears notice.
Colo-Colo ___ the game.|won|win a game.
How much does a teacher ___ in Chile?|earn|earn money from work.
I ___ my wallet!|lost|lose something.
I ___ my family so much.|miss|miss = extrañar.
Someone ___ my bike.|stole|steal a thing.
I ___ the meeting yesterday. (asistí)|attended|attend = go to an event.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cwt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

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

/* Everyday phrasal verbs (was the "phrasal" word pack). Format and ~ as in vexbank.js (VP_MK lives there). */
const VPH_STAGES=[
 {n:1, t:"From morning to night", sub:"wake up, get up, turn on, put on, take off, go out…", why:"Daily routine: wake up (stop sleeping) · get up (leave the bed) · turn on / off (machines, lights) · put on / take off (clothes) · go out · come back · sit down · stay up (not go to bed).", es:"Rutina: wake up (despertarse) · get up (levantarse) · turn on/off (prender/apagar) · put on/take off (ponerse/sacarse) · go out (salir) · come back (volver) · stay up (quedarse despierto).", q:`
I ___ at 6:30 every day, but I stay in bed for ten more minutes. (despertarse)|wake up|get up,wake on,stand up|wake up = stop sleeping (you can still be in bed).|despertarse = wake up.
On Sundays I ___ late and have a big breakfast. (levantarse)|get up/~wake up|get on,wake on,go up|get up = get out of bed.|levantarse = get up.
It's dark in here. Can you ___ the light? (prender)|turn on/switch on|turn in,open on,make on|turn on / switch on a light or a machine.|prender la luz = turn on the light.
Please ___ your phones before the movie starts. (apagar)|turn off/switch off|turn of,close off,shut on|turn off = stop a machine.|apagar = turn off.
It's cold outside. ___ a jacket. (ponerse ropa)|Put on|Put in,Take on,Wear on|put on = start wearing.|ponerse = put on.
Please ___ your shoes at the door. (sacarse)|take off/~remove|take out,put off,get off|take off = remove clothes or shoes.|sacarse = take off.
Are you going to ___ tonight or stay at home? (salir)|go out|go off,get away,come in|go out = leave home for fun.|salir = go out.
I'm going to the store. I'll ___ in twenty minutes. (volver)|come back/be back/get back/~go back|come out,go away,turn back|come back = return here.|volver = come back.
Please ___. The doctor will see you soon. (siéntese)|sit down/take a seat/have a seat|sit up,seat down,sit on|sit down.|siéntese = sit down.
I ___ late last night, so I'm tired today. (me quedé despierto)|stayed up|stood up,stayed in,went up|stay up = not go to bed.|quedarse despierto = stay up.
`},
 {n:2, t:"Solving everyday problems", sub:"look for, find out, give up, pick up, run out of, figure out…", why:"look for (search) · find out (discover information) · give up (stop trying) · pick up (go and get someone) · run out of (have no more) · figure out / work out (understand, solve) · look after (take care of) · give back (return) · look up (search for information) · work out (end well).", es:"look for (buscar) · find out (averiguar) · give up (rendirse) · pick up (ir a buscar) · run out of (acabarse) · figure out (resolver) · look after (cuidar) · give back (devolver) · look up (buscar info).", q:`
I'm ___ my keys. Have you seen them? (buscando)|looking for|looking at,looking after,finding|look for = try to find.|buscar = look for.
I want to ___ what time the store opens. (averiguar)|find out/~check|find,know out,figure up|find out = discover information.|averiguar = find out.
Don't ___! You're almost there. (rendirte)|give up/~quit|give out,give off,get up|give up = stop trying.|rendirse = give up.
Can you ___ the kids from school today? (ir a buscar)|pick up/~get/~collect|pick out,take up,pick on|pick up = go and get someone.|ir a buscar = pick up.
We ___ milk. Can you buy some? (se nos acabó)|ran out of/have run out of/'ve run out of/are out of|ran off,ran out,run away of|run out of = have no more.|se nos acabó = we ran out of.
I can't ___ this math problem. Can you help? (resolver)|figure out/work out/~solve|figure up,find up,think out|figure out = understand or solve.|resolver = figure out.
Who's going to ___ the dog while we're on vacation? (cuidar)|look after/take care of|look for,look at,look up|look after = take care of.|cuidar = look after.
Can I borrow your book? I'll give it ___ tomorrow. (devolver)|back|up,out,away|give something back = return it.|devolver = give back.
If you don't know a word, look it ___ in the dictionary. (buscar)|up|for,after,on|look something up = search for information.|buscar en el diccionario = look it up.
Don't worry, everything will ___ fine. (salir bien)|work out/turn out|work up,make out,come in|work out / turn out fine = end well.|salir bien = work out.
`},
 {n:3, t:"Where does it go? turn it on", sub:"turn it off, pick her up, try them on… but look for them", why:"With a pronoun (it, them, her, him), most phrasal verbs split: turn it off, pick her up, try them on. But some never split: look after him, look for them.", es:"Con un pronombre (it, them, her, him) la mayoría se separa: turn it off, pick her up. Pero algunos nunca se separan: look after him, look for them.", q:`
The TV is on, but nobody's watching. Can you ___? (apágala)|turn it off/switch it off|turn off it,turn it of,off turn it|pronoun in the middle: turn it off.|apágala = turn it off (no "turn off it").
Your jacket is on the floor. ___! (recógela)|Pick it up|Pick up it,Pick it,Up pick it|pick it up.|recógela = pick it up.
These shoes look nice. Can I ___? (probármelos)|try them on|try on them,try them,try in them|try something on = test clothes.|probárselos = try them on.
I don't know her number. I'll ___. (lo busco)|look it up|look up it,look for it up,look it|look it up.|lo busco = I'll look it up.
My sister is at the airport. I have to ___ at 6. (ir a buscarla)|pick her up|pick up her,pick she up,pick up she|pick her up.|ir a buscarla = pick her up.
Here's your scarf. ___, it's cold! (póntela)|Put it on|Put on it,Put it in,Wear it on|put it on.|póntela = put it on.
This form is important. Please ___ carefully. (llénalo)|fill it in/fill it out|fill in it,fill out it,fill it|fill in / fill out a form → fill it in.|llénalo = fill it in.
This is my favorite song. ___! (súbele el volumen)|Turn it up|Turn up it,Turn it on up,Up turn it|turn it up = make it louder.|súbele = turn it up.
"Where's the dog?" "My mom is ___ today." (cuidándolo)|looking after him/looking after it/looking after her|looking him after,looking it after,looking after|look after never splits: look after him.|cuidarlo = look after him.
I lost my glasses. Can you help me ___? (buscarlos)|look for them|look them for,look after them,look for|look for never splits: look for them.|buscarlos = look for them.
`},
 {n:4, t:"Real life mix", sub:"all the phrasal verbs together", why:"All the everyday phrasal verbs together.", es:"Todos los phrasal verbs juntos.", q:`
I usually ___ at 7, take a shower and have breakfast. (levantarse)|get up|get on,get off,wake on|get up = get out of bed.|levantarse = get up.
Can you ___ the heating? I'm freezing. (prender)|turn on/switch on/turn up|turn off,turn in,put down|turn on the heating.|prender la calefacción = turn on the heating.
I'm ___ a new apartment near the metro. (buscando)|looking for|looking up,looking after,searching|look for.|buscar = look for.
We've ___ of bread. Can you buy some on your way home? (se nos acabó)|run out|ran out,run off,got out|have run out of.|se nos acabó = we've run out of.
It took me an hour to ___ how the new coffee machine works. (entender)|figure out/work out/find out|figure up,make up,look out|figure out = understand.|entender cómo = figure out how.
Your flight's at 8, so I'll pick you ___ at 5. (te paso a buscar)|up|on,out,at|pick someone up.|te paso a buscar = I'll pick you up.
It's hot in here. You can ___ your sweater. (sacarte)|take off|take out,put off,turn off|take off clothes.|sacarse = take off.
I wanted to learn guitar, but I ___ after two weeks. (me rendí)|gave up/~quit|gave out,gave away,got up|give up = stop trying.|me rendí = I gave up.
My grandma ___ my brother when my parents work. (cuida)|looks after/takes care of|looks for,looks at,looks out|look after = take care of.|cuidar = look after.
Could you turn the music ___? I'm on the phone. (bájale)|down/~off|out,low,under|turn down = make quieter.|bájale = turn it down.
`},
 {n:5, adv:true, t:"Advanced: B2 phrasal verbs", sub:"put off, get over, come up with, turn down, put up with…", why:"B2 phrasal verbs: put off (postpone) · get over (recover from) · come up with (think of) · bring up (mention) · turn down (say no to) · carry on (continue) · set up (start, organize) · put up with (tolerate) · get along with · break down (stop working).", es:"put off (posponer) · get over (superar) · come up with (ocurrírsele) · bring up (sacar un tema) · turn down (rechazar) · carry on (seguir) · set up (montar) · put up with (aguantar) · get along with (llevarse bien) · break down (echarse a perder).", q:`
We had to ___ the meeting until next week. (posponer)|put off/postpone/push back|put out,put up,take off|put off = postpone.|posponer = put off.
It took her months to ___ the breakup. (superar)|get over|get off,get by,go over|get over = recover from.|superar = get over.
We need to ___ a new idea for the campaign. (que se nos ocurra)|come up with/think of|come up to,come with,come along with|come up with = think of an idea.|ocurrírsele = come up with.
Please don't ___ politics at dinner. (sacar el tema)|bring up/mention/raise|bring out,bring about,bring over|bring up a topic = start talking about it.|sacar un tema = bring up.
They offered him the job, but he turned it ___. (lo rechazó)|down|off,out,over|turn something down = say no to an offer.|rechazar = turn down.
Sorry for interrupting. Please ___. (sigue)|carry on/go on/continue/keep going|carry out,go off,come on|carry on = continue.|sigue = carry on.
We ___ a new office in Lima last year. (montamos)|set up/opened|set off,set in,set out|set up = start a business or an office.|montar = set up.
I can't ___ this noise anymore! (aguantar)|put up with/stand/tolerate/bear|put up,put on with,put down with|put up with = tolerate.|aguantar = put up with.
Do you ___ your coworkers? (llevarte bien con)|get along with/get on with|get along,get with,get on to|get along with someone.|llevarse bien con = get along with.
Our car ___ on the highway. (se echó a perder)|broke down|broke up,broke out,broke off|break down = stop working (cars, machines).|se echó a perder = broke down.
`}
];
const VPH_TEST=VP_MK("vph",VPH_STAGES,`
I ___ up at 6 every day.|wake/get|wake up / get up.
Can you turn ___ the light? It's dark.|on|turn on.
Please turn ___ your phones.|off|turn off.
I'm looking ___ my glasses. Have you seen them?|for|look for.
I want to find ___ what happened.|out|find out.
Don't give ___! You can do it.|up|give up.
We've run out ___ coffee.|of|run out of.
Can you pick me ___ at the station?|up|pick someone up.
Who looks ___ your cat when you travel?|after|look after.
Take ___ your shoes, please.|off|take off.
It's cold, so put ___ a sweater.|on|put on.
I can't figure ___ this password.|out|figure out.
Look it ___ in the dictionary.|up|look it up.
They had to put ___ the meeting until Monday.|off|put off = postpone.
I get ___ well with my sister.|along/on|get along with.
`);

/* Travel (was the "travel" word pack). Format and ~ as in vexbank.js. */
const VTR_STAGES=[
 {n:1, t:"Before the trip", sub:"book, round trip, one-way, luggage, carry-on, pack…", why:"Planning a trip: book (reserve) · round trip / one-way · passport · luggage (uncountable) · carry-on bag · pack (hacer la maleta) · travel insurance · itinerary · leave for a place.", es:"Antes del viaje: book (reservar) · round trip (ida y vuelta) · one-way (solo ida) · luggage (equipaje) · carry-on (de mano) · pack (hacer la maleta) · insurance (seguro).", q:`
I want to ___ a hotel near the beach. (reservar)|book/reserve|do,make,take|book a hotel = reserve it.|reservar = book.
A ___ ticket is usually cheaper than two one-way tickets. (ida y vuelta)|round-trip/round trip/return|back-and-forth,double,go-back|round-trip (US) / return (UK).|ida y vuelta = round trip.
I'm not coming back. I only need a ___ ticket. (solo ida)|one-way/one way/single|only-go,one-time,alone|one-way (US) / single (UK).|solo ida = one-way.
Don't forget your ___! You can't leave the country without it. (pasaporte)|passport|pass,carnet,passage|passport.|pasaporte = passport.
My ___ was too heavy, so I paid extra. (equipaje)|luggage/baggage/suitcase/bag|luggages,equipment,baggages|luggage is uncountable: no "luggages".|equipaje = luggage.
You can take one ___ bag on the plane. (de mano)|carry-on/carry on/~cabin|hand-on,carry-in,take-on|carry-on bag (US) / hand luggage (UK).|maleta de mano = carry-on bag.
I always ___ my suitcase the night before. (hacer la maleta)|pack|do,make,arm|pack = put your things in a suitcase.|hacer la maleta = pack (no "make").
Buy travel ___ in case you get sick abroad. (seguro)|insurance|assurance,secure,security|travel insurance.|seguro de viaje = travel insurance.
Here's our ___ for Peru: Lima, then Cusco, then Machu Picchu. (itinerario)|itinerary/plan/route|itinerario,itinerare,iterary|itinerary = the plan of a trip.|itinerario = itinerary.
We ___ for Lima at 8 a.m. tomorrow. (salimos rumbo a)|leave/depart/~fly|leave to,go out,exit|leave for a place.|salir rumbo a = leave for.
`},
 {n:2, t:"At the airport", sub:"check in, boarding pass, gate, layover, delayed, customs…", why:"At the airport: check in · boarding pass · gate · board (get on the plane) · layover (escala) · delayed · cancelled · customs (aduana) · security · aisle / window seat.", es:"Aeropuerto: check in · boarding pass (tarjeta de embarque) · gate (puerta) · layover (escala) · delayed (retrasado) · customs (aduana) · aisle seat (pasillo).", q:`
You need to ___ two hours before the flight. (hacer el check-in)|check in|check out,check up,sign in|check in at the airport or a hotel.|hacer el check-in = check in.
Please show your ___ pass at the gate. (tarjeta de embarque)|boarding|board,embark,boarded|boarding pass.|tarjeta de embarque = boarding pass.
Our flight leaves from ___ 23. (puerta)|gate|door,port,exit|gate = the door to the plane at the airport.|puerta de embarque = gate.
Passengers can now ___ the plane. (embarcar)|board/get on|embark on,climb,go up|board / get on a plane.|embarcar = board.
We had a three-hour ___ in Lima before our flight to Madrid. (escala)|layover/stopover|scale,stop-in,lay-off|layover = a stop between two flights.|escala = layover (no "scale").
Our flight was ___ two hours because of the weather. (retrasado)|delayed|late,retarded,delated|delayed (by) two hours.|retrasado = delayed.
The flight was ___, so we stayed one more night. (cancelado)|cancelled/canceled|cancel,canceling,annulled|cancelled (UK) / canceled (US).|cancelado = cancelled.
At ___, they asked if I had any food in my bag. (aduana)|customs|custom,costumes,aduana|customs (always with s).|aduana = customs.
Take your laptop out of your bag at ___. (control de seguridad)|security/the security check|safety,secure,securities|security.|control de seguridad = security.
I'd like an ___ seat, please. I like to stretch my legs. (pasillo)|aisle|corridor,isle,hall|aisle seat (pronounced "ail").|asiento de pasillo = aisle seat.
`},
 {n:3, t:"At the hotel and in town", sub:"check out, reservation, double room, sightseeing, souvenir…", why:"At the hotel and in town: check out · reservation · double room · sightseeing · souvenir · tour guide · get lost · directions · ATM · fully booked.", es:"Hotel y ciudad: check out · reservation (reserva) · double room (matrimonial) · sightseeing (turismo) · souvenir (recuerdo) · get lost (perderse) · directions (indicaciones) · ATM (cajero).", q:`
What time do we have to ___ of the room? (dejar la habitación)|check out|check in,check off,leave out|check out of a hotel.|dejar la habitación = check out.
I have a ___ for two nights under the name Rojas. (reserva)|reservation/booking|reserve,book,reservate|a reservation / a booking.|reserva = reservation.
A ___ room has one big bed for two people. (matrimonial)|double|twin,married,couple|double room (twin = two beds).|habitación matrimonial = double room.
We spent the whole day ___ in Rome. (haciendo turismo)|sightseeing|turism,sightsee,sight-seen|go sightseeing = visit famous places.|hacer turismo = go sightseeing.
I bought a fridge magnet as a ___. (recuerdo)|souvenir|memory,remember,record|souvenir = something to remember a place.|recuerdo (objeto) = souvenir.
Our tour ___ told us the history of the city. (guía)|guide|guy,guider,guidance|tour guide.|guía turístico = tour guide.
I ___ lost in the old town for an hour. (me perdí)|got|did,stayed,made|get lost.|perderse = get lost.
Excuse me, can you give me ___ to the station? (indicaciones)|directions|addresses,indications,directing|directions = how to get somewhere.|indicaciones = directions.
Is there an ___ near here? I need cash. (cajero)|ATM/cash machine|cashier,ATN,bank box|ATM (cashier = a person).|cajero automático = ATM.
The hotel was ___ booked, so we found an Airbnb. (completo)|fully|full,complete,fullest|fully booked = no free rooms.|completo = fully booked.
`},
 {n:4, t:"Trip, travel or journey?", sub:"How was your trip? · I love to travel · arrive in / at · miss a flight", why:"trip = a noun (How was your trip?) · travel = usually the verb (I love to travel) · journey = the time going from one place to another · arrive in a city / at a place · go on vacation · miss a flight.", es:"trip = el viaje (sustantivo) · travel = viajar (verbo) · journey = el trayecto · arrive in (ciudad) / at (lugar) · go on vacation · miss a flight (perder el vuelo).", q:`
How was your ___ to Brazil? (viaje)|trip/~journey|travel,travels,travelling|trip = a noun: How was your trip?|el viaje = trip.
I love to ___. I've been to 20 countries. (viajar)|travel|trip,journey,voyage|travel is the verb.|viajar = travel.
We ___ in Cusco at midnight. (llegamos)|arrived|arrived to,came to,reached to|arrive in a city (never "arrive to").|llegar a una ciudad = arrive in.
We arrived ___ the airport two hours early. (al aeropuerto)|at|to,in,on|arrive at a place (a building), arrive in a city.|llegar al aeropuerto = arrive at the airport.
Are you going ___ vacation this summer? (de vacaciones)|on|of,in,for|go on vacation.|ir de vacaciones = go on vacation.
It's a long ___ from Santiago to Punta Arenas by bus. (trayecto)|trip/journey/ride/drive|travel,voyage,travels|journey / trip = going from one place to another.|trayecto = journey.
I ___ my flight because of the traffic. (perdí)|missed|lost,lose,missing|miss a flight.|perder el vuelo = miss the flight.
Let's take a ___ to the airport. It's faster than the bus. (taxi)|taxi/cab|driving,carry,taxis|take a taxi.|tomar un taxi = take a taxi.
Have a good ___! (¡buen viaje!)|trip/flight/journey|travel,travels,voyages|Have a good trip!|¡buen viaje! = have a good trip!
We're ___ for Europe next week! (partimos rumbo a)|leaving/departing/~flying|going out,exiting,departing to|leave for a place.|partir rumbo a = leave for.
`},
 {n:5, adv:true, t:"Advanced: travel like a pro", sub:"jet lag, off the beaten track, budget, upgrade, refund, ripped off…", why:"B2 travel words: jet lag · off the beaten track (not touristy) · on a tight budget · upgrade · refund · get ripped off · hostel · leave a bag (store it) · backpack (travel with a backpack) · valid passport.", es:"jet lag (desfase horario) · off the beaten track (lejos de lo turístico) · budget (presupuesto) · upgrade · refund (reembolso) · ripped off (estafado) · hostel (hostal) · valid (vigente).", q:`
I always get ___ lag after flying to Europe. (desfase horario)|jet|plane,flight,air|jet lag.|desfase horario = jet lag.
We like to go ___ the beaten track and avoid tourist places. (lejos de lo turístico)|off|out,away,of|off the beaten track = places few tourists go.|lejos de lo turístico = off the beaten track.
We're traveling on a tight ___, so we stay in hostels. (presupuesto)|budget|presupuest,money,cost|on a tight budget.|presupuesto ajustado = a tight budget.
The flight was overbooked, so they ___ us to business class! (nos subieron de categoría)|upgraded/moved|upgrade,raised,promoted|upgrade = a better seat or room for free.|subir de categoría = upgrade.
The airline cancelled our flight and gave us a full ___. (reembolso)|refund|devolution,return,repay|refund = money back.|reembolso = refund.
That taxi charged us $80 for a 10-minute ride. We got ___ off! (nos estafaron)|ripped|torn,taken,robbed|get ripped off = pay too much.|nos estafaron = we got ripped off.
We stayed in a cheap ___ with shared rooms. (hostal)|hostel|hostal,hospital,host|hostel.|hostal = hostel.
Can I ___ my bag here until check-in? (dejar guardado)|leave/store|let,stay,save|leave your bag = store it.|dejar la maleta = leave your bag.
We ___ around Southeast Asia for three months with just a backpack. (viajamos de mochileros)|backpacked/traveled/travelled/went|backpacking,backpack,packed|go backpacking / backpack around.|viajar de mochilero = backpack.
Make sure your passport is ___ for six more months. (vigente)|valid|vigent,actual,validated|valid = not expired.|vigente = valid.
`}
];
const VTR_TEST=VP_MK("vtr",VTR_STAGES,`
I'd like to ___ a table for two. (reservar)|book/reserve|book = reserve.
A round-___ ticket, please.|trip|round-trip ticket.
My ___ is too heavy. (equipaje)|luggage/baggage/suitcase/bag|luggage.
We have to check ___ two hours before the flight.|in|check in.
Please show your ___ pass.|boarding|boarding pass.
Our flight was ___ by three hours. (retrasado)|delayed|delayed.
We had a long ___ in Panama. (escala)|layover/stopover|layover.
They opened my bag at ___. (aduana)|customs|customs.
What time do we check ___ of the hotel?|out|check out.
We spent the morning ___ in Madrid. (haciendo turismo)|sightseeing|go sightseeing.
How was your ___ to Peru? (viaje)|trip/journey|trip.
We arrived ___ Lima at night.|in|arrive in a city.
I ___ the bus and had to wait an hour. (perdí)|missed|miss a bus.
I have terrible jet ___.|lag|jet lag.
They gave us a full ___. (reembolso)|refund|refund.
`);

/* English at work (was the "work" word pack). Format and ~ as in vexbank.js. */
const VWK_STAGES=[
 {n:1, t:"Everyday office words", sub:"deadline, feedback, schedule, task, coworker, salary…", why:"Office nouns: deadline · feedback (uncountable) · schedule · task · coworker / colleague · boss / manager · salary · skill · day off · work from home.", es:"deadline (fecha límite) · feedback (comentarios) · schedule (agenda) · task (tarea) · coworker (compañero) · salary (sueldo) · skill (habilidad) · day off (día libre).", q:`
The ___ for the report is Friday at 5 p.m. (fecha límite)|deadline|dead line,limit date,dateline|deadline = the last day or time to finish something.|fecha límite = deadline.
Thanks for your ___ on my presentation. It really helped. (comentarios)|feedback/comments|feedbacks,feed,returns|feedback is uncountable: no "feedbacks".|comentarios = feedback.
My ___ is full this week, so let's meet next Monday. (agenda, calendario)|schedule/calendar/diary|scheduling,schedulle,dates|schedule = when things will happen.|agenda = schedule ("agenda" = list of topics for a meeting).
I have a lot of ___ to do today: emails, a report and two calls. (tareas)|tasks/work/things|homeworks,chores of,works|tasks = pieces of work.|tareas = tasks.
My ___ and I have lunch together every Friday. (compañeros de trabajo)|coworkers/colleagues/co-workers/workmates|partners of work,companions,compañeros|coworkers / colleagues.|compañeros de trabajo = coworkers.
I asked my ___ for a day off. (jefe)|boss/manager/supervisor|chief,jefe,head|boss / manager.|jefe = boss.
He earns a good ___. (sueldo)|salary/wage/income/living|sold,payment,sueldo|salary = the money you earn every month.|sueldo = salary.
Communication is an important ___ in any job. (habilidad)|skill|hability,skil,abilities|skill = something you're good at because you practiced.|habilidad = skill.
Tomorrow is my day ___, so I'm going to the beach. (día libre)|off|free,out,of|a day off.|día libre = day off.
I work from ___ three days a week. (desde la casa)|home|house,casa,homes|work from home.|trabajar desde la casa = work from home.
`},
 {n:2, t:"Getting things done", sub:"follow up, reach out, set up a meeting, handle, running late, get back to…", why:"Work verbs: follow up (check again) · reach out (contact) · set up / schedule a meeting · handle / deal with (take care of) · I'm running late · catch up on · get back to someone · update · make a decision.", es:"follow up (hacer seguimiento) · reach out (contactar) · set up (agendar) · handle (encargarse) · running late (atrasado) · get back to (responder) · update (novedades).", q:`
I sent the email on Monday, but no answer. I'll ___ tomorrow. (hacer seguimiento)|follow up|follow on,follow out,go after|follow up = contact someone again about something.|hacer seguimiento = follow up.
If you have any questions, feel free to ___ out. (contactarme)|reach|arrive,get,touch|reach out = contact someone.|contactar = reach out.
Can we ___ a meeting for Thursday? (agendar)|set up/schedule/book/arrange/organize|put up,make up,do|set up / schedule a meeting.|agendar = set up / schedule.
Don't worry, I'll ___ it. (me encargo)|handle/take care of/deal with/sort out|manage of,charge,take care|handle / take care of.|me encargo = I'll handle it.
I'm ___ late. I'll be there in ten minutes. (voy atrasado)|running|going,walking,being|I'm running late.|voy atrasado = I'm running late.
I need to ___ up on my emails after the holiday. (ponerme al día)|catch|take,make,get|catch up on work.|ponerse al día = catch up on.
Let me check and I'll get back ___ you this afternoon. (te respondo)|to|at,for,with|get back to someone = answer them later.|te respondo = I'll get back to you.
My boss asked me to ___ the client about the delay. (informar)|inform/tell/update/notify|say,explain,communicate|inform / tell someone (explain something TO someone).|informar al cliente = inform the client.
Can you give me an ___ on the project? (novedades)|update|actualization,news,novelty|an update = new information.|novedades = an update.
We need to ___ a decision by Friday. (tomar)|make/~take|do,give,have|make a decision.|tomar una decisión = make a decision.
`},
 {n:3, t:"Polite emails", sub:"I hope this email finds you well, please find attached, let me know…", why:"Email phrases: I hope this email finds you well · Please find attached · Let me know if… · I'm looking forward to hearing from you · Sorry for the late reply · As discussed · Just a quick reminder · Could you…? · Thank you in advance · Best regards.", es:"Frases para correos: Please find attached (adjunto) · Let me know (avísame) · looking forward to hearing (espero tu respuesta) · Sorry for the late reply · Thank you in advance (de antemano).", q:`
I hope this email ___ you well. (espero que estés bien)|finds|founds,find,meets|I hope this email finds you well.|espero que estés bien = I hope this email finds you well.
Please find ___ the report. (adjunto)|attached|attach,adjunt,attaching|Please find attached…|adjunto = please find attached.
___ me know if you have any questions. (avísame)|Let|Make,Leave,Allow|Let me know.|avísame = let me know.
I'm looking forward to ___ from you. (saber de ti)|hearing|hear,heard,listen|look forward to + -ing.|espero tu respuesta = I'm looking forward to hearing from you.
Sorry for the ___ reply. (respuesta tardía)|late/delayed|delay,later,retarded|sorry for the late reply.|perdón por la demora = sorry for the late reply.
As ___ in the meeting, here are the next steps. (como lo conversamos)|discussed/agreed/mentioned|discussing,discuss,spoken|As discussed…|como lo conversamos = as discussed.
Just a quick ___: the meeting is at 3 p.m. (recordatorio)|reminder|remember,remind,memory|a quick reminder.|recordatorio = reminder.
Best ___, Carolina (saludos)|regards/wishes|regard,greetings,saludos|Best regards / Best wishes.|saludos = best regards.
___ you send me the file by tomorrow? (¿podrías…?)|Could/Can/Would|Do,Will you to,May|Could you…? = a polite request.|¿podrías…? = could you…?
Thank you in ___ for your help. (de antemano)|advance|before,forward,previous|thank you in advance.|de antemano = in advance.
`},
 {n:4, t:"Work or job?", sub:"I have a new job · a lot of work · apply for · hire, fire, quit · attend a meeting", why:"job = countable (a job, my job) · work = uncountable (a lot of work) · apply for a job · hire / fire · quit · a promotion · a raise · attend a meeting (assist = help) · What do you do for a living?", es:"job = un trabajo, un puesto · work = trabajo (sin \"a\") · apply for (postular) · hire (contratar) · fire (despedir) · quit (renunciar) · raise (aumento) · attend (asistir).", q:`
I have a new ___ at a bank. (un trabajo, un puesto)|job/position|work,works,labor|job is countable: a job; work is not: "a work" is wrong.|un trabajo = a job.
I have a lot of ___ this week. (trabajo — sin "a")|work|job,jobs of,works|work is uncountable: a lot of work.|mucho trabajo = a lot of work.
I want to ___ for that job. (postular)|apply|postulate,applicate,candidate|apply for a job.|postular = apply for.
They're going to ___ two new designers. (contratar)|hire/employ/recruit|contract,hired,contracting|hire people (contract = a document).|contratar = hire.
She got a ___ and now she's the team leader. (ascenso)|promotion|ascension,ascent,promote|a promotion.|ascenso = promotion.
I asked my boss for a ___ because I work more hours now. (aumento de sueldo)|raise/pay raise/rise/pay rise|rise up,augment,increase of|a raise (US) / a pay rise (UK).|aumento de sueldo = a raise.
He ___ his job to start his own business. (renunció a)|quit/left|renounced,dimitted,quitting|quit / leave a job.|renunciar = quit.
They ___ him because he was always late. (lo despidieron)|fired/dismissed/sacked|fire,threw,launched|fire someone.|despedir = fire.
I'm going to ___ a meeting with the new client. (asistir a)|attend/have/go to|assist,assist to,attend to|attend a meeting (assist = ayudar).|asistir a = attend.
What do you do for a ___? (¿en qué trabajas?)|living|work,job,life|What do you do for a living?|¿en qué trabajas? = what do you do for a living?
`},
 {n:5, adv:true, t:"Advanced: office talk", sub:"touch base, on the same page, heads-up, workload, on track, ASAP…", why:"B2 office expressions: touch base (talk briefly) · on the same page (agree) · a heads-up (a warning) · workload · burned out · on track · out of the office · ASAP · prioritize · reschedule.", es:"touch base (hablar brevemente) · on the same page (pensar igual) · heads-up (aviso) · workload (carga de trabajo) · burned out (agotado) · on track (según lo planeado) · reschedule (reprogramar).", q:`
Let's ___ base next week to see how the project is going. (hablar brevemente)|touch|catch,hit,take|touch base = talk briefly to check in.|conversar brevemente = touch base.
Before we start, let's make sure we're all on the same ___. (pensamos igual)|page|sheet,line,book|on the same page = we agree, we understand the same.|estar en la misma = be on the same page.
Thanks for the ___-up about the meeting change. (aviso)|heads|head,face,hand|a heads-up = a warning in advance.|aviso = heads-up.
My ___ is crazy this month: three projects at the same time. (carga de trabajo)|workload|work charge,charge,workcharge|workload.|carga de trabajo = workload.
She worked 70 hours a week and got ___ out. (agotada, quemada)|burned/burnt|burning,fired,broken|burned out = exhausted from too much work.|quemada = burned out.
Don't worry, the project is on ___. We'll finish on time. (va según lo planeado)|track/~schedule|road,way,line|on track = going as planned.|va bien encaminado = on track.
I'm out of the ___ until Monday. (fuera de la oficina)|office|work,job,desk|out of the office ("out of work" = without a job).|fuera de la oficina = out of the office.
Please send it ___. It's urgent. (lo antes posible)|ASAP/as soon as possible/right away|soonly,as soon possible,fastly|ASAP = as soon as possible.|lo antes posible = ASAP.
Let's ___ the most urgent tasks first. (priorizar)|prioritize/prioritise/do/focus on|priorice,priority,prior|prioritize.|priorizar = prioritize.
Can we ___ the call to 4 p.m.? (cambiar la hora)|move/reschedule/push/change|replan,remake,displace|reschedule = change the time.|reprogramar = reschedule.
`}
];
const VWK_TEST=VP_MK("vwk",VWK_STAGES,`
The ___ is Friday. We have to finish by then. (fecha límite)|deadline|deadline.
Thanks for the great ___ on my report. (comentarios)|feedback/comments|feedback (uncountable).
I'll follow ___ with the client tomorrow.|up|follow up.
Feel free to reach ___ if you need anything.|out|reach out.
Sorry, I'm ___ late. (voy atrasado)|running|I'm running late.
I'll get back ___ you this afternoon.|to|get back to someone.
Please find ___ the invoice. (adjunto)|attached|please find attached.
I look forward to ___ from you.|hearing|look forward to + -ing.
Let me ___ if you have any questions.|know|let me know.
I want to apply ___ the marketing job.|for|apply for a job.
I have so much ___ this week. (trabajo)|work|work is uncountable.
They ___ ten new people last month. (contrataron)|hired/employed/recruited|hire.
I'm going to ___ the conference in May. (asistir a)|attend|attend (not assist).
Can you give me a heads-___ before you call?|up|a heads-up.
My ___ is too big. I need help. (carga de trabajo)|workload|workload.
`);

/* More word pairs (was the "pairs" word pack). The pairs already in Confused words (make/do, say/tell, borrow/lend,
   remember/remind, lose/miss, hear/listen) stay there; this module takes the other ones. Format and ~ as in vexbank.js. */
const VPR_STAGES=[
 {n:1, t:"fun or funny? bored or boring?", sub:"fun / funny · -ed (how you feel) / -ing (the thing)", why:"fun = a good time · funny = it makes you laugh. -ed adjectives = how a person feels (bored, interested, tired, excited) · -ing adjectives = the thing that causes it (boring, interesting, tiring, exciting).", es:"fun = divertido (lo pasé bien) · funny = gracioso (da risa). -ed = cómo te sientes (bored = aburrido tú) · -ing = la cosa (boring = aburrida la película).", q:`
The party was so much ___! I danced all night. (diversión)|fun|funny,funnily,fan|fun = a good time.|lo pasamos bien = it was fun.
Why are you laughing? What's so ___? (gracioso)|funny|fun,funnily,fan|funny = it makes you laugh.|gracioso = funny.
This movie is so ___. I'm falling asleep. (aburrida — la película)|boring|bored,bore,boredom|-ing = the thing: a boring movie.|la película es aburrida = it's boring.
I'm ___. Let's do something! (aburrido — cómo me siento)|bored|boring,bore,boredom|-ed = how you feel: I'm bored.|estoy aburrido = I'm bored.
I'm very ___ in history. (interesado)|interested|interesting,interest,interests|interested in = how you feel.|me interesa = I'm interested in.
That was a really ___ book. (interesante)|interesting|interested,interest,interests|-ing = the thing: an interesting book.|interesante = interesting.
I worked twelve hours. I'm so ___. (cansado)|tired/exhausted|tiring,tire,tiredness|tired = how you feel.|cansado = tired.
Moving house is really ___. (agotador)|tiring/exhausting|tired,tire,exhausted|-ing = the thing that makes you feel it.|agotador = tiring.
We're so ___ about our trip to Japan! (emocionados)|excited|exciting,excite,excitement|excited = how you feel.|emocionados = excited.
The game was really ___. Chile won in the last minute! (emocionante)|exciting|excited,excite,exiting|exciting = the thing.|emocionante = exciting.
`},
 {n:2, t:"Wait, hope or expect? Finish or end?", sub:"esperar = wait / hope / expect · terminar = finish / end", why:"esperar: wait (for) = time passes until something happens · hope = you want something good to happen · expect = you think it will happen. terminar: finish = complete something you're doing · end = the last part, or when something stops.", es:"esperar: wait = esperar (tiempo) · hope = ojalá, desear · expect = creer que pasará. terminar: finish = completar · end = el final, cuando algo acaba.", q:`
Can you ___ for me? I'll be ready in five minutes. (esperar — tiempo)|wait|hope,expect,attend|wait for someone = time passes.|esperar a alguien = wait for.
I ___ you feel better soon. (ojalá, deseo que)|hope|wait,expect,wish|hope = want something good to happen.|espero que te mejores = I hope you feel better.
We ___ about 50 people at the party. (calculamos que vendrán)|expect/are expecting|wait,hope,attend|expect = think it will happen.|esperar (calcular) = expect.
I ___ to see you again soon! (ojalá)|hope/~expect|wait,attend,waiting|hope to + verb.|espero verte = I hope to see you.
I'm ___ the bus. It's late again. (esperando)|waiting for|waiting,hoping,attending|wait for something.|esperar el bus = wait for the bus.
I need to ___ my homework before dinner. (terminar)|finish/do/complete|end,final,ending|finish = complete something you're doing.|terminar la tarea = finish my homework.
The movie ___ at 11 p.m. (termina)|ends/finishes|finishs,ended up,terminates|end / finish = stop.|la película termina = the movie ends.
I cried at the ___ of the movie. (final)|end/~ending|finish,final,finals|the end of a movie, a year, a street.|el final = the end.
Let's ___ the meeting. Everyone's here. (empezar)|start/begin|init,comence,empiece|start / begin.|empezar = start.
Have you ___ the report yet? (terminado)|finished/done/completed|ended,end,finish|finish a task.|¿terminaste? = have you finished?
`},
 {n:3, t:"Grow, increase, raise, rise · bet or gamble", sub:"my daughter grows · prices increase · they raise prices · the sun rises · I bet…", why:"grow = get bigger (people, plants, sales) · grow up = spend your childhood · increase / rise / go up = numbers go up by themselves · raise = someone makes something go up (raise prices, raise your hand), and raise children (criar) · bet = risk money on a result, and I bet… = I'm sure · gamble = play for money (casinos).", es:"grow = crecer · grow up = criarse · increase / rise = subir solo · raise = subir algo, criar · bet = apostar, \"I bet\" = seguro que · gamble = apostar en juegos de azar.", q:`
My daughter is ___ so fast! (creciendo)|growing|increasing,raising,rising|grow = get bigger (people, plants).|crecer = grow.
I ___ up in Valparaíso. (crecí)|grew|growed,raised,rose|grow up (past: grew up).|me crié = I grew up.
Prices ___ by 10% last year. (subieron)|increased/rose/went up/~grew|raised,growed,increasing|increase / rise / go up = go up by themselves.|subieron los precios = prices increased.
The company ___ salaries by 5%. (subió)|raised/increased|rose,grew,risen|raise something (someone makes it go up).|subir los sueldos = raise salaries.
My grandparents ___ me. (me criaron)|raised/brought up|grew,rised,rose|raise / bring up children.|criar = raise.
Our sales ___ a lot this year. (aumentaron)|increased/grew/went up/rose|raised,growed,increase|sales increase / grow.|aumentar = increase.
I ___ you can't eat ten tacos! (te apuesto)|bet|gamble,bets,betting|bet = risk something on what will happen.|te apuesto = I bet.
He lost all his money because he loved to ___. (apostar en casinos)|gamble/~bet|gambling,gambles,gambled|gamble = play games for money.|apostar en juegos de azar = gamble.
"Will it rain tomorrow?" "I ___ it will. Look at those clouds." (seguro que)|bet|gamble,bets,betting|I bet = I'm sure.|seguro que = I bet.
The sun ___ at 7 a.m. (sale)|rises/comes up|raises,grows,rise|rise = go up by itself.|el sol sale = the sun rises.
`},
 {n:4, t:"Real life mix", sub:"all the pairs together", why:"All the word pairs together: fun/funny, -ed/-ing, wait/hope/expect, finish/end, grow/increase/raise/rise, bet/gamble.", es:"Todas las parejas juntas.", q:`
That comedian is so ___! (gracioso)|funny|fun,funnily,fan|funny = makes you laugh.|gracioso = funny.
I was so ___ during the meeting. It lasted three hours! (aburrido — yo)|bored|boring,bore,boredom|-ed = how you feel.|estaba aburrido = I was bored.
Please ___ a minute. I'm almost ready. (espera)|wait|hope,expect,waiting|wait = time passes until something happens.|espera un minuto = wait a minute.
I ___ it doesn't rain on Saturday. (ojalá)|hope|wait,waiting,wish|hope = want something good.|ojalá no llueva = I hope it doesn't rain.
What time does the concert ___? (termina)|end/finish|ends,final,finishes|does + base form: does it end?|¿a qué hora termina? = what time does it end?
The number of students ___ every year. (crece)|grows/increases/rises/goes up|raises,grow,growing|numbers grow / increase.|crece = grows.
Can you ___ the volume? I can't hear. (subir)|turn up/raise/increase|rise,grow,increase of|raise / turn up the volume.|subir el volumen = turn up the volume.
We had so much ___ at the beach. (diversión)|fun|funny,funnily,fan|have fun.|lo pasamos bien = we had fun.
That's ___! Tell me more. (interesante)|interesting|interested,interest,interests|-ing = the thing.|interesante = interesting.
I ___ he forgot again. (apuesto a que)|bet|gamble,bets,betting|I bet = I'm sure.|apuesto a que = I bet.
`},
 {n:5, adv:true, t:"Advanced: false friends", sub:"affect / effect · folder / carpet · library / bookstore · exit / success · degree / career", why:"Look-alikes and false friends: affect (verb) / effect (noun) · folder = carpeta, carpet = alfombra · library = biblioteca, bookstore = librería · exit = salida, success = éxito · degree = título, carrera universitaria (career = vida profesional) · discuss (no \"about\").", es:"affect (verbo) / effect (sustantivo) · folder = carpeta · carpet = alfombra · library = biblioteca · bookstore = librería · exit = salida · success = éxito · degree = título · discuss sin \"about\".", q:`
The weather can ___ your mood. (afectar — verbo)|affect/change|effect,affection,effects|affect = the verb; effect = the noun.|afectar = affect.
The medicine had a strong ___ on me. (efecto)|effect|affect,affection,efect|effect = the noun.|efecto = effect.
I keep my documents in a blue ___. (carpeta)|folder/file/binder|carpet,carpeta,folded|folder = carpeta (carpet = alfombra).|carpeta = folder.
There's a beautiful ___ on the living room floor. (alfombra)|carpet/rug|folder,alfombra,carpeta|carpet = alfombra.|alfombra = carpet.
I borrowed this book from the ___. (biblioteca)|library|bookstore,librery,bookshop|library = biblioteca (you borrow books).|biblioteca = library.
I bought this book at a ___. (librería)|bookstore/bookshop|library,librery,librarian|bookstore = librería (you buy books).|librería = bookstore.
The ___ is on the left. (salida)|exit/way out|success,exito,out|exit = salida; success = éxito.|salida = exit.
The launch was a huge ___. (éxito)|success/hit|exit,exito,succeed|success = éxito.|éxito = success.
He has a ___ in economics from the University of Chile. (título)|degree|career,title,race|degree = título universitario (career = vida profesional).|título = degree.
We need to ___ the budget in the meeting. (conversar, analizar)|discuss/talk about/go over/review|discuss about,discute,talk|discuss something (no "about").|conversar el presupuesto = discuss the budget.
`}
];
const VPR_TEST=VP_MK("vpr",VPR_STAGES,`
We had a lot of ___ at the party. (diversión)|fun|fun = a good time.
He tells really ___ jokes. (graciosos)|funny|funny = makes you laugh.
This class is so ___. (aburrida)|boring|-ing = the thing.
I'm ___. There's nothing to do. (aburrido — yo)|bored|-ed = how you feel.
Are you ___ in art? (interesado)|interested|interested in.
We're ___ about the concert! (emocionados)|excited|excited = how you feel.
Please ___ here. I'll be back in a minute. (espera)|wait|wait = time passes.
I ___ you have a great trip! (ojalá)|hope|hope = want something good.
I didn't ___ so many people to come. (no esperaba)|expect|expect = think it will happen.
I have to ___ this report today. (terminar)|finish/complete/do|finish a task.
The kids are ___ so fast! (creciendo)|growing|grow.
Prices always ___ in December. (suben)|rise/increase/go up|prices rise.
If you know the answer, ___ your hand. (levanta)|raise|raise something.
I ___ she'll say yes. (apuesto a que)|bet|I bet = I'm sure.
I borrowed a book from the ___. (biblioteca)|library|library = biblioteca.
`);

/* Pets and animals (was the "pets" word pack). Format and ~ as in vexbank.js. */
const VPT_STAGES=[
 {n:1, t:"Pets and their bodies", sub:"pet, puppy, kitten, fur, paw, tail, whiskers…", why:"pet (not mascot) · puppy / kitten (babies) · fur · paw · tail · whiskers · feathers · claws · beak.", es:"pet (mascota; mascot = símbolo de un equipo) · puppy (cachorro) · kitten (gatito) · fur (pelaje) · paw (pata) · tail (cola) · whiskers (bigotes) · claws (garras) · beak (pico).", q:`
We can't have a ___ in our apartment. It's not allowed. (mascota)|pet/~dog/~cat|mascot,pets,animal of home|pet (a mascot = a team's symbol).|mascota = pet.
Our dog had six ___ last week! (cachorros)|puppies/pups|puppys,kittens,dog babies|puppy → puppies.|cachorros = puppies.
My cat had four ___. (gatitos)|kittens/kitties|puppies,kitten,cattys|kitten = a baby cat.|gatitos = kittens.
Our dog's ___ is so soft and fluffy. (pelaje)|fur/coat/~hair|feathers,skin,wool|fur = an animal's soft hair.|pelaje = fur.
"Good boy! Give me your ___!" (pata)|paw|tail,ear,nose|paw = an animal's foot.|pata = paw.
My dog wags his ___ when he's happy. (cola)|tail|tale,paw,cola|tail.|cola = tail.
Cats have long ___ on their faces. (bigotes)|whiskers|mustaches,moustache,beards|whiskers.|bigotes del gato = whiskers.
Parrots have colorful ___. (plumas)|feathers|furs,plums,feather|feathers.|plumas = feathers.
Don't touch the cat! She has sharp ___. (garras, uñas)|claws/nails|fingers,paws,clows|claws.|garras = claws.
The bird broke the seed with its ___. (pico)|beak/bill|mouth,nose,peak|beak.|pico = beak.
`},
 {n:2, t:"Taking care of a pet", sub:"feed, walk, leash, collar, vet, groomer, bowl, treats…", why:"feed (give food) · walk the dog · leash · collar · muzzle · vet · groomer · bowl · litter box · treats.", es:"feed (alimentar) · walk (pasear) · leash (correa) · collar · muzzle (bozal) · vet (veterinario) · groomer (peluquería canina) · bowl (plato) · litter box (caja de arena) · treats (premios).", q:`
Can you ___ the cat while I'm on vacation? (dar comida)|feed|food,fed,feeding|feed = give food to an animal.|dar de comer = feed.
I ___ my dog twice a day, morning and night. (pasear)|walk/take out|ride,go,pass|walk the dog.|pasear al perro = walk the dog.
In the park, dogs must be on a ___. (correa)|leash/lead|collar,belt,string|leash (US) / lead (UK).|correa = leash.
My dog wears a red ___ with his name on it. (collar)|collar|necklace,leash,neckband|collar = the band around an animal's neck.|collar (de perro) = collar.
He bites, so he has to wear a ___. (bozal)|muzzle|mask,muzzel,mouthguard|muzzle.|bozal = muzzle.
My dog is sick, so I'm taking him to the ___. (veterinario)|vet/vet's/veterinarian|veterinary,vetery,clinician|vet = an animal doctor.|veterinario = vet.
Every month I take my dog to the ___ for a bath and a haircut. (peluquería canina)|groomer/groomer's/dog groomer|hairdresser,barber,grooming|groomer = washes pets and cuts their fur.|peluquería canina = groomer.
Fill the dog's water ___, please. (plato)|bowl/dish|plate,glass,cup|bowl.|plato del perro = bowl.
Cats use a ___ box as a toilet. (caja de arena)|litter|sand,arena,trash|litter box (US) / litter tray (UK).|caja de arena = litter box.
I give my dog ___ when he behaves well. (premios)|treats/snacks|prizes,awards,gifts|treats = small snacks as a reward.|premios = treats.
`},
 {n:3, t:"Sounds and actions", sub:"bark, purr, meow, wag, bite, scratch, fetch, lick…", why:"Sounds: bark (dog) · purr (happy cat) · meow. Actions: wag its tail · bite · scratch · chew · fetch (bring back) · sit · lick.", es:"bark (ladrar) · purr (ronronear) · meow (maullar) · wag (mover la cola) · bite (morder) · scratch (rasguñar) · chew (masticar) · fetch (traer) · lick (lamer).", q:`
Our neighbor's dog ___ all night. (ladra)|barks|meows,purrs,barking|bark = the sound a dog makes.|ladrar = bark.
My cat ___ when I pet her. (ronronea)|purrs|barks,purr,purring|purr = the soft sound of a happy cat.|ronronear = purr.
The cat ___ at the door because it wants to go out. (maúlla)|meows/miaows|barks,purrs,meowing|meow.|maullar = meow.
The dog ___ its tail when it's happy. (mueve)|wags|wagging,wag,wigs|wag its tail.|mover la cola = wag its tail.
Be careful, that dog ___. (muerde)|bites|bits,bite,biting|bite (he bites).|morder = bite.
My cat ___ the sofa with her claws. (rasguña)|scratches|scratchs,scratching,cuts|scratch.|rasguñar = scratch.
Puppies love to ___ shoes. (morder, masticar)|chew/chew on|chow,chewing,chews|chew = bite again and again.|masticar = chew.
Throw the ball and my dog will ___ it. (traer)|fetch/get|fetching,fetchs,fetches|fetch = go and bring back.|ir a buscar y traer = fetch.
___! Good dog. (siéntate)|Sit/Sit down|Seat,Sat,Sitting|Sit!|¡siéntate! = sit!
My dog ___ my face every morning. (lame)|licks|lick,licking,lics|lick.|lamer = lick.
`},
 {n:4, t:"Adopting and health", sub:"adopt, shelter, neuter, spay, vaccinate, stray, breed, mutt…", why:"adopt · shelter · neuter / spay (sterilize) · vaccinate · microchip · stray (no home) · breed (raza) · mutt / mixed breed (quiltro) · foster (care for until adopted).", es:"adopt (adoptar) · shelter (refugio) · neuter/spay (esterilizar) · vaccinate (vacunar) · stray (callejero) · breed (raza) · mutt (quiltro) · foster (hogar temporal).", q:`
We ___ our cat from an animal shelter. (adoptamos)|adopted/got/rescued|adapted,adopt,adoption|adopt.|adoptar = adopt.
There are many dogs at the ___ waiting for a family. (refugio)|shelter/rescue center|shelf,refugio,house of dogs|animal shelter.|refugio = shelter.
The vet ___ our male cat last week. (castró)|neutered/castrated/fixed|spayed,neutral,neutering|neuter = sterilize a male.|castrar = neuter.
We had our female dog ___. (esterilizar)|spayed/fixed/neutered|sprayed,spay,spaying|spay = sterilize a female.|esterilizar a una hembra = spay.
Puppies need to be ___ against rabies. (vacunados)|vaccinated|vacuned,vaccine,vacunated|vaccinate.|vacunar = vaccinate.
Our dog has a ___ with our phone number in case he gets lost. (chip)|microchip/chip|micro,ship,chips|microchip.|chip = microchip.
There are many ___ dogs in the streets of Santiago. (callejeros)|stray/~street|callejero,strayed,streeting|stray = with no home.|callejero = stray.
What ___ is your dog? A golden retriever. (raza)|breed|race,raza,bread|breed (race = carrera).|raza = breed.
My dog isn't a pure breed. He's a ___. (quiltro)|mutt/mixed breed/mixed-breed|quiltro,mut,mixing|mutt = a dog of mixed breeds.|quiltro = mutt.
We ___ kittens until they find a home. (cuidamos temporalmente)|foster|fostering,fosters,forster|foster = care for an animal until it's adopted.|hogar temporal = foster.
`},
 {n:5, adv:true, t:"Advanced: animal idioms", sub:"raining cats and dogs, let the cat out of the bag, the elephant in the room…", why:"Animal idioms: raining cats and dogs · let the cat out of the bag (tell a secret) · the elephant in the room · butterflies in my stomach · a little bird told me · kill two birds with one stone · the black sheep · curiosity killed the cat · as busy as a bee · hold your horses.", es:"Modismos con animales: llover a cántaros · soltar la lengua · el tema que nadie menciona · nervios · me lo contó un pajarito · matar dos pájaros de un tiro · la oveja negra.", q:`
Take an umbrella. It's raining cats and ___! (llueve a cántaros)|dogs|cats,birds,mice|raining cats and dogs = raining a lot.|llueve a cántaros = it's raining cats and dogs.
It was a surprise party, but my brother let the cat out of the ___. (se le salió el secreto)|bag|box,house,room|let the cat out of the bag = tell a secret by mistake.|soltar la lengua = let the cat out of the bag.
Nobody wants to talk about the money problem. It's the ___ in the room. (el tema que nadie menciona)|elephant|tiger,dog,lion|the elephant in the room = a big problem nobody talks about.|el tema que nadie quiere tocar = the elephant in the room.
I have ___ in my stomach before every presentation. (nervios)|butterflies|bees,birds,frogs|butterflies in my stomach = nervous.|nervios = butterflies.
"How did you know?" "A little ___ told me." (me lo contó un pajarito)|bird|cat,mouse,fish|a little bird told me.|me lo contó un pajarito = a little bird told me.
I'll visit my mom and buy groceries on the same trip: kill two birds with one ___. (de un tiro)|stone|shot,bullet,rock|kill two birds with one stone.|matar dos pájaros de un tiro.
My uncle is the black ___ of the family. (oveja negra)|sheep|dog,cat,goat|the black sheep.|oveja negra = black sheep.
Don't ask so many questions! Curiosity killed the ___. (la curiosidad mató al gato)|cat|dog,mouse,bird|curiosity killed the cat.|la curiosidad mató al gato.
She works all day. She's as busy as a ___. (muy ocupada)|bee|ant,bird,horse|as busy as a bee.|muy ocupada = as busy as a bee.
Hold your ___! Let's think before we decide. (calma, espera)|horses|dogs,cats,cows|hold your horses = wait, don't hurry.|calma = hold your horses.
`}
];
const VPT_TEST=VP_MK("vpt",VPT_STAGES,`
We have three ___: two cats and a dog. (mascotas)|pets|pet (not mascot).
Our dog just had five ___. (cachorros)|puppies/pups|puppies.
The cat has soft white ___. (pelaje)|fur|fur.
My dog gave me his ___. (pata)|paw|paw.
Don't forget to ___ the fish. (alimentar)|feed|feed.
Put the dog on his ___. (correa)|leash/lead|leash.
We took the cat to the ___. (veterinario)|vet/vet's/veterinarian|vet.
The dog ___ when someone knocks on the door. (ladra)|barks|bark.
My cat ___ on my lap. (ronronea)|purrs|purr.
He ___ his tail when he sees me. (mueve)|wags|wag.
We ___ a dog from the shelter. (adoptamos)|adopted|adopt.
There are many ___ cats near my house. (callejeros)|stray|stray.
What ___ is your cat? (raza)|breed|breed.
It's raining cats and ___.|dogs|raining cats and dogs.
She let the cat out of the ___.|bag|let the cat out of the bag.
`);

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

/* Health and medical words (Noa, Dec 21 2026: idea from classes with Francisco, Felipe Toledo and Eydan — "ecografía?", "I am drinking syrup"). Format and ~ as in vexbank.js. */
const VHL_STAGES=[
 {n:1, t:"At the doctor's", sub:"make an appointment, see a doctor, check-up, waiting room, sick leave…", why:"Going to the doctor: make an appointment · see a doctor (no \"visit\") · a check-up · a GP / a specialist · the waiting room · sick leave (licencia médica) · a medical certificate · health insurance.", es:"En el médico: make an appointment (pedir hora) · see a doctor (ir al médico) · check-up (chequeo) · waiting room (sala de espera) · sick leave (licencia médica) · health insurance (previsión, seguro).", q:`
I need to make an ___ with the dentist. (hora)|appointment|hour,date,cite|make an appointment = pedir hora.|pedir hora = make an appointment.
Yesterday I ___ a doctor because my back hurt. (fui al médico)|saw/went to/~visited|watched,looked,attended|see a doctor = go to the doctor ("visit" sounds like a social visit).|fui al médico = I saw a doctor.
I go for a ___ once a year, even if I feel fine. (chequeo)|check-up/checkup|check-in,checking,revision|a check-up = a general exam.|chequeo = check-up.
We waited for an hour in the ___ room. (sala de espera)|waiting|wait,expecting,hope|the waiting room.|sala de espera = waiting room.
My doctor sent me to a ___ for my knee. (especialista)|specialist|especialist,special,expert doctor|a specialist (no "e" at the start).|especialista = specialist.
I'm on sick ___ this week, so I'm not working. (licencia médica)|leave|license,licence,permission|sick leave = time off work because you're sick.|licencia médica = sick leave.
My boss asked me for a medical ___. (certificado)|certificate/note|certify,paper,receipt|a medical certificate / a doctor's note.|certificado médico = medical certificate.
Does your health ___ cover this? (seguro / previsión)|insurance/plan|assurance,secure,prevision|health insurance.|previsión / seguro de salud = health insurance.
The doctor asked about my medical ___: old illnesses and operations. (historial)|history/record/records|historial,story,past|medical history = your past illnesses.|historial médico = medical history.
"What seems to be the ___?" "I've had a cough for a week." (problema)|problem/matter/trouble/~issue|wrong,happen,pass|What seems to be the problem? = ¿Qué le pasa?|¿Qué le pasa? = What seems to be the problem?
`},
 {n:2, t:"How do you feel? Symptoms", sub:"headache, sore throat, fever, cough, dizzy, I feel sick…", why:"Symptoms: I have a headache / a sore throat / a fever / a cough / a runny nose / a stomachache · I feel dizzy (mareado) · I feel sick (náuseas) · It hurts · I caught a cold / the flu.", es:"Síntomas: dolor de cabeza = headache · dolor de garganta = sore throat · fiebre = fever · tos = cough · nariz que gotea = runny nose · mareado = dizzy · náuseas = I feel sick · resfrío = a cold.", q:`
I have a terrible ___. Can you turn off the music? (dolor de cabeza)|headache/head ache|head pain,headpain,headhurt|a headache.|dolor de cabeza = headache.
I can't talk much, I have a ___ throat. (dolor de garganta)|sore|pain,hurt,sick|a sore throat.|dolor de garganta = sore throat.
My son has a ___ of 39 degrees. (fiebre)|fever/temperature/~high temperature|fiebre,hot,calor|a fever / a temperature.|fiebre = fever.
I've had a bad ___ all week. I can't stop coughing. (tos)|cough|tos,cought,coffee|a cough (pronounced "coff").|tos = cough.
I have a ___ nose. I need tissues. (nariz que gotea)|runny|running,flowing,wet|a runny nose.|nariz que gotea = runny nose.
When I stood up, I felt ___ and had to sit down. (mareado)|dizzy|seasick,mared,drunk|dizzy = mareado (the room spins).|mareado = dizzy.
I think I ate something bad. I feel ___. (con náuseas)|sick/nauseous/~ill|sicky,sickness,nausea|I feel sick (UK/US) = I want to vomit.|tengo náuseas = I feel sick.
My knee ___ when I go up the stairs. (duele)|hurts/aches/~is killing me|hurting,pains,dolors|it hurts (he/she/it + s).|me duele = it hurts.
I ___ a cold last weekend. (me resfrié)|caught/got/had|took,grabbed,stayed|catch a cold (caught).|me resfrié = I caught a cold.
I can't come to class, I have the ___. (gripe)|flu|grip,gripe,flue|the flu.|gripe = the flu.
`},
 {n:3, t:"Medicine and the pharmacy", sub:"take (not drink), pills, syrup, prescription, side effects, twice a day…", why:"Medicine: you TAKE medicine (pills, syrup, drops), you don't drink it · a prescription (receta) · over the counter (sin receta) · a painkiller · side effects · twice a day · the pharmacy / drugstore.", es:"Remedios: se dice TAKE (take a pill, take syrup), no drink · receta = prescription · sin receta = over the counter · analgésico = painkiller · efectos secundarios = side effects · dos veces al día = twice a day.", q:`
I'm ___ cough syrup three times a day. (tomando)|taking|drinking,eating,doing|You TAKE medicine, even liquid medicine.|tomar un remedio = take medicine.
Take one ___ after breakfast with water. (pastilla)|pill/tablet/~capsule|pildor,pastill,capsul|a pill / a tablet.|pastilla = pill / tablet.
You can't buy this without a ___. (receta)|prescription|recipe,receipt,recept|a prescription (recipe = receta de cocina!).|receta médica = prescription.
You can buy paracetamol over the ___, no prescription needed. (sin receta)|counter|table,desk,shelf|over the counter = without a prescription.|sin receta = over the counter.
I took a ___ for my headache. (analgésico)|painkiller/pain killer/~pain reliever|killpain,pain-kill,dolor killer|a painkiller.|analgésico = painkiller.
This medicine can have side ___, like feeling sleepy. (efectos)|effects|affects,results,efects|side effects.|efectos secundarios = side effects.
Take it ___ a day: morning and night. (dos veces)|twice/two times|two time,double,twicely|twice = two times.|dos veces = twice.
I'm ___ to penicillin, so I can't take it. (alérgico)|allergic|allergy,alergic,allergical|allergic to something.|alérgico a = allergic to.
Can you buy some medicine at the ___ on your way home? (farmacia)|pharmacy/drugstore/chemist's/~chemist|farmacy,drugs store,apothecary|pharmacy / drugstore (US) / chemist's (UK).|farmacia = pharmacy / drugstore.
The doctor says I have to finish the ___ of antibiotics. (tratamiento)|course/treatment|cure,tratament,turn|finish the course of antibiotics.|terminar el tratamiento = finish the course.
`},
 {n:4, t:"Tests and the hospital", sub:"ultrasound, blood test, X-ray, emergency room, stitches, surgery…", why:"Exams and the hospital: an ultrasound (ecografía) · a blood test (examen de sangre) · an X-ray (radiografía) · a scan · the emergency room (urgencias) · stitches (puntos) · surgery / an operation · a shot / an injection · results.", es:"Exámenes y hospital: ecografía = ultrasound · examen de sangre = blood test · radiografía = X-ray · urgencias = emergency room (ER) · puntos = stitches · operación = surgery / an operation · inyección = a shot.", q:`
Yesterday I had an ___ to check my stomach. (ecografía)|ultrasound/~scan|ecografy,ecografic,ultrasonic|ultrasound = ecografía.|ecografía = ultrasound.
I have to go without breakfast for my ___ test tomorrow. (examen de sangre)|blood|sangre,blooding,bloody|a blood test.|examen de sangre = blood test.
They took an ___ of my wrist, and it wasn't broken. (radiografía)|X-ray/x-ray/xray|radiography,radio,x-rays photo|an X-ray.|radiografía = X-ray.
He cut his hand, so we took him to the emergency ___. (urgencias)|room/department|service,urgency,place|the emergency room (ER) / A&E (UK).|urgencias = emergency room.
The cut was deep, so I needed five ___. (puntos)|stitches|points,dots,sutures points|stitches = puntos.|puntos = stitches.
My dad had ___ on his knee last month. (una operación)|surgery/an operation|a cirugy,an operate,a operation|have surgery / have an operation.|operarse = have surgery.
The nurse gave me a ___ in my arm. (inyección / vacuna)|shot/jab/~vaccine|punch,inyection,sting|a shot (US) / a jab (UK) / an injection.|inyección = a shot / an injection.
The doctor will call you when the test ___ are ready. (resultados)|results|resolts,answers,resultants|test results.|resultados = results.
After the accident, she was ___ to hospital for two nights. (internada)|admitted|internated,entered,hospitalised in|be admitted to hospital = quedar internado.|quedar internado = be admitted.
The ___ took my blood pressure before the doctor came in. (enfermera)|nurse|infirmary,nursery,enfermer|a nurse.|enfermera = nurse.
`},
 {n:5, adv:true, t:"Advanced: talking about your health", sub:"under the weather, on the mend, get over, run down, sprain, flare-up…", why:"B2 health language: under the weather (a bit sick) · on the mend (getting better) · get over a cold · feel run down (tired, weak) · sprain your ankle · a flare-up · a splitting headache · come down with something · be back on your feet.", es:"under the weather (medio enfermo) · on the mend (mejorándose) · get over (recuperarse de) · run down (agotado) · sprain (torcerse) · come down with (enfermarse de) · back on your feet (recuperado).", q:`
I'm feeling a bit under the ___ today. I think I'll stay home. (medio enfermo)|weather|rain,clouds,climate|under the weather = a little sick.|medio enfermo = under the weather.
I was really sick last week, but I'm on the ___ now. (mejorándome)|mend|fix,repair,road|on the mend = getting better.|me estoy mejorando = I'm on the mend.
It took me two weeks to get ___ the flu. (recuperarme de)|over|out,off,on|get over an illness = recover from it.|recuperarse de = get over.
I've been working so much that I feel completely run ___. (agotado)|down|out,off,over|run down = tired and weak.|agotado = run down.
I ___ my ankle playing football. (me torcí)|sprained/twisted/~hurt|torced,torsed,broked|sprain your ankle = torcerse el tobillo.|me torcí el tobillo = I sprained my ankle.
I think I'm coming ___ with something. My throat is starting to hurt. (enfermándome de algo)|down|up,in,over|come down with = start to get sick.|me estoy enfermando = I'm coming down with something.
I have a ___ headache. Please talk quietly. (terrible, partida)|splitting/pounding/~terrible|breaking,cutting,splitted|a splitting headache = a very bad one.|un dolor de cabeza terrible = a splitting headache.
My allergies always flare ___ in spring. (empeoran de repente)|up|out,on,off|flare up = suddenly get worse.|empeorar de repente = flare up.
After the operation, he was back on his ___ in a month. (recuperado)|feet|legs,foot,toes|back on your feet = recovered.|recuperado = back on your feet.
Lie down and get some rest. Doctor's ___! (orden médica)|orders|order,rules,commands|Doctor's orders! = do what the doctor says (often a joke).|orden médica = doctor's orders.
`}
];
const VHL_TEST=VP_MK("vhl",VHL_STAGES,`
I need to make an ___ with the doctor. (hora)|appointment|make an appointment.
I ___ a doctor yesterday. (fui al médico)|saw/went to/~visited|see a doctor.
I'm on sick ___ until Friday.|leave|sick leave.
I have a ___ throat.|sore|a sore throat.
I feel ___. The room is spinning. (mareado)|dizzy|dizzy.
I ___ a cold at the weekend. (me resfrié)|caught/got/had|catch a cold.
I'm ___ cough syrup. (tomando)|taking|take medicine.
You need a ___ to buy this. (receta)|prescription|prescription.
Take it ___ a day. (dos veces)|twice/two times|twice.
I had an ___ yesterday. (ecografía)|ultrasound/~scan|ultrasound.
I have a blood ___ on Monday.|test|a blood test.
He needed six ___. (puntos)|stitches|stitches.
We went to the emergency ___.|room/department|the emergency room.
I'm feeling a bit under the ___.|weather|under the weather.
It took me a week to get ___ it. (recuperarme)|over|get over.
`);

/* ---------- Present continuous question bank (A1–B1) · Noa, Dec 20 2026 (CEFR review: the biggest gap, core A1–A2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const PRC_STAGES=[
 {n:1, t:"am / is / are + -ing", sub:"I'm working · she's cooking · they're talking", why:"Present continuous = am / is / are + verb-ing, for things happening right now: I'm working, she's cooking, they're talking.", es:"Present continuous = am / is / are + verbo-ing, para lo que pasa ahora: I'm working (estoy trabajando).", q:`
I ___ right now. Can I call you later? (work)|am working/'m working|work,working,am work|I + am + working.|Estoy trabajando = I'm working.
Listen! Somebody ___ at the door. (knock)|is knocking/'s knocking|knocks,knocking,are knocking|Somebody + is + -ing.|Alguien está golpeando = Somebody is knocking.
My parents ___ TV in the living room. (watch)|are watching/'re watching|is watching,watching,watch|they + are + -ing.|Están viendo tele = They're watching TV.
Shh! The baby ___. (sleep)|is sleeping/'s sleeping|sleeps,sleeping,are sleeping|The baby (it) + is + -ing.|La guagua está durmiendo = The baby is sleeping.
We ___ dinner. Come and join us! (have)|are having/'re having|have,having,is having|we + are + -ing.|Estamos comiendo = We're having dinner.
Look, it ___! Take an umbrella. (rain)|is raining/'s raining|rains,raining,are raining|it + is + -ing.|Está lloviendo = It's raining.
I can't talk. I ___. (drive)|am driving/'m driving|drive,driving,is driving|I + am + -ing.|Estoy manejando = I'm driving.
Why are you ___ at me? (laugh)|laughing|laugh,laughs,to laugh|are you + -ing.|¿Por qué te ríes? = Why are you laughing?
Ana ___ for her exam this week. (study)|is studying/'s studying|studies,studying,are studying|Ana (she) + is + -ing.|Ana está estudiando = Ana is studying.
The kids ___ in the garden. (play)|are playing/'re playing|is playing,play,playing|The kids (they) + are + -ing.|Los niños están jugando = The kids are playing.
I ___ to music while I clean. (listen)|am listening/'m listening|listen,listening,am listen|I + am + -ing.|Escucho música (ahora) = I'm listening to music.
What ___ you doing?|are|do,is,does|What are you doing? = ¿Qué estás haciendo?|¿Qué haces (ahora)? = What are you doing?
`},
 {n:2, t:"Spelling: -ing", sub:"making · running · studying · lying", why:"Most verbs: + ing (work → working). Silent -e: drop it (make → making). One vowel + one consonant at the end of a short verb: double it (run → running, sit → sitting). -ie → -ying (lie → lying, die → dying). -y stays (study → studying).", es:"La mayoría: + ing. Termina en -e muda: se va (make → making). Verbo corto con vocal + consonante: se dobla (run → running). -ie → -ying (lie → lying). La -y se queda (study → studying).", q:`
She's ___ a cake. (make)|making|makeing,makking,maked|Silent -e: drop it → making.|La -e se va: making.
Why are you ___? (run)|running|runing,runnning,runs|run: one vowel + one consonant → double the n.|run → running (se dobla la n).
I'm ___ for my exam. (study)|studying|studing,studiing,studyng|-y stays: studying.|La -y se queda: studying.
He's ___ on the sofa. (lie)|lying|lieing,liing,lyeing|-ie → -ying: lying.|-ie → -ying: lying.
We're ___ near the window. (sit)|sitting|siting,sitteng,seating|sit → sitting (double the t).|sit → sitting (doble t).
I'm ___ a letter to my grandma. (write)|writing|writting,writeing,wrting|write → writing (drop the -e, one t).|write → writing (sin -e, una t).
They're ___ in the pool. (swim)|swimming|swiming,swimmming,swimmng|swim → swimming (double the m).|swim → swimming (doble m).
She's ___ to the radio. (listen)|listening|listenning,listning,listenig|listen: the stress isn't at the end, so no double n.|listen → listening (una n).
Are you ___ the bus? (take)|taking|takeing,takking,taked|take → taking.|take → taking.
The music is ___ me crazy. (drive)|driving|driveing,drivving,droving|drive → driving.|drive → driving.
He's ___ his bike to work. (ride)|riding|rideing,ridding,rodding|ride → riding (riding ≠ ridding).|ride → riding.
I'm ___ for the bus. (wait)|waiting|waitting,waitng,wating|wait: two vowels before the t → no double.|wait → waiting (dos vocales, no se dobla).
`},
 {n:3, t:"Negatives and questions", sub:"I'm not working · Are you coming? · What is she doing?", why:"Negative: am not / isn't / aren't + -ing. Question: Am / Is / Are + person + -ing? Wh- question: What are you doing?", es:"Negativo: am not / isn't / aren't + -ing. Pregunta: Am / Is / Are + persona + -ing? Con Wh-: What are you doing?", q:`
I ___ today. It's Sunday! (not work)|'m not working/am not working|don't working,not working,isn't working|I + am not + -ing.|No estoy trabajando = I'm not working.
She ___ to you. She's on the phone. (not listen)|isn't listening/is not listening/'s not listening|doesn't listening,not listening,aren't listening|she + isn't + -ing.|No te está escuchando = She isn't listening.
___ you coming to the party tonight?|Are|Do,Is,Does|Are you + -ing?|¿Vienes a la fiesta? = Are you coming…?
___ it raining outside?|Is|Does,Are,Do|Is it + -ing?|¿Está lloviendo? = Is it raining?
They ___ the game. They're just talking. (not watch)|aren't watching/are not watching/'re not watching|don't watching,isn't watching,not watch|they + aren't + -ing.|No están viendo el partido = They aren't watching.
What ___ he doing now?|is|does,are,do|What is he doing?|¿Qué está haciendo? = What is he doing?
Where ___ you going?|are|do,is,does|Where are you going?|¿Adónde vas? = Where are you going?
"Are you working?" "No, I ___."|'m not/am not|don't,'m not working,amn't|Short answer: No, I'm not.|Respuesta corta: No, I'm not.
"Is she coming?" "Yes, she ___."|is|does,'s,coming|Short answer: Yes, she is (never "Yes, she's").|Respuesta corta: Yes, she is.
Why ___ you wearing your coat? It's hot!|are|do,is,does|Why are you wearing…?|¿Por qué llevas abrigo? = Why are you wearing…?
The bus ___. Let's walk. (not come)|isn't coming/is not coming/'s not coming|doesn't coming,not coming,aren't coming|The bus (it) + isn't + -ing.|El bus no viene = The bus isn't coming.
Who ___ you talking to?|are|do,is,does|Who are you talking to?|¿Con quién hablas? = Who are you talking to?
`},
 {n:4, t:"Now or usually?", sub:"I usually walk, but today I'm taking the bus", why:"Present simple = habits and things that are generally true (I usually walk, she works in a bank). Present continuous = what's happening now or around now (today I'm taking the bus, she's working from home this week).", es:"Present simple = hábitos y verdades generales (I usually walk). Present continuous = lo que pasa ahora o en estos días (Today I'm taking the bus).", q:`
I usually ___ to work, but today I'm taking the bus. (walk)|walk|am walking,walks,walking|usually → present simple.|usually (normalmente) → present simple.
Look! Your dog ___ my sandwich! (eat)|is eating/'s eating|eats,eat,eating|Look! → happening now.|Look! → está pasando ahora.
She ___ in a bank. (work, her job)|works|is working,work,working|Her job (always true) → present simple.|Su trabajo (siempre) → present simple.
Shh! I ___ to the news. (listen)|'m listening/am listening|listen,listens,listening|Shh! → right now.|Shh! → ahora mismo.
We ___ to the beach every summer. (go)|go|are going,goes,going|every summer → habit → present simple.|every summer → hábito → present simple.
Why ___ you crying? Are you OK?|are|do,is,does|Right now → are you + -ing.|Ahora → present continuous.
He ___ coffee. He prefers tea. (not drink)|doesn't drink/does not drink|isn't drinking,don't drink,not drink|A general fact → present simple.|Algo general → present simple.
Can you call back later? We ___ lunch. (have)|'re having/are having|have,has,having|Right now → present continuous.|Ahora → present continuous.
How often ___ you visit your parents?|do|are,does,is|How often…? → habit → do.|How often…? → hábito → do.
The water ___ at 100 degrees. (boil)|boils|is boiling,boil,boiling|A fact of nature → present simple.|Un hecho → present simple.
Turn it off! The water ___! (boil)|'s boiling/is boiling|boils,boil,boiling|Happening now → present continuous.|Está pasando ahora → present continuous.
I ___ my brother this week while he's on vacation. (help)|'m helping/am helping|help,helps,helping|this week (temporary) → present continuous.|this week (temporal) → present continuous.
`},
 {n:5, t:"These days: temporary and changing", sub:"I'm living with my parents for now · Prices are going up", why:"The present continuous also describes temporary situations (this month, these days, for now) and things that are changing (getting better, going up).", es:"El present continuous también sirve para situaciones temporales (este mes, estos días, por ahora) y cosas que están cambiando (getting better, going up).", q:`
I ___ with my parents for now, until I find an apartment. (live)|'m living/am living|live,lives,living|for now → temporary → continuous.|por ahora → temporal.
Prices ___ up every month. (go)|are going/'re going|goes,go,is going|A change in progress → continuous.|Algo que va cambiando → continuous.
Your English ___ better and better! (get)|is getting/'s getting|gets,get,are getting|Changing → is getting better.|Está mejorando = is getting better.
She ___ from home this month. (work)|'s working/is working|works,work,are working|this month → temporary.|este mes → temporal.
These days I ___ a lot of podcasts. (listen to)|'m listening to/am listening to|listen to,listens to,listening to|These days → around now.|Estos días → continuous.
The weather ___ colder. Winter is coming. (get)|is getting/'s getting|gets,get,getting|Changing → getting colder.|Cambiando → getting colder.
I ___ a really good book at the moment. (read)|'m reading/am reading|read,reads,reading|at the moment (not necessarily this second).|en este momento (estos días).
More and more people ___ English online. (learn)|are learning/'re learning|learns,learn,is learning|A trend → continuous.|Una tendencia → continuous.
He usually works in Santiago, but this year he ___ in Lima. (work)|'s working/is working|works,work,working|this year → temporary → continuous.|este año → temporal → continuous.
My son ___ so fast! (grow)|is growing/'s growing|grows,grow,growing|Changing → continuous.|Cambiando → continuous.
We ___ a new kitchen, so the house is a mess. (build)|'re building/are building|build,builds,building|Temporary, in progress.|Temporal, en progreso.
I ___ to drink less coffee this week. (try)|'m trying/am trying|try,tries,trying|this week → temporary.|esta semana → temporal.
`},
 {n:6, t:"Verbs that don't like -ing", sub:"I know · I want · I like · It costs", why:"State verbs describe how things are, not actions: know, understand, want, need, like, love, hate, believe, remember, mean, belong, cost, seem. Use them in the simple: I know (not I'm knowing).", es:"Los verbos de estado describen cómo son las cosas, no acciones: know, understand, want, need, like, love, believe, remember, mean, cost… Van en simple: I know (no “I'm knowing”).", q:`
I ___ what you mean. (understand)|understand|'m understanding,understanding,am understand|understand is a state verb → simple.|understand → simple (nunca -ing).
She ___ a new phone. (want)|wants|is wanting,want,wanting|want → simple.|want → simple.
I ___ the answer. (not know)|don't know/do not know|'m not knowing,not know,doesn't know|know → simple.|know → simple: I don't know.
This bag ___ to Maria. (belong)|belongs|is belonging,belong,belonging|belong → simple.|belong → simple.
How much ___ it cost?|does|is,do,are|cost → simple: How much does it cost?|cost → simple.
Do you ___ him? (remember)|remember|remembering,remembers,are remembering|remember → simple.|remember → simple.
I ___ you're right. (think = believe)|think|'m thinking,thinks,am think|think = opinion → simple.|think (opinar) → simple.
I ___ about moving to Spain. (think = consider)|'m thinking/am thinking|think,thinks,thinking|think about = consider → continuous is fine.|think about (pensando en) → continuous.
We ___ more chairs for the party. (need)|need|are needing,needs,needing|need → simple.|need → simple.
I ___ this song! (love)|love|'m loving,loves,am love|love → simple (I'm loving it is a slogan).|love → simple.
What does this word ___? (mean)|mean|meaning,means,meant|mean → simple.|mean → simple.
He ___ tired today. (seem)|seems|is seeming,seem,seeming|seem → simple.|seem → simple.
`},
 {n:7, t:"Real life mix", sub:"messages, calls, work and home", why:"Happening now or temporary → am / is / are + -ing. Habits and facts → present simple. State verbs (know, want, like) → simple.", es:"Ahora o temporal → am / is / are + -ing. Hábitos y hechos → present simple. Verbos de estado → simple.", q:`
"Where are you?" "I ___ for the bus." (wait)|'m waiting/am waiting|wait,waiting,waits|Right now.|Ahora mismo.
Sorry, I can't hear you. The kids ___ really loud. (be)|are being/'re being/~are|is being,be,being|are being loud = right now (behaving).|Están siendo ruidosos ahora.
I work in marketing, but this month I ___ in sales. (help)|'m helping/am helping|help,helps,helping|this month → temporary → continuous.|este mes → temporal.
"___ you speak Spanish?" "Yes, a little."|Do|Are,Does,Is|Ability (general) → simple.|Habilidad general → simple.
She can't come to the phone. She ___ a shower. (take)|'s taking/is taking|takes,take,taking|Right now.|Ahora mismo.
I ___ this movie. It's boring. (not like)|don't like/do not like|'m not liking,not like,doesn't like|like → simple.|like → simple.
Hurry up! Everybody ___ for you. (wait)|is waiting/'s waiting|waits,are waiting,wait|Everybody + is (singular!).|Everybody + is (singular).
Laura ___ the club on Fridays. (host)|hosts|is hosting,host,hosting|Every Friday → habit.|Todos los viernes → hábito.
Turn on the TV! Chile ___! (play)|is playing/'s playing|plays,play,are play|Right now.|Ahora mismo.
Sorry, I ___ you. The connection is bad. (not · can · hear)|can't hear/cannot hear|'m not hearing,don't hearing,not hear|can't hear (not I'm not hearing).|No te escucho = I can't hear you.
These days I ___ to bed really late. (go)|'m going/am going|go,goes,going|These days → temporary.|Estos días → temporal.
What time ___ the store open?|does|is,do,are|Timetable → simple.|Horario → simple.
`},
 {n:8, adv:true, t:"Advanced: always, being and having", sub:"She's always losing her keys · He's being rude · I'm having lunch", why:"B1–B2: always + continuous = something annoying that happens a lot (She's always losing her keys!). be + being = behaviour right now (He's being rude today). Some state verbs have an action meaning: I have a car (own) / I'm having lunch (eating); I see (understand) / I'm seeing the doctor (meeting); it tastes good / she's tasting the soup.", es:"B1–B2: always + continuous = algo molesto que pasa mucho (¡Siempre pierde las llaves!). be + being = comportamiento ahora (Está siendo pesado hoy). Algunos verbos cambian: I have a car (tener) / I'm having lunch (comer); I'm seeing the doctor (ver, reunirse).", q:`
My brother ___ my clothes without asking! (always · borrow)|is always borrowing/'s always borrowing|always borrows,always is borrowing,is borrowing always|always + continuous = annoying habit.|Siempre + continuous = hábito molesto.
You ___ really quiet today. Are you OK? (be)|'re being/are being|are,is being,be|be + being = behaviour right now.|Estás muy callado hoy = You're being quiet.
I ___ a car, but I take the bus to work. (have = own)|have|'m having,has,having|have = own → simple.|have (tener) → simple.
We ___ a great time! Thanks for inviting us. (have)|'re having/are having|have,has,having|have a good time = experience → continuous.|Lo estamos pasando bien = We're having a great time.
I ___ the dentist tomorrow at 10. (see = meet)|'m seeing/am seeing|see,sees,seeing|see = meet (arrangement) → continuous.|Voy al dentista (cita) = I'm seeing the dentist.
"The meeting is cancelled." "Oh, I ___." (see = understand)|see|'m seeing,saw,seeing|I see = I understand.|I see = entiendo.
This soup ___ amazing! (taste)|tastes|is tasting,taste,tasting|It tastes = it has that flavor → simple.|Sabe = tastes (simple).
The chef ___ the sauce right now. (taste)|is tasting/'s tasting|tastes,taste,tasting|tasting = the action of trying it.|Está probando = is tasting.
He ___ late for class! (always · arrive)|'s always arriving/is always arriving|always arrives,always is arriving,is arriving always|always + continuous = complaint.|Queja: siempre llega tarde.
I ___ of you right now! (think)|'m thinking/am thinking|think,thinks,thinking|think of / about = the action → continuous.|Estoy pensando en ti = I'm thinking of you.
`}
];
PRC_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prc"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PRC_TEST=`
Look! It ___. (snow)|'s snowing/is snowing|Look! → happening now.
She ___ in a hospital. (work, her job)|works|Her job → present simple.
I ___ for my keys. Have you seen them? (look)|'m looking/am looking|Right now → continuous.
They ___ TV right now. (not watch)|aren't watching/are not watching/'re not watching|Negative: aren't + -ing.
___ you listening to me?|Are|Question: Are you + -ing?
I ___ what you mean. (understand)|understand|State verb → simple.
She's ___ a cake. (make)|making|make → making.
He's ___ to the gym. (run)|running|run → running.
We usually ___ at home, but tonight we're eating out. (eat)|eat|usually → simple.
Your English ___ better! (get)|'s getting/is getting|Changing → continuous.
How much ___ this cost?|does|cost → simple.
I ___ with a friend this month. (stay)|'m staying/am staying|this month → temporary.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"prct-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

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

/* ---------- Comparatives and superlatives question bank (A2–B1) · Noa, Dec 20 2026 (CEFR review: core A2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const CMP_STAGES=[
 {n:1, t:"-er or more?", sub:"taller · cheaper · more expensive · more interesting", why:"Short adjectives (one syllable) + -er: tall → taller, cheap → cheaper. Long adjectives (two or more syllables, except -y): more + adjective: more expensive, more interesting. Never both: not \"more taller\".", es:"Adjetivos cortos (una sílaba) + -er: tall → taller. Largos: more + adjetivo: more expensive. Nunca los dos juntos: no “more taller”.", q:`
My brother is ___ than me. (tall)|taller|more tall,more taller,tallest|Short adjective → -er.|Más alto = taller.
Santiago is ___ than Valdivia. (big)|bigger|more big,biger,more bigger|Short → -er (big → bigger).|Más grande = bigger.
This phone is ___ than that one. (expensive)|more expensive|expensiver,most expensive,more expensiver|Long adjective → more + adjective.|Más caro = more expensive.
English is ___ than Japanese for me. (easy)|easier|more easy,easyer,more easier|-y → -ier.|Más fácil = easier.
The book was ___ than the movie. (interesting)|more interesting|interestinger,most interesting,more interestinger|Long → more.|Más interesante = more interesting.
Today is ___ than yesterday. (cold)|colder|more cold,coldest,more colder|Short → -er.|Más frío = colder.
The bus is ___ than the metro. (slow)|slower|more slow,slowest,more slower|Short → -er.|Más lento = slower.
This exercise is ___ than the last one. (difficult)|more difficult|difficulter,most difficult,more difficulter|Long → more.|Más difícil = more difficult.
My new apartment is ___ than my old one. (quiet)|quieter/~more quiet|quietest,quieer,more quieter|quiet → quieter.|Más tranquilo = quieter.
Learning online is ___ for me. (comfortable)|more comfortable|comfortabler,most comfortable,more comfortabler|Long → more.|Más cómodo = more comfortable.
`},
 {n:2, t:"Spelling and the irregular ones", sub:"bigger · happier · better · worse · further", why:"One vowel + one consonant: double it (big → bigger, hot → hotter). -y → -ier (happy → happier). Silent -e → just -r (nice → nicer). Irregular: good → better, bad → worse, far → further / farther.", es:"Vocal + consonante: se dobla (big → bigger). -y → -ier (happy → happier). -e → -r (nice → nicer). Irregulares: good → better, bad → worse, far → further.", q:`
Your English is getting ___! (good)|better|gooder,more good,best|good → better (irregular).|Mejor = better.
The traffic is ___ today than yesterday. (bad)|worse|badder,more bad,worst|bad → worse (irregular).|Peor = worse.
It's ___ in the north of Chile. (hot)|hotter|hoter,more hot,hottest|hot → hotter (double t).|Más caluroso = hotter.
I'm ___ now than last year. (happy)|happier|happyer,more happy,happiest|-y → -ier.|Más feliz = happier.
Puerto Montt is ___ from here than Concepción. (far)|further/farther|farer,more far,furthest|far → further / farther.|Más lejos = further.
This café is ___ than the one next door. (nice)|nicer|nicier,more nice,nicest|-e → just add -r.|Más bonito = nicer.
My cat is ___ than my dog. (fat)|fatter|fater,more fat,fattest|fat → fatter (double t).|Más gordo = fatter.
Ana is ___ than her sister. (funny)|funnier|funnyer,more funny,funniest|-y → -ier.|Más divertida = funnier.
I feel ___ today. Thanks for asking! (good)|better|gooder,more good,well|good → better.|Me siento mejor = I feel better.
The weather is getting ___. Bring a coat. (bad)|worse|badder,worst,more bad|bad → worse.|Empeora = gets worse.
`},
 {n:3, t:"than, as … as, not as … as", sub:"taller than me · as tall as you · not as expensive as", why:"Comparing two things: comparative + than (bigger than). The same: as + adjective + as (as tall as). Less: not as + adjective + as (not as expensive as). After than / as, use me, him, her… in conversation: taller than me.", es:"Comparar: comparativo + than (bigger than). Igual: as + adjetivo + as (tan alto como). Menos: not as + adjetivo + as (no tan caro como).", q:`
My sister is taller ___ me.|than|that,as,then|comparative + than.|Más alta que = taller than.
I'm as tall ___ my dad.|as|than,like,that|as … as = the same.|Tan alto como = as tall as.
This hotel isn't ___ expensive as the other one.|as|so than,more,than|not as … as.|No tan caro como = not as expensive as.
Pizza is cheaper ___ sushi here.|than|that,as,then|cheaper than.|Más barato que = cheaper than.
She's ___ old as me. We were born the same year.|as|so,than,more|as old as.|Tiene la misma edad = as old as.
Your phone is newer than ___. (mi teléfono)|mine/~my phone|my,me,I|Phone vs phone → than mine.|Que el mío = than mine.
Today isn't as hot ___ yesterday.|as|than,like,that|not as … as.|No tan caluroso como = not as hot as.
He runs faster ___ I do.|than|that,as,then|faster than.|Más rápido que = faster than.
The movie wasn't as good ___ the book.|as|than,like,that|not as good as.|No tan buena como = not as good as.
My English is ___ than it was a year ago. (good)|better|best,more good,gooder|good → better than.|Mejor que = better than.
`},
 {n:4, t:"Superlatives: the biggest, the most…", sub:"the tallest · the most expensive · the best", why:"The superlative compares one thing with the whole group: the + -est (the tallest) or the most + long adjective (the most expensive). Irregular: the best, the worst, the furthest. Often with in or of: the best in Chile, the happiest day of my life.", es:"El superlativo compara con todo el grupo: the + -est (the tallest) o the most + adjetivo largo (the most expensive). Irregulares: the best, the worst. Con in / of: the best in Chile.", q:`
Mount Everest is the ___ mountain in the world. (high)|highest|higher,most high,more highest|the + -est.|La más alta = the highest.
This is the ___ restaurant in town. (expensive)|most expensive|expensivest,more expensive,mostest expensive|Long → the most.|El más caro = the most expensive.
She's the ___ teacher I've ever had. (good)|best|goodest,better,most good|good → the best.|La mejor = the best.
That was the ___ day of my life! (happy)|happiest|happyest,most happy,happier|-y → -iest.|El más feliz = the happiest.
It's the ___ movie I've ever seen. (bad)|worst|baddest,worse,most bad|bad → the worst.|La peor = the worst.
Who's the ___ person in your family? (old)|oldest/~eldest|older,most old,oldes|the oldest.|El mayor = the oldest.
This is the ___ question in the exam. (difficult)|most difficult|difficultest,more difficult,difficulter|Long → the most.|La más difícil = the most difficult.
Antofagasta is one of the ___ cities in Chile. (dry)|driest|dryest,most dry,drier|-y → -iest.|Una de las más secas = one of the driest.
He's the ___ person in the office. (funny)|funniest|funnyest,most funny,funnier|-y → -iest.|El más divertido = the funniest.
It's the ___ beach I know. (beautiful)|most beautiful|beautifulest,more beautiful,beautifullest|Long → the most.|La más linda = the most beautiful.
`},
 {n:5, t:"How much bigger?", sub:"much bigger · a bit cheaper · one of the best · in / of", why:"To say how big the difference is: much / a lot / far + comparative (much bigger), a bit / a little + comparative (a bit cheaper). After a superlative: in + a place or group (the best in Chile), of + a period or number (the best day of my life, the best of the three).", es:"Para decir cuánta diferencia: much / a lot + comparativo (mucho más grande), a bit + comparativo (un poco más barato). Después del superlativo: in + lugar (in Chile), of + periodo / grupo (of my life).", q:`
The new phone is ___ better than the old one. (mucho)|much/a lot/far|very,more,most|much / a lot + comparative.|Mucho mejor = much better.
This jacket is ___ cheaper. Let's buy it. (un poco)|a bit/a little/slightly|very,a few,little bit|a bit / a little + comparative.|Un poco más barato = a bit cheaper.
It's the best pizza ___ Santiago.|in|of,on,at|Superlative + in + a place.|La mejor de Santiago = the best in Santiago.
That was the worst day ___ my life.|of|in,on,from|Superlative + of + a period.|El peor día de mi vida = of my life.
She's ___ of the best students in the class.|one|the one,a,some|one of the best + plural.|Una de las mejores = one of the best.
He's much ___ than his brother. (tall)|taller|tall,more tall,tallest|much + comparative.|Mucho más alto = much taller.
My commute is ___ longer now that I moved. (a lot)|a lot/much/far/~lots|very,many,more|a lot + comparative.|Mucho más largo = a lot longer.
It's one of the most beautiful ___ in the world.|places|place,place's,placed|one of the + plural noun.|Uno de los lugares = one of the places.
He's the youngest ___ the three brothers.|of|in,from,between|of + a number / group.|El menor de los tres = of the three.
The test was ___ easier than I expected. (mucho)|much/a lot/far|very,so,too|much + comparative (not very).|Mucho más fácil = much easier.
`},
 {n:6, t:"Real life mix", sub:"shopping, travel, talking about people", why:"Short → -er / the -est · long → more / the most · good → better / the best · bad → worse / the worst · comparative + than · as … as · much / a bit + comparative.", es:"Corto → -er / the -est · largo → more / the most · good → better / the best · bad → worse / the worst · + than · as … as · much / a bit.", q:`
Which is ___, the metro or the bus? (fast)|faster|fastest,more fast,fastter|Two things → comparative.|Más rápido = faster.
Which is the ___ way to get to the airport? (cheap)|cheapest|cheaper,most cheap,more cheapest|The whole group → superlative.|La más barata = the cheapest.
This laptop is good, but that one is even ___. (good)|better|best,gooder,more good|even + comparative.|Aún mejor = even better.
I'm not as organized ___ my sister.|as|than,like,that|not as … as.|No tan ordenado como = not as … as.
Laura is the ___ person in the club. (friendly)|friendliest/most friendly|friendlier,friendlyest,more friendly|friendly → friendliest (or most friendly).|La más simpática = the friendliest.
My new job is ___ stressful than my old one. (less = menos)|less|least,fewer,lower|less + adjective = menos.|Menos estresante = less stressful.
Your idea is ___ than mine. (interesting)|more interesting|interestinger,most interesting,interestinger than|Long → more.|Más interesante = more interesting.
This winter is ___ than last winter. (cold)|colder|more cold,coldest,coldder|Short → -er.|Más frío = colder.
It's the ___ hotel we've ever stayed in. (comfortable)|most comfortable|comfortablest,more comfortable,comfortabler|Long → the most.|El más cómodo = the most comfortable.
Prices are ___ than last year. (high)|higher|more high,highest,highier|Short → -er.|Más altos = higher.
`},
 {n:7, adv:true, t:"Advanced: the more…, the better · bigger and bigger", sub:"The more you practice, the better you get · It's getting colder and colder", why:"B1–B2: the + comparative…, the + comparative = when one thing changes, the other changes too (The more you practice, the better you get). comparative + and + comparative = it keeps changing (colder and colder, more and more expensive). by far + superlative = clearly the most (by far the best). as … as possible.", es:"B1–B2: the more…, the better = mientras más…, mejor. colder and colder = cada vez más frío. by far the best = por lejos el mejor. as soon as possible = lo antes posible.", q:`
The more you practice, ___ you get.|the better|better,the best,more better|the + comparative…, the + comparative.|Mientras más practicas, mejor = the better.
It's getting ___. Winter is here. (colder / colder)|colder and colder|more and more cold,coldest and coldest,more colder|comparative + and + comparative.|Cada vez más frío = colder and colder.
Rent in Santiago is getting ___. (more / expensive)|more and more expensive|expensiver and expensiver,more expensive and expensive,most and most expensive|Long → more and more + adjective.|Cada vez más caro = more and more expensive.
She's ___ the best player on the team. (por lejos)|by far|very,far from,much more|by far + superlative.|Por lejos la mejor = by far the best.
Please answer as soon ___ possible.|as|than,like,that|as … as possible.|Lo antes posible = as soon as possible.
The ___ I sleep, the more tired I feel! (less)|less|least,fewer,lesser|the less…, the more…|Mientras menos duermo = the less I sleep.
The sooner we leave, ___ traffic we'll find. (less)|the less|less,the least,the fewer|the sooner…, the less…|Mientras antes, menos tráfico = the less traffic.
This is the ___ expensive option. (least)|least|less,lowest,fewest|the least + adjective = the opposite of the most.|La opción menos cara = the least expensive.
Her English is getting ___. (better / better)|better and better|more and more good,best and best,gooder and gooder|good → better and better.|Cada vez mejor = better and better.
He's ___ taller than his dad now. (mucho)|much/a lot/far|very,many,more|much + comparative.|Mucho más alto = much taller.
`}
];
CMP_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cmp"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const CMP_TEST=`
My brother is ___ than me. (old)|older|Short → -er.
This bag is ___ than that one. (expensive)|more expensive|Long → more.
Your English is getting ___. (good)|better|good → better.
The traffic is ___ today. (bad)|worse|bad → worse.
She's the ___ in the class. (tall)|tallest|the + -est.
It's the ___ restaurant in town. (good)|best|good → the best.
I'm as tall ___ you.|as|as … as.
It's ___ than yesterday. (hot)|hotter|hot → hotter.
That was the happiest day ___ my life.|of|of + a period.
This is much ___ than I thought. (easy)|easier|-y → -ier.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"cmpt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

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

/* ---------- Past perfect and storytelling tenses question bank (B1) · Noa, Dec 20 2026 (CEFR review: core B1 narrative tenses) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const PF_STAGES=[
 {n:1, t:"had + participle", sub:"I had eaten · she'd left · they had already gone", why:"Past perfect = had + past participle (eaten, gone, seen, finished). The same for everyone: I had, she had, they had. Short form: I'd, she'd, they'd.", es:"Past perfect = had + participio (eaten, gone, seen). Igual para todos. Forma corta: I'd, she'd. Es el “había comido” del español.", q:`
When I got home, my family ___ dinner. (eat)|had eaten/'d eaten/had already eaten|had ate,have eaten,has eaten|had + participle (eat → eaten).|Ya habían comido = had eaten.
She ___ the house when I called. (leave)|had left/'d left/had already left|had leaved,has left,had leave|leave → left.|Ya había salido = had left.
I ___ that movie before, so I knew the ending. (see)|had seen/'d seen|had saw,have seen,had see|see → seen.|Ya la había visto = had seen.
They ___ to Chile before 2020. (never · be)|had never been|had never be,have never been,had never was|be → been.|Nunca habían estado = had never been.
By 9 a.m. he ___ three cups of coffee. (drink)|had drunk/'d drunk/~had had|had drank,has drunk,had drink|drink → drunk.|Ya se había tomado = had drunk.
We ___ for two hours when the bus finally came. (wait)|had waited/'d waited/~had been waiting|had wait,have waited,had waiting|Regular verb → had + -ed.|Habíamos esperado = had waited.
I was nervous because I ___ in English before. (never · speak)|had never spoken/'d never spoken|had never spoke,have never spoken,had never speak|speak → spoken.|Nunca había hablado = had never spoken.
The class ___ when we arrived. (already · start)|had already started/'d already started|had already start,has already started,had already starting|had + already + participle.|Ya había empezado = had already started.
She was happy because she ___ the exam. (pass)|had passed/'d passed|had pass,has passed,had passing|had + -ed.|Había aprobado = had passed.
He ___ his keys, so he couldn't get in. (lose)|had lost/'d lost|had losed,has lost,had lose|lose → lost.|Había perdido = had lost.
`},
 {n:2, t:"Which happened first?", sub:"When I arrived, the class had started · When I arrived, the class started", why:"Past perfect = the action that happened BEFORE another past action. Compare: When I arrived, the class started (I arrived, then it started). When I arrived, the class had started (it started first, then I arrived — I was late).", es:"Past perfect = lo que pasó ANTES de otra acción pasada. When I arrived, the class started (llegué y empezó). When I arrived, the class had started (ya había empezado: llegué tarde).", q:`
I got to the station at 8:05, but the train ___ at 8:00. (leave, first)|had left/'d left/had already left|left,has left,was leaving|It left before I arrived → had left.|Ya había partido = had left.
When the guests arrived, we ___ dinner. They helped us cook! (start, after they arrived)|started|had started,have started,start|They arrived, then we started → past simple.|Llegaron y empezamos = started.
She didn't come to the movie because she ___ it already. (see)|had seen/'d seen/~saw|had saw,has seen,was seeing|She saw it before → had seen.|Ya la había visto = had seen.
I ___ my homework, so I went out with my friends. (finish)|had finished/'d finished/~finished|have finished,was finishing,has finished|First the homework → had finished.|Había terminado = had finished.
When I opened the fridge, I realized someone ___ my yogurt! (eat)|had eaten/'d eaten/~ate|had ate,has eaten,was eating|Someone ate it before → had eaten.|Alguien se había comido = had eaten.
After she ___ the email, she felt better. (send)|had sent/'d sent/~sent|has sent,was sending,sends|after + had sent (first).|Después de haber enviado = had sent.
We were late, so when we got there, the concert ___. (already · finish)|had already finished/'d already finished|already finished,has already finished,was already finishing|It ended before we arrived.|Ya había terminado = had already finished.
I recognized him because we ___ before. (meet)|had met/'d met|met before,have met,were meeting|We met first, then I recognized him.|Nos habíamos conocido = had met.
The streets were wet because it ___ all night. (rain)|had rained/'d rained/had been raining|rained all,has rained,was rain|It rained before → had rained.|Había llovido = had rained.
When I called her, she ___ to bed. (already · go)|had already gone/'d already gone|already went,has already gone,was already go|She went before I called.|Ya se había acostado = had already gone.
`},
 {n:3, t:"Negatives and questions", sub:"I hadn't seen it · Had you been there before?", why:"Negative: hadn't + participle (I hadn't seen it). Question: Had + person + participle? (Had you met her before?). Short answers: Yes, I had. / No, I hadn't.", es:"Negativo: hadn't + participio. Pregunta: Had + persona + participio? Respuesta corta: Yes, I had / No, I hadn't.", q:`
I was hungry because I ___ breakfast. (not eat)|hadn't eaten/had not eaten|didn't eaten,haven't eaten,hadn't ate|hadn't + participle.|No había desayunado = hadn't eaten.
___ you ever been to Peru before that trip?|Had|Have,Did,Were|Question: Had you…?|¿Habías estado antes? = Had you been…?
She ___ the news yet, so we told her. (not hear)|hadn't heard/had not heard|didn't heard,hasn't heard,hadn't hear|hadn't + participle.|No se había enterado = hadn't heard.
"Had they finished?" "No, they ___."|hadn't/had not|didn't,haven't,weren't|Short answer: No, they hadn't.|Respuesta corta: No, they hadn't.
We ___ each other for years, so it was a big hug. (not see)|hadn't seen/had not seen|didn't see,haven't seen,hadn't saw|hadn't + participle.|No nos habíamos visto = hadn't seen.
Why ___ she called you before? (not)|hadn't|didn't,haven't,wasn't|Why hadn't she…?|¿Por qué no te había llamado? = Why hadn't she called?
"Had you met Noa before the club?" "Yes, I ___."|had|did,have,met|Short answer: Yes, I had.|Respuesta corta: Yes, I had.
He failed because he ___ enough. (not study)|hadn't studied/had not studied|didn't studied,hasn't studied,hadn't study|hadn't + -ed.|No había estudiado = hadn't studied.
What ___ you done before you started this job?|had|have,did,were|What had you done…?|¿Qué habías hecho? = What had you done?
I ___ a plane before I was 20. (never · take)|had never taken/'d never taken|never took before,have never taken,had never took|had never + participle.|Nunca había tomado = had never taken.
`},
 {n:4, t:"already, just, by the time", sub:"had already left · had just arrived · by the time I got there", why:"already (ya), just (recién), never…before (nunca antes) go between had and the participle: had already left, had just arrived. by the time + past simple → past perfect in the other part: By the time I got there, they had left.", es:"already (ya), just (recién), never…before van entre had y el participio. by the time (para cuando) + pasado simple → past perfect en la otra parte.", q:`
By the time I got there, everyone ___. (leave)|had left/'d left/had already left|left,has left,was leaving|by the time → had + participle.|Para cuando llegué, se habían ido = had left.
She ___ arrived when the phone rang. (recién)|had just|just had,has just,was just|had + just + participle.|Recién había llegado = had just arrived.
I ___ eaten, so I wasn't hungry. (ya)|had already|already had,have already,was already|had + already + participle.|Ya había comido = had already eaten.
It was the first time I ___ snow. (see)|had seen/'d seen/~saw|have seen,was seeing,had saw|the first time + had + participle.|La primera vez que veía nieve = had seen.
By the time the doctor came, the baby ___. (already · be born)|had already been born/'d already been born|already was born,has already been born,had already born|had + been born.|Ya había nacido = had already been born.
We ___ sat down when the fire alarm went off. (recién)|had just|just have,have just,had already just|had just + participle.|Recién nos habíamos sentado = had just sat down.
I'd never ___ sushi before I moved to Santiago. (try)|tried|try,tryed,trying|had never + participle (tried).|Nunca había probado = had never tried.
By the time we found the restaurant, it ___. (close)|had closed/'d closed/had already closed|closed,has closed,was closing|by the time → had closed.|Ya había cerrado = had closed.
He told me he had already ___ the report. (send)|sent|send,sended,sending|had already sent.|Ya había enviado = had already sent.
She had ___ finished her coffee when the meeting started. (recién)|just|already just,yet,still|had just + participle.|Recién había terminado = had just finished.
`},
 {n:5, t:"Telling a story", sub:"I was walking… · suddenly I saw… · I had forgotten…", why:"Stories use three past tenses: past continuous for the background (I was walking home), past simple for the main events (suddenly I saw a dog), past perfect for things that happened before (I had forgotten my keys).", es:"Las historias usan tres pasados: past continuous para el fondo (I was walking home), past simple para los hechos (I saw a dog), past perfect para lo que pasó antes (I had forgotten my keys).", q:`
It ___ and I was walking home. (rain, background)|was raining|rained,had rained,rains|Background → past continuous.|Estaba lloviendo = was raining.
Suddenly, a dog ___ out of a bush. (jump, main event)|jumped|was jumping,had jumped,jumps|Main event → past simple.|De repente saltó = jumped.
I got to my door, but I couldn't open it. I ___ my keys at the office. (leave, before)|had left/'d left/~left|was leaving,have left,had leave|Before → past perfect.|Había dejado = had left.
While I ___ for my neighbor, my phone died. (wait)|was waiting|waited,had waited,am waiting|while + past continuous.|Mientras esperaba = was waiting.
My neighbor ___ and helped me. (come, main event)|came|was coming,had come,comes|Main event → past simple.|Llegó = came.
I realized I ___ to charge my phone that morning. (forget)|had forgotten/'d forgotten/~forgot|was forgetting,have forgotten,had forgot|Before → past perfect.|Se me había olvidado = had forgotten.
We ___ dinner when the lights went out. (have)|were having/~had|have had,was having,having|Background → past continuous.|Estábamos cenando = were having.
The lights ___ out at exactly 9 p.m. (go)|went|were going,had gone,goes|Main event → past simple.|Se cortó la luz = went out.
Nobody ___ candles, so we sat in the dark. (buy, before)|had bought/'d bought/~bought|buyed,was buying,has bought|Before → past perfect.|Nadie había comprado = had bought.
In the end, we ___ a lot. It was a great night! (laugh)|laughed|were laughing,had laughed,laugh|Main event → past simple.|Nos reímos mucho = laughed.
`},
 {n:6, t:"Real life mix", sub:"at work, trips, stories with friends", why:"had + participle = before another past moment · past simple = what happened next · past continuous = what was happening at that moment.", es:"had + participio = antes de otro momento pasado · past simple = lo que pasó · past continuous = lo que estaba pasando.", q:`
When I joined the company, they ___ the project already. (start)|had started/'d started/~started|had start,have started,were starting|Before I joined → had started.|Ya habían empezado = had started.
I ___ in Santiago for two years when I met my partner. (live)|had lived/'d lived/had been living|lived,have lived,was live|Before that moment → had lived.|Llevaba dos años viviendo = had lived.
She ___ to Europe before, so she was very excited. (never · travel)|had never traveled/had never travelled/'d never traveled/'d never travelled|never traveled,has never traveled,had never travel|had never + participle.|Nunca había viajado = had never traveled.
I ___ a shower when you called. (take)|was taking|had taken,took,take|At that moment → past continuous.|Me estaba duchando = was taking a shower.
After we ___ the tickets, we went for lunch. (buy)|had bought/'d bought/~bought|have bought,were buying,buy|after + had bought.|Después de comprar = had bought.
I didn't recognize her. She ___ her hair. (cut)|had cut/'d cut/~cut|had cutted,has cut,was cutting|She cut it before → had cut.|Se había cortado el pelo = had cut.
When I ___ home, my dog was waiting at the door. (get)|got|had got,was getting,get|Main event → past simple.|Cuando llegué = got home.
The meeting ___ when I logged in, so I missed the beginning. (already · begin)|had already begun/'d already begun|already began,has already begun,had already began|begin → begun.|Ya había empezado = had already begun.
He ___ me that he had a new job. (tell)|told|had told,was telling,tells|Main event → past simple.|Me contó = told.
I was so tired because I ___ well the night before. (not sleep)|hadn't slept/had not slept/~didn't sleep|didn't slept,haven't slept,hadn't sleep|hadn't + participle.|No había dormido bien = hadn't slept.
`},
 {n:7, adv:true, t:"Advanced: it was the first time, I wish I had…", sub:"It was the first time I'd flown · I wish I had known · She said she had…", why:"B1–B2: It was the first / best time + past perfect (It was the first time I'd flown). I wish + past perfect = a regret about the past (I wish I had known). Reported speech moves the past back: \"I saw it\" → She said she had seen it.", es:"B1–B2: It was the first time + past perfect (Era la primera vez que volaba). I wish + past perfect = arrepentimiento (Ojalá hubiera sabido). En estilo indirecto: “I saw it” → She said she had seen it.", q:`
It was the first time I ___ on a plane. (be)|had been/'d been|was,have been,had be|the first time + past perfect.|Era la primera vez que = had been.
I wish I ___ about the party. I would have gone! (know)|had known/'d known|knew,have known,would know|wish + past perfect = regret.|Ojalá hubiera sabido = had known.
"I saw the movie." → She said she ___ the movie.|had seen/'d seen/~saw/~has seen|have seen,had saw,was seen|Reported speech: saw → had seen.|Dijo que la había visto = had seen.
It was the best meal I ___ in years. (have)|had had/'d had|had,have had,was having|the best… + past perfect.|La mejor comida = had had.
If only I ___ my phone at home! (not leave)|hadn't left/had not left|didn't leave,haven't left,wouldn't leave|If only + past perfect = regret.|Ojalá no hubiera dejado = hadn't left.
"We've finished." → They told me they ___.|had finished/'d finished|have finished,finished had,were finished|Reported: have finished → had finished.|Dijeron que habían terminado = had finished.
I wish you ___ me the truth from the start. (tell)|had told/'d told|told,have told,would told|wish + past perfect.|Ojalá me hubieras dicho = had told.
No sooner ___ I sat down than the phone rang.|had|did,have,was|No sooner had I… than… (formal).|Apenas me senté = No sooner had I sat down.
Hardly ___ we started when it began to rain.|had|did,have,were|Hardly had we… when… (formal).|Apenas habíamos empezado = Hardly had we started.
It was the third time she ___ late that week. (arrive)|had arrived/'d arrived|arrived,has arrived,was arriving|the third time + past perfect.|Era la tercera vez que llegaba tarde = had arrived.
`}
];
PF_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pf"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PF_TEST=`
When I arrived, the movie had already ___. (start)|started|had + participle.
She ___ the news, so we told her. (not hear)|hadn't heard/had not heard|hadn't + participle.
I ___ sushi before last year. (never · eat)|had never eaten/'d never eaten|had never + participle.
By the time we got there, they ___. (leave)|had left/'d left/had already left|by the time → had left.
___ you met before the party?|Had|Question: Had you…?
It ___ when I woke up. (snow, background)|was snowing|Background → past continuous.
Suddenly, the lights ___ out. (go)|went|Main event → past simple.
It was the first time I ___ in English. (speak)|had spoken/'d spoken|the first time + past perfect.
I wish I ___ harder. (study)|had studied/'d studied|wish + past perfect.
She was happy because she ___ the job. (get)|had got/had gotten/'d got/'d gotten|Before → had got.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pft-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- The passive question bank (B1–B2) · Noa, Dec 20 2026 (CEFR review batch 2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const PAS_STAGES=[
 {n:1, t:"is / are + participle", sub:"English is spoken here · The rooms are cleaned every day", why:"Present passive = am / is / are + past participle (spoken, made, cleaned). We use it when the action matters more than who does it.", es:"Pasiva en presente = is / are + participio. Es el “se habla inglés” o “es hecho” del español.", q:`
English ___ in many countries. (speak)|is spoken|is speak,speaks,are spoken|English (singular) → is + spoken.|Se habla = is spoken.
These shoes ___ in Italy. (make)|are made|is made,are make,make|Shoes (plural) → are + made.|Se hacen = are made.
The office ___ every night. (clean)|is cleaned|is clean,cleans,are cleaned|is + -ed participle.|Se limpia = is cleaned.
Coffee ___ in Colombia and Brazil. (grow)|is grown|is grew,grows,are grown|grow → grown.|Se cultiva = is grown.
The emails ___ automatically. (send)|are sent|are send,is sent,sends|send → sent.|Se envían = are sent.
This song ___ at every wedding. (play)|is played|is play,plays,are played|is + played.|Se toca = is played.
Breakfast ___ from 7 to 10. (serve)|is served|is serve,serves,are served|is + served.|Se sirve = is served.
Our classes ___ on Zoom. (record)|are recorded|are record,is recorded,records|Classes (plural) → are recorded.|Se graban = are recorded.
The museum ___ on Mondays. (close)|is closed|is close,closing,are closed|is + closed.|Está cerrado = is closed.
I ___ to every meeting, but I never go. (invite)|am invited/'m invited|am invite,invite,is invited|I → am + invited.|Me invitan = I'm invited.
`},
 {n:2, t:"was / were + participle", sub:"It was built in 1990 · We were told to wait", why:"Past passive = was / were + past participle. Was for one thing or person, were for more than one (and for you).", es:"Pasiva en pasado = was / were + participio. Fue construido = was built.", q:`
This house ___ in 1920. (build)|was built|was build,built,were built|was + built.|Fue construida = was built.
The pyramids ___ thousands of years ago. (build)|were built|was built,were build,built|Pyramids (plural) → were built.|Fueron construidas = were built.
My phone ___ on the bus. (steal)|was stolen|was stole,stole,were stolen|steal → stolen.|Me robaron el teléfono = My phone was stolen.
We ___ to wait outside. (tell)|were told|was told,were tell,told|We → were + told.|Nos dijeron = We were told.
The meeting ___ because of the rain. (cancel)|was cancelled/was canceled|was cancel,cancelled,were cancelled|was + -ed.|Se canceló = was cancelled.
Harry Potter ___ by J.K. Rowling. (write)|was written|was wrote,wrote,were written|write → written.|Fue escrito = was written.
The winners ___ last night. (announce)|were announced|was announced,were announce,announced|Winners (plural) → were.|Se anunciaron = were announced.
I ___ in Santiago, but I grew up in Valparaíso. (bear)|was born|was bear,born,were born|be born: I was born.|Nací = I was born.
The letters ___ by hand. (deliver)|were delivered|was delivered,were deliver,delivered|were + delivered.|Se entregaron = were delivered.
Nobody ___ in the accident. (hurt)|was hurt|were hurt,hurt,was hurted|hurt → hurt (same form). Nobody → was.|Nadie resultó herido = Nobody was hurt.
`},
 {n:3, t:"Active or passive?", sub:"Someone stole my bike → My bike was stolen", why:"Active: the subject DOES the action (Noa teaches the class). Passive: the subject RECEIVES the action (The class is taught by Noa). Ask yourself: is the subject doing it, or is it being done to the subject?", es:"Activa: el sujeto hace la acción. Pasiva: al sujeto le hacen la acción. Pregunta: ¿el sujeto lo hace o se lo hacen?", q:`
My bike ___ last night. Someone took it! (steal)|was stolen|stole,was stealing,has stole|The bike didn't steal → passive.|Me robaron la bici = was stolen.
Noa ___ the club classes every week. (teach)|teaches|is taught,is teaching it,teach|Noa does the action → active.|Noa enseña = teaches.
The club classes ___ by Noa. (teach)|are taught|teach,are teaching,taught|The classes receive the action → passive.|Las clases las da Noa = are taught by Noa.
The police ___ the thief yesterday. (catch)|caught|were caught,was caught,catched|The police did it → active past.|La policía atrapó = caught.
The thief ___ yesterday. (catch)|was caught|caught,catched,were caught|The thief received the action → passive.|Atraparon al ladrón = was caught.
Millions of people ___ this app every day. (use)|use|are used,is used,uses|People do the action → active.|Millones de personas usan = use.
This app ___ by millions of people. (use)|is used|uses,use,are used|The app receives the action → passive.|La usan millones = is used.
I ___ my wallet in the taxi. (leave)|left|was left,leaved,was leaving it|I did it → active.|Dejé = left.
My wallet ___ in the taxi. Someone found it there. (leave)|was left|left,leaved,has left|The wallet didn't leave → passive.|Quedó en el taxi = was left.
The new rules ___ next week. (announce)|will be announced/are going to be announced|will announce,announce,are announcing|The rules receive the action → passive.|Se anunciarán = will be announced.
`},
 {n:4, t:"by, negatives and questions", sub:"It was painted by Frida · It wasn't finished · Was it made by hand?", why:"Use by + person only when it's important WHO did it. Negatives: isn't / aren't / wasn't / weren't + participle. Questions: Is it…? Was it…? + participle.", es:"by = por (solo si importa quién). Negativo: wasn't + participio. Pregunta: Was it made…?", q:`
This painting was painted ___ Frida Kahlo.|by|for,from,of|by + who did it.|Pintado por = painted by.
The report ___ yet. (not finish)|isn't finished/is not finished/hasn't been finished/has not been finished|didn't finish,isn't finish,not finished|Negative passive: isn't / hasn't been + participle.|No está terminado = isn't finished.
___ this cake made by hand? (present)|Is|Does,Are,Did|Question: Is it + participle?|¿Está hecho a mano? = Is it made by hand?
___ you invited to the party? (past)|Were|Did,Was,Do|You → Were you invited?|¿Te invitaron? = Were you invited?
The windows ___ last month. They're dirty. (not clean)|weren't cleaned/were not cleaned|didn't clean,wasn't cleaned,weren't clean|Windows (plural) → weren't + cleaned.|No las limpiaron = weren't cleaned.
When ___ the Eiffel Tower built?|was|did,is,were|Past passive question: When was it built?|¿Cuándo se construyó? = When was it built?
The song was sung ___ a famous Chilean singer.|by|from,for,with|by + who did it.|Cantada por = sung by.
Where ___ these glasses made? (present)|are|do,is,did|Glasses (plural) → are.|¿Dónde se hacen? = Where are they made?
The package ___ yet. (not deliver)|hasn't been delivered/has not been delivered/~wasn't delivered|didn't deliver,hasn't delivered,isn't deliver|Not yet → hasn't been + participle.|Aún no lo entregan = hasn't been delivered.
Was the email ___ to everyone? (send)|sent|send,sended,sending|was + sent.|¿Se envió? = Was it sent?
`},
 {n:5, t:"Other tenses: has been, will be, can be", sub:"It has been sold · It will be fixed · It can be done", why:"The passive works in every tense: be in the right tense + participle. has / have been + participle (present perfect), will be + participle (future), can / must / should be + participle (modals), is being + participle (right now).", es:"Cualquier tiempo: el verbo be cambia, el participio se queda. has been sold, will be fixed, can be done, is being repaired.", q:`
The house ___. There's a new family there now. (sell)|has been sold/'s been sold|has sold,has been sell,is sold it|has been + participle.|Ya la vendieron = has been sold.
Your order ___ tomorrow. (deliver)|will be delivered/is going to be delivered|will deliver,will delivered,is deliver|will be + participle.|Será entregado = will be delivered.
This problem ___ easily. (can · solve)|can be solved|can solved,can be solve,can solve it|can be + participle.|Se puede resolver = can be solved.
The road ___ right now, so take another way. (repair)|is being repaired|is repairing,is been repaired,being repaired|Right now → is being + participle.|La están reparando = is being repaired.
Phones ___ during the exam. (must · not · use)|must not be used/mustn't be used|must not use,mustn't used,must not be use|must not be + participle.|No se deben usar = must not be used.
Three new students ___ to the club this month. (add)|have been added|has been added,have added,have been add|Plural → have been + participle.|Se han sumado = have been added.
The results ___ next Friday. (announce)|will be announced/are going to be announced|will announce,will announced,are announce|will be + participle.|Se anunciarán = will be announced.
This form ___ in English. (should · write)|should be written|should written,should write,should be wrote|should be + participle.|Debería escribirse = should be written.
I can't use my laptop. It ___ at the moment. (fix)|is being fixed|is fixing,is fixed now,being fixed|At the moment → is being fixed.|Lo están arreglando = is being fixed.
All the tickets ___ already. (sell)|have been sold|has been sold,have sold,have been sell|Tickets (plural) → have been sold.|Ya se vendieron = have been sold.
`},
 {n:6, t:"Real life mix", sub:"at work, the news, how things are made", why:"be (in the right tense) + past participle. The news, work emails and instructions use the passive a lot.", es:"be + participio. Las noticias, los correos de trabajo y las instrucciones usan mucho la pasiva.", q:`
Your application ___. We'll contact you soon. (receive)|has been received/was received|has received,is receive,received|The application receives the action → passive.|Recibimos tu postulación = has been received.
Two people ___ in the fire last night. (injure)|were injured|was injured,injured,were injure|Past, plural → were injured.|Dos personas resultaron heridas = were injured.
The meeting ___ to Thursday. (move)|has been moved/was moved/will be moved/~has moved|has move,is move,moved to|The meeting doesn't move itself → passive.|La reunión se cambió = has been moved.
First, the grapes ___ by hand. (pick)|are picked|pick,are pick,is picked|Process → present passive.|Las uvas se cosechan = are picked.
Wine ___ in Chile for centuries. (make)|has been made|has made,is made it,have been made|For centuries → has been made.|Se hace vino = has been made.
You ___ to bring your passport. (require)|are required/will be required|require,are require,required|be required to = tener que (formal).|Se requiere que traigas = You are required to.
The flight ___ because of the weather. (delay)|has been delayed/was delayed/is delayed|has delayed,delayed,is delaying|The flight receives the action → passive.|Se atrasó = has been delayed.
Smoking ___ inside the building. (not allow)|isn't allowed/is not allowed|doesn't allow,isn't allow,not allowed|isn't + allowed.|No se permite fumar = isn't allowed.
The recording ___ on Hibi after class. (upload)|will be uploaded/is uploaded/gets uploaded|will upload,upload,is upload|The recording receives the action → passive.|Se sube = will be uploaded.
I ___ a promotion last week! (offer)|was offered|have offered,was offer,were offered|I received the offer → was offered.|Me ofrecieron = I was offered.
`},
 {n:7, adv:true, t:"Advanced: It is said that…, have it done", sub:"It is said that… · I had my hair cut · He's believed to be…", why:"It is said / believed / known that… = what people in general say. Have / get something done = someone does it for you (I had my car fixed). be supposed to = it's expected.", es:"It is said that… = se dice que. I had my hair cut = me corté el pelo (me lo cortaron). be supposed to = se supone que.", q:`
It ___ that the old house is haunted. (say)|is said|says,is say,said|It is said that… = se dice que.|Se dice que = It is said that.
I ___ my hair cut yesterday. (have)|had/got|did,made,was|had + thing + participle = someone did it for you.|Me corté el pelo (en la peluquería) = I had my hair cut.
She's getting her car ___ tomorrow. (fix)|fixed|fix,fixing,to fix|get + thing + participle.|Le van a arreglar el auto = getting her car fixed.
He is believed ___ the richest man in town. (be)|to be|being,that he is,be|be believed + to + verb.|Se cree que es = is believed to be.
You're ___ to arrive 10 minutes early. (suppose)|supposed|suppose,supposing,support|be supposed to = se supone que.|Se supone que = You're supposed to.
I don't like ___ what to do. (tell)|being told|be told,to tell,telling|like + being + participle.|No me gusta que me digan = being told.
The bridge is reported ___ last night. (collapse)|to have collapsed|to collapse,collapsing,that collapsed|reported + to have + participle (past).|Se informa que colapsó = is reported to have collapsed.
We need to have the windows ___. (clean)|cleaned|clean,cleaning,to clean|have + thing + participle.|Hay que mandar a limpiar las ventanas = have them cleaned.
It ___ that the economy will grow next year. (expect)|is expected|expects,is expect,expected|It is expected that… = se espera que.|Se espera que = It is expected that.
She hates ___ in public. (criticize)|being criticized/being criticised|be criticized,criticize,to criticizing|hate + being + participle.|Odia que la critiquen = being criticized.
`}
];
PAS_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"pas"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const PAS_TEST=`
Spanish ___ in most of South America. (speak)|is spoken|Present passive: is + participle.
This bridge ___ in 1890. (build)|was built|Past passive: was + participle.
The keys ___ under the sofa yesterday. (find)|were found|Plural past → were + participle.
The movie was directed ___ a Chilean woman.|by|by + who did it.
___ the windows cleaned last week?|Were|Plural past question → Were…?
The package ___ yet. (not deliver)|hasn't been delivered/has not been delivered/wasn't delivered|Not yet → hasn't been + participle.
Your order ___ tomorrow. (send)|will be sent/is going to be sent|will be + participle.
This can ___ easily. (fix)|be fixed|can be + participle.
The road is ___ right now. (repair)|being repaired|is being + participle.
Noa ___ the class every Tuesday. (teach)|teaches|Noa does the action → active.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"past-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

/* ---------- Relative clauses question bank (B1–B2) · Noa, Dec 20 2026 (CEFR review batch 2) ----------
   same format as the other banks: sentence with ___ (hint) | right answer(s) / ... | 3 wrong options | why | Spanish hint
   ~ = also correct English, but not the form this stage practices (never marked wrong) */
const REL_STAGES=[
 {n:1, t:"who and which", sub:"the woman who lives next door · the bus which goes downtown", why:"who = for people. which = for things and animals. They join two ideas: I have a friend. She lives in Canada. → I have a friend who lives in Canada.", es:"who = personas (que, quien). which = cosas y animales (que, el cual). En español los dos son “que”.", q:`
I have a friend ___ lives in Canada.|who/that|which,what,where|A friend is a person → who.|Un amigo que vive = a friend who lives.
This is the bus ___ goes downtown.|which/that|who,what,where|A bus is a thing → which.|El bus que va = the bus which goes.
The woman ___ called you is my boss.|who/that|which,what,whose|A woman → who.|La mujer que te llamó = the woman who called.
I lost the keys ___ you gave me.|which/that|who,what,where|Keys are things → which.|Las llaves que me diste = the keys which.
Do you know anyone ___ speaks Japanese?|who/that|which,what,whose|anyone (a person) → who.|¿Conoces a alguien que hable…? = anyone who speaks.
We stayed at a hotel ___ had a great view.|which/that|who,what,where|A hotel (a thing) → which.|Un hotel que tenía = a hotel which had.
The students ___ came to class got a prize.|who/that|which,what,whom they|Students → who.|Los estudiantes que vinieron = the students who came.
I want a job ___ lets me work from home.|which/that|who,what,where|A job (a thing) → which.|Un trabajo que me deje = a job which lets me.
She has a dog ___ hates the rain.|which/that|what,whose,where|Animals → which (or that).|Un perro que odia = a dog which hates.
The man ___ fixed my car was very kind.|who/that|which,what,whose|The man → who.|El hombre que arregló = the man who fixed.
`},
 {n:2, t:"that", sub:"the movie that we saw · the people that work here", why:"that can replace who or which in most sentences: the movie that we saw, the people that work here. It's very common in everyday English.", es:"that sirve para personas y cosas (como “que”) y es muy común al hablar.", q:`
This is the movie ___ I told you about.|that/which|what,who,where|A movie (thing) → that / which.|La película de la que te hablé = the movie that I told you about.
Is this the phone ___ you bought yesterday?|that/which|what,who,whose|A phone → that / which.|El teléfono que compraste = the phone that you bought.
The people ___ work here are really friendly.|that/who|which,what,whose|People → that / who.|La gente que trabaja aquí = the people that work here.
Everything ___ she said was true.|that|what,which it,who|After everything / nothing / all → that.|Todo lo que dijo = everything that she said.
It's the best book ___ I've ever read.|that/which|what,who,where|After a superlative (the best) → that.|El mejor libro que he leído = the best book that I've read.
The car ___ hit me didn't stop.|that/which|who,what,whose|A car → that / which.|El auto que me chocó = the car that hit me.
I need someone ___ can help me with Excel.|that/who|which,what,whose|someone (a person) → that / who.|Alguien que me ayude = someone that can help.
There's nothing ___ we can do now.|that|what,which it,who|After nothing → that.|No hay nada que podamos hacer = nothing that we can do.
The song ___ they played at the end was beautiful.|that/which|who,what,whose|A song → that / which.|La canción que tocaron = the song that they played.
Is that the guy ___ won the lottery?|that/who|which,what,whose|A guy (a person) → that / who.|¿Es el tipo que ganó? = the guy that won.
`},
 {n:3, t:"where, when, whose", sub:"the café where we met · the day when · the girl whose dad is…", why:"where = a place (the café where we met). when = a time (the day when I arrived). whose = possession, like “cuyo” (the girl whose dad is a pilot).", es:"where = donde (lugar). when = cuando (tiempo). whose = cuyo / cuya (de quién es).", q:`
That's the café ___ we first met.|where/in which|which,who,when|A place + action there → where.|El café donde nos conocimos = where.
I'll never forget the day ___ I arrived in Chile.|when/that/on which|where,which,who|A time → when.|El día en que llegué = the day when.
I have a friend ___ dad is a pilot.|whose|who,who's,that his|Possession → whose.|Un amigo cuyo papá = whose dad.
This is the town ___ I grew up.|where/in which|which,that,when|A place → where.|El pueblo donde crecí = where I grew up.
Do you remember the year ___ we went to Brazil?|when/that/in which|where,which,who|A time → when.|El año en que fuimos = when.
The woman ___ car was stolen called the police.|whose|who,who's,which|Her car → whose car.|La mujer a quien le robaron el auto = whose car.
That's the hospital ___ I was born.|where/in which|which,that,who|A place → where.|El hospital donde nací = where I was born.
Summer is the time ___ everyone goes to the beach.|when/that|where,which,who|A time → when.|La época en que todos van = when.
He's the student ___ English is the best in the class.|whose|who,who's,that his|His English → whose English.|El estudiante cuyo inglés = whose English.
I want to live in a place ___ it never snows.|where|which,when,whose|A place → where.|Un lugar donde nunca nieva = where.
`},
 {n:4, t:"Extra information: commas", sub:"My brother, who lives in Spain, … · Santiago, which is the capital, …", why:"With commas, the clause just adds extra information (you could remove it). Use who or which, NEVER that. No commas = the information tells us WHICH one: the brother who lives in Spain (I have more brothers).", es:"Con comas = información extra (se puede quitar). Solo who o which, nunca that.", q:`
My mother, ___ is a teacher, speaks four languages.|who|that,which,whose|Commas + a person → who (never that).|Mi mamá, que es profesora = , who is a teacher,
Santiago, ___ is the capital of Chile, has about 7 million people.|which|that,who,where|Commas + a thing → which (never that).|Santiago, que es la capital = , which is the capital,
Messi, ___ was born in Rosario, is my favorite player.|who|that,which,whose|Commas + a person → who.|Messi, que nació en Rosario = , who was born,
My phone, ___ I bought last year, already broke.|which|that,who,what|Commas + a thing → which.|Mi teléfono, que compré = , which I bought,
Ana, ___ sister you met yesterday, is coming tonight.|whose|who,that,which|Her sister → whose (with commas too).|Ana, cuya hermana = , whose sister,
We went to Valparaíso, ___ we ate the best empanadas.|where|which,that,when|Commas + a place → where.|Valparaíso, donde comimos = , where we ate,
He didn't call me, ___ made me really sad.|which|that,what,who|which = “lo que” for the whole idea before.|lo cual me puso triste = , which made me sad.
My boss, ___ is usually calm, got really angry today.|who|that,which,whom he|Commas + a person → who.|Mi jefe, que normalmente es tranquilo = , who is usually calm,
Our English club, ___ meets three times a week, is on Zoom.|which|that,who,where|Commas + a thing → which.|Nuestro club, que se reúne = , which meets,
I passed the exam, ___ surprised everyone.|which|that,what,who|which = “lo cual” (the whole idea).|lo cual sorprendió a todos = , which surprised everyone.
`},
 {n:5, t:"Prepositions at the end", sub:"the person I talked to · the house I grew up in", why:"In everyday English the preposition goes at the END: the person (that) I talked to, the house (that) I grew up in. You can also leave out who / which / that when it's the object: the movie (that) I saw.", es:"En inglés hablado la preposición va al final: the house I grew up in (la casa en la que crecí).", q:`
That's the guy I was talking ___.|to/about/with|for it,at him,on|talk to someone → the guy I was talking to.|El tipo con el que hablaba = the guy I was talking to.
This is the house I grew up ___.|in|where,on it,at it|grow up in a house → the house I grew up in.|La casa en la que crecí = the house I grew up in.
Who's the friend you went to the concert ___?|with|by,to,for him|go with a friend → the friend you went with.|El amigo con el que fuiste = the friend you went with.
The job I applied ___ was in Canada.|for|to it,at,on|apply for a job → the job I applied for.|El trabajo al que postulé = the job I applied for.
Is this the song you were looking ___?|for|at it,after,to|look for something → the song you were looking for.|La canción que buscabas = the song you were looking for.
She's the person I depend ___ the most.|on|of,in,from|depend on someone → the person I depend on.|La persona de la que dependo = the person I depend on.
That's the chair I always sit ___.|on/in|at it,where,for|sit on a chair → the chair I sit on.|La silla en la que me siento = the chair I sit on.
The topic we talked ___ was really interesting.|about|of it,at,for|talk about a topic → the topic we talked about.|El tema del que hablamos = the topic we talked about.
He's the teacher I learned the most ___.|from|of,by,with him|learn from someone → the teacher I learned from.|El profe del que más aprendí = the teacher I learned from.
The city we're flying ___ has a huge airport.|to|in it,at,where|fly to a city → the city we're flying to.|La ciudad a la que volamos = the city we're flying to.
`},
 {n:6, t:"Real life mix", sub:"describing people, places, things at work", why:"who / that for people, which / that for things, where for places, when for times, whose for possession. Commas → who / which only.", es:"who personas · which cosas · that ambos · where lugar · when tiempo · whose cuyo.", q:`
We're looking for someone ___ has experience with sales.|who/that|which,whose,what|someone (a person) → who / that.|Alguien que tenga experiencia = someone who has.
Can you send me the file ___ you showed in the meeting?|that/which|who,what,whose|A file → that / which.|El archivo que mostraste = the file that you showed.
This is the app ___ I use to learn new words.|that/which|who,where,what|An app → that / which.|La app que uso = the app that I use.
Do you know a restaurant ___ we can get good sushi?|where|which,that,who|A place → where.|Un restaurante donde = where we can get.
The client ___ order was late called again.|whose|who,who's,which|Their order → whose order.|El cliente cuyo pedido = whose order.
The last time ___ I saw her was in 2019.|that/when|where,which,who|A time → when / that.|La última vez que la vi = the last time that I saw her.
My manager, ___ is from Peru, speaks perfect English.|who|that,which,whose|Commas + a person → who.|Mi jefe, que es de Perú = , who is from Peru,
I don't understand ___ he's saying.|what|which,that,who|what = “lo que” (no noun before it).|No entiendo lo que dice = what he's saying.
The flight ___ leaves at 6 a.m. is the cheapest.|that/which|who,where,what|A flight → that / which.|El vuelo que sale = the flight that leaves.
She's one of the people ___ made this club special.|who/that|which,whose,what|People → who / that.|Una de las personas que hicieron = who made.
`},
 {n:7, adv:true, t:"Advanced: whom, what, all of which", sub:"to whom it may concern · what I need is… · most of whom", why:"whom = formal who after a preposition (to whom, with whom). what = the thing that (What I need is a break). Commas + quantity: most of whom, all of which, some of which.", es:"whom = a quien (formal). what = lo que. most of whom = la mayoría de los cuales.", q:`
To ___ it may concern,|whom|who,which,that|After a preposition (formal) → whom.|A quien corresponda = To whom it may concern.
___ I really need is a long holiday.|What|That,Which,The thing what|What = the thing that.|Lo que necesito = What I need.
I invited 20 people, most of ___ came.|whom|who,them,which|Commas + most of + people → whom.|la mayoría de los cuales = most of whom.
She gave me three books, all of ___ were great.|which|them,that,what|Commas + all of + things → which.|todos los cuales = all of which.
The man with ___ I spoke was very helpful.|whom|who,that,which|with + person (formal) → with whom.|El hombre con quien hablé = with whom.
He said he was sorry, ___ I didn't believe.|which|what,that,who|which = “lo cual” (the whole idea).|lo cual no le creí = , which I didn't believe.
The reason ___ I called is to say thank you.|why/that|which,where,because|the reason why = la razón por la que.|La razón por la que llamé = the reason why.
I have two brothers, both of ___ live abroad.|whom|who,them,which|both of + people (after commas) → whom.|ambos viven afuera = both of whom.
That's exactly ___ I was going to say.|what|which,that,how what|what = lo que.|Eso es justo lo que iba a decir = what.
There are many reasons, the most important of ___ is money.|which|whom,that,what|the most important of + things → which.|la más importante de las cuales = of which.
`}
];
REL_STAGES.forEach(st=>{
  st.items=st.q.trim().split("\n").filter(l=>l.trim()).map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"rel"+st.n+"-"+i, st:st.n, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:(p[2]||"").split(",").map(x=>x.trim()).filter(Boolean), why:p[3]||st.why, es:p[4]||st.es}; });
  delete st.q;
});
const REL_TEST=`
The woman ___ lives next door is a doctor.|who/that|A person → who / that.
I lost the umbrella ___ you lent me.|which/that|A thing → which / that.
That's the restaurant ___ we had our first date.|where/in which|A place → where.
I met a guy ___ brother plays for Colo-Colo.|whose|Possession → whose.
My sister, ___ lives in Madrid, is visiting next week.|who|Commas + person → who (never that).
It's the best movie ___ I've ever seen.|that/which|After a superlative → that.
The house I grew up ___ is near the beach.|in|grow up in → the house I grew up in.
I don't know ___ you mean.|what|what = lo que.
He forgot my birthday, ___ made me sad.|which|which = lo cual.
To ___ it may concern,|whom|After a preposition (formal) → whom.
`.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); return {id:"relt-"+i, st:0, q:p[0], a:p[1].split("/").map(x=>x.trim()), o:[], why:p[2], es:""}; });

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

return {PS_STAGES,PS_TEST,PP_STAGES,PP_TEST,ED_STAGES,ED_TEST,PRS_STAGES,PRS_TEST,ING_STAGES,ING_TEST,COU_STAGES,COU_TEST,IQ_STAGES,IQ_TEST,FUT_STAGES,FUT_TEST,PCC_STAGES,PCC_TEST,GET_STAGES,GET_TEST,SA_STAGES,SA_TEST,ART_STAGES,ART_TEST,COND_STAGES,COND_TEST,PSPP_STAGES,PSPP_TEST,WO_STAGES,WO_TEST,TH_STAGES,TH_TEST,INT_STAGES,INT_TEST,PREP_STAGES,PREP_TEST,CW_STAGES,CW_TEST,VEX_STAGES,VEX_TEST,VPH_STAGES,VPH_TEST,VTR_STAGES,VTR_TEST,VWK_STAGES,VWK_TEST,VPR_STAGES,VPR_TEST,VPT_STAGES,VPT_TEST,VMT_STAGES,VMT_TEST,VHL_STAGES,VHL_TEST,PRC_STAGES,PRC_TEST,MOD_STAGES,MOD_TEST,CMP_STAGES,CMP_TEST,QTY_STAGES,QTY_TEST,PF_STAGES,PF_TEST,PAS_STAGES,PAS_TEST,REL_STAGES,REL_TEST,REP_STAGES,REP_TEST};
});