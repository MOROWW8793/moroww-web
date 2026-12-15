// De kant voor eigenaars in drie talen (dec 2026): de adressen per taal op één
// plek, zodat de kop, de voet en de pagina's naar dezelfde plek wijzen.
import type { Locale } from '@/lib/woningen'
import { HUB_URL } from '@/lib/hub/adres'

export const naarLocale = (l: string | undefined): Locale => (l === 'en' ? 'en' : l === 'fr' ? 'fr' : 'nl')

const PADEN = {
  gasten: { nl: '/', en: '/en', fr: '/fr' },
  overzicht: { nl: '/voor-eigenaars', en: '/en/for-owners', fr: '/fr/proprietaires' },
  beheer: { nl: '/beheer', en: '/en/management', fr: '/fr/gestion' },
  advisory: { nl: '/advisory', en: '/en/advisory', fr: '/fr/advisory' },
  advisoryWebsite: { nl: '/advisory/website', en: '/en/advisory/website', fr: '/fr/advisory/website' },
  advisoryContact: { nl: '/advisory/contact', en: '/en/advisory/contact', fr: '/fr/advisory/contact' },
  contact: { nl: '/contact', en: '/en/contact', fr: '/fr/contact' },
  privacy: { nl: '/privacy', en: '/en/privacy', fr: '/fr/privacy' },
} as const

export type EigenaarsPad = keyof typeof PADEN

export const eigenaarsPad = (sleutel: EigenaarsPad, locale: Locale): string => PADEN[sleutel][locale]

/** Adres op hub.moroww.com in de taal van de bezoeker. */
export const hubAdres = (locale: Locale, pad = ''): string => `${HUB_URL}${locale === 'nl' ? '' : `/${locale}`}${pad}`
