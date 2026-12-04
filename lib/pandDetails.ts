// Per huis: kamers en bedden, voorzieningen en ligging. Overgenomen van de
// listing op book.moroww.com (december 2026). Staat iets daar niet, dan staat
// het hier ook niet: de pandpagina toont alleen wat gedocumenteerd is.
import type { BilingualText } from '@/lib/woningen'

type T = BilingualText
const t = (nl: string, en: string): T => ({ nl, en })

export const groepen = {
  keuken: t('keuken', 'kitchen'),
  badkamer: t('badkamer', 'bathroom'),
  comfort: t('slapen en comfort', 'sleeping and comfort'),
  gezin: t('voor gezinnen', 'for families'),
  buiten: t('buiten', 'outdoors'),
  werk: t('wifi, werk en media', 'wifi, work and media'),
  toegang: t('parkeren en toegang', 'parking and access'),
  veiligheid: t('veiligheid', 'safety'),
} as const
type Groep = keyof typeof groepen

const V = {
  // keuken
  koffie: ['keuken', t('koffiezetapparaat en koffie', 'coffee maker and coffee')],
  kookgerei: ['keuken', t('kookgerei, borden en bestek', 'cookware, plates and cutlery')],
  vaatwasser: ['keuken', t('vaatwasser', 'dishwasher')],
  oven: ['keuken', t('oven', 'oven')],
  magnetron: ['keuken', t('magnetron', 'microwave')],
  fornuis: ['keuken', t('fornuis', 'hob')],
  koelkast: ['keuken', t('koelkast', 'fridge')],
  vriezer: ['keuken', t('vriezer', 'freezer')],
  waterkoker: ['keuken', t('waterkoker', 'kettle')],
  broodrooster: ['keuken', t('broodrooster', 'toaster')],
  wijnglazen: ['keuken', t('wijnglazen', 'wine glasses')],
  eettafel: ['keuken', t('eettafel', 'dining table')],
  bakplaat: ['keuken', t('bakplaat', 'baking tray')],
  // badkamer
  bad: ['badkamer', t('bad', 'bathtub')],
  handdoeken: ['badkamer', t('handdoeken', 'towels')],
  verzorging: ['badkamer', t('zeep, shampoo en douchegel', 'soap, shampoo and shower gel')],
  fohn: ['badkamer', t('föhn', 'hairdryer')],
  // comfort
  beddengoed: ['comfort', t('beddengoed', 'bed linen')],
  extraDekens: ['comfort', t('extra kussens en dekens', 'extra pillows and blankets')],
  verduistering: ['comfort', t('verduisteringsgordijnen', 'blackout curtains')],
  verwarming: ['comfort', t('verwarming', 'heating')],
  airco: ['comfort', t('airconditioning', 'air conditioning')],
  plafondventilator: ['comfort', t('plafondventilator', 'ceiling fan')],
  wasmachine: ['comfort', t('wasmachine', 'washing machine')],
  droger: ['comfort', t('droogkast', 'tumble dryer')],
  strijkijzer: ['comfort', t('strijkijzer', 'iron')],
  kleerhangers: ['comfort', t('bergruimte en kleerhangers', 'storage and hangers')],
  // gezin
  kinderstoel: ['gezin', t('kinderstoel', 'high chair')],
  reisbed: ['gezin', t('wieg of reisbedje', 'cot or travel cot')],
  speelgoed: ['gezin', t('kinderboeken en speelgoed', "children's books and toys")],
  kinderservies: ['gezin', t('servies voor kinderen', "children's tableware")],
  luiertafel: ['gezin', t('luiertafel', 'changing table')],
  bordspellen: ['gezin', t('bordspellen', 'board games')],
  // buiten
  terras: ['buiten', t('terras of balkon', 'terrace or balcony')],
  tuin: ['buiten', t('tuin', 'garden')],
  tuinmeubels: ['buiten', t('tuinmeubels', 'outdoor furniture')],
  bbq: ['buiten', t('barbecue', 'barbecue')],
  vuurplaats: ['buiten', t('vuurplaats', 'fire pit')],
  zwembad: ['buiten', t('zwembad', 'swimming pool')],
  zwembadGedeeld: ['buiten', t('gedeeld zwembad in de residentie', 'shared pool in the residence')],
  jacuzzi: ['buiten', t('jacuzzi', 'hot tub')],
  zeezicht: ['buiten', t('zeezicht', 'sea view')],
  tuinzicht: ['buiten', t('zicht op de tuin', 'garden view')],
  // werk
  wifi: ['werk', t('wifi', 'wifi')],
  werkplek: ['werk', t('werkplek voor een laptop', 'laptop-friendly workspace')],
  tv: ['werk', t('tv', 'TV')],
  stereo: ['werk', t('stereo-installatie', 'stereo system')],
  // toegang
  parkingTerrein: ['toegang', t('gratis parkeren op het terrein', 'free parking on site')],
  garage: ['toegang', t('garage', 'garage')],
  parkingBetaald: ['toegang', t('betalend parkeren in de straat', 'paid street parking')],
  lift: ['toegang', t('lift', 'lift')],
  eigenIngang: ['toegang', t('eigen ingang', 'private entrance')],
  // veiligheid
  rookmelder: ['veiligheid', t('rookmelder', 'smoke detector')],
  co: ['veiligheid', t('koolmonoxidedetector', 'carbon monoxide detector')],
  blusser: ['veiligheid', t('brandblusser', 'fire extinguisher')],
  ehbo: ['veiligheid', t('EHBO-koffer', 'first aid kit')],
} satisfies Record<string, [Groep, T]>
type Sleutel = keyof typeof V

