// Opmaak van de mails naar de gast bij een boeking via moroww. Elke mail draagt
// het beeld en de naam van het geboekte huis. Tabellen en inline stijlen:
// mailprogramma's kennen geen stylesheet en geen webfonts.

const SITE = 'https://www.moroww.com'
const SANS = 'Arial,Helvetica,sans-serif'
const INKT = '#1A1A1A'
const GRIJS = '#6B6863'
const LIJN = '#E3DED7'
const BLUSH = '#FAE4D6'
const ORANJE = '#FEA05E'
const TINT = { 'the shore': '#829B9B', 'the fields': '#CBD085' } as const

export type MailTaal = 'nl' | 'en' | 'fr'

export interface MailHuis {
  id: string
  naam: string
  plaats: string
  collectie: keyof typeof TINT
  /** Pad op de site of een volledige url. */
  heroFoto: string
  slogan?: string
}

export interface MailVerblijf {
  aankomst: string
  vertrek: string
  aankomstVanaf?: string
  vertrekTot?: string
  nachten: number
  gasten: number
  bedrag: string
  referentie?: number | null
  adres?: { regels: string[]; kaart: string }
  annulering?: string[]
}

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

const beeldUrl = (pad: string) => (pad.startsWith('http') ? pad : `${SITE}${encodeURI(pad)}`)

export function huisUrl(id: string, taal: MailTaal): string {
  return taal === 'nl' ? `${SITE}/collectie/${id}` : `${SITE}/${taal}/collection/${id}`
}

const p = (t: string) => `<p style="margin:0 0 16px;font-family:${SANS};font-size:16px;line-height:1.6;color:${INKT}">${t}</p>`
const klein = (t: string) => `<p style="margin:0 0 4px;font-family:${SANS};font-size:12px;letter-spacing:.04em;color:${GRIJS}">${t}</p>`

function rij(label: string, waarde: string) {
  return `<tr><td style="padding:14px 0;border-top:1px solid ${LIJN};font-family:${SANS};font-size:14px;color:${GRIJS};vertical-align:top;width:38%">${esc(label)}</td><td style="padding:14px 0;border-top:1px solid ${LIJN};font-family:${SANS};font-size:15px;line-height:1.5;color:${INKT};vertical-align:top">${waarde}</td></tr>`
}

