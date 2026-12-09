import { isNieuw } from '@/lib/nieuw'
import type { Woning } from '@/lib/woningen'
import { liveLabelWoningen, labelPlaats, labelBeeld } from '@/lib/labelWoningen'
import { labelInhoud } from '@/lib/labelInhoud'

// Een labelhuis in de vorm van een woning uit de eigen collectie, zodat het
// dezelfde pandpagina krijgt (/collectie/<id>). Het verschil zit in het
// boeken: `externBoeken` stuurt de gast naar de website van de eigenaar.

/** Labelhuizen die een eigen pagina hebben. */
export function labelPaginaIds(): string[] {
  return liveLabelWoningen().filter((w) => labelInhoud[w.id]).map((w) => w.id)
}

export function labelAlsWoning(id: string, locale: string): Woning | null {
  const w = liveLabelWoningen().find((x) => x.id === id)
  const inhoud = labelInhoud[id]
  if (!w || !inhoud) return null
  const fotos = inhoud.fotos.map(labelBeeld)
  // Bij een b&b gelden slaapkamers en gasten per kamer; die cijfers horen
  // niet als kerncijfer van het hele huis bovenaan de pagina.
  const huis = w.soort !== 'b&b'
  return {
    id: w.id,
    naam: w.naam,
    collectie: w.collectie,
    locatie: labelPlaats(w, locale),
    stad: w.stad,
    slaapkamers: huis ? w.slaapkamers : undefined,
    badkamers: huis ? w.badkamers : undefined,
    maxGasten: huis ? w.maxGasten : undefined,
    oppervlakte: w.oppervlakte,
    vergunningsnummer: w.registratienummer,
    prijs: w.prijs,
    tags: inhoud.tags,
    slogan: inhoud.slogan,
    introductie: inhoud.introductie,
    beschrijving: inhoud.introductie,
    volledigeBeschrijving: inhoud.volledigeBeschrijving,
    hoogtepunten: inhoud.hoogtepunten,
    inCheckin: inhoud.inCheckin,
    uitCheckin: inhoud.uitCheckin,
    heroFoto: fotos[0] ?? w.heroFoto,
    nieuw: isNieuw(w.opgenomen),
    fotos: fotos.length > 0 ? fotos : [w.heroFoto],
    buurt: inhoud.buurt,
    // Achter de buurttekst: een latere foto uit de reeks, niet de herofoto.
    fotoNaBuurt: inhoud.buurt ? (fotos[5] ?? fotos[fotos.length - 1] ?? null) : null,
    boekUrl: w.eigenBoekingsUrl,
    externBoeken: w.eigenBoekingsUrl,
    soort: w.soort,
    buitenland: !!w.land,
  }
}