export interface PandDetails {
  kamers: { naam: T; bedden: T[] }[]
  voorzieningen: Sleutel[]
  afstanden?: { waar: T; hoe: T }[]
  parkeren?: T
}

const slk = (n: number) => t(`slaapkamer ${n}`, `bedroom ${n}`)
const leef = t('leefruimte', 'living room')
const bed = {
  twee: t('1 tweepersoonsbed', '1 double bed'),
  een: t('1 eenpersoonsbed', '1 single bed'),
  tweeEen: t('2 eenpersoonsbedden', '2 single beds'),
  stapel: t('1 stapelbed', '1 bunk bed'),
  tweeStapel: t('2 stapelbedden', '2 bunk beds'),
  king: t('1 kingsize bed', '1 king-size bed'),
  queen: t('1 queensize bed', '1 queen-size bed'),
  wieg: t('1 wiegje', '1 cot'),
}

const basisKeuken: Sleutel[] = ['koffie', 'kookgerei', 'vaatwasser', 'oven', 'magnetron', 'fornuis', 'koelkast', 'vriezer', 'broodrooster', 'wijnglazen', 'eettafel']

const details: Record<string, PandDetails> = {
  'nosso-knokke': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.twee, bed.stapel] }],
    voorzieningen: [...basisKeuken, 'waterkoker', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'verwarming', 'strijkijzer', 'kleerhangers', 'bordspellen', 'terras', 'tuin', 'tuinmeubels', 'wifi', 'werkplek', 'tv', 'stereo', 'parkingBetaald', 'rookmelder', 'co', 'blusser'],
    afstanden: [
      { waar: t('strand', 'beach'), hoe: t('2 min te voet', '2 min on foot') },
      { waar: t('station Heist', 'Heist station'), hoe: t('5 min te voet', '5 min on foot') },
      { waar: t('centrum Knokke (Lippenslaan)', 'Knokke centre (Lippenslaan)'), hoe: t('10 min met de fiets of tram', '10 min by bike or tram') },
      { waar: t('Zwin', 'Zwin'), hoe: t('15 min met de fiets', '15 min by bike') },
      { waar: t('Nederlandse grens (Cadzand)', 'Dutch border (Cadzand)'), hoe: t('5 min met de auto', '5 min by car') },
      { waar: t('Brugge', 'Bruges'), hoe: t('20 min met de auto', '20 min by car') },
    ],
    parkeren: t('In de omliggende straten, groene zone van Knokke-Heist (betalend).', 'In the surrounding streets, Knokke-Heist green zone (paid).'),
  },
  'anna-helena-ursel': {
    kamers: [{ naam: slk(1), bedden: [bed.twee, bed.wieg] }, { naam: slk(2), bedden: [bed.een, bed.stapel] }],
    voorzieningen: [...basisKeuken, 'waterkoker', 'bad', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'extraDekens', 'verduistering', 'verwarming', 'airco', 'wasmachine', 'kleerhangers', 'kinderstoel', 'reisbed', 'speelgoed', 'kinderservies', 'bordspellen', 'terras', 'tuin', 'tuinmeubels', 'tuinzicht', 'wifi', 'werkplek', 'tv', 'parkingTerrein', 'eigenIngang', 'rookmelder', 'co', 'blusser'],
    afstanden: [
      { waar: t('supermarkt (Aalter of Knesselare)', 'supermarket (Aalter or Knesselare)'), hoe: t('ongeveer 10 min met de auto', 'about 10 min by car') },
      { waar: t('station Aalter', 'Aalter station'), hoe: t('ongeveer 10 km', 'about 10 km') },
      { waar: t('Brugge', 'Bruges'), hoe: t('ongeveer 25 min met de auto', 'about 25 min by car') },
      { waar: t('Gent', 'Ghent'), hoe: t('ongeveer 30 min met de auto', 'about 30 min by car') },
    ],
    parkeren: t('Gratis, voor 2 wagens op het terrein. Het bospad ernaartoe is onverhard en smal.', 'Free, for 2 cars on site. The forest track leading there is unpaved and narrow.'),
  },
  'moroww-oostende': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.twee] }],
    voorzieningen: [...basisKeuken, 'waterkoker', 'bad', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'extraDekens', 'verduistering', 'verwarming', 'wasmachine', 'droger', 'kleerhangers', 'terras', 'tuinmeubels', 'zeezicht', 'wifi', 'werkplek', 'tv', 'parkingTerrein', 'garage', 'lift', 'rookmelder', 'co', 'blusser'],
    afstanden: [
      { waar: t('strand', 'beach'), hoe: t('2 min te voet', '2 min on foot') },
      { waar: t('station Oostende', 'Ostend station'), hoe: t('10 min met de tram', '10 min by tram') },
      { waar: t('Brugge', 'Bruges'), hoe: t('15 min met de trein', '15 min by train') },
    ],
    parkeren: t('Een private ondergrondse parkeerplaats is inbegrepen.', 'A private underground parking space is included.'),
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
      { waar: t('Brugge', 'Bruges'), hoe: t('14 km', '14 km') },
      { waar: t('de kust', 'the coast'), hoe: t('25 km', '25 km') },
      { waar: t('Gent', 'Ghent'), hoe: t('35 km', '35 km') },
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
      { waar: t('kusttram, halte Mariakerke Bad', 'coastal tram, Mariakerke Bad stop'), hoe: t('ongeveer 5 min te voet', 'about 5 min on foot') },
      { waar: t('centrum van Oostende', 'Ostend centre'), hoe: t('2 tot 3 km, ongeveer 30 min wandelen langs de zeedijk', '2 to 3 km, about a 30 min walk along the promenade') },
      { waar: t('station Oostende', 'Ostend station'), hoe: t('ongeveer 3 km, ook met de kusttram', 'about 3 km, also by coastal tram') },
    ],
    parkeren: t('Een gratis private parkeerplaats in de garage van de residentie.', 'A free private parking space in the garage of the residence.'),
  },
  'house-1783-11': {
    kamers: [{ naam: slk(1), bedden: [bed.twee] }, { naam: slk(2), bedden: [bed.tweeEen] }, { naam: slk(3), bedden: [bed.stapel] }],
    voorzieningen: ['koffie', 'kookgerei', 'vaatwasser', 'oven', 'magnetron', 'fornuis', 'koelkast', 'vriezer', 'broodrooster', 'wijnglazen', 'eettafel', 'handdoeken', 'verzorging', 'fohn', 'beddengoed', 'extraDekens', 'verduistering', 'verwarming', 'wasmachine', 'droger', 'strijkijzer', 'kleerhangers', 'kinderstoel', 'speelgoed', 'bordspellen', 'terras', 'tuinmeubels', 'wifi', 'werkplek', 'tv', 'parkingBetaald', 'lift', 'rookmelder', 'co', 'blusser', 'ehbo'],
    afstanden: [
      { waar: t('strand', 'beach'), hoe: t('2 min te voet', '2 min on foot') },
      { waar: t('Brugge', 'Bruges'), hoe: t('ongeveer 20 min met de auto of de trein', 'about 20 min by car or train') },
    ],
    parkeren: t('Geen parking bij het gebouw. In de omliggende straten kan je betalend parkeren.', 'No parking at the building. Paid parking is available in the surrounding streets.'),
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
