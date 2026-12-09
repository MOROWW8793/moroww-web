// Een verblijf in vier hoofdstukken (dec 2026): aankomen, overdag, 's avonds,
// slapen. Een foto, een zin als kop, en een of twee zinnen. Zo leest de gast
// hoe het is om er te zijn, in plaats van een lijst voorzieningen.
//
// Enkel wat in de beschrijving van het huis staat of op de foto te zien is.
// `foto` is de plaats in `fotos` van het huis (0 = eerste foto), of een pad. Andere foto's dan de drie momenten
// (lib/momenten.ts), zodat niets twee keer na elkaar staat.

import type { BilingualText } from '@/lib/woningen'

export type Moment = 'aankomen' | 'overdag' | 'avond' | 'slapen'

export const MOMENT_NAAM: Record<Moment, BilingualText> = {
  aankomen: { nl: 'aankomen', en: 'arriving' },
  overdag: { nl: 'overdag', en: 'by day' },
  avond: { nl: "'s avonds", en: 'in the evening' },
  slapen: { nl: 'slapen', en: 'sleeping' },
}

interface HoofdstukInvoer {
  moment: Moment
  foto: number | string
  kop: BilingualText
  tekst: BilingualText
}

export interface Hoofdstuk {
  moment: Moment
  foto: string
  kop: BilingualText
  tekst: BilingualText
}

const h = (moment: Moment, foto: number | string, kopNl: string, tekstNl: string, kopEn: string, tekstEn: string): HoofdstukInvoer => ({
  moment,
  foto,
  kop: { nl: kopNl, en: kopEn },
  tekst: { nl: tekstNl, en: tekstEn },
})

