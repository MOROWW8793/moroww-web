// ALLEEN SERVER. Gastenaccount op moroww.com (dec 2026).
//
// Inloggen en aanmelden zijn hetzelfde: de gast geeft zijn e-mail en krijgt
// een link. Geen wachtwoord. Het account toont zijn verblijven (boekingen via
// moroww op hetzelfde e-mailadres) en de huizen die hij bewaarde.
// Punten komen later: het account is daar de basis voor.

import { hubClient } from '@/lib/hub/supabase'
import { db, type LabelBoeking } from '@/lib/labelBoeken'
import { demoAan, demoBoekingen } from '@/lib/demo'
import { liveLabelWoningen } from '@/lib/labelWoningen'
import { HOSTAWAY_LISTINGS } from '@/lib/labelKalender'

/** Zelfde Supabase-sessie als de hub: één account per e-mailadres. */
export const gastClient = hubClient

export interface Gast {
  id: string
  email: string
  voornaam?: string
  achternaam?: string
  telefoon?: string
}

export async function gastSessie(): Promise<Gast | null> {
  const sb = await gastClient()
  const { data } = await sb.auth.getUser()
  const u = data.user
  if (!u?.email) return null
  const m = (u.user_metadata ?? {}) as Record<string, unknown>
  const s = (k: string) => (typeof m[k] === 'string' ? (m[k] as string) : undefined)
  return { id: u.id, email: u.email, voornaam: s('voornaam'), achternaam: s('achternaam'), telefoon: s('telefoon') }
}

/** Boekingen via moroww van deze gast: op account-id of op hetzelfde (bevestigde) e-mailadres. */
export async function mijnVerblijven(gast: Gast): Promise<LabelBoeking[]> {
  if (demoAan()) {
    return demoBoekingen(
      liveLabelWoningen()
        .filter((w) => HOSTAWAY_LISTINGS[w.id])
        .slice(2, 5)
        .map((w) => ({ id: w.id, listingId: HOSTAWAY_LISTINGS[w.id], prijs: w.prijs ?? 200 })),
    ).map((b, i) => ({ ...b, email: gast.email, status: i === 1 ? 'bevestigd' : b.status === 'fout' ? 'bevestigd' : b.status }))
  }
  // Twee exacte zoekopdrachten in plaats van één 'or' met ilike: in ilike zijn
  // _ en % jokers, en dan zou een gast andermans boekingen kunnen zien.
  // Het e-mailadres wordt bij de boeking in kleine letters opgeslagen.
  const statussen = ['bevestigd', 'geannuleerd', 'terugbetaald']
  const [opId, opEmail] = await Promise.all([
    db().from('label_boekingen').select('*').eq('gast_id', gast.id).in('status', statussen),
    db().from('label_boekingen').select('*').eq('email', gast.email.toLowerCase()).in('status', statussen),
  ])
  if (opId.error || opEmail.error) {
    console.error('[gast] verblijven', opId.error?.message ?? opEmail.error?.message)
    return []
  }
  const perId = new Map<string, LabelBoeking>()
  for (const b of [...(opId.data ?? []), ...(opEmail.data ?? [])] as LabelBoeking[]) perId.set(b.id, b)
  return [...perId.values()].sort((a, b) => b.aankomst.localeCompare(a.aankomst))
}

export async function mijnFavorieten(): Promise<string[]> {
  const sb = await gastClient()
  const { data, error } = await sb.from('gast_favorieten').select('woning_id').order('aangemaakt_op', { ascending: false })
  if (error) return []
  return (data ?? []).map((r: { woning_id: string }) => r.woning_id)
}

/** Enkel interne paden als bestemming na het inloggen. */
export function veiligeTerug(naar: string | null | undefined): string {
  return naar && /^\/(en\/)?(account|collectie|collection)(\/[\w-]+)*(\/(boeken|book))?(\?[\w=&%.-]*)?$/.test(naar) ? naar : '/account'
}
