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