const ERVARING: Record<string, HoofdstukInvoer[]> = {
  // Eigen collectie: nummer = plaats in `fotos` van lib/woningen.ts.
  'nosso-knokke': [
    h('aankomen', 16, 'Binnen met je eigen code.', 'Geen sleuteloverdracht, geen wachten. Het strand ligt op twee minuten wandelen.',
      'In with your own code.', 'No key handover, no waiting. The beach is a two-minute walk away.'),
    h('overdag', 14, 'De patio is van jou.', 'Beschut en groen, aan de achterkant. Regent het, dan zijn er gezelschapsspellen en snelle wifi.',
      'The patio is yours.', 'Sheltered and green, at the back. If it rains, there are board games and fast wifi.'),
    h('avond', 20, 'Iedereen aan dezelfde tafel.', 'De keuken heeft alles: oven, vaatwasser, inductie en een koffiemachine.',
      'Everyone at the same table.', 'The kitchen has everything: oven, dishwasher, induction hob and a coffee machine.'),
    h('slapen', 28, 'Twee slaapkamers, twee badkamers.', 'Niemand schuift ’s ochtends aan. Handdoeken, shampoo en een haardroger liggen klaar.',
      'Two bedrooms, two bathrooms.', 'Nobody queues in the morning. Towels, shampoo and a hairdryer are ready.'),
  ],
  'anna-helena-ursel': [
    h('aankomen', 0, 'Het laatste stuk door het bos.', 'Over een onverhard bospad, rustig bij nat weer. Op het terrein is plaats voor twee wagens.',
      'The last stretch through the woods.', 'Along an unpaved forest track, slowly in wet weather. There is room for two cars on site.'),
    h('overdag', 20, 'Door de ramen kijk je de tuin in.', 'De tuin is volledig omheind. Aan de vijver hoor je vooral het bos.',
      'Through the windows you look into the garden.', 'The garden is fully enclosed. By the pond, mostly you hear the woods.'),
    h('avond', 16, 'Een leren hoeksalon voor de avond.', 'Met een eettafel ernaast en een keuken waar alles klaarstaat.',
      'A leather corner sofa for the evening.', 'With a dining table beside it and a kitchen where everything is ready.'),
  ],
  'moroww-oostende': [
    h('aankomen', 0, 'Licht, de hele dag.', 'Je parkeert ondergronds, op je eigen plaats. Boven vangt de leefruimte de hele dag licht.',
      'Light, all day long.', 'You park underground, in your own space. Upstairs the living room catches light all day.'),
    h('overdag', 3, 'Het balkon is waar de dag begint.', '’s Ochtends komt de zon op boven de golfbaan.',
      'The balcony is where the day begins.', 'In the morning the sun rises over the golf course.'),
    h('avond', 26, 'En waar ze eindigt, boven zee.', '’s Avonds gaat de zon onder in de Noordzee, recht voor je.',
      'And where it ends, over the sea.', 'In the evening the sun sets into the North Sea, right in front of you.'),
    h('slapen', 16, 'Elke slaapkamer een eigen badkamer.', 'Met een inloopdouche of een bad. Niemand hoeft op iemand te wachten.',
      'Every bedroom its own bathroom.', 'With a walk-in shower or a bathtub. Nobody has to wait for anyone.'),
  ],
  'cozy-relax-beernem': [
    h('aankomen', 5, 'Een huis voor de hele familie.', 'Vier slaapkamers, een mezzanine en een grote tuin.',
      'A house for the whole family.', 'Four bedrooms, a mezzanine and a large garden.'),
    h('overdag', 21, 'Zwemmen, het hele jaar.', 'Het zwembad ligt in een serre. Buiten wachten een trampoline, een speeltuin en de pétanquebaan.',
      'Swimming, all year round.', 'The pool is in a conservatory. Outside there is a trampoline, a playground and the pétanque court.'),
    h('avond', 8, 'De hottub en de vuurschaal.', 'Het overdekte terras is bij elk weer bruikbaar, met de barbecue ernaast.',
      'The hot tub and the fire bowl.', 'The covered terrace works in any weather, with the barbecue beside it.'),
    h('slapen', 26, 'Boxspringbedden en een mezzanine.', 'Twee badkamers, één met inloopdouche en één met ligbad, en een apart gastentoilet.',
      'Box-spring beds and a mezzanine.', 'Two bathrooms, one with a walk-in shower and one with a bathtub, and a separate guest toilet.'),
  ],
  sophora: [
    h('aankomen', 21, 'Een huis dat een familie zelf in handen houdt.', 'Drie zussen dragen Sophora, op de grond waar hun grootouders woonden.',
      'A house a family keeps in its own hands.', 'Three sisters run Sophora, on the land where their grandparents lived.'),
    h('overdag', 14, 'Een verwarmd zwembad en een sauna.', 'Het zwembad is verwarmd van mei tot september. Tuin, zwembad en sauna zijn toegankelijk voor wie minder mobiel is.',
      'A heated pool and a sauna.', 'The pool is heated from May to September. Garden, pool and sauna are accessible for guests with limited mobility.'),
    h('avond', 1, 'Cake en huiswijn.', 'Voor elke groep bakken de zussen een cake. In de koelkast staat wijn uit de wijngaard van de familie.',
      'Cake and house wine.', 'The sisters bake a cake for every group. In the fridge there is wine from the family vineyard.'),
    h('slapen', 24, 'Samen, en toch je eigen stilte.', 'Negen kamers voor twee, elk met een eigen badkamer.',
      'Together, and still your own quiet.', 'Nine rooms for two, each with its own bathroom.'),
  ],
  'zeedijk-nieuwpoort': [
    h('aankomen', 0, 'Het licht brandt al.', 'Je code werkt, de verwarming staat op 21 graden. Je zet je tassen neer en kijkt naar buiten.',
      'The lights are already on.', 'Your code works, the heating is at 21 degrees. You put your bags down and look outside.'),
    h('overdag', 3, 'Het strand, acht verdiepingen lager.', 'Vanuit de zetel zie je het tij opkomen. De balkondeur is binnen handbereik.',
      'The beach, eight floors below.', 'From the sofa you watch the tide come in. The balcony door is within reach.'),
    h('avond', 6, 'Aan tafel met zes.', 'Onder een groot strandschilderij, met het staketsel en de vuurtoren in het raam.',
      'At the table with six.', 'Under a large beach painting, with the pier and the lighthouse in the window.'),
    h('slapen', 8, 'Over de daken van Nieuwpoort-Bad.', 'Twee slaapkamers met een dubbel bed en een stapelbedkamer, aan het tweede balkon.',
      'Over the rooftops of Nieuwpoort-Bad.', 'Two bedrooms with a double bed and a bunk room, along the second balcony.'),
  ],
  'penthouse-v8b': [
    h('aankomen', 24, 'Binnen zonder sleutel.', 'De codes voor het gebouw en het appartement krijg je voor je verblijf.',
      'In without a key.', 'You receive the codes for the building and the apartment before your stay.'),
    h('overdag', 2, 'Het strand onder je.', 'Het terras loopt langs de voorgevel en om de hoek. Het zwembad van de residentie is open in de zomer.',
      'The beach below you.', 'The terrace runs along the front and around the corner. The residence pool is open in summer.'),
    h('avond', 3, 'Eten aan het raam.', 'De eettafel staat onder een groep hanglampen. De leefruimte is aan twee kanten glas.',
      'Dinner by the window.', 'The dining table sits under a cluster of pendant lamps. The living room is glass on two sides.'),
    h('slapen', 15, 'Een badkamer in marmer.', 'Met ligbad, regendouche en dubbele lavabo. Slaapkamer 1 heeft een eigen douche.',
      'A marble bathroom.', 'With bathtub, rain shower and double basin. Bedroom 1 has its own shower.'),
  ],
  'house-1783-11': [
    h('aankomen', 0, 'De fietsen beneden, de lift naar boven.', 'In de afgesloten berging staan drie private fietsplaatsen klaar.',
      'Bikes downstairs, the lift upstairs.', 'Three private bike spaces are ready in the locked storage room.'),
    h('overdag', 4, 'Zicht op een kleine kapel.', 'Vanop het voorterras kijk je over de straat naar een bakstenen kapel.',
      'A view of a small chapel.', 'From the front terrace you look across the street at a brick chapel.'),
    h('avond', 3, 'Een eettafel voor zes.', 'De leefruimte loopt over de volle breedte van de gevel, met lichte gordijnen en een diepe zetel.',
      'A dining table for six.', 'The living room runs the full width of the façade, with light curtains and a deep sofa.'),
    h('slapen', 7, 'Drie slaapkamers, twee badkamers.', 'Houten wanden en warme wandverlichting. Achteraan ligt een tweede terras, aan de rustige kant.',
      'Three bedrooms, two bathrooms.', 'Wooden walls and warm wall lighting. At the back there is a second terrace, on the quiet side.'),
  ],
  'the-lodge': [
    h('aankomen', 0, 'Een zwart huis op een duin.', 'Een architectenwoning in houtskelet, nieuw gebouwd. Je wandelt de straat uit en staat met je voeten in het zand.',
      'A black house on a dune.', 'A timber-frame architect’s house, newly built. Walk to the end of the street and your feet are in the sand.'),
    h('overdag', 11, 'Boven kijk je over de zee.', 'De woonkeuken en de eetkamer liggen een verdieping hoger, met ramen zo groot als de kamer. Je ziet de duinen, de villa’s en de zee.',
      'Upstairs, you look out over the sea.', 'The kitchen and dining room are one floor up, with windows as large as the room. You see the dunes, the villas and the sea.'),
    h('avond', 1, 'Het salon, met de gashaard aan.', 'Na het strand zit je beneden, met zicht op de duinentuin. Wie nog wil, gaat eerst naar de sauna.',
      'The living room, with the gas fire on.', 'After the beach you settle downstairs, looking onto the dune garden. Whoever feels like it heads to the sauna first.'),
    h('slapen', 15, 'Je slaapt in de duin.', 'Vier slaapkamers, elk met een eigen badkamer, in gedempt licht.',
      'You sleep in the dune.', 'Four bedrooms, each with its own bathroom, in soft light.'),
  ],
  'le-beaulieu': [
    h('aankomen', 0, 'Een huis voor tien, vlak bij het strand.', 'Het strand ligt op wandelafstand. Parkeren is gratis.',
      'A house for ten, close to the beach.', 'The beach is within walking distance. Parking is free.'),
    h('overdag', 27, 'Altijd een plek in de zon of in de schaduw.', 'De tuin is afgesloten en ligt op de zon, met verschillende terrassen. De barbecue staat klaar.',
      'Always a spot in the sun or the shade.', 'The garden is enclosed and catches the sun, with several terraces. The barbecue is ready.'),
    h('avond', 3, 'De kachel aan na het strand.', 'De woonruimte is warm ingericht, met een pelletkachel. In de keuken kook je voor de hele groep.',
      'The stove on after the beach.', 'The living space is warmly furnished, with a pellet stove. In the kitchen you cook for the whole group.'),
    h('slapen', 10, 'Vijf slaapkamers, zachte bedden.', 'Drie badkamers, een bad, en een kinderbed voor de kleinsten. Huisdieren zijn welkom.',
      'Five bedrooms, soft beds.', 'Three bathrooms, a bathtub, and a cot for the little ones. Pets are welcome.'),
  ],
  'chez-marraine': [
    h('aankomen', 1, 'Een herenhuis in het centrum van Wenduine.', 'Volledig gerenoveerd, vlak bij het strand en de zee.',
      'A townhouse in the centre of Wenduine.', 'Fully renovated, close to the beach and the sea.'),
    h('overdag', 4, 'De keuken gaat open naar de tuin.', 'Beneden een grote leefruimte en een volledig uitgeruste keuken, met de tuin en het terras erachter.',
      'The kitchen opens onto the garden.', 'Downstairs a large living room and a fully equipped kitchen, with the garden and terrace behind.'),
    h('avond', 14, 'Boven een tweede leefruimte.', 'Een extra leef- en speelruimte met tv, voor de kinderen of wie even apart wil zitten.',
      'A second living room upstairs.', 'An extra living and play room with a TV, for the children or anyone who wants a quiet corner.'),
    h('slapen', 10, 'Vijf slaapkamers voor tien.', 'Vier met een douche en een lavabo, één met een bad en een balkon.',
      'Five bedrooms for ten.', 'Four with a shower and a washbasin, one with a bath and a balcony.'),
  ],
  newstreet10: [
    h('aankomen', 2, 'Midden in Knokke-Heist.', 'Net gerenoveerd, met de zee en de Lippenslaan vlakbij. Inchecken kan op elk uur.',
      'In the middle of Knokke-Heist.', 'Newly renovated, with the sea and the Lippenslaan close by. Check-in at any hour.'),
    h('overdag', 1, 'Een eigen keuken voor vier.', 'Met oven en microgolf, en een eetruimte om samen te ontbijten.',
      'A kitchen of your own for four.', 'With an oven and microwave, and a dining area to have breakfast together.'),
    h('avond', 20, 'Thuiskomen na een dag aan zee.', 'Airco, snelle wifi en een smart-tv voor de avond.',
      'Coming home after a day by the sea.', 'Air conditioning, fast wifi and a smart TV for the evening.'),
    h('slapen', 12, 'Twee slaapkamers, alles voorzien.', 'Bedlinnen en handdoeken liggen klaar. Voor de kleinsten staat een kinderbed.',
      'Two bedrooms, everything provided.', 'Bed linen and towels are ready. There is a cot for the little ones.'),
  ],
  'the-millhouse': [
    h('aankomen', 1, 'Een molen in het hart van Belsele.', 'Je checkt zelf in met een code. Wie liever een rondleiding krijgt, wordt persoonlijk ontvangen.',
      'A mill in the heart of Belsele.', 'You check in yourself with a code. If you prefer a tour, you are welcomed in person.'),
    h('overdag', 8, 'Wonen in een ronde romp.', 'De indeling volgt de vorm van de molen. Er staan fietsen klaar voor de fietswegen rond het dorp.',
      'Living in a round tower.', 'The layout follows the shape of the mill. Bicycles are ready for the cycle paths around the village.'),
    h('avond', 11, 'Een avond voor twee.', 'De keuken heeft een kookeiland, oven en vaatwasser. Daarna airco, een smart-tv en snelle wifi.',
      'An evening for two.', 'The kitchen has an island, oven and dishwasher. Then air conditioning, a smart TV and fast wifi.'),
    h('slapen', 28, 'Een regendouche bij de slaapkamer.', 'De slaapkamer heeft een eigen badkamer. Wasmachine en droogkast zijn er ook.',
      'A rain shower by the bedroom.', 'The bedroom has its own bathroom. There is a washing machine and tumble dryer too.'),
  ],
  'ter-winterbeke': [
    h('aankomen', 25, 'Een hoeve op het platteland bij Poperinge.', 'Je parkeert gratis op het erf. Beddengoed ligt klaar, handdoeken breng je zelf mee.',
      'A farmhouse in the countryside near Poperinge.', 'You park for free in the farmyard. Bed linen is ready; bring your own towels.'),
    h('overdag', 23, 'Buiten koken.', 'In de buitenkeuken of op de barbecue, met de dieren op het erf.',
      'Cooking outdoors.', 'In the outdoor kitchen or on the barbecue, with the animals in the farmyard.'),
    h('avond', 27, 'Een plaat op en de haard aan.', 'In de woonkamer liggen boeken en gezelschapsspellen. Ook aan kinderen is gedacht, met kinderboeken en een kinderstoel.',
      'A record on and the fire lit.', 'The living room has books and board games. Children are thought of too, with children’s books and a high chair.'),
    h('slapen', 16, 'Twee slaapkamers, twee badkamers.', 'Met douche en bad, voor zes gasten.',
      'Two bedrooms, two bathrooms.', 'With shower and bathtub, for six guests.'),
  ],
  'het-klaverhof': [
    h('aankomen', 0, 'Een plek om samen te komen.', 'In de natuur bij Poperinge. Voor een familieweekend, een teambuilding of een feest.',
      'A place to come together.', 'In the countryside near Poperinge. For a family weekend, a team day or a celebration.'),
    h('overdag', 2, 'Koken voor achttien.', 'De keuken is gemaakt voor een grote groep, met oven, vaatwasser en ijsmachine. Er is een aparte eetkamer.',
      'Cooking for eighteen.', 'The kitchen is made for a large group, with oven, dishwasher and ice maker. There is a separate dining room.'),
    h('avond', 29, 'Rond de vuurschaal.', 'De tuin is omheind, met tuinmeubilair, een barbecue en een vuurschaal.',
      'Around the fire bowl.', 'The garden is fenced, with garden furniture, a barbecue and a fire bowl.'),
    h('slapen', 22, 'Zeven kamers, elk met een badkamer.', 'Kamers voor twee, voor drie en een familiekamer voor vier. Bed- en badlinnen zijn inbegrepen.',
      'Seven rooms, each with a bathroom.', 'Rooms for two, for three and a family room for four. Bed and bath linen are included.'),
  ],
  hulstehof: [
    h('aankomen', 0, 'Een boerderij in de Westhoek.', 'Gerenoveerd, voor gezelschappen tot achttien gasten. Parkeren is gratis en privé.',
      'A farmhouse in the Westhoek.', 'Renovated, for parties of up to eighteen guests. Parking is free and private.'),
    h('overdag', 9, 'Vanop het terras kijk je op het water.', 'Het privézwembad ligt in een omheinde tuin. Er staat een barbecue om buiten te eten.',
      'From the terrace you look onto the water.', 'The private pool lies in a fenced garden. There is a barbecue for eating outdoors.'),
    h('avond', 2, 'Iedereen samen.', 'Een leefruimte met smart-tv, een eethoek, en een speelruimte met pooltafel en gezelschapsspellen.',
      'Everyone together.', 'A living room with smart TV, a dining area, and a games room with pool table and board games.'),
    h('slapen', 5, 'Acht slaapkamers, acht badkamers.', 'Iedereen heeft zijn eigen plek. Beddengoed en handdoeken zijn voorzien.',
      'Eight bedrooms, eight bathrooms.', 'Everyone has a place of their own. Bed linen and towels are provided.'),
  ],
  'de-curiositeit': [
    h('aankomen', 12, 'Een pand met geschiedenis.', 'In het hart van Geraardsbergen, begin 2025 gerenoveerd. Je wordt persoonlijk ontvangen.',
      'A building with a history.', 'In the heart of Geraardsbergen, renovated in early 2025. You are welcomed in person.'),
    h('overdag', 14, 'De leefruimte baadt in het licht.', 'De oude charme is gebleven, het comfort is van nu.',
      'The living room is full of light.', 'The old charm has stayed; the comfort is of today.'),
    h('avond', 8, 'Aan tafel met zes.', 'De keuken is volledig uitgerust, met oven en vaatwasser, voor wie graag kookt.',
      'At the table with six.', 'The kitchen is fully equipped, with oven and dishwasher, for those who like to cook.'),
    h('slapen', 1, 'Twee ruime slaapkamers.', 'Een badkamer in marmerlook, met bad en regendouche. Overal airco.',
      'Two spacious bedrooms.', 'A marble-look bathroom with bathtub and rain shower. Air conditioning throughout.'),
  ],
  'au-porte-bonheur': [
    h('aankomen', 0, 'Een huis dat uitkijkt over de Vlaamse Ardennen.', 'Een bed and breakfast in Zwalm, voor koppels die er even samen tussenuit willen.',
      'A house overlooking the Flemish Ardennes.', 'A bed and breakfast in Zwalm, for couples who want to get away together.'),
    h('overdag', 20, 'Daarna is er tijd.', 'Voor het zwembad, de sauna en de jacuzzi. Of voor de tuin, met tuinmeubilair en een vuurschaal.',
      'Then there is time.', 'For the pool, the sauna and the jacuzzi. Or for the garden, with garden furniture and a fire bowl.'),
    h('slapen', 14, 'Vier kamers, elk met een eigen karakter.', 'En ’s ochtends staat het ontbijt klaar, met zicht op de heuvels.',
      'Four rooms, each with its own character.', 'And in the morning breakfast is ready, with a view of the hills.'),
  ],
  bridgerton: [
    h('aankomen', 6, 'Een rustige zijstraat in Brugge.', 'Het historische centrum ligt op een kwartier wandelen. Je checkt zelf in.',
      'A quiet side street in Bruges.', 'The historic centre is a fifteen-minute walk away. You check in yourself.'),
    h('overdag', 26, 'Beneden is er plaats voor iedereen.', 'Een gedeelde leefruimte met zithoek en eettafel. Opwarmen kan, koken niet.',
      'Downstairs there is room for everyone.', 'A shared living space with seating and a dining table. You can heat food, but not cook.'),
    h('slapen', 13, 'Vijf suites, elk anders ingericht.', 'Ruim en licht, met katoenen lakens, een bureautje en een eigen badkamer met inloopdouche. Op de kamer staan een Nespresso-machine en een waterkoker.',
      'Five suites, each furnished differently.', 'Spacious and light, with cotton sheets, a small desk and a private bathroom with walk-in shower. Each room has a Nespresso machine and a kettle.'),
  ],
  'bastide-garriga': [
    h('aankomen', 1, 'Een domein tussen de olijfbomen.', 'Je wordt wakker met vrij zicht op de Pont du Gard.',
      'An estate among the olive trees.', 'You wake up with an open view of the Pont du Gard.'),
    h('overdag', 3, 'Buiten leef je de hele dag.', 'Een verwarmd zwembad, terrassen, een moestuin en een buitenkeuken. Daarna de jacuzzi, de hammam of een partij petanque.',
      'You live outdoors all day.', 'A heated pool, terraces, a kitchen garden and an outdoor kitchen. Then the jacuzzi, the hammam or a game of pétanque.'),
    h('avond', 28, 'De Pont du Gard licht op.', '’s Avonds is de tuin verlicht. Na het laatste glas kijk je omhoog, naar de sterren.',
      'The Pont du Gard lights up.', 'In the evening the garden is lit. After the last glass you look up at the stars.'),
    h('slapen', 22, 'Zeven slaapkamers, zeven badkamers.', 'Voor vijftien gasten, overal airco. Muziek via Sonos en B&O, en er staat een piano.',
      'Seven bedrooms, seven bathrooms.', 'For fifteen guests, air conditioning throughout. Music through Sonos and B&O, and there is a piano.'),
  ],
  'colina-del-mar': [
    h('aankomen', 0, 'Een eigen toegang tot het strand.', 'Een strandvilla aan de Costa del Sol. Bij aankomst word je aan de poort ontvangen.',
      'Your own access to the beach.', 'A beach villa on the Costa del Sol. On arrival you are met at the gate.'),
    h('overdag', 15, 'Zon of schaduw, de hele dag.', 'Drie terrassen, elk anders gericht, en een dakterras van 70 m² met 180 graden zeezicht. Het zwembad is omheind.',
      'Sun or shade, all day.', 'Three terraces, each facing a different way, and a 70 m² roof terrace with a 180-degree sea view. The pool is fenced.'),
    h('avond', 24, 'Teppanyaki op het terras.', 'De keuken heeft twee ovens en een gekoelde wijnkast.',
      'Teppanyaki on the terrace.', 'The kitchen has two ovens and a chilled wine cabinet.'),
    h('slapen', 29, 'Vanuit je bed hoor je de golven.', 'Drie slaapkamers, alle met zicht op zee en airco.',
      'From your bed you hear the waves.', 'Three bedrooms, all with a sea view and air conditioning.'),
  ],
  'penthouse-mi-manera': [
    h('aankomen', 26, 'Een penthouse met de zee in zicht.', 'Nieuwbouw bij Estepona. Je wordt persoonlijk ontvangen en parkeert in de garage, met laadpaal.',
      'A penthouse with the sea in sight.', 'New build near Estepona. You are welcomed in person and park in the garage, with an EV charger.'),
    h('overdag', 15, 'Een terras van 27 meter lang.', 'In de residentie vind je een gemeenschappelijk zwembad en een fitnessruimte.',
      'A terrace 27 metres long.', 'The residence has a communal pool and a gym.'),
    h('avond', 2, 'Eten op het terras.', 'Een lange tafel buiten, voor acht, met een breed zicht op zee.',
      'Dinner on the terrace.', 'A long table outside, for eight, with a wide view of the sea.'),
    h('slapen', 8, 'Vier slaapkamers, alles op één verdieping.', 'Twee badkamers en airco. Voor de kleinsten staan een kinderbed en een kinderstoel klaar.',
      'Four bedrooms, all on one floor.', 'Two bathrooms and air conditioning. A cot and a high chair are ready for the little ones.'),
  ],
}

export function ervaringVan(id: string, fotos: string[]): Hoofdstuk[] {
  return (ERVARING[id] ?? [])
    .map((x) => ({ ...x, foto: typeof x.foto === 'number' ? fotos[x.foto] : x.foto }))
    .filter((x): x is Hoofdstuk => typeof x.foto === 'string' && fotos.includes(x.foto))
}
