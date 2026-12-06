// Huizen met het moroww-label waarvan de eigenaar (of zijn beheerder) zelf verhuurt.
// Ze staan in de collectie met een eigen pagina (inhoud in lib/labelInhoud.ts);
// boeken gebeurt op de eigen boekingswebsite van de eigenaar.
//
// Nieuw labelhuis toevoegen: kopieer een item hieronder en vul de gegevens in.
// De iCal-link voor de beschikbaarheid hoort in lib/labelKalender.ts (alleen
// server), nooit hier: dit bestand gaat mee naar de browser.

export interface LabelWoning {
  id: string
  naam: string
  /** Plaats zoals ze op de kaart staat. Het land komt er vanzelf achter. */
  locatie: string
  /** Filterwaarde voor 'waar' in de zoekbalk. */
  stad: string
  /** Alleen invullen buiten België. */
  land?: { nl: string; en: string }
  collectie: 'the shore' | 'the fields'
  heroFoto: string
  /** De eigen boekingswebsite van de eigenaar. */
  eigenBoekingsUrl: string
  /** B&B: de kaart toont kamers in plaats van slaapkamers en gasten. */
  soort?: 'b&b'
  slaapkamers?: number
  badkamers?: number
  /** Voor een b&b: gasten per kamer. */
  maxGasten?: number
  /** Basisprijs per nacht op de boekingssite van de eigenaar, getoond als 'vanaf'.
   *  Bij een b&b: per kamer. */
  prijs?: number
  oppervlakte?: string
  /** Jaar van de laatste keuring, getoond op de kaart. */
  gekeurd?: number
  /** Alleen zichtbaar op preview-deploys, nooit op moroww.com. */
  voorbeeld?: boolean
}

// Beeld komt voorlopig van de boekingssite van de eigenaar. Eigen beeld hoort
// in /public/images/label/<id>/; vervang dan heroFoto door dat pad.
export const labelBeeld = (pad: string) =>
  `https://bookingenginecdn.hostaway.com/listing/${pad}?width=1600&quality=75&format=jpeg&v=2`
const beeld = labelBeeld

const SPANJE = { nl: 'Spanje', en: 'Spain' }
const FRANKRIJK = { nl: 'Frankrijk', en: 'France' }

