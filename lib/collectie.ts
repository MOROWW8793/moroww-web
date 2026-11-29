import { liveWoningen, type Woning } from '@/lib/woningen'
import { labelAlsWoning, labelPaginaIds } from '@/lib/labelPagina'

// Eén collectie (nov 2026): alle huizen dragen het moroww-label. Er is geen
// onderscheid meer tussen "eigen" huizen en labelhuizen, alleen een verschil
// in waar de gast boekt: bij sommige via moroww.com, bij andere op de website
// van de eigenaar (`externBoeken`). Elke lijst die gasten zien, leunt hierop.
export function alleWoningen(locale: string): Woning[] {
  const label = labelPaginaIds()
    .map((id) => labelAlsWoning(id, locale))
    .filter((w): w is Woning => w !== null)
  return [...liveWoningen(), ...label]
}
