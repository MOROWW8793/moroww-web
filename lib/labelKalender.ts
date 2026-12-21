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

export const HOSTAWAY_LISTINGS: Record<string, number> = {
  'the-millhouse': 356304,
  'colina-del-mar': 356311,
  'the-lodge': 361593,
  'le-beaulieu': 361594,
  'chez-marraine': 648968,
  // B&B's: de feed is die van één kamer, niet van het hele huis.
  'au-porte-bonheur': 382686,
  'ter-winterbeke': 386614,
  'de-curiositeit': 410333,
  'newstreet10': 429120,
  'hulstehof': 461088,
  'het-klaverhof': 480437,
  'penthouse-mi-manera': 497970,
  'bridgerton': 535724,
  'bastide-garriga': 590036,
  // Nog niet in lib/labelWoningen.ts (geen boekingswebsite, geen beeld).
  'visserskapel': 634969,
  // De eigen collectie (lib/woningen.ts). Sinds dec 2026 staan deze huizen
  // in de Hostaway van de beheerder; het Guesty-abonnement is stopgezet.
  'anna-helena-ursel': 662448,
  'zeedijk-nieuwpoort': 662449,
  'moroww-oostende': 662450,
  'house-1783-11': 662451,
  'penthouse-v8b': 662452,
  'nosso-knokke': 662453,
  'cozy-relax-beernem': 662454,
}

export class LabelKalenderFout extends Error {}

function feedVoor(id: string): string | null {
  const basis = process.env.LABEL_ICAL_HOSTAWAY?.replace(/\/+$/, '')
  const listing = HOSTAWAY_LISTINGS[id]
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
