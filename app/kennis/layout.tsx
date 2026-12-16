// Kennisbank-layout. Staat bewust buiten de [locale]-tree omdat de kennisbank
// NL-only is (Belgische eigenaars als doelgroep). We bouwen html/body hier
// opnieuw op — de root layout in app/layout.tsx is een pass-through, dus die
// levert dat niet aan.
//
// De kennisbank hoort bij de kant voor eigenaars en draagt dus het kader
// van /voor-eigenaars, op warm papier zoals advisory en beheer. De NextIntlClientProvider blijft voor de
// cookiebanner en de onderdelen die uit next-intl hooken, ook al zit deze tree
// niet in de intl-router.

import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { Analytics } from '@vercel/analytics/next'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'
import { EigenaarsKop, EigenaarsVoet } from '@/components/merk/EigenaarsKader'
import { OrganizationJsonLd } from '@/components/JsonLd'
import { CookieBanner } from '@/components/CookieBanner'
import type { ReactNode } from 'react'

export default async function KennisLayout({ children }: { children: ReactNode }) {
  setRequestLocale('nl')
  const messages = await getMessages({ locale: 'nl' })

  return (
    <html lang="nl-BE">
      <body className="antialiased font-sans" style={{ background: '#F4EFE9' }}>
        <OrganizationJsonLd />
        <NextIntlClientProvider messages={messages} locale="nl">
          <div className="hp ve hp-warm kennis-warm tak-kennis">
            <EigenaarsKop actief="kennis" warm />
            <main>{children}</main>
            <EigenaarsVoet />
          </div>
          <CookieBanner />
        </NextIntlClientProvider>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  )
}
