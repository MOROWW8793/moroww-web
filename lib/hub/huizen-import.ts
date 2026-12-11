// moroww hub · huizen in bulk invoeren.
// Een beheerder plakt een lijst uit een spreadsheet (Google Sheets, Excel, een export
// uit Hostaway of Guesty). De eerste regel bevat de kolomnamen. Tab, puntkomma en
// komma werken als scheidingsteken. Kolomnamen mogen Nederlands of Engels zijn.

export interface HuisRij {
  naam: string;
  adres: string;
  postcode: string;
  gemeente: string;
  slaapkamers: number | null;
  badkamers: number | null;
  bedden: string | null;
  toegang: string | null;
  parkeren: string | null;
  contact_naam: string | null;
  contact_telefoon: string | null;
  opmerkingen: string | null;
}

export interface ImportResultaat {
  rijen: HuisRij[];
  fouten: { regel: number; naam: string; reden: string }[];
  onbekendeKolommen: string[];
}

type Veld = keyof HuisRij;

// Elke kolomnaam die we herkennen, na het opschonen (kleine letters, zonder accenten en leestekens).
const synoniemen: Record<Veld, string[]> = {
  naam: ['naam', 'huis', 'huisnaam', 'pand', 'listing', 'listingnaam', 'name', 'listingname', 'propertyname', 'nickname', 'internalname', 'title', 'titel'],
  adres: ['adres', 'straat', 'straatennummer', 'address', 'street', 'streetaddress', 'address1', 'addressline1'],
  postcode: ['postcode', 'zip', 'zipcode', 'postalcode', 'postcode/zip'],
  gemeente: ['gemeente', 'stad', 'plaats', 'woonplaats', 'city', 'town', 'locality'],
  slaapkamers: ['slaapkamers', 'kamers', 'bedrooms', 'bedroomsnumber', 'bedroomcount'],
  badkamers: ['badkamers', 'bathrooms', 'bathroomsnumber', 'bathroomcount'],
  bedden: ['bedden', 'beds', 'bedsnumber', 'bedtypes', 'bedden(type)'],
  toegang: ['toegang', 'sleutel', 'code', 'deurcode', 'access', 'checkininstructions', 'doorcode', 'keybox'],
  parkeren: ['parkeren', 'parking', 'parkeerplaats'],
  contact_naam: ['contactnaam', 'contactterplaatse', 'contact', 'eigenaar', 'owner', 'contactname'],
  contact_telefoon: ['contacttelefoon', 'telefoon', 'gsm', 'phone', 'contactphone', 'telefoonnummer'],
  opmerkingen: ['opmerkingen', 'notities', 'notes', 'nogteweten', 'info', 'remarks'],
};

const schoon = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s_\-.:#]/g, '');

const kolomVoor = new Map<string, Veld>();
for (const [veld, namen] of Object.entries(synoniemen) as [Veld, string[]][]) {
  kolomVoor.set(schoon(veld), veld);
  for (const n of namen) kolomVoor.set(schoon(n), veld);
}

// Het scheidingsteken dat het vaakst in de kopregel staat, buiten aanhalingstekens.
function scheiding(kop: string): string {
  const tel = (c: string) => kop.split(c).length - 1;
  const kandidaten = ['\t', ';', ','].map((c) => [c, tel(c)] as const).sort((a, b) => b[1] - a[1]);
  return kandidaten[0][1] > 0 ? kandidaten[0][0] : '\t';
}

// Splitst de tekst in rijen en cellen, met aanhalingstekens zoals Excel en Sheets ze schrijven.
function leesTabel(tekst: string, sep: string): string[][] {
  const rijen: string[][] = [];
  let rij: string[] = [];
  let cel = '';
  let tussen = false;
  for (let i = 0; i < tekst.length; i++) {
    const c = tekst[i];
    if (tussen) {
      if (c === '"' && tekst[i + 1] === '"') { cel += '"'; i++; }
      else if (c === '"') tussen = false;
      else cel += c;
    } else if (c === '"' && cel === '') tussen = true;
    else if (c === sep) { rij.push(cel); cel = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && tekst[i + 1] === '\n') i++;
      rij.push(cel); rijen.push(rij); rij = []; cel = '';
    } else cel += c;
  }
  if (cel !== '' || rij.length) { rij.push(cel); rijen.push(rij); }
  return rijen.filter((r) => r.some((c) => c.trim() !== ''));
}

