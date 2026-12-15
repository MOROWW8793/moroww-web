// De hub in drie talen: hub.moroww.com (Nederlands), /en en /fr. De middleware
// haalt het taaldeel van het adres en geeft de taal mee in een header
// (lib/eigenaars/verzoek.ts). Links binnen de hub krijgen het taaldeel terug.
import type { Locale } from '@/lib/woningen'

export const hubPad = (l: Locale, pad: string): string => (l === 'nl' ? pad : `/${l}${pad === '/' ? '' : pad}`)

// De soorten vragen (lib/hub/vragen.ts), per taal.
const SOORT_LABELS: Record<'en' | 'fr', Record<string, string>> = {
  en: {
    schoonmaak: 'Extra cleaning', ramen: 'Windows', herstelling: 'Repair', linnen: 'Extra linen',
    koelkast: 'Groceries and welcome pack', tuin: 'Garden and terrace', verkoop: 'Selling your home',
    btw: 'Questions about VAT', operationeel: 'Operational matters', andere: 'Something else',
  },
  fr: {
    schoonmaak: 'Nettoyage supplémentaire', ramen: 'Vitres', herstelling: 'Réparation', linnen: 'Linge supplémentaire',
    koelkast: 'Courses et panier de bienvenue', tuin: 'Jardin et terrasse', verkoop: 'Vente de votre bien',
    btw: 'Questions sur la TVA', operationeel: 'Questions opérationnelles', andere: 'Autre chose',
  },
}

export const soortLabelIn = (l: Locale, sleutel: string, nl: string): string => (l === 'nl' ? nl : SOORT_LABELS[l][sleutel] ?? nl)