// Volgorde: eerst België, dan het buitenland.
const alle: LabelWoning[] = [
  {
    id: 'the-black-dune',
    naam: 'The Black Dune',
    locatie: 'Oostduinkerke',
    stad: 'Oostduinkerke',
    collectie: 'the shore',
    heroFoto: beeld('141736-361593-aoY9ZaCdLrOXmdx1XUxha-6fJ-TfD--GnUMIEj2zEgow-67b1ab1a02ed7'),
    eigenBoekingsUrl: 'https://lebeaulieu.holidayfuture.com/listings/361593',
    prijs: 600,
    slaapkamers: 4,
    badkamers: 4,
    maxGasten: 8,
  },
  {
    id: 'the-five-hundred',
    naam: 'The Five Hundred',
    locatie: 'Oostduinkerke',
    stad: 'Oostduinkerke',
    collectie: 'the shore',
    heroFoto: beeld('141736-361594-IzAEmKDkeMb2F--4ypkrT8CTqMR5h6hxjywEXHWOvLmI-67b1ab0735979'),
    eigenBoekingsUrl: 'https://lebeaulieu.holidayfuture.com/listings/361594',
    prijs: 550,
    slaapkamers: 5,
    badkamers: 3,
    maxGasten: 10,
  },
  {
    id: 'the-tenth',
    naam: 'The Tenth',
    locatie: 'Knokke',
    stad: 'Knokke',
    collectie: 'the shore',
    heroFoto: beeld('141736-429120-SUYnIsRpT-h--0WFjRgv5AR8AeLpbjPM5hgw5o1Mk--Oc-68b71f271d792'),
    eigenBoekingsUrl: 'https://newstreet10.holidayfuture.com/listings/429120',
    prijs: 175,
    slaapkamers: 2,
    badkamers: 1,
    maxGasten: 4,
  },
  {
    id: 'the-mill-for-two',
    naam: 'The Mill for Two',
    locatie: 'Belsele',
    stad: 'Belsele',
    collectie: 'the fields',
    heroFoto: beeld('141736-356304-178jC29Yi9JjVyvQUuvk--DJgpjSC4tllhDhG5BW5--Is-679c991e58f4e'),
    eigenBoekingsUrl: 'https://themillhouse.holidayfuture.com/listings/356304',
    prijs: 99,
    slaapkamers: 1,
    badkamers: 1,
    maxGasten: 2,
  },
  {
    id: 'the-open-yard',
    naam: 'The Open Yard',
    locatie: 'Poperinge',
    stad: 'Poperinge',
    collectie: 'the fields',
    heroFoto: beeld('141736-386614-mE5HbfgG80ETmA2CoowoKaw2kTeh83BG6c-iZz--1Qh8-6841a0b624870'),
    eigenBoekingsUrl: 'https://terwinterbeke.holidayfuture.com/listings/386614',
    prijs: 175,
    slaapkamers: 2,
    badkamers: 2,
    maxGasten: 6,
  },
  {
    id: 'the-seven-keys',
    naam: 'The Seven Keys',
    locatie: 'Poperinge',
    stad: 'Poperinge',
    collectie: 'the fields',
    heroFoto: beeld('141736-480437-mFwOrI0p7R7nmQdriEi1o53tUYZ29RQWlIqaG3omaEU-69787ed4272b6'),
    eigenBoekingsUrl: 'https://klaverhof.holidayfuture.com/listings/480437',
    prijs: 1300,
    slaapkamers: 7,
    badkamers: 7,
    maxGasten: 18,
  },
  {
    id: 'the-full-house',
    naam: 'The Full House',
    locatie: 'Zarren',
    stad: 'Zarren',
    collectie: 'the fields',
    heroFoto: beeld('141736-461088-wDsy49c7VFqtf0v6A0h06xH-otk90qQzOT8JCKWOipo-6930434e50a62'),
    eigenBoekingsUrl: 'https://hulstehof.holidayfuture.com/listings/461088',
    prijs: 430,
    slaapkamers: 8,
    badkamers: 8,
    maxGasten: 18,
  },
  {
    id: 'the-new-chapter',
    naam: 'The New Chapter',
    locatie: 'Geraardsbergen',
    stad: 'Geraardsbergen',
    collectie: 'the fields',
    heroFoto: beeld('141736-410333-tTRrWC1e94MTL1Xo716u-1T6uobChPak-0VVoKRqsKo-686bab2d6ce37'),
    eigenBoekingsUrl: 'https://decuriositeit.holidayfuture.com/listings/410333',
    prijs: 195,
    slaapkamers: 2,
    badkamers: 1,
    maxGasten: 6,
  },
  {
    id: 'the-four-doors',
    naam: 'The Four Doors',
    locatie: 'Zwalm',
    stad: 'Zwalm',
    collectie: 'the fields',
    soort: 'b&b',
    heroFoto: beeld('141736-382686-JqFCTGamBsfrCWun3w1L6dFjnFtbJ--aDwIaITyibqak-680103909d092'),
    eigenBoekingsUrl: 'https://auportebonheur.holidayfuture.com/',
    prijs: 165,
    maxGasten: 2,
  },
  {
    id: 'the-quiet-street',
    naam: 'The Quiet Street',
    locatie: 'Brugge',
    stad: 'Brugge',
    collectie: 'the fields',
    soort: 'b&b',
    heroFoto: beeld('141736-535724-K3sjeQP8--UhaoII4056DsNzhEKhc5DqExEoOL8ocnAU-6a0daa60e07e3'),
    eigenBoekingsUrl: 'https://bridgerton.holidayfuture.com/',
    prijs: 95,
    maxGasten: 2,
  },
  {
    id: 'the-aqueduct',
    naam: 'The Aqueduct',
    locatie: 'Castillon-du-Gard',
    stad: 'Castillon-du-Gard',
    land: FRANKRIJK,
    collectie: 'the fields',
    heroFoto: beeld('141736-590036-dxBOqqAnBBaQRqOyyvQ5pQqBD5Cl9towsOsL13uGVac-6abfa7256441b'),
    eigenBoekingsUrl: 'https://bastidegarriga.holidayfuture.com/listings/590036',
    prijs: 2600,
    slaapkamers: 7,
    badkamers: 7,
    maxGasten: 15,
  },
  {
    id: 'the-half-circle',
    naam: 'The Half Circle',
    locatie: 'Costa del Sol',
    stad: 'Costa del Sol',
    land: SPANJE,
    collectie: 'the shore',
    heroFoto: beeld('141736-356311-IeCmqNXdZmpJYTt3rXzL4Zs5xY1smuf0i-NPfi--y9nw-679cb700e1fd8'),
    eigenBoekingsUrl: 'https://collineshomes.holidayfuture.com/listings/356311',
    prijs: 430,
    slaapkamers: 3,
    badkamers: 2,
    maxGasten: 6,
  },
  {
    id: 'the-long-terrace',
    naam: 'The Long Terrace',
    locatie: 'Estepona',
    stad: 'Costa del Sol',
    land: SPANJE,
    collectie: 'the shore',
    heroFoto: beeld('141736-497970-A2iZMPg--wY2i4rzQyg2j0ZCzicaOnL0cErPERMtYpU-69ccfdf6e926c'),
    eigenBoekingsUrl: 'https://mimanera.holidayfuture.com/listings/497970',
    prijs: 350,
    slaapkamers: 4,
    badkamers: 2,
    maxGasten: 8,
  },
  {
    id: 'the-first-line',
    naam: 'The First Line',
    locatie: 'Palm-Mar, Tenerife',
    stad: 'Tenerife',
    land: SPANJE,
    collectie: 'the shore',
    heroFoto: beeld('141736-457368-Yn92d6I3updZiBuQS8DYCflBfkb085pOLs--de4n6iYw-692576855b893'),
    eigenBoekingsUrl: 'https://seafrontescape.holidayfuture.com/listings/457368',
    prijs: 320,
    oppervlakte: '135m²',
    slaapkamers: 2,
    badkamers: 2,
    maxGasten: 4,
  },
  // Visserskapel: iCal staat klaar in lib/labelKalender.ts, maar het huis heeft
  // nog geen boekingswebsite en geen beeld. Toevoegen zodra die er zijn.
]

const isProductie = process.env.VERCEL_ENV === 'production'

export function liveLabelWoningen(): LabelWoning[] {
  return alle.filter((w) => !(w.voorbeeld && isProductie))
}

/** Plaats met het land erachter, voor huizen buiten België. */
export function labelPlaats(w: LabelWoning, locale: string): string {
  return w.land ? `${w.locatie}, ${locale === 'en' ? w.land.en : w.land.nl}` : w.locatie
}
