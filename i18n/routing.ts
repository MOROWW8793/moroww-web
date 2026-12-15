import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['nl', 'en', 'fr'],
  defaultLocale: 'nl',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/collectie': {
      nl: '/collectie',
      en: '/collection',
      fr: '/collection',
    },
    '/collectie/[id]': {
      nl: '/collectie/[id]',
      en: '/collection/[id]',
      fr: '/collection/[id]',
    },
    '/collectie/[id]/boeken': {
      nl: '/collectie/[id]/boeken',
      en: '/collection/[id]/book',
      fr: '/collection/[id]/reserver',
    },
    '/collectie/[id]/bevestigd': {
      nl: '/collectie/[id]/bevestigd',
      en: '/collection/[id]/confirmed',
      fr: '/collection/[id]/confirmation',
    },
    '/boeken': {
      nl: '/boeken',
      en: '/book',
      fr: '/reserver',
    },
    '/account': {
      nl: '/account',
      en: '/account',
      fr: '/account',
    },
    '/over-moroww': {
      nl: '/over-moroww',
      en: '/about',
      fr: '/a-propos',
    },
    '/de-standaard': {
      nl: '/de-standaard',
      en: '/the-standard',
      fr: '/le-standard',
    },
    // Collectiepagina's — namen zijn al Engels, dus zelfde pad in beide talen
    '/the-shore': {
      nl: '/the-shore',
      en: '/the-shore',
      fr: '/the-shore',
    },
    '/the-fields': {
      nl: '/the-fields',
      en: '/the-fields',
      fr: '/the-fields',
    },
    '/moroww-os': {
      nl: '/moroww-os',
      en: '/moroww-os',
      fr: '/moroww-os',
    },
    // /eigenaar-worden is nu bilinguaal. EN wordt gemount op /en/become-an-owner
    // via de pathnames-mapping; next.config.mjs 301't /en/eigenaar-worden naar
    // /en/become-an-owner.
    '/eigenaar-worden': {
      nl: '/eigenaar-worden',
      en: '/become-an-owner',
      fr: '/devenir-proprietaire',
    },
    // De eigenaarskant: overzicht en volledig beheer, in drie talen.
    '/voor-eigenaars': {
      nl: '/voor-eigenaars',
      en: '/for-owners',
      fr: '/proprietaires',
    },
    '/beheer': {
      nl: '/beheer',
      en: '/management',
      fr: '/gestion',
    },
    // NL-only pagina's: zelfde pad in elke taal, next.config.mjs stuurt
    // /en/... en /fr/... naar de NL-URL. Taalwissel verborgen via nlOnlyRoutes.
    '/het-label': {
      nl: '/het-label',
      en: '/het-label',
      fr: '/het-label',
    },
    '/partners': {
      nl: '/partners',
      en: '/partners',
      fr: '/partners',
    },
    '/contact': {
      nl: '/contact',
      en: '/contact',
      fr: '/contact',
    },
    '/voorwaarden': {
      nl: '/voorwaarden',
      en: '/terms',
      fr: '/conditions',
    },
    '/boekingsvoorwaarden': {
      nl: '/boekingsvoorwaarden',
      en: '/booking-terms',
      fr: '/conditions-de-reservation',
    },
    '/privacy': {
      nl: '/privacy',
      en: '/privacy',
      fr: '/privacy',
    },
    '/vergelijking': {
      nl: '/vergelijking',
      en: '/vergelijking',
      fr: '/vergelijking',
    },
  },
})
