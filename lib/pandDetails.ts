// Per huis: kamers en bedden, voorzieningen en ligging. Overgenomen van de
// listing op book.moroww.com (december 2026). Staat iets daar niet, dan staat
// het hier ook niet: de pandpagina toont alleen wat gedocumenteerd is.
import type { BilingualText } from '@/lib/woningen'

type T = BilingualText
const t = (nl: string, en: string, fr: string): T => ({ nl, en, fr })

export const groepen = {
  keuken: t('keuken', 'kitchen', "cuisine"),
  badkamer: t('badkamer', 'bathroom', "salle de bain"),
  comfort: t('slapen en comfort', 'sleeping and comfort', "sommeil et confort"),
  gezin: t('voor gezinnen', 'for families', "pour les familles"),
  buiten: t('buiten', 'outdoors', "extérieur"),
  werk: t('wifi, werk en media', 'wifi, work and media', "wifi, travail et médias"),
  toegang: t('parkeren en toegang', 'parking and access', "stationnement et accès"),
  veiligheid: t('veiligheid', 'safety', "sécurité"),
} as const
type Groep = keyof typeof groepen

const V = {
  // keuken
  koffie: ['keuken', t('koffiezetapparaat en koffie', 'coffee maker and coffee', "cafetière et café")],
  kookgerei: ['keuken', t('kookgerei, borden en bestek', 'cookware, plates and cutlery', "ustensiles de cuisine, assiettes et couverts")],
  vaatwasser: ['keuken', t('vaatwasser', 'dishwasher', "lave-vaisselle")],
  oven: ['keuken', t('oven', 'oven', "four")],
  magnetron: ['keuken', t('magnetron', 'microwave', "micro-ondes")],
  fornuis: ['keuken', t('fornuis', 'hob', "plaque de cuisson")],
  koelkast: ['keuken', t('koelkast', 'fridge', "réfrigérateur")],
  vriezer: ['keuken', t('vriezer', 'freezer', "congélateur")],
  waterkoker: ['keuken', t('waterkoker', 'kettle', "bouilloire")],
  broodrooster: ['keuken', t('broodrooster', 'toaster', "grille-pain")],
  wijnglazen: ['keuken', t('wijnglazen', 'wine glasses', "verres à vin")],
  eettafel: ['keuken', t('eettafel', 'dining table', "table à manger")],
  bakplaat: ['keuken', t('bakplaat', 'baking tray', "plaque de four")],
  // badkamer
  bad: ['badkamer', t('bad', 'bathtub', "baignoire")],
  handdoeken: ['badkamer', t('handdoeken', 'towels', "serviettes")],
  verzorging: ['badkamer', t('zeep, shampoo en douchegel', 'soap, shampoo and shower gel', "savon, shampooing et gel douche")],
  fohn: ['badkamer', t('föhn', 'hairdryer', "sèche-cheveux")],
  // comfort
  beddengoed: ['comfort', t('beddengoed', 'bed linen', "linge de lit")],
  extraDekens: ['comfort', t('extra kussens en dekens', 'extra pillows and blankets', "oreillers et couvertures supplémentaires")],
  verduistering: ['comfort', t('verduisteringsgordijnen', 'blackout curtains', "rideaux occultants")],
  verwarming: ['comfort', t('verwarming', 'heating', "chauffage")],
  airco: ['comfort', t('airconditioning', 'air conditioning', "climatisation")],
  plafondventilator: ['comfort', t('plafondventilator', 'ceiling fan', "ventilateur de plafond")],
  wasmachine: ['comfort', t('wasmachine', 'washing machine', "lave-linge")],
  droger: ['comfort', t('droogkast', 'tumble dryer', "sèche-linge")],
  strijkijzer: ['comfort', t('strijkijzer', 'iron', "fer à repasser")],
  kleerhangers: ['comfort', t('bergruimte en kleerhangers', 'storage and hangers', "rangements et cintres")],
  // gezin
  kinderstoel: ['gezin', t('kinderstoel', 'high chair', "chaise haute")],
  reisbed: ['gezin', t('wieg of reisbedje', 'cot or travel cot', "berceau ou lit parapluie")],
  speelgoed: ['gezin', t('kinderboeken en speelgoed', "children's books and toys", "livres pour enfants et jouets")],
  kinderservies: ['gezin', t('servies voor kinderen', "children's tableware", "vaisselle pour enfants")],
  luiertafel: ['gezin', t('luiertafel', 'changing table', "table à langer")],
  bordspellen: ['gezin', t('bordspellen', 'board games', "jeux de société")],
  // buiten
  terras: ['buiten', t('terras of balkon', 'terrace or balcony', "terrasse ou balcon")],
  tuin: ['buiten', t('tuin', 'garden', "jardin")],
  tuinmeubels: ['buiten', t('tuinmeubels', 'outdoor furniture', "mobilier de jardin")],
  bbq: ['buiten', t('barbecue', 'barbecue', "barbecue")],
  vuurplaats: ['buiten', t('vuurplaats', 'fire pit', "foyer extérieur")],
  zwembad: ['buiten', t('zwembad', 'swimming pool', "piscine")],
  zwembadGedeeld: ['buiten', t('gedeeld zwembad in de residentie', 'shared pool in the residence', "piscine partagée dans la résidence")],
  jacuzzi: ['buiten', t('jacuzzi', 'hot tub', "jacuzzi")],
  zeezicht: ['buiten', t('zeezicht', 'sea view', "vue sur mer")],
  tuinzicht: ['buiten', t('zicht op de tuin', 'garden view', "vue sur le jardin")],
  // werk
  wifi: ['werk', t('wifi', 'wifi', "wifi")],
  werkplek: ['werk', t('werkplek voor een laptop', 'laptop-friendly workspace', "espace de travail pour ordinateur portable")],
  tv: ['werk', t('tv', 'TV', "télévision")],
  stereo: ['werk', t('stereo-installatie', 'stereo system', "chaîne stéréo")],
  // toegang
  parkingTerrein: ['toegang', t('gratis parkeren op het terrein', 'free parking on site', "stationnement gratuit sur place")],
  garage: ['toegang', t('garage', 'garage', "garage")],
  parkingBetaald: ['toegang', t('betalend parkeren in de straat', 'paid street parking', "stationnement payant dans la rue")],
  lift: ['toegang', t('lift', 'lift', "ascenseur")],
  eigenIngang: ['toegang', t('eigen ingang', 'private entrance', "entrée privée")],
  // veiligheid
  rookmelder: ['veiligheid', t('rookmelder', 'smoke detector', "détecteur de fumée")],
  co: ['veiligheid', t('koolmonoxidedetector', 'carbon monoxide detector', "détecteur de monoxyde de carbone")],
  blusser: ['veiligheid', t('brandblusser', 'fire extinguisher', "extincteur")],
  ehbo: ['veiligheid', t('EHBO-koffer', 'first aid kit', "trousse de premiers secours")],
} satisfies Record<string, [Groep, T]>
type Sleutel = keyof typeof V

