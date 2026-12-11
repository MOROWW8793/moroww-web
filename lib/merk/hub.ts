// Inhoud van moroww hub op één plek.
// Een partner komt pas met naam op de site als de samenwerking getekend is
// (status 'live'). Merken tonen we bij naam: zichtbaarheid in de huizen is wat
// ze bij ons zoeken. Vakmensen blijven op de publieke pagina's zonder naam,
// zodat opdrachten via moroww blijven lopen; leden zien de namen in de hub.

export type PartnerStatus = 'live' | 'binnenkort';

export interface HubPartner {
  /** Leeg tot de samenwerking getekend is. */
  naam?: string;
  wat: string;
  /** Voordeel voor leden; leeg laten tot het afgesproken is. */
  voordeel?: string;
  url?: string;
  status: PartnerStatus;
  /** Naam tonen op de publieke pagina's (merken wel, vakmensen niet). */
  naamPubliek: boolean;
}

export interface PartnerCategorie {
  sleutel: string;
  label: string;
  titel: string;
  tekst: string;
  foto: string;
  partners: HubPartner[];
}

export const partnerCategorieen: PartnerCategorie[] = [
  {
    sleutel: 'tools',
    foto: '/images/hub/tools-laptop.jpg',
    label: 'Tools en software',
    titel: 'Kalender, prijzen, gastberichten.',
    tekst: 'Voor wie zelf verhuurt: één kalender over alle platformen, prijzen die meebewegen, berichten die op tijd vertrekken.',
    partners: [
      { wat: 'beheersoftware voor wie zelf verhuurt', status: 'binnenkort', naamPubliek: true },
    ],
  },
  {
    sleutel: 'huis',
    foto: '/images/hub/huis-moro-badkamer.jpg',
    label: 'In het huis',
    titel: 'Wat de gast ruikt en voelt.',
    tekst: 'Geur, linnen en de essentials in de badkamer. Dezelfde die we in de huizen van de collectie gebruiken.',
    partners: [
      { wat: 'geur', status: 'binnenkort', naamPubliek: true },
      { wat: 'huurlinnen', status: 'binnenkort', naamPubliek: true },
      { naam: 'MORO Essentials', wat: 'badkamerproducten, Belgisch merk', url: 'https://moro-essentials.com/nl/collections/all-products-new', status: 'live', naamPubliek: true },
    ],
  },
  {
    sleutel: 'stil',
    foto: '/images/standaard/V2-63.jpg',
    label: 'Slimme toestellen',
    titel: 'Slot, licht, warmte, sensoren.',
    tekst: 'Techniek die werkt zonder dat de gast ze ziet. Met advies over wat past bij je huis.',
    partners: [
      { naam: 'Nuki', wat: 'slimme sloten · moroww is gecertificeerd Nuki Pro Partner en installeert zelf', url: 'https://nuki.io/nl-nl/', status: 'live', naamPubliek: true },
    ],
  },
  {
    sleutel: 'vakmensen',
    foto: '/images/standaard/V2-19.jpg',
    label: 'Vakmensen',
    titel: 'Schoonmaak, onderhoud, foto.',
    tekst: 'Mensen die weten wat een wissel is. Per regio, en alleen wie we zelf aan het werk zagen. Je vraagt het via moroww; wij plannen in en volgen op.',
    partners: [
      { naam: 'Opruimingen CB', wat: 'schoonmaak, dieptereiniging en ontruiming · West- en Oost-Vlaanderen', url: 'https://www.opruimingencb.be/', status: 'live', naamPubliek: false },
      { naam: 'Amelie Bauwens', wat: 'fotografie volgens de moroww-standaard', url: 'https://www.ameliebauwens.com/', status: 'live', naamPubliek: false },
    ],
  },
];

/** Merken die live zijn en bij naam op de site mogen. */
export const publiekeMerken = partnerCategorieen
  .filter((c) => c.sleutel !== 'vakmensen')
  .flatMap((c) => c.partners.filter((p) => p.status === 'live' && p.naamPubliek && p.naam).map((p) => ({ ...p, naam: p.naam as string, categorie: c.label })));

export const hoeWeKiezen: [string, string][] = [
  ['Het past bij het label', 'Wat een partner doet, moet een gast in een moroww-huis merken. Of net niet merken.'],
  ['We gebruiken het zelf', 'Een partner werkt eerst in de huizen van de collectie, voor hij in de hub komt.'],
  ['Een voordeel voor leden', 'Elke partner geeft leden van de hub iets wat anderen niet krijgen.'],
  ['Eén aanspreekpunt', 'Leden weten wie ze moeten bellen, en krijgen snel antwoord.'],
];

export const academyThemas: [string, string][] = [
  ['De eerste tien seconden', 'Geur, licht en warmte bij aankomst, en wat dat doet met je reviews.'],
  ['Je cijfers', 'Wat een nacht je echt kost, en hoe je prijzen zet die kloppen.'],
  ['Reviews', 'Waarom gasten vijf sterren geven, en waarom niet.'],
  ['De regels', 'Wat verandert er, en wat betekent het voor jouw huis. Met moroww advisory.'],
];
