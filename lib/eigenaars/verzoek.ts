// Advisory en de hub staan buiten app/[locale]. Voor Engels en Frans zet de
// middleware het adres om (/en/advisory -> /advisory) en geeft de taal mee in
// een header. Zonder header is de pagina Nederlands.
import { headers } from 'next/headers'
import type { Locale } from '@/lib/woningen'
import { naarLocale } from '@/lib/eigenaars/taal'

export const TAAL_HEADER = 'x-moroww-taal'

export async function taalVanVerzoek(): Promise<Locale> {
  return naarLocale((await headers()).get(TAAL_HEADER) ?? undefined)
}
