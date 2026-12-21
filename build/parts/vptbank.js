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
