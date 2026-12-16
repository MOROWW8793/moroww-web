import type { Metadata } from 'next';
import { OrganizationJsonLd, ServiceJsonLd } from '@/components/JsonLd';
import { EigenaarsKop, EigenaarsVoet } from '@/components/merk/EigenaarsKader';
import { advisoryTekst } from '@/lib/eigenaars/advisory';
import { eigenaarsPad } from '@/lib/eigenaars/taal';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { MotionIn } from '@/components/MotionIn';
import { SmoothScroll } from '@/components/SmoothScroll';
import '@fontsource/fraunces/300.css';
import '@fontsource/fraunces/300-italic.css';
import '@fontsource/fraunces/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/inter-tight/300.css';
import '@fontsource/inter-tight/400.css';
import '@fontsource/inter-tight/500.css';
import '@fontsource/inter-tight/600.css';
import '@/components/merk/merk.css';
import '@/components/merk/zwitsers.css';


export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).layout;
  return {
    title: { default: t.titel, template: t.sjabloon },
    description: t.beschrijving,
    openGraph: { type: 'website', locale: t.ogLocale, siteName: 'moroww', images: [{ url: 'https://www.moroww.com/images/og-eigenaar.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', images: ['https://www.moroww.com/images/og-eigenaar.jpg'] },
  };
}

export default async function AdvisoryLayout({ children }: { children: React.ReactNode }) {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).layout;
  return (
    <html lang={t.htmlLang}>
      <body style={{ background: '#F4EFE9' }}>
        <OrganizationJsonLd />
        <ServiceJsonLd naam="moroww advisory" beschrijving={t.dienst} url={`https://www.moroww.com${eigenaarsPad('advisory', l)}`} soort={t.soort} />
        {/* mw-js zet een flag vóór render zodat data-mw-reveal zijn hidden
            state kan aannemen zonder flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('mw-js')",
          }}
        />
        <div className="merk merk-advisory">
          <div className="hp ve hp-warm tak-advisory">
            <EigenaarsKop actief="advisory" warm locale={l} cta={{ href: eigenaarsPad('advisoryContact', l), label: t.cta }} />
            <div className="z z-advisory z-warm">
              <main>{children}</main>
            </div>
            <EigenaarsVoet locale={l} />
          </div>
        </div>
        <SmoothScroll />
        <MotionIn />
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
