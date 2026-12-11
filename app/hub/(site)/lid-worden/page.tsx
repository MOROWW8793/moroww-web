import { hubLink } from '@/lib/hub/adres';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ZHeld, ZSectie, ZRaster, ZTijdlijn } from '@/components/merk/Zwitsers';
import { ledenKrijgen } from '@/lib/merk/hub';
import { site } from '@/lib/merk/site';

export const metadata: Metadata = { alternates: { canonical: '/hub/lid-worden' }, title: 'lid worden', description: 'moroww hub voor wie een vakantiewoning, B&B of hotel verhuurt of beheert: vraag het moroww, merken in je huis met korting, de academy en de ledenbrief.' };

const stappen = [
  { titel: 'meld je aan', tekst: 'Met je e-mailadres en een wachtwoord.' },
  { titel: 'wij kijken na', tekst: 'We keuren je aanmelding goed, en je krijgt een mail.' },
  { titel: 'zet je huizen erin', tekst: 'Adres, toegang en wat er staat. Daarna vraag je wat een huis nodig heeft.' },
];

export default function LidWorden() {
  return (
    <div className="wrap">
      <ZHeld
        nr="lid worden"
        titel={<>voor wie<br />verhuurt.</>}
        fotos={[
          { src: '/images/hub/huis-moro-badkamer.jpg', alt: 'Handdoek en MORO-producten in een badkamer' },
          { src: '/images/standaard/V2-12.jpg', alt: 'Handdoeken worden klaargelegd op het bed' },
          { src: '/images/standaard/V2-63.jpg', alt: 'Slaapkamer met kunst aan de muur' },
        ]}
        lead="Voor eigenaars, beheerders, B&B's en hotels. Of je nu zelf verhuurt, een beheerder hebt, of moroww het voor je doet."
        acties={
          <>
            <Link href={hubLink('/aanmelden')} className="z-knop">meld je aan</Link>
            <Link href={hubLink('/inloggen')} className="z-link">al lid? log in</Link>
          </>
        }
      />

      <ZSectie nr="wat leden krijgen" titel="vier dingen.">
        <ZRaster items={ledenKrijgen.map(([titel, tekst]) => ({ titel, tekst }))} />
      </ZSectie>

      <ZSectie nr="zo word je lid" titel="drie stappen.">
        <ZTijdlijn items={stappen} />
      </ZSectie>

      <section className="z-sectie" data-mw-reveal>
        <div className="z-tegels">
          <div className="z-tegel-accent">
            <span className="z-h3">al lid?</span>
            <span className="z-tekst">
              Log in met je e-mailadres en je wachtwoord. Vragen? Mail ons op <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
            </span>
            <span className="z-knoppen">
              <Link href={hubLink('/inloggen')} className="z-knop z-knop-donker">inloggen</Link>
              <Link href={hubLink('/aanmelden')} className="z-link" style={{ fontSize: 16 }}>meld je aan</Link>
            </span>
          </div>
          <div>
            <span className="z-h3">nog geen lid?</span>
            <span className="z-tekst">Meld je aan met je e-mailadres en een wachtwoord.</span>
            <Link href={hubLink('/aanmelden')} className="z-link" style={{ fontSize: 16 }}>meld je aan →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
