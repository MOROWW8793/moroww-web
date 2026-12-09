// Een huis is 'nieuw' tot zes weken nadat het in de collectie kwam. Daarna
// verdwijnt het label vanzelf, bij de volgende build of hervalidatie.
export const NIEUW_DAGEN = 42

export function isNieuw(opgenomen?: string, nu: Date = new Date()): boolean {
  if (!opgenomen) return false
  const t = Date.parse(opgenomen)
  if (Number.isNaN(t)) return false
  const verschil = nu.getTime() - t
  return verschil >= 0 && verschil < NIEUW_DAGEN * 86_400_000
}
