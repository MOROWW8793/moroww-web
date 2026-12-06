import { bezetteNachten } from '@/lib/ical'
import { liveLabelWoningen } from '@/lib/labelWoningen'
import type { KalenderDag } from '@/lib/boeking'

// ALLEEN SERVER: importeer dit bestand nooit in een client component.
//
// Beschikbaarheid van labelhuizen, gelezen uit de iCal-feed van de eigenaar
// of zijn beheerder. Alleen op de server: de feed-links bevatten een sleutel
// en horen niet in de browser of in git.
//
// LABEL_ICAL_HOSTAWAY = https://ical.hostaway.com/ical/<sleutel>/listings
// (in .env.local en bij de Environment Variables van het Vercel-project).

const HOSTAWAY: Record<string, number> = {
  'the-mill-for-two': 356304,
  'the-half-circle': 356311,
  'the-black-dune': 361593,
  'the-five-hundred': 361594,
  // B&B's: de feed is die van één kamer, niet van het hele huis.
  'the-four-doors': 382686,
  'the-open-yard': 386614,
  'the-new-chapter': 410333,
  'the-tenth': 429120,
  'the-first-line': 457368,
  'the-full-house': 461088,
  'the-seven-keys': 480437,
  'the-long-terrace': 497970,
  'the-quiet-street': 535724,
  'the-aqueduct': 590036,
  // Nog niet in lib/labelWoningen.ts (geen boekingswebsite, geen beeld).
  'visserskapel': 634969,
}

export class LabelKalenderFout extends Error {}

function feedVoor(id: string): string | null {
  const basis = process.env.LABEL_ICAL_HOSTAWAY?.replace(/\/+$/, '')
  const listing = HOSTAWAY[id]
  return basis && listing ? `${basis}/${listing}.ics` : null
}

/** Is dit een labelhuis dat op de site staat? */
export function isLabelWoning(id: unknown): id is string {
  return typeof id === 'string' && liveLabelWoningen().some((w) => w.id === id)
}

/** Kalender in dezelfde vorm als die van de eigen collectie. Een iCal-feed
 *  kent alleen vrij of bezet: minimumduur en aankomstdagen controleert de
 *  boekingssite van de eigenaar. */
export async function labelKalender(id: string, van: string, dagen: number): Promise<KalenderDag[]> {
  const url = feedVoor(id)
  if (!url) throw new LabelKalenderFout(`geen iCal-feed ingesteld voor ${id}`)
  return kalenderUitFeed(id, url, van, dagen)
}

/** Leest één iCal-feed en zet die om naar kalenderdagen. */
export async function kalenderUitFeed(id: string, url: string, van: string, dagen: number): Promise<KalenderDag[]> {
  let ics: string
  try {
    const r = await fetch(url, { next: { revalidate: 900 }, signal: AbortSignal.timeout(8000) })
    if (!r.ok) throw new Error(String(r.status))
    ics = await r.text()
  } catch (err) {
    throw new LabelKalenderFout(`iCal-feed van ${id} antwoordt niet (${err instanceof Error ? err.message : 'fout'})`)
  }
  if (!ics.includes('BEGIN:VCALENDAR')) throw new LabelKalenderFout(`iCal-feed van ${id} is geen kalender`)

  const bezet = bezetteNachten(ics)
  const start = new Date(van + 'T00:00:00Z')
  return Array.from({ length: dagen + 1 }, (_, i) => {
    const d = new Date(start)
    d.setUTCDate(d.getUTCDate() + i)
    const datum = d.toISOString().slice(0, 10)
    return { datum, vrij: !bezet.has(datum), minNachten: 1, geenAankomst: false, geenVertrek: false }
  })
}
