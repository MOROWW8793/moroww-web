// Met wie je gaat (dec 2026). Twee doelen:
//   - gasten kiezen zelf het huis dat bij hun gezelschap past ("ideaal voor")
//   - bij het boeken zeggen ze wie er meekomt, zodat de beheerder weet wie hij
//     ontvangt. Dat trekt rustige gasten aan zonder extra drempel.
//
// Per huis afgeleid uit gasten en slaapkamers. Klopt dat niet voor een huis,
// zet het dan in OVERRIDE.

import type { Woning } from '@/lib/woningen'

export type Gezelschap = 'koppels' | 'gezinnen' | 'samen'
export const GEZELSCHAPPEN: Gezelschap[] = ['koppels', 'gezinnen', 'samen']

export const GEZELSCHAP_NAAM: Record<Gezelschap, { nl: string; en: string; fr: string }> = {
  koppels: { nl: 'koppels', en: 'couples', fr: 'couples' },
  gezinnen: { nl: 'gezinnen', en: 'families', fr: 'familles' },
  samen: { nl: 'familie of vrienden samen', en: 'family or friends together', fr: 'en famille ou entre amis' },
}

/** Voor de afrekenstap: wie komt er mee. */
export const GEZELSCHAP_KEUZE: Record<Gezelschap, { nl: string; en: string; fr: string }> = {
  koppels: { nl: 'met z’n tweeën', en: 'the two of us', fr: 'à deux' },
  gezinnen: { nl: 'met het gezin', en: 'with the family', fr: 'en famille' },
  samen: { nl: 'met familie of vrienden', en: 'with family or friends', fr: 'avec la famille ou des amis' },
}

/** Voor de ingangen op de homepage. */
export const GEZELSCHAP_INGANG: Record<Gezelschap, { kop: { nl: string; en: string; fr: string }; zin: { nl: string; en: string; fr: string } }> = {
  koppels: {
    kop: { nl: 'met z’n tweeën', en: 'the two of you', fr: 'à deux' },
    zin: { nl: 'Huizen om samen even helemaal weg te zijn.', en: 'Homes to get away together, properly.', fr: 'Des maisons pour s\'évader vraiment, à deux.' },
  },
  gezinnen: {
    kop: { nl: 'met het gezin', en: 'with the family', fr: 'en famille' },
    zin: { nl: 'Ruimte voor iedereen, en een tuin of het strand vlakbij.', en: 'Room for everyone, with a garden or the beach nearby.', fr: 'De la place pour tous, avec un jardin ou la plage tout près.' },
  },
  samen: {
    kop: { nl: 'met familie of vrienden', en: 'with family or friends', fr: 'avec la famille ou des amis' },
    zin: { nl: 'Grote huizen voor wie samen wil zijn, rustig en met elkaar.', en: 'Large homes for being together, calm and with each other.', fr: 'De grandes maisons pour être ensemble, au calme.' },
  },
}

const OVERRIDE: Record<string, Gezelschap[]> = {}

export function ideaalVoor(w: Pick<Woning, 'id' | 'maxGasten' | 'slaapkamers'>): Gezelschap[] {
  if (OVERRIDE[w.id]) return OVERRIDE[w.id]
  const gasten = w.maxGasten ?? 0
  const slk = w.slaapkamers ?? 0
  const uit: Gezelschap[] = []
  if (gasten > 0 && (gasten <= 4 || slk === 1)) uit.push('koppels')
  if (slk >= 2 && gasten >= 4 && gasten <= 10) uit.push('gezinnen')
  if (gasten >= 8) uit.push('samen')
  return uit
}

export function isGezelschap(v: unknown): v is Gezelschap {
  return typeof v === 'string' && (GEZELSCHAPPEN as string[]).includes(v)
}
