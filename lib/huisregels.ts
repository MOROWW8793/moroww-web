// Huisregels die voor elk huis met het moroww-label gelden (dec 2026), plus
// wat per huis verschilt (maximum gasten, geluidsmeter). Ze staan vóór het
// boeken op de pandpagina en de gast aanvaardt ze bij het afrekenen.
//
// Af te stemmen met de beheerder: wat hier staat, moet hij ook handhaven.

import type { Woning } from '@/lib/woningen'

type Tekst = { nl: string; en: string; fr: string }

const ALTIJD: Tekst[] = [
  { nl: 'Geen feesten of evenementen', en: 'No parties or events', fr: 'Pas de fêtes ni d\'événements' },
  { nl: 'Rust na 22 u, ook buiten', en: 'Quiet after 10 pm, outside too', fr: 'Calme après 22 h, à l\'extérieur aussi' },
  { nl: 'Niet roken binnen', en: 'No smoking indoors', fr: 'Interdiction de fumer à l\'intérieur' },
]

export function huisregels(w: Pick<Woning, 'maxGasten' | 'geluidssensor'>, locale: string): string[] {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const regels = [...ALTIJD.map((r) => (nl ? r.nl : fr ? r.fr : r.en))]
  if (w.maxGasten) regels.push(nl ? `Maximaal ${w.maxGasten} gasten, ook overdag` : fr ? `Jusqu'à ${w.maxGasten} voyageurs, journée comprise` : `Up to ${w.maxGasten} guests, daytime included`)
  if (w.geluidssensor)
    regels.push(nl ? 'Geluidsmeter in het huis: meet enkel het volume, geen camera, geen opname' : fr ? 'Sonomètre dans la maison : il mesure uniquement le volume, pas de caméra, pas d\'enregistrement' : 'Noise meter in the home: measures volume only, no camera, no recording')
  return regels
}

/** Korte versie voor het boekingspaneel. */
export function huisregelsKort(locale: string): string {
  return locale === 'en' ? 'No parties · quiet after 10 pm · no smoking indoors' : locale === 'fr' ? 'Pas de fêtes · calme après 22 h · interdiction de fumer à l\'intérieur' : 'Geen feesten · rust na 22 u · niet roken binnen'
}
