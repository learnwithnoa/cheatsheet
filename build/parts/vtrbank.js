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