export interface PandDetails {
  kamers: { naam: T; bedden: T[] }[]
  voorzieningen: Sleutel[]
  afstanden?: { waar: T; hoe: T }[]
  parkeren?: T
}

const slk = (n: number) => t(`slaapkamer ${n}`, `bedroom ${n}`, `chambre ${n}`)
const leef = t('leefruimte', 'living room', "pièce de vie")
const bed = {
  twee: t('1 tweepersoonsbed', '1 double bed', "1 lit double"),
  een: t('1 eenpersoonsbed', '1 single bed', "1 lit simple"),
  tweeEen: t('2 eenpersoonsbedden', '2 single beds', "2 lits simples"),
  stapel: t('1 stapelbed', '1 bunk bed', "1 lit superposé"),
  tweeStapel: t('2 stapelbedden', '2 bunk beds', "2 lits superposés"),
  king: t('1 kingsize bed', '1 king-size bed', "1 lit king-size"),
  queen: t('1 queensize bed', '1 queen-size bed', "1 lit queen-size"),
  wieg: t('1 wiegje', '1 cot', "1 berceau"),
}

const basisKeuken: Sleutel[] = ['koffie', 'kookgerei', 'vaatwasser', 'oven', 'magnetron', 'fornuis', 'koelkast', 'vriezer', 'broodrooster', 'wijnglazen', 'eettafel']

