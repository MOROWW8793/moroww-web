// Huisregels die voor elk huis met het moroww-label gelden (dec 2026), plus
// wat per huis verschilt (maximum gasten, geluidsmeter). Ze staan vóór het
// boeken op de pandpagina en de gast aanvaardt ze bij het afrekenen.
//
// Af te stemmen met de beheerder: wat hier staat, moet hij ook handhaven.

import type { Woning } from '@/lib/woningen'

type Tekst = { nl: string; en: string }

const ALTIJD: Tekst[] = [
  { nl: 'Geen feesten of evenementen', en: 'No parties or events' },
  { nl: 'Rust na 22 u, ook buiten', en: 'Quiet after 10 pm, outside too' },
  { nl: 'Niet roken binnen', en: 'No smoking indoors' },
]

export function huisregels(w: Pick<Woning, 'maxGasten' | 'geluidssensor'>, locale: string): string[] {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const regels = [...ALTIJD.map((r) => (nl ? r.nl : r.en))]
  if (w.maxGasten) regels.push(nl ? `Maximaal ${w.maxGasten} gasten, ook overdag` : fr ? `Jusqu'à ${w.maxGasten} voyageurs, journée comprise` : `Up to ${w.maxGasten} guests, daytime included`)
  if (w.geluidssensor)
    regels.push(nl ? 'Geluidsmeter in het huis: meet enkel het volume, geen camera, geen opname' : fr ? 'Sonomètre dans la maison : il mesure uniquement le volume, pas de caméra, pas d\'enregistrement' : 'Noise meter in the home: measures volume only, no camera, no recording')
  return regels
}

/** Korte versie voor het boekingspaneel. */
export function huisregelsKort(locale: string): string {
  return locale === 'en' ? 'No parties · quiet after 10 pm · no smoking indoors' : 'Geen feesten · rust na 22 u · niet roken binnen'
}
