import { liveWoningen } from '@/lib/woningen'
import { kalenderUitFeed } from '@/lib/labelKalender'
import type { KalenderDag } from '@/lib/boeking'

// ALLEEN SERVER: importeer dit bestand nooit in een client component.
//
// Huizen op aanvraag (Woning.opAanvraag): niet aan Guesty gekoppeld. De gast
// stuurt een aanvraag naar moroww, de eigenaar bevestigt beschikbaarheid,
// prijs en voorwaarden.
//
// Zonder iCal-feed (Sophora, nov 2026) is de kalender open: elke dag is te
// kiezen. Komt er later een feed, zet de link dan in een omgevingsvariabele
// (.env.local en de Environment Variables van het Vercel-project), niet in git:
//
// ICAL_SOPHORA = <iCal-link van de kalender van Sophora>

const FEEDS: Record<string, () => string | undefined> = {
  sophora: () => process.env.ICAL_SOPHORA,
}

export function isAanvraagWoning(id: unknown): id is string {
  return typeof id === 'string' && liveWoningen().some((w) => w.id === id && w.opAanvraag && !w.comingSoon)
}

export async function aanvraagKalender(id: string, van: string, dagen: number): Promise<KalenderDag[]> {
  const url = FEEDS[id]?.()?.trim()
  if (url) return kalenderUitFeed(id, url, van, dagen)
  const start = new Date(van + 'T00:00:00Z')
  return Array.from({ length: dagen + 1 }, (_, i) => {
    const d = new Date(start)
    d.setUTCDate(d.getUTCDate() + i)
    return { datum: d.toISOString().slice(0, 10), vrij: true, minNachten: 1, geenAankomst: false, geenVertrek: false }
  })
}
