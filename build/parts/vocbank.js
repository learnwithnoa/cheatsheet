/* ---------- Vocabulary sets (drafted for Noa to review) ----------
   word | simple meaning | example with the word in [brackets] */
const VOC_SETS=[
 {id:"expr", ico:"💬", t:"Everyday expressions", sub:"feel like, no big deal, catch up…", w:`
feel like|to want to do something|I don't [feel like] cooking tonight.
make sense|to be easy to understand|Does this explanation [make sense]?
take your time|don't hurry|No rush, [take your time].
no big deal|not important or serious|Don't worry, it's [no big deal].
it depends|the answer changes in different situations|Do I like coffee? [It depends] on the day.
I'm in|I want to join|Pizza tonight? [I'm in]!
sounds good|I agree with that plan|Meet at 7? [Sounds good/~Sounds great].
hang out|to spend free time with someone|Do you want to [hang out/~meet up] this weekend?
catch up|to talk with someone after a long time|Let's get coffee and [catch up].
on my way|going there right now|I'm [on my way], see you in 10 minutes.
by the way|used to add a new topic|[By the way], did you see the game?
make up your mind|to decide|You need to [make up your mind] soon.
`},
 {id:"phrasal", ico:"🏃", t:"Everyday phrasal verbs", sub:"wake up, find out, give up…", w:`
wake up|to stop sleeping|I need to [wake up/~get up] early tomorrow.
get up|to get out of bed|On Sundays, I like to [get up/~wake up] late.
turn on|to start a machine or a light|Can you [turn on/switch on] the light, please?
turn off|to stop a machine or a light|Don't forget to [turn off/switch off] the TV.
look for|to try to find something|I have to [look for] my keys again.
find out|to discover information|I want to [find out/~discover] what happened.
give up|to stop trying|Don't [give up/~quit]! You're almost there.
pick up|to go and get someone or something|Can you [pick up/~get] the kids from school?
put on|to start wearing clothes|It's cold, so [put on/~wear] a jacket.
take off|to remove clothes or shoes|Please [take off/remove] your shoes at the door.
run out of|to have no more of something|We always [run out of] coffee on Mondays.
figure out|to understand or solve something|I can't [figure out/~solve] this math problem.
`},
 {id:"travel", ico:"✈️", t:"Travel", sub:"luggage, layover, check in…", w:`
book|to reserve a room, a ticket or a table|I want to [book/reserve] a hotel near the beach.
luggage|the bags you take on a trip|My [luggage/baggage] was too heavy.
boarding pass|the ticket you show to get on a plane|Please have your [boarding pass] ready.
check in|to arrive and register at a hotel or an airport|We can [check in] at the hotel after 3 p.m.
delayed|later than planned|Our flight was [delayed] by two hours.
sightseeing|visiting famous places as a tourist|We spent the whole day [sightseeing].
souvenir|something you buy to remember a place|I bought a [souvenir] for my mom.
round trip|a trip to a place and back again|A [round trip] ticket is usually cheaper.
layover|a short stop between two flights|We had a three-hour [layover] in Lima.
get lost|to not know where you are|It's easy to [get lost] in a big city.
local|from the place you are visiting|We ate at a [local] restaurant.
itinerary|a plan of the places you will visit|Our [itinerary] includes three cities.
`},
 {id:"work", ico:"💼", t:"English at work", sub:"deadline, feedback, follow up…", w:`
deadline|the last day or time to finish something|The [deadline] for the report is Friday.
meeting|when people get together to talk about work|I have a [meeting] with my boss at 10.
schedule|a plan of when things will happen|Let me check my [schedule] for next week.
feedback|comments about how well you did something|My manager gave me great [feedback].
colleague|a person you work with|My [colleague/coworker/co-worker] helped me with the project.
task|a piece of work you need to do|My first [task] today is answering emails.
follow up|to contact someone again about something|I'll [follow up] with the client tomorrow.
reach out|to contact someone to ask or offer something|Feel free to [reach out] if you have questions.
set up|to organize or prepare something|Can we [set up/~arrange/~organize] a call for Thursday?
on track|going as planned|Don't worry, the project is [on track].
skill|something you are good at because you practiced it|Communication is an important [skill].
update|new information about something|Can you give me an [update] on the project?
`},
 {id:"pairs", ico:"🔀", t:"Confusing word pairs", sub:"fun vs funny, say vs tell, borrow vs lend…", np:true, w:`
fun|enjoyable, a good time|We had a lot of [fun] at the beach.|funny,funnily,fan
funny|it makes you laugh|Why are you laughing? What's so [funny]?|fun,funnily,fan
say|to speak words (you say something)|What did she [say] about the trip?|tell,talk,speak
tell|to give information to a person (you tell someone something)|Can you [tell] me the time?|say,talk,speak
finish|to complete something you are doing|I need to [finish] my homework before dinner.|end,ended,ending
end|the last part of something|I cried at the [end] of the movie.|finish,final,finishing
grow|to get bigger, like a child or a plant|My daughter is [growing] so fast!|increasing,raising,rising
increase|to go up in number or amount|Prices [increased/~went up/~rose/~grew] by 10% last year.|raised,growed,increasing
bet|to risk money on what will happen (also: I bet = I'm sure)|I [bet] you can't eat ten tacos!|gamble,bets,betting
gamble|to play games of chance for money, like in a casino|He lost all his money because he loved to [gamble/~bet].|gambling,gambles,gambled
borrow|to take something and give it back later|Can I [borrow] your pen?|lend,lent,borrowing
lend|to give something to someone for a short time|Can you [lend] me 5,000 pesos?|borrow,borrowed,lending
remember|to keep something in your mind|I can't [remember] his name.|remind,reminded,remembering
remind|to make someone remember something|Please [remind] me to call my mom.|remember,remembered,reminding
lose|to not have something anymore, or to not win|Don't [lose] your keys again!|miss,loose,lost
miss|to be too late for something, or to feel sad someone isn't there|Hurry up or we'll [miss] the bus!|lose,loose,lost
make|to create or build something|Did you [make] a mistake?|do,done,making
do|to complete a task or an activity|I have to [do] my homework.|make,made,doing
hear|sounds come to your ears (no effort)|Can you [hear] me? The connection is bad.|listen,listening,listened
listen|to pay attention to sounds|I love to [listen] to podcasts.|hear,heard,listening
`},
 {id:"pets", ico:"🐶", t:"Pets and animals", sub:"fur, paw, leash, vet, groomer…", w:`
pet|an animal you keep at home|We can't have a [pet/~dog/~cat] in our apartment. It's not allowed.|pets,petting,fur
puppy|a baby dog|Our dog had six [puppies/~pups/~babies] last week!|kittens,puppy,puppys
kitten|a baby cat|My cat had four [kittens/~babies] this morning.|puppies,kitten,kittys
fur|the soft hair on an animal's body (for people, we say hair)|Look at that dog, he looks great with his fluffy [fur].|furry,feathers,scales
paw|an animal's foot, like a dog's or a cat's|"Good boy! Give me your [paw]," I said to my dog.|tail,fur,bark
tail|the long part at the back of an animal's body|My dog wags his [tail] when he's happy.|paw,fur,leash
bark|to make the loud sound a dog makes|Our neighbor's dog [barks] all night.|meows,purrs,barking
purr|to make the soft sound a happy cat makes|My cat [purrs] when I pet her.|barks,purr,purring
feed|to give food to an animal|Can you [feed] the cat while I'm on vacation?|food,fed,feeding
leash|a long strap you use to walk a dog|In the park, dogs must be on a [leash/lead].|collar,paw,bowl
collar|a band that an animal wears around its neck|My dog wears a red [collar] around his neck.|muzzle,bowl,tail
muzzle|a cover over a dog's mouth so it can't bite|He bites, so he has to wear a [muzzle] over his mouth.|collar,leash,fur
vet|an animal doctor|My dog is sick, so I'm taking him to the [vet/~veterinarian/~vet's].|veterinary,groom,collar
groomer|a person who washes a pet and cuts its fur|Every month, I take my dog to the [groomer/~groomer's/~dog groomer] for a bath and a haircut.|grooming,groom,leash
adopt|to take an animal from a shelter and give it a home|We [adopted/~got/~rescued] our cat from an animal shelter.|adapted,adopt,adoption
shelter|a place that takes care of animals with no home|There are many dogs at the [shelter] waiting for a family.|shelf,cage,collar
neuter|to do an operation so a male animal can't make babies|The vet [neutered/~castrated/~fixed] our male cat last week.|spayed,neutral,neutering
spay|to do an operation so a female animal can't have babies|We had our female dog [spayed/~fixed/~neutered] so she can't have puppies.|sprayed,spay,spaying
`},
 {id:"meet", ico:"📋", t:"Meetings and workshops", sub:"Sorry to interrupt, move on, wrap up…", w:`
agenda|the list of topics for a meeting|The first item on the [agenda] is the budget.|agent,agency,agended
Sorry to interrupt|a polite way to start talking while someone else is speaking|[Sorry to interrupt/Sorry for interrupting/~Excuse me], but can I add something?|Sorry to interrupting,Sorry for interrupt,Sorry to interrupted
jump in|to start speaking in a conversation|Can I just [jump in] here for a second?|jumping in,jump into,jumped in
go ahead|you can speak or continue|Sure, [go ahead/~go on], Maria. We're listening.|goes ahead,go head,went ahead
get back to|to return to a topic|OK, let's [get back to/~go back to/~return to] the main point.|get back,get back for,get backing to
off topic|not about the subject you are talking about|I think we're going [off topic]. Let's talk about the budget.|out of topic,off topical,of topic
move on|to go to the next topic|Great, let's [move on/~go on] to the next item.|move in,move off,moving on
keep it short|to speak for only a little time|We only have five minutes, so please [keep it short/~keep it brief].|keep it shortly,keep short it,keeping it short
running out of time|having almost no time left|We're [running out of time/~running short of time/~running short on time/~short on time], so let's be quick.|running out time,running of time,run out of time
hand over to|to give the turn to the next speaker|Now I'll [hand over to/~hand it over to/~pass it over to/~pass over to] Pablo for the next part.|hand over for,hand to over,handing over to
sum up|to say the main points again in a few words|To [sum up/~summarize/~summarise/~recap], we need more time and more money.|sums up,some up,summing up
Q&A|a time when people ask questions and the speaker answers|We'll have a short [Q&A] after the presentation.|QA,Q&Q,A&Q
take questions|to let people ask you questions and answer them|I'll [take questions/~answer questions/~take your questions] at the end of the talk.|take question,taking questions,make questions
on mute|with your microphone turned off|Sorry, I was [on mute/~muted]! Can you hear me now?|in mute,on muted,at mute
share your screen|to show what is on your computer to the others in an online meeting|Can you [share your screen] so we can see the slides?|share you screen,sharing your screen,shared your screen
you're breaking up|your voice keeps cutting out (bad connection)|Sorry, [you're breaking up/you are breaking up]. Can you say that again?|you're break up,you breaking up,you're breaked up
hybrid|some people are in the room and some are online|It's a [hybrid] meeting: half of us are in the office and half are at home.|hybride,hibrid,hybridly
breakout room|a small group inside a bigger online meeting|Now we'll split into [breakout rooms] for ten minutes.|breakouts room,breaking rooms,broke out rooms
action items|the tasks people must do after a meeting|Before we finish, let's go over the [action items/~next steps].|actions items,acting items,action itemes
wrap up|to finish a meeting or a talk|Let's [wrap up/~finish/~stop/~end] here. Thanks, everyone!|wrap off,wrap down,wrapping up
`},
 {id:"health", ico:"🩺", t:"Health and medical words", sub:"appointment, sore throat, prescription, ultrasound…", w:`
make an appointment|to book a time to see a doctor or dentist|I need to [make an appointment] with the dentist.|make an hour,do an appointment,take an hour
see a doctor|to go to the doctor|You should [see a doctor/~go to the doctor] about that cough.|visit a doctor,watch a doctor,look a doctor
check-up|a general medical exam|I go for a [check-up/checkup] once a year.|check-in,revision,checking
sick leave|time off work because you are sick|I'm on [sick leave] this week.|sick license,sick permission,sickness leave
headache|a pain in your head|I have a terrible [headache].|head pain,headhurt,head ache's
sore throat|a pain in your throat|I can't talk much, I have a [sore throat].|pain throat,sick throat,hurt throat
fever|a high body temperature|My son has a [fever/~temperature].|fiebre,hot,heat
dizzy|feeling that everything is spinning|I feel [dizzy] when I stand up.|mared,dizzied,seasick
take (medicine)|to swallow or use medicine|I'm [taking] cough syrup three times a day.|drinking,eating,doing
prescription|a doctor's paper that lets you buy a medicine|You need a [prescription] to buy this.|recipe,receipt,recept
over the counter|without a prescription|You can buy it [over the counter].|over the table,on the counter,over the desk
side effects|bad things a medicine can cause|This medicine can have [side effects].|side affects,side results,effects side
ultrasound|a medical exam with sound waves (ecografía)|I had an [ultrasound] yesterday.|ecography,ecografy,ultrasonic
blood test|an exam of your blood|I have a [blood test] on Monday.|blood exam's,sangre test,bloody test
stitches|thread to close a cut (puntos)|The cut needed five [stitches].|points,dots,sticks
under the weather|a little sick|I'm feeling a bit [under the weather].|under the rain,below the weather,under weather
`}
];
VOC_SETS.forEach(set=>{
  set.items=set.w.trim().split("\n").map((l,i)=>{ const p=l.split("|").map(x=>x.trim()); const alt=((p[2].match(/\[[^\]\/]+\/([^\]]*)\]/)||[])[1]||"").split("/").filter(Boolean); return {w:p[0], def:p[1], ex:p[2].replace(/\[([^\]\/]+)\/[^\]]*\]/,"[$1]"), alt, i, wr:p[3]?p[3].split(",").map(x=>x.trim()):null}; });   /* [turn on/switch on]: other right answers; ~ = right but not this word */ delete set.w;
  const n=set.items.length;
  set.qs=[];
  set.items.forEach((it,i)=>{
    const others=[1,2,3].map(k=>set.items[(i+k*3)%n]);
    set.qs.push({id:"v-"+set.id+"-"+i+"-m", st:0, mco:true, q:"“"+it.w+"” means ___.", a:[it.def], o:others.map(x=>x.def), why:"“"+it.w+"” = "+it.def+". Example: "+it.ex.replace(/[\[\]]/g,""), es:"", voc:set.id});
    const m=it.ex.match(/\[([^\]]+)\]/), ans=m?m[1]:it.w;
    set.qs.push({id:"v-"+set.id+"-"+i+"-c", st:0, q:it.ex.replace(/\[[^\]]+\]/,"___")+(set.np?"":" (= "+it.def+")"), a:[ans].concat(it.alt), o:it.wr||others.map(x=>{ const mm=x.ex.match(/\[([^\]]+)\]/); return /^[A-Z]/.test(ans)? x.w.charAt(0).toUpperCase()+x.w.slice(1) : x.w; }), why:"“"+it.w+"” = "+it.def+".", es:"", voc:set.id});
  });
});