function details(v: MailVerblijf, taal: MailTaal) {
  const nl = taal === 'nl'
  const fr = taal === 'fr'
  const dag = (titel: string, datum: string, uur?: string) =>
    `<td width="50%" style="padding:18px 20px;vertical-align:top">${klein(esc(titel))}<p style="margin:0;font-family:${SANS};font-size:17px;line-height:1.4;color:${INKT}"><strong>${esc(datum)}</strong></p>${uur ? `<p style="margin:2px 0 0;font-family:${SANS};font-size:14px;color:${GRIJS}">${esc(uur)}</p>` : ''}</td>`
  const nachten = nl ? `${v.nachten} ${v.nachten === 1 ? 'nacht' : 'nachten'}` : fr ? `${v.nachten} ${v.nachten === 1 ? 'nuit' : 'nuits'}` : `${v.nachten} ${v.nachten === 1 ? 'night' : 'nights'}`
  const gasten = nl ? `${v.gasten} ${v.gasten === 1 ? 'gast' : 'gasten'}` : fr ? `${v.gasten} ${v.gasten === 1 ? 'voyageur' : 'voyageurs'}` : `${v.gasten} ${v.gasten === 1 ? 'guest' : 'guests'}`
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BLUSH};border-radius:14px;margin:8px 0 12px"><tr>
      ${dag(nl ? 'aankomst' : fr ? 'arrivée' : 'arrival', v.aankomst, v.aankomstVanaf && (nl ? `vanaf ${v.aankomstVanaf}` : fr ? `à partir de ${v.aankomstVanaf}` : `from ${v.aankomstVanaf}`))}
      ${dag(nl ? 'vertrek' : fr ? 'départ' : 'departure', v.vertrek, v.vertrekTot && (nl ? `tot ${v.vertrekTot}` : fr ? `jusqu'à ${v.vertrekTot}` : `by ${v.vertrekTot}`))}
    </tr></table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;border-bottom:1px solid ${LIJN}">
      ${rij(nl ? 'verblijf' : fr ? 'séjour' : 'stay', `${nachten} · ${gasten}`)}
      ${v.adres ? rij(nl ? 'adres' : fr ? 'adresse' : 'address', `${v.adres.regels.map(esc).join('<br>')}<br><a href="${esc(v.adres.kaart)}" style="color:${INKT}">${nl ? 'open in Google Maps' : fr ? 'ouvrir dans Google Maps' : 'open in Google Maps'}</a>`) : ''}
      ${rij(nl ? 'betaald' : fr ? 'payé' : 'paid', esc(v.bedrag))}
      ${v.referentie ? rij(nl ? 'reservatienummer' : fr ? 'numéro de réservation' : 'booking number', String(v.referentie)) : ''}
      ${v.annulering?.length ? rij(nl ? 'annuleren' : fr ? 'annulation' : 'cancellation', v.annulering.map(esc).join('<br>')) : ''}
    </table>`
}

/** De mail in het kleed van het huis. `alineas` is platte tekst, één alinea per item. */
export function gastMail(o: { taal: MailTaal; huis: MailHuis; boven: string; alineas: string[]; verblijf?: MailVerblijf; slot?: string[] }): string {
  const { taal, huis } = o
  const nl = taal === 'nl'
  const fr = taal === 'fr'
  const knop = nl ? 'bekijk het huis' : fr ? 'voir la maison' : 'view the home'
  return `<div style="background:#FBFAF8;padding:28px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:18px;overflow:hidden">
    <tr><td style="padding:22px 36px"><img src="${SITE}/images/logo.png" width="118" alt="moroww" style="display:block;border:0;width:118px;height:auto"></td></tr>
    <tr><td><img src="${esc(beeldUrl(huis.heroFoto))}" width="600" alt="${esc(huis.naam)}" style="display:block;border:0;width:100%;height:auto"></td></tr>
    <tr><td style="height:6px;line-height:6px;font-size:0;background:${TINT[huis.collectie]}">&nbsp;</td></tr>
    <tr><td style="padding:30px 36px 6px">
      ${klein(esc(o.boven))}
      <h1 style="margin:0 0 6px;font-family:${SANS};font-size:30px;line-height:1.15;font-weight:bold;color:${INKT}">${esc(huis.naam)}</h1>
      <p style="margin:0 0 24px;font-family:${SANS};font-size:15px;line-height:1.5;color:${GRIJS}">${esc(huis.plaats)}${huis.slogan ? `<br><em>${esc(huis.slogan)}</em>` : ''}</p>
      ${o.alineas.map((a) => p(esc(a))).join('')}
      ${o.verblijf ? details(o.verblijf, taal) : ''}
      ${(o.slot ?? []).map((a) => p(esc(a))).join('')}
      <p style="margin:8px 0 0"><a href="${huisUrl(huis.id, taal)}" style="display:inline-block;background:${ORANJE};color:${INKT};font-family:${SANS};font-size:15px;font-weight:bold;text-decoration:none;padding:13px 26px;border-radius:999px">${knop}</a></p>
    </td></tr>
    <tr><td style="padding:26px 36px 30px"><p style="margin:0;padding-top:18px;border-top:1px solid ${LIJN};font-family:${SANS};font-size:13px;line-height:1.6;color:${GRIJS}">${nl ? 'Warme groet,' : fr ? 'Bien cordialement,' : 'Warm regards,'}<br>moroww · +32 456 91 20 24 · info@moroww.com</p></td></tr>
  </table></div>`
}
