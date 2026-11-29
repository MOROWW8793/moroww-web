import type { BilingualText } from '@/lib/woningen'

// Inhoud voor de eigen pagina van elk labelhuis (/collectie/<id>).
// Feiten en beeld komen van de boekingssite van de eigenaar; de tekst is
// herschreven in de toon van moroww. Eigen beeld of een keuring: pas het
// hier aan, per huis.

export interface LabelInhoud {
  slogan: BilingualText
  introductie: BilingualText
  volledigeBeschrijving: BilingualText
  hoogtepunten: BilingualText[]
  /** Uur zoals het op de pagina staat, bv. '15:00'. Leeg = niet tonen. */
  inCheckin: string
  uitCheckin: string
  /** Paden op de beeldserver van de boekingssite; het eerste is de herofoto. */
  fotos: string[]
}

export const labelInhoud: Record<string, LabelInhoud> = {
  "the-lodge": {
    slogan: { nl: "een zwarte architectenwoning in de duinen van oostduinkerke.", en: "a black architect-designed house in the dunes of oostduinkerke." },
    introductie: { nl: "The Lodge staat op een duin in Oostduinkerke. Je wandelt de straat uit en staat op het strand.", en: "The Lodge sits on a dune in Oostduinkerke. Walk to the end of the street and you are on the beach." },
    volledigeBeschrijving: {
      nl: "Vier slaapkamers, elk met een eigen badkamer.\n\nBeneden zit je in het salon met gashaard, met grote ramen op de duinentuin. Achter schuifdeuren zit een bar in zwarte zelliges en donker hout.\n\nEen verdieping hoger liggen de woonkeuken en de eetkamer, met zicht op de duinen en de zee, en een terras ernaast.",
      en: "Four bedrooms, each with its own bathroom.\n\nDownstairs is the living room with a gas fire and large windows onto the dune garden. Behind sliding doors there is a bar in black zellige tiles and dark wood.\n\nOne floor up are the kitchen and dining room, looking out over the dunes and the sea, with a terrace alongside.",
    },
    hoogtepunten: [
      { nl: "Vier slaapkamers, elk met badkamer", en: "Four bedrooms, each with a bathroom" },
      { nl: "Salon met gashaard", en: "Living room with gas fire" },
      { nl: "Sauna", en: "Sauna" },
      { nl: "Terras met zicht op duinen en zee", en: "Terrace overlooking dunes and sea" },
      { nl: "Duinentuin met barbecue", en: "Dune garden with barbecue" },
      { nl: "Laadpaal", en: "EV charger" },
    ],
    inCheckin: "15:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-361593-aoY9ZaCdLrOXmdx1XUxha-6fJ-TfD--GnUMIEj2zEgow-67b1ab1a02ed7",
      "141736-361593-Q0vZ8pQquSfSBbjXO-GE2DWY9HAcBfZWWvjimUDxn2o-67b19bd26388e",
      "141736-361593-mZ0N--P-Kfvqt8Qt--bt8iRwJot5ILEU86t37zkCi2sMg-67b19bd0462e1",
      "141736-361593-ljRXTjHRSvNDSzC8tJDMEyYry7U1GTMjWVL-J06QH9E-67b1ab1836ab3",
      "141736-361593-Kim2qf--viXAvTyL0fDlJ5eiuq39P7n9-J89L1ojb8mc-67b19bce56eca",
    ],
  },
  "le-beaulieu": {
    slogan: { nl: "een huis voor tien op 500 meter van het strand.", en: "a house for ten, 500 metres from the beach." },
    introductie: { nl: "Le Beaulieu ligt in Oostduinkerke, op 500 meter van het strand en vlak bij natuurgebied Ter Yde.", en: "Le Beaulieu is in Oostduinkerke, 500 metres from the beach and right by the Ter Yde nature reserve." },
    volledigeBeschrijving: {
      nl: "De grote woon- en zitruimte heeft een pelletkachel. In de keuken staat alles om voor tien te koken.\n\nDe tuin is afgesloten en ligt op de zon, met verschillende terrassen, een barbecue en een petanquebaan.\n\nDe tram stopt op 250 meter. Parkeren is gratis.",
      en: "The large living room has a pellet stove. The kitchen has everything to cook for ten.\n\nThe garden is enclosed and faces the sun, with several terraces, a barbecue and a pétanque court.\n\nThe tram stops 250 metres away. Parking is free.",
    },
    hoogtepunten: [
      { nl: "Vijf slaapkamers, drie badkamers", en: "Five bedrooms, three bathrooms" },
      { nl: "Afgesloten tuin op de zon", en: "Enclosed, sunny garden" },
      { nl: "Petanquebaan en barbecue", en: "Pétanque court and barbecue" },
      { nl: "Pelletkachel", en: "Pellet stove" },
      { nl: "Gratis parkeren", en: "Free parking" },
      { nl: "Huisdieren welkom", en: "Pets welcome" },
    ],
    inCheckin: "15:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-361594-IzAEmKDkeMb2F--4ypkrT8CTqMR5h6hxjywEXHWOvLmI-67b1ab0735979",
      "141736-361594-grzttcwBcsZnuPWERhvTsbkEmat4f--c6epxvba0zaW4-67b19ba54a32d",
      "141736-361594-m3f6DnrltHnvkHGvaU8C1eJW--Qz-W8XmBvTXFvHnpkI-67b1ab05cd017",
      "141736-361594-W2hUvIZ9OcK6--CNeUf50ola8A6phzzemXupgGEXnoHE-67b1ab0464bbf",
      "141736-361594-UegXTyrwXJBM8ffrElEvMzzNRFQgd3MZ4p4Wb3smf4M-67b1ab030939b",
    ],
  },
  "newstreet10": {
    slogan: { nl: "midden in knokke, tussen de zee en de lippenslaan.", en: "in the middle of knokke, between the sea and the lippenslaan." },
    introductie: { nl: "Newstreet10 is een pas gerenoveerde woning in het hart van Knokke-Heist, vlak bij de zee en de Lippenslaan.", en: "Newstreet10 is a newly renovated home in the heart of Knokke-Heist, close to the sea and the Lippenslaan." },
    volledigeBeschrijving: {
      nl: "Twee slaapkamers en een eigen keuken, voor vier gasten.\n\nAirco en snelle wifi in het hele huis.",
      en: "Two bedrooms and a kitchen of your own, for four guests.\n\nAir conditioning and fast wifi throughout.",
    },
    hoogtepunten: [
      { nl: "Twee slaapkamers", en: "Two bedrooms" },
      { nl: "Eigen keuken", en: "Own kitchen" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Snelle wifi", en: "Fast wifi" },
      { nl: "Kinderbed aanwezig", en: "Cot available" },
    ],
    inCheckin: "15:00",
    uitCheckin: "10:00",
    fotos: [
      "141736-429120-SUYnIsRpT-h--0WFjRgv5AR8AeLpbjPM5hgw5o1Mk--Oc-68b71f271d792",
      "141736-429120-zfXAU4bsjTWUQC1--5PT6eqI8UsJ8hgrsh6Cz5l8vsGA-68b71f259b62d",
      "141736-429120-dJbFpq2hjmye2yvsXnYFsKccMuDZFf-tFBfadIl1ivo-68b71f1507e5b",
      "141736-429120-aFjGuvwRws0A2F8v5cvLy6tCZ7uPNN--AWfOyAlwQcHc-68b71f0531f2f",
      "141736-429120-yZros9-LbkgelnRcPKss6MuuZBHyDr2VybnCnWOZSbo-68b71f069e3ac",
    ],
  },
  "the-millhouse": {
    slogan: { nl: "slapen in een molen, tussen gent en antwerpen.", en: "sleeping in a mill, between ghent and antwerp." },
    introductie: { nl: "The Millhouse is een historische molen in Belsele, verbouwd tot een appartement voor twee.", en: "The Millhouse is a historic mill in Belsele, converted into an apartment for two." },
    volledigeBeschrijving: {
      nl: "De ronde ruimte van de molen bepaalt de indeling. Je hebt een volledig uitgeruste keuken, een slaapkamer en een eigen badkamer.\n\nBelsele is een rustig dorp naast Sint-Niklaas, met bakkers, winkels en fietsroutes. Er staan fietsen klaar. Gent en Antwerpen liggen elk op een korte rit.\n\nJe checkt zelf in met een code, of je wordt persoonlijk ontvangen als je dat liever hebt.",
      en: "The round shape of the mill sets the layout. You have a fully equipped kitchen, a bedroom and a private bathroom.\n\nBelsele is a quiet village next to Sint-Niklaas, with bakeries, shops and cycle routes. Bicycles are ready for you. Ghent and Antwerp are each a short drive away.\n\nYou check in yourself with a code, or you are welcomed in person if you prefer.",
    },
    hoogtepunten: [
      { nl: "Historische molen", en: "Historic mill" },
      { nl: "Voor twee", en: "For two" },
      { nl: "Volledig uitgeruste keuken", en: "Fully equipped kitchen" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Fietsen ter beschikking", en: "Bicycles available" },
      { nl: "Zelf inchecken met code", en: "Self check-in with a code" },
    ],
    inCheckin: "15:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-356304-178jC29Yi9JjVyvQUuvk--DJgpjSC4tllhDhG5BW5--Is-679c991e58f4e",
      "141736-356304-oO75japWhnQ0AItC0wkVhRE0Rjk3OwKOUQk32aYqATU-679ca8c8c067a",
      "141736-356304-cl5GMrqAQZtC8QgyZ3xUWk--SWJsOzSlsOHNAY-9rXmI-679c991c89b45",
      "141736-356304-AAFOS6rce24PBRI--uGJyEX7-RIgKa5zvbndIXG6zwOo-679ca8c727186",
      "141736-356304-PELjwkwDvBgxXzeUSaCgVdJzCuzgob-T8kkmJ98NEAA-679c991ae72ee",
    ],
  },
  "ter-winterbeke": {
    slogan: { nl: "een hoeve bij poperinge, met tuin en boerderijdieren.", en: "a farmstead near poperinge, with a garden and farm animals." },
    introductie: { nl: "Ter Winterbeke ligt net buiten Poperinge, met een grote tuin, een terras en dieren op het erf.", en: "Ter Winterbeke is just outside Poperinge, with a large garden, a terrace and animals on the farm." },
    volledigeBeschrijving: {
      nl: "Twee slaapkamers en twee badkamers met douche en bad, voor zes gasten. Woonkamer met zithoek en eethoek, keuken met vaatwasser en oven.\n\nBuiten staat een barbecue. Binnen liggen boeken en spellen klaar, ook voor kinderen.\n\nBeddengoed is voorzien. Handdoeken breng je zelf mee. Ieper ligt op 17 km.",
      en: "Two bedrooms and two bathrooms with shower and bath, for six guests. Living room with seating and dining area, kitchen with dishwasher and oven.\n\nThere is a barbecue outside. Inside you find books and games, for children too.\n\nBed linen is provided. Bring your own towels. Ypres is 17 km away.",
    },
    hoogtepunten: [
      { nl: "Grote tuin met terras", en: "Large garden with terrace" },
      { nl: "Boerderijdieren op het erf", en: "Farm animals on site" },
      { nl: "Twee badkamers met douche en bad", en: "Two bathrooms with shower and bath" },
      { nl: "Barbecue", en: "Barbecue" },
      { nl: "Haard", en: "Fireplace" },
      { nl: "Gratis parkeren", en: "Free parking" },
    ],
    inCheckin: "15:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-386614-mE5HbfgG80ETmA2CoowoKaw2kTeh83BG6c-iZz--1Qh8-6841a0b624870",
      "141736-386614-C1cWUvXOmrVCLERCM7MKvWEXELJ60yiJ0fs55f5waVU-6841a0bfbb5c4",
      "141736-386614-krbbTs5Yd6KhdMyJ--f3FlW--wXeS-0pnHjeCkUQz4--dk-6841a0c926b7a",
      "141736-386614-9TzxuAvvBasOWINnQzAE7267Z2eYZtERJHFQKSbgFwc-68418f94743af",
      "141736-386614-SIHvnFg6aTxOB4koARmDdXa1v1pocR9IjgD52cFpIk8-68418fa16741c",
    ],
  },
  "het-klaverhof": {
    slogan: { nl: "zeven kamers in het groen, voor achttien.", en: "seven rooms in the green, for eighteen." },
    introductie: { nl: "Het Klaverhof ligt in de natuur bij Poperinge. Een huis voor een familieweekend, een teambuilding of een feest.", en: "Het Klaverhof lies in the countryside near Poperinge. A house for a family weekend, a team retreat or a celebration." },
    volledigeBeschrijving: {
      nl: "Zeven slaapkamers, elk met een eigen badkamer. Boven zes kamers: drie voor twee, twee voor drie en een familiekamer voor vier. Op het gelijkvloers nog een kamer voor twee.\n\nBed- en badlinnen zijn inbegrepen.",
      en: "Seven bedrooms, each with its own bathroom. Six rooms upstairs: three for two, two for three and a family room for four. One more room for two on the ground floor.\n\nBed and bath linen are included.",
    },
    hoogtepunten: [
      { nl: "Zeven slaapkamers, elk met badkamer", en: "Seven bedrooms, each with a bathroom" },
      { nl: "Tot achttien gasten", en: "Up to eighteen guests" },
      { nl: "Tuin met barbecue", en: "Garden with barbecue" },
      { nl: "Geschikt voor evenementen", en: "Suitable for events" },
      { nl: "Bed- en badlinnen inbegrepen", en: "Bed and bath linen included" },
      { nl: "Gratis parkeren", en: "Free parking" },
    ],
    inCheckin: "15:00",
    uitCheckin: "",
    fotos: [
      "141736-480437-mFwOrI0p7R7nmQdriEi1o53tUYZ29RQWlIqaG3omaEU-69787ed4272b6",
      "141736-480437-txX8gghvYbvaNUMatFD6Fj4--RWNx5L4Bh-NCYLzASpk-69787ed2b2bb5",
      "141736-480437-4csUDvDiZY8-wjYlrI9Cf9mKqXivkDjZC3nvLnZ6LEM-69787ed150231",
      "141736-480437-FR2bspFrN6SDiTQNub4EHh0P36hrb9W4QYwC8VUGp-A-69787ecfbe63f",
      "141736-480437-RZSZlySAZwRCvtFotIf83BrortF6V4SRs0SxrFz03hU-69787ece6bad2",
    ],
  },
  "hulstehof": {
    slogan: { nl: "een gerenoveerde boerderij met zwembad in zarren.", en: "a renovated farmhouse with a pool in zarren." },
    introductie: { nl: "Hulstehof is een gerenoveerde boerderij in Zarren, voor groepen tot achttien, met een privézwembad in de tuin.", en: "Hulstehof is a renovated farmhouse in Zarren, for groups of up to eighteen, with a private pool in the garden." },
    volledigeBeschrijving: {
      nl: "Acht slaapkamers en acht badkamers. Volledig uitgeruste keuken, eethoek en een terras met zicht op het zwembad.\n\nIn de tuin staan een barbecue en een speeltuin. Binnen is er een speelruimte met pooltafel.\n\nBeddengoed en handdoeken zijn voorzien. Ieper ligt op 19 km.",
      en: "Eight bedrooms and eight bathrooms. Fully equipped kitchen, dining area and a terrace overlooking the pool.\n\nThe garden has a barbecue and a playground. Inside there is a games room with a pool table.\n\nBed linen and towels are provided. Ypres is 19 km away.",
    },
    hoogtepunten: [
      { nl: "Privé buitenzwembad", en: "Private outdoor pool" },
      { nl: "Acht slaapkamers, acht badkamers", en: "Eight bedrooms, eight bathrooms" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Speeltuin en pooltafel", en: "Playground and pool table" },
      { nl: "Barbecue", en: "Barbecue" },
      { nl: "Gratis parkeren", en: "Free parking" },
    ],
    inCheckin: "16:00",
    uitCheckin: "10:00",
    fotos: [
      "141736-461088-wDsy49c7VFqtf0v6A0h06xH-otk90qQzOT8JCKWOipo-6930434e50a62",
      "141736-461088-UeWE5KV9Px--47X7huHBRQDGafkf-d0RbswU25bs5VY0-6930434c3f05e",
      "141736-461088-c-LJPEOcUv-N1hf3-2j-TgdRwz3CZckjrI6hjCzvEsE-6930434aec635",
      "141736-461088-Jh9FRigfxZ64l3VZ9cqdTqFNOj2lqFecO--SuTfNw8WY-693043494f1e8",
      "141736-461088-AC91h4GQ4VgqsNTNzmJ0--TF--TgwpyFvdEyNRa2XbwyQ-693043479e749",
    ],
  },
  "de-curiositeit": {
    slogan: { nl: "oude charme in het hart van geraardsbergen.", en: "old charm in the heart of geraardsbergen." },
    introductie: { nl: "De Curiositeit is een vakantiewoning voor één tot zes gasten in het centrum van Geraardsbergen, begin 2025 volledig gerenoveerd.", en: "De Curiositeit is a holiday home for one to six guests in the centre of Geraardsbergen, fully renovated in early 2025." },
    volledigeBeschrijving: {
      nl: "Het pand houdt zijn geschiedenis en kreeg er alle moderne voorzieningen bij.\n\nRuime slaapkamers, een badkamer in marmerlook, een leefruimte vol zon en een volledig uitgeruste keuken.",
      en: "The building keeps its history and gained every modern comfort.\n\nSpacious bedrooms, a marble-look bathroom, a living space full of sun and a fully equipped kitchen.",
    },
    hoogtepunten: [
      { nl: "Gerenoveerd in 2025", en: "Renovated in 2025" },
      { nl: "Twee ruime slaapkamers", en: "Two spacious bedrooms" },
      { nl: "Badkamer in marmerlook", en: "Marble-look bathroom" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Huisdieren welkom", en: "Pets welcome" },
      { nl: "In het centrum", en: "In the town centre" },
    ],
    inCheckin: "15:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-410333-tTRrWC1e94MTL1Xo716u-1T6uobChPak-0VVoKRqsKo-686bab2d6ce37",
      "141736-410333-4--mwUeFDT0WnrMS3-3qnv5yP20eGUV0GnEjshnc1gJE-686bab1fa9f64",
      "141736-410333-Tgc--ZMt2xk6HFYNAdhDOW-ITs--MZk0WtMmhra0bVBoM-686d42bd71139",
      "141736-410333-DCoaTk4EU4lmJrgfRyKzmnGCPqbtGKwZ0--f4lT8nSAQ-686bab20cd4d8",
      "141736-410333-iMqAwnifKH55pT7W--ht9--3jJHdNhgNEWhQyJ-hqg0c4-686bab21dc8bf",
    ],
  },
  "au-porte-bonheur": {
    slogan: { nl: "een b&b met uitzicht over de vlaamse ardennen.", en: "a b&b with a view over the flemish ardennes." },
    introductie: { nl: "Au Porte Bonheur is een bed and breakfast in Zwalm, midden in de Vlaamse Ardennen. Vier kamers, elk met een eigen karakter.", en: "Au Porte Bonheur is a bed and breakfast in Zwalm, in the middle of the Flemish Ardennes. Four rooms, each with a character of its own." },
    volledigeBeschrijving: {
      nl: "’s Ochtends krijg je een ontbijt met lokale producten, met zicht op het landschap.\n\nEen plek voor koppels die er even tussenuit willen.",
      en: "In the morning you have breakfast made with local produce, looking out over the landscape.\n\nA place for couples who want to get away for a while.",
    },
    hoogtepunten: [
      { nl: "Ontbijt met lokale producten", en: "Breakfast with local produce" },
      { nl: "Vier kamers", en: "Four rooms" },
      { nl: "Zwembad, sauna en jacuzzi", en: "Pool, sauna and jacuzzi" },
      { nl: "Tuin", en: "Garden" },
      { nl: "Gratis parkeren", en: "Free parking" },
      { nl: "Laadpaal", en: "EV charger" },
    ],
    inCheckin: "16:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-382686-JqFCTGamBsfrCWun3w1L6dFjnFtbJ--aDwIaITyibqak-680103909d092",
      "141736-382686-kWk4GIZ6REoMZ--O8P3bTuKodm--kxORYT5-YmHBWeQyk-6801038c3b82f",
      "141736-382686-1MKN8WSo1Zer4DmMo39tZs5ANUdj4wGFHhpBB0ILQOU-68010381e6266",
      "141736-382686-CD9QlLeQk-xYoejclHOkjR3pGkis7uEyfJLF81z0--C0-6801037cbeb44",
      "141736-382686-9XV45KPGxOyZ4m-Lk5KO1fwRIbp2M8TfXOjXWjlpgW8-68010378ae5ff",
    ],
  },
  "bridgerton": {
    slogan: { nl: "vijf gastensuites op een kwartier wandelen van het centrum van brugge.", en: "five guest suites a fifteen-minute walk from the centre of bruges." },
    introductie: { nl: "Bridgerton is een gerenoveerd huis in een rustige zijstraat in Brugge, met vijf gastensuites voor twee, elk anders ingericht.", en: "Bridgerton is a renovated house in a quiet side street in Bruges, with five guest suites for two, each furnished differently." },
    volledigeBeschrijving: {
      nl: "Elke suite draagt de naam van een personage uit de reeks Bridgerton.\n\nEr is een gemeenschappelijke leefruimte waar je eten kan opwarmen en koel bewaren. Koken kan niet. Op de kamer staan een Nespresso-machine en een waterkoker.\n\nJe checkt zelf in. Wie met een groep komt, boekt meerdere suites in hetzelfde huis.",
      en: "Each suite is named after a character from the series Bridgerton.\n\nThere is a shared living space where you can heat and chill food. Cooking is not possible. In the room you find a Nespresso machine and a kettle.\n\nYou check in yourself. Groups can book several suites in the same house.",
    },
    hoogtepunten: [
      { nl: "Vijf suites voor twee", en: "Five suites for two" },
      { nl: "Centrum op 15 minuten wandelen", en: "Centre a 15-minute walk away" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Zelf inchecken", en: "Self check-in" },
      { nl: "Gemeenschappelijke leefruimte", en: "Shared living space" },
      { nl: "Rustige zijstraat", en: "Quiet side street" },
    ],
    inCheckin: "16:00",
    uitCheckin: "10:00",
    fotos: [
      "141736-535724-K3sjeQP8--UhaoII4056DsNzhEKhc5DqExEoOL8ocnAU-6a0daa60e07e3",
      "141736-535724-JlGVgoSslWvR8p5indCYQcGatXtLw6oGNsLNKVcrRo0-6a0daa5ed4c09",
      "141736-535724-IfhqPBtsXBfuovRWfcLlYZhd4rwxciwxZfa1mWgkXP4-6a0daa5dbb1d7",
      "141736-535724-Grb3RcdSAQmyQZquWnt1KVzDw4SH5kn4oRH1XDDaQj8-6a0daa5c5d431",
      "141736-535724-jzp-B-QuETr1b4uAp--1efgIeTQWy4IdC7PQ3Miepe-Y-6a0daa5b0b204",
    ],
  },
  "bastide-garriga": {
    slogan: { nl: "provence, met vrij zicht op de pont du gard.", en: "provence, with an open view of the pont du gard." },
    introductie: { nl: "Basti’de Garriga is een privédomein tussen de olijfbomen bij Uzès, ingericht door interieurarchitecte Ilse De Meulemeester.", en: "Basti’de Garriga is a private estate among the olive trees near Uzès, designed by interior architect Ilse De Meulemeester." },
    volledigeBeschrijving: {
      nl: "Zeven slaapkamers en zeven badkamers, voor vijftien gasten.\n\nBuiten: verwarmd zwembad, terrassen, moestuin, buitenbar, barbecue, jacuzzi, hammam en een petanquebaan. ’s Avonds is de hele tuin verlicht en zie je de Pont du Gard oplichten.\n\nHet middeleeuwse dorp Castillon-du-Gard ligt op 1 km. Uzès op 15 km, Avignon, Arles en Nîmes op 25 km.",
      en: "Seven bedrooms and seven bathrooms, for fifteen guests.\n\nOutside: heated pool, terraces, kitchen garden, outdoor bar, barbecue, jacuzzi, hammam and a pétanque court. In the evening the whole garden is lit and you watch the Pont du Gard light up.\n\nThe medieval village of Castillon-du-Gard is 1 km away. Uzès is 15 km, Avignon, Arles and Nîmes 25 km.",
    },
    hoogtepunten: [
      { nl: "Vrij zicht op de Pont du Gard", en: "Open view of the Pont du Gard" },
      { nl: "Verwarmd zwembad", en: "Heated pool" },
      { nl: "Jacuzzi en hammam", en: "Jacuzzi and hammam" },
      { nl: "Zeven slaapkamers, zeven badkamers", en: "Seven bedrooms, seven bathrooms" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Petanquebaan en buitenbar", en: "Pétanque court and outdoor bar" },
    ],
    inCheckin: "15:00",
    uitCheckin: "09:00",
    fotos: [
      "141736-590036-dxBOqqAnBBaQRqOyyvQ5pQqBD5Cl9towsOsL13uGVac-6abfa7256441b",
      "141736-590036-kUATGHy4NC4jGB0Ul5CqvTwSPP9zj5aKnd8N7RPokw0-6ac0bacd1ec8d",
      "141736-590036-Mi9gsusCcBsw7PQ1b3lva70wyKb--5Zyt3tnqRTJH3lA-6ac0bad348e74",
      "141736-590036-MPD7k3aI3LCyEvuJxknMxxyl4--aSgzWVPhp6k2arvvE-6ac0bada0a615",
      "141736-590036-JoVqn--c2RvwG7Ysdhfjd-WmfTAq3Wmvne-XJg2xKQOo-6ac0bae058c92",
    ],
  },
  "colina-del-mar": {
    slogan: { nl: "een villa aan de costa del sol, met zeezicht vanuit de jacuzzi.", en: "a villa on the costa del sol, with a sea view from the jacuzzi." },
    introductie: { nl: "Colina Del Mar is een strandvilla aan de Costa del Sol, gerenoveerd in 2021, op 7 km van het centrum van Estepona.", en: "Colina Del Mar is a beach villa on the Costa del Sol, renovated in 2021, 7 km from the centre of Estepona." },
    volledigeBeschrijving: {
      nl: "Drie slaapkamers, allemaal met airco. Drie douches, waarvan één buiten.\n\nBinnen een keuken met twee ovens, grote koelkast en ingebouwde wijnkast. Op het terras een teppanyaki.\n\nBuiten een omheind zwembad, en vooraan een privéjacuzzi met zeezicht. De jachthaven ligt op 4 km. Parkeren kan op 100 meter.",
      en: "Three bedrooms, all with air conditioning. Three showers, one of them outdoors.\n\nInside, a kitchen with two ovens, a large fridge and a built-in wine cabinet. On the terrace, a teppanyaki.\n\nOutside, a fenced pool, and at the front a private jacuzzi with a sea view. The marina is 4 km away. Parking is 100 metres from the house.",
    },
    hoogtepunten: [
      { nl: "Omheind buitenzwembad", en: "Fenced outdoor pool" },
      { nl: "Privéjacuzzi met zeezicht", en: "Private jacuzzi with sea view" },
      { nl: "Teppanyaki op het terras", en: "Teppanyaki on the terrace" },
      { nl: "Airco in alle kamers", en: "Air conditioning in every room" },
      { nl: "Ingebouwde wijnkast", en: "Built-in wine cabinet" },
      { nl: "Drie slaapkamers", en: "Three bedrooms" },
    ],
    inCheckin: "15:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-356311-IeCmqNXdZmpJYTt3rXzL4Zs5xY1smuf0i-NPfi--y9nw-679cb700e1fd8",
      "141736-356311-quAzAzUpBPrV7xeBiqnKt0IdfsCgQIujFyYFthiCscs-679cc71513be2",
      "141736-356311-80yeA86DRIG--Am7Oem--7JggMUXypyQMBDcq4YgEHOpY-679ca81a774cf",
      "141736-356311-epviUevb3XxPa6oa9CZEKMi-oXAUdNN3WexEPtMWwP8-679ca81920b0f",
      "141736-356311-KRAQo9--ClpFUkHPSUg13S3xqyOdgKnX5FFi1TuHBnk4-679ca81766047",
    ],
  },
  "penthouse-mi-manera": {
    slogan: { nl: "een penthouse met een terras van 27 meter lang.", en: "a penthouse with a terrace 27 metres long." },
    introductie: { nl: "Penthouse Mi Manera is een nieuwbouwpenthouse bij Estepona, met vier slaapkamers en een terras van 245 m².", en: "Penthouse Mi Manera is a new-build penthouse near Estepona, with four bedrooms and a terrace of 245 m²." },
    volledigeBeschrijving: {
      nl: "Het strand ligt op een kwartier wandelen. Estepona op 10 minuten, Puerto Banús op 12 minuten.\n\nHet gebouw heeft een gemeenschappelijk zwembad, een fitnessruimte en een lift.",
      en: "The beach is a fifteen-minute walk away. Estepona is 10 minutes, Puerto Banús 12 minutes.\n\nThe building has a communal pool, a gym and a lift.",
    },
    hoogtepunten: [
      { nl: "Terras van 245 m²", en: "Terrace of 245 m²" },
      { nl: "Vier slaapkamers", en: "Four bedrooms" },
      { nl: "Gemeenschappelijk zwembad", en: "Communal pool" },
      { nl: "Fitnessruimte", en: "Gym" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Gratis parkeren", en: "Free parking" },
    ],
    inCheckin: "17:00",
    uitCheckin: "11:00",
    fotos: [
      "141736-497970-A2iZMPg--wY2i4rzQyg2j0ZCzicaOnL0cErPERMtYpU-69ccfdf6e926c",
      "141736-497970-YSH8FrVgbHGvidUHc54z6N0AV7o6o0CzARmQYGJoGhA-69ccfde88f8b6",
      "141736-497970-q-Sdlhp9ISyMPo--XI-Y7UQMwlK0t--wzHZJ1b--fRwJ--k-69ccfded34159",
      "141736-497970---Ospydd6L-FYSmt7oceVVAQ4--zLkkXTTd2ufzGE6m3U-69ccfdf23d8c4",
      "141736-497970-EzYa8ym8ZUUD1SoAQoOcdAhfP4anbG8PtctAKmtobJ0-69ccfdfbe5647",
    ],
  },
  "seafront-escape": {
    slogan: { nl: "eerste lijn aan de oceaan, in palm-mar.", en: "front line on the ocean, in palm-mar." },
    introductie: { nl: "Seafront Escape is een appartement van 135 m² in Palm-Mar op Tenerife, op de eerste lijn, met open zicht op de Atlantische Oceaan.", en: "Seafront Escape is a 135 m² apartment in Palm-Mar on Tenerife, on the front line, with an open view of the Atlantic Ocean." },
    volledigeBeschrijving: {
      nl: "Twee slaapkamers met tweepersoonsbed en ingebouwde kasten. Twee badkamers: één met bad en douche, één met inloopdouche. Open keuken, leefruimte met zeezicht, airco in het hele appartement.\n\nOp het terras ontbijt je in de zon met de oceaan voor je.\n\nOp het dak van de residentie: zwembad, jacuzzi en fitnessruimte. Er is een lift en een eigen parkeerplaats.",
      en: "Two bedrooms with double beds and built-in wardrobes. Two bathrooms: one with bath and shower, one with a walk-in shower. Open kitchen, living area with sea view, air conditioning throughout.\n\nOn the terrace you have breakfast in the sun with the ocean in front of you.\n\nOn the roof of the residence: pool, jacuzzi and gym. There is a lift and a private parking space.",
    },
    hoogtepunten: [
      { nl: "135 m²", en: "135 m²" },
      { nl: "Eerste lijn, zicht op de oceaan", en: "Front line, ocean view" },
      { nl: "Dakzwembad en jacuzzi", en: "Rooftop pool and jacuzzi" },
      { nl: "Twee badkamers", en: "Two bathrooms" },
      { nl: "Airco", en: "Air conditioning" },
      { nl: "Eigen parkeerplaats", en: "Private parking space" },
    ],
    inCheckin: "15:00",
    uitCheckin: "10:00",
    fotos: [
      "141736-457368-Yn92d6I3updZiBuQS8DYCflBfkb085pOLs--de4n6iYw-692576855b893",
      "141736-457368-EDf8PzRvhksowRZv4xGPFlxtxBZSzPkIgt6k7MykaNg-692576883c443",
      "141736-457368-pd6gD7COx4QAUPG1eS--2lWMYm3WOG4G1UhZOG0pDDy4-6925768b5284f",
      "141736-457368-Xs-m--CuQqFral4lpnQCOgdIBQ-WAyOQqB8Rkwe97PFE-6925768ea08f9",
      "141736-457368-rxNVY71--9p9wYdOLscm5Dc4NfmIiYmWqGhg4mIga--TQ-6925769270f4f",
    ],
  },
}