const kort = (v: string | undefined, max: number) => (v ?? '').trim().replace(/\s+/g, ' ').slice(0, max);
const lang = (v: string | undefined, max: number) => (v ?? '').trim().slice(0, max);

function getal(v: string | undefined): number | null {
  const t = kort(v, 6).replace(',', '.');
  if (!t) return null;
  const n = Math.round(Number(t));
  return Number.isFinite(n) && n >= 0 && n <= 50 ? n : null;
}

// Haalt een Belgische, Nederlandse of Franse postcode uit een adres als die kolom ontbreekt:
// "Kerkstraat 1, 8790 Waregem" wordt adres "Kerkstraat 1", postcode "8790", gemeente "Waregem".
function splitsAdres(adres: string): { adres: string; postcode: string; gemeente: string } | null {
  const m = adres.match(/^(.*?)[,\s]+((?:[A-Z]{1,2}[- ]?)?\d{4,5}(?:\s?[A-Z]{2})?)\s+([^,\d][^,]*?)(?:,\s*[^,]+)?$/);
  return m ? { adres: m[1].trim().replace(/,$/, ''), postcode: m[2].trim(), gemeente: m[3].trim() } : null;
}

export function leesHuizen(invoer: string): ImportResultaat {
  const tekst = invoer.replace(/^﻿/, '').trim();
  const res: ImportResultaat = { rijen: [], fouten: [], onbekendeKolommen: [] };
  if (!tekst) return res;
  const eersteRegel = tekst.split(/\r?\n/, 1)[0];
  const tabel = leesTabel(tekst, scheiding(eersteRegel));
  if (tabel.length < 2) {
    res.fouten.push({ regel: 1, naam: '', reden: 'Er staat alleen een kopregel. Plak de kopregel en daaronder één regel per huis.' });
    return res;
  }

  const kop = tabel[0].map((k) => kolomVoor.get(schoon(k)) ?? null);
  res.onbekendeKolommen = tabel[0].filter((_, i) => !kop[i]).map((k) => k.trim()).filter(Boolean);
  if (!kop.includes('naam')) {
    res.fouten.push({ regel: 1, naam: '', reden: 'Geen kolom met de naam van het huis gevonden. Noem ze "naam".' });
    return res;
  }

  const gezien = new Set<string>();
  tabel.slice(1).forEach((cellen, i) => {
    const regel = i + 2;
    const w: Partial<Record<Veld, string>> = {};
    kop.forEach((veld, k) => {
      if (veld && !w[veld] && (cellen[k] ?? '').trim()) w[veld] = cellen[k];
    });
    const naam = kort(w.naam, 120);
    if (!naam) { res.fouten.push({ regel, naam: '', reden: 'geen naam' }); return; }

    let adres = kort(w.adres, 200);
    let postcode = kort(w.postcode, 12);
    let gemeente = kort(w.gemeente, 80);
    if (adres && (!postcode || !gemeente)) {
      const s = splitsAdres(adres);
      if (s) { adres = s.adres; postcode = postcode || s.postcode; gemeente = gemeente || s.gemeente; }
    }
    const mist = [!adres && 'adres', !postcode && 'postcode', !gemeente && 'gemeente'].filter(Boolean);
    if (mist.length) { res.fouten.push({ regel, naam, reden: `${mist.join(', ')} ontbreekt` }); return; }

    const sleutel = schoon(naam);
    if (gezien.has(sleutel)) { res.fouten.push({ regel, naam, reden: 'staat twee keer in de lijst' }); return; }
    gezien.add(sleutel);

    res.rijen.push({
      naam, adres, postcode, gemeente,
      slaapkamers: getal(w.slaapkamers),
      badkamers: getal(w.badkamers),
      bedden: kort(w.bedden, 300) || null,
      toegang: lang(w.toegang, 1000) || null,
      parkeren: kort(w.parkeren, 300) || null,
      contact_naam: kort(w.contact_naam, 120) || null,
      contact_telefoon: kort(w.contact_telefoon, 40) || null,
      opmerkingen: lang(w.opmerkingen, 2000) || null,
    });
  });
  return res;
}

// De kopregel van het sjabloon dat we beheerders sturen.
export const sjabloonKop = ['naam', 'adres', 'postcode', 'gemeente', 'slaapkamers', 'badkamers', 'bedden', 'toegang', 'parkeren', 'contact naam', 'contact telefoon', 'opmerkingen'];

export const naamSleutel = schoon;