const details: Record<string, PandDetails> = {
  'nosso-knokke': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.twee, bed.stapel] }],
    voorzieningen: [...basisKeuken, 'waterkoker', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'verwarming', 'strijkijzer', 'kleerhangers', 'bordspellen', 'terras', 'tuin', 'tuinmeubels', 'wifi', 'werkplek', 'tv', 'stereo', 'parkingBetaald', 'rookmelder', 'co', 'blusser'],
    afstanden: [
      { waar: t('strand', 'beach', "plage"), hoe: t('2 min te voet', '2 min on foot', "2 min à pied") },
      { waar: t('station Heist', 'Heist station', "gare de Heist"), hoe: t('5 min te voet', '5 min on foot', "5 min à pied") },
      { waar: t('centrum Knokke (Lippenslaan)', 'Knokke centre (Lippenslaan)', "centre de Knokke (Lippenslaan)"), hoe: t('10 min met de fiets of tram', '10 min by bike or tram', "10 min à vélo ou en tram") },
      { waar: t('Zwin', 'Zwin', "Zwin"), hoe: t('15 min met de fiets', '15 min by bike', "15 min à vélo") },
      { waar: t('Nederlandse grens (Cadzand)', 'Dutch border (Cadzand)', "frontière néerlandaise (Cadzand)"), hoe: t('5 min met de auto', '5 min by car', "5 min en voiture") },
      { waar: t('Brugge', 'Bruges', "Bruges"), hoe: t('20 min met de auto', '20 min by car', "20 min en voiture") },
    ],
    parkeren: t('In de omliggende straten, groene zone van Knokke-Heist (betalend).', 'In the surrounding streets, Knokke-Heist green zone (paid).', "Dans les rues alentour, zone verte de Knokke-Heist (payant)."),
  },
  'anna-helena-ursel': {
    kamers: [{ naam: slk(1), bedden: [bed.twee, bed.wieg] }, { naam: slk(2), bedden: [bed.een, bed.stapel] }],
    voorzieningen: [...basisKeuken, 'waterkoker', 'bad', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'extraDekens', 'verduistering', 'verwarming', 'airco', 'wasmachine', 'kleerhangers', 'kinderstoel', 'reisbed', 'speelgoed', 'kinderservies', 'bordspellen', 'terras', 'tuin', 'tuinmeubels', 'tuinzicht', 'wifi', 'werkplek', 'tv', 'parkingTerrein', 'eigenIngang', 'rookmelder', 'co', 'blusser'],
    afstanden: [
      { waar: t('supermarkt (Aalter of Knesselare)', 'supermarket (Aalter or Knesselare)', "supermarché (Aalter ou Knesselare)"), hoe: t('ongeveer 10 min met de auto', 'about 10 min by car', "environ 10 min en voiture") },
      { waar: t('station Aalter', 'Aalter station', "gare d'Aalter"), hoe: t('ongeveer 10 km', 'about 10 km', "environ 10 km") },
      { waar: t('Brugge', 'Bruges', "Bruges"), hoe: t('ongeveer 25 min met de auto', 'about 25 min by car', "environ 25 min en voiture") },
      { waar: t('Gent', 'Ghent', "Gand"), hoe: t('ongeveer 30 min met de auto', 'about 30 min by car', "environ 30 min en voiture") },
    ],
    parkeren: t('Gratis, voor 2 wagens op het terrein. Het bospad ernaartoe is onverhard en smal.', 'Free, for 2 cars on site. The forest track leading there is unpaved and narrow.', "Gratuit, pour 2 voitures sur le terrain. Le chemin forestier qui y mène est non revêtu et étroit."),
  },
  'moroww-oostende': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.twee] }],
    voorzieningen: [...basisKeuken, 'waterkoker', 'bad', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'extraDekens', 'verduistering', 'verwarming', 'wasmachine', 'droger', 'kleerhangers', 'terras', 'tuinmeubels', 'zeezicht', 'wifi', 'werkplek', 'tv', 'parkingTerrein', 'garage', 'lift', 'rookmelder', 'co', 'blusser'],
    afstanden: [
      { waar: t('strand', 'beach', "plage"), hoe: t('2 min te voet', '2 min on foot', "2 min à pied") },
      { waar: t('station Oostende', 'Ostend station', "gare d'Ostende"), hoe: t('10 min met de tram', '10 min by tram', "10 min en tram") },
      { waar: t('Brugge', 'Bruges', "Bruges"), hoe: t('15 min met de trein', '15 min by train', "15 min en train") },
    ],
    parkeren: t('Een private ondergrondse parkeerplaats is inbegrepen.', 'A private underground parking space is included.', "Une place de parking souterraine privée est incluse."),
  },
  'cozy-relax-beernem': {
    kamers: [
      { naam: slk(1), bedden: [bed.twee, bed.tweeEen] },
      { naam: slk(2), bedden: [bed.twee] },
      { naam: slk(3), bedden: [bed.twee, bed.een] },
      { naam: slk(4), bedden: [bed.twee] },
    ],
    voorzieningen: [...basisKeuken, 'waterkoker', 'bakplaat', 'bad', 'verzorging', 'beddengoed', 'verduistering', 'verwarming', 'wasmachine', 'strijkijzer', 'kleerhangers', 'kinderstoel', 'reisbed', 'speelgoed', 'bordspellen', 'terras', 'tuin', 'tuinmeubels', 'bbq', 'vuurplaats', 'zwembad', 'jacuzzi', 'wifi', 'werkplek', 'tv', 'garage', 'rookmelder', 'co', 'blusser', 'ehbo'],
    afstanden: [
      { waar: t('Brugge', 'Bruges', "Bruges"), hoe: t('14 km', '14 km', "14 km") },
      { waar: t('de kust', 'the coast', "la côte"), hoe: t('25 km', '25 km', "25 km") },
      { waar: t('Gent', 'Ghent', "Gand"), hoe: t('35 km', '35 km', "35 km") },
    ],
  },
  'zeedijk-nieuwpoort': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.tweeStapel] }, { naam: slk(3), bedden: [bed.twee] }],
    voorzieningen: ['koffie', 'kookgerei', 'vaatwasser', 'oven', 'magnetron', 'fornuis', 'koelkast', 'vriezer', 'broodrooster', 'wijnglazen', 'eettafel', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'verwarming', 'airco', 'wasmachine', 'droger', 'kleerhangers', 'speelgoed', 'kinderservies', 'bordspellen', 'terras', 'tuinmeubels', 'zeezicht', 'wifi', 'werkplek', 'tv', 'parkingTerrein', 'garage', 'lift', 'rookmelder', 'co', 'blusser'],
  },
  'penthouse-v8b': {
    kamers: [{ naam: slk(1), bedden: [bed.king] }, { naam: slk(2), bedden: [bed.twee, bed.een] }, { naam: leef, bedden: [bed.queen] }],
    voorzieningen: ['koffie', 'vaatwasser', 'oven', 'magnetron', 'fornuis', 'koelkast', 'waterkoker', 'broodrooster', 'wijnglazen', 'eettafel', 'bad', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'verduistering', 'verwarming', 'airco', 'plafondventilator', 'strijkijzer', 'kleerhangers', 'kinderstoel', 'reisbed', 'speelgoed', 'kinderservies', 'luiertafel', 'bordspellen', 'terras', 'tuinmeubels', 'zeezicht', 'zwembadGedeeld', 'wifi', 'werkplek', 'tv', 'parkingTerrein', 'lift', 'rookmelder', 'co', 'blusser', 'ehbo'],
    afstanden: [
      { waar: t('kusttram, halte Mariakerke Bad', 'coastal tram, Mariakerke Bad stop', "tram de la côte, arrêt Mariakerke Bad"), hoe: t('ongeveer 5 min te voet', 'about 5 min on foot', "environ 5 min à pied") },
      { waar: t('centrum van Oostende', 'Ostend centre', "centre d'Ostende"), hoe: t('2 tot 3 km, ongeveer 30 min wandelen langs de zeedijk', '2 to 3 km, about a 30 min walk along the promenade', "2 à 3 km, environ 30 min de marche le long de la digue") },
      { waar: t('station Oostende', 'Ostend station', "gare d'Ostende"), hoe: t('ongeveer 3 km, ook met de kusttram', 'about 3 km, also by coastal tram', "environ 3 km, aussi avec le tram de la côte") },
    ],
    parkeren: t('Een gratis private parkeerplaats in de garage van de residentie.', 'A free private parking space in the garage of the residence.', "Une place de parking privée gratuite dans le garage de la résidence."),
  },
  'house-1783-11': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.tweeEen] }, { naam: slk(3), bedden: [bed.stapel] }],
    voorzieningen: ['koffie', 'kookgerei', 'vaatwasser', 'oven', 'magnetron', 'fornuis', 'koelkast', 'vriezer', 'broodrooster', 'wijnglazen', 'eettafel', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'extraDekens', 'verduistering', 'verwarming', 'wasmachine', 'droger', 'strijkijzer', 'kleerhangers', 'kinderstoel', 'speelgoed', 'bordspellen', 'terras', 'tuinmeubels', 'wifi', 'werkplek', 'tv', 'parkingBetaald', 'lift', 'rookmelder', 'co', 'blusser', 'ehbo'],
    afstanden: [
      { waar: t('strand', 'beach', "plage"), hoe: t('2 min te voet', '2 min on foot', "2 min à pied") },
      { waar: t('Brugge', 'Bruges', "Bruges"), hoe: t('ongeveer 20 min met de auto of de trein', 'about 20 min by car or train', "environ 20 min en voiture ou en train") },
    ],
    parkeren: t('Geen parking bij het gebouw. In de omliggende straten kan je betalend parkeren.', 'No parking at the building. Paid parking is available in the surrounding streets.', "Pas de parking à l'immeuble. Le stationnement est payant dans les rues alentour."),
  },
}

export function pandDetails(id: string): PandDetails | null {
  return details[id] ?? null
}

// Voorzieningen per groep, in de volgorde van `groepen`; lege groepen vallen weg.
export function voorzieningenPerGroep(lijst: Sleutel[]): { groep: T; items: T[] }[] {
  return (Object.keys(groepen) as Groep[])
    .map((g) => ({ groep: groepen[g], items: lijst.filter((k) => V[k][0] === g).map((k) => V[k][1]) }))
    .filter((g) => g.items.length > 0)
}
