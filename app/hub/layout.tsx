import type { Metadata } from 'next';
import { OrganizationJsonLd, ServiceJsonLd } from '@/components/JsonLd';
import { Analytics } from '@vercel/analytics/next';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { MotionIn } from '@/components/MotionIn';
import { SmoothScroll } from '@/components/SmoothScroll';
import { hubSiteTekst } from '@/lib/hub/tekst-site';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';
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


export async function generateMetadata(): Promise<Metadata> {
  const t = hubSiteTekst(await taalVanVerzoek()).layout;
  // msvalidate.01: eigendomsbewijs van hub.moroww.com voor Bing Webmaster Tools. Laten staan.
  return { title: { default: t.titel, template: t.sjabloon }, description: t.beschrijving, verification: { other: { 'msvalidate.01': 'B3468B1C9B11EF2C88DD3BC9355688D2' } } };
}

export default async function HubLayout({ children }: { children: React.ReactNode }) {
  const t = hubSiteTekst(await taalVanVerzoek()).layout;
  return (
    <html lang={t.htmlLang} data-thema="v1">
      <body>
        <OrganizationJsonLd />
        <ServiceJsonLd naam="moroww hub" beschrijving={t.dienst} url="https://hub.moroww.com" soort={t.soort} />
        {/* mw-js vóór render zodat data-mw-reveal zijn hidden state kan
            aannemen zonder flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('mw-js')",
          }}
        />
        <div className="merk merk-hub">{children}</div>
        <SmoothScroll />
        <MotionIn />
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
