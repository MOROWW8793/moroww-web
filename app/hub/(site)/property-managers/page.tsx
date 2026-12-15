import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ContactForm } from '@/components/merk/ContactForm';
import { site } from '@/lib/merk/site';
import { HUB_URL } from '@/lib/hub/adres';
import { hubPad } from '@/lib/hub/taal';
import { hubSiteTekst } from '@/lib/hub/tekst-site';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  const t = hubSiteTekst(l).beheerders;
  const pad = '/property-managers';
  return {
    alternates: { canonical: `${HUB_URL}${hubPad(l, pad)}`, languages: { 'nl-BE': `${HUB_URL}${pad}`, en: `${HUB_URL}/en${pad}`, fr: `${HUB_URL}/fr${pad}`, 'x-default': `${HUB_URL}${pad}` } },
    title: t.metaTitel,
    description: t.metaBeschrijving,
  };
}

export default async function PropertyManagers() {
  const l = await taalVanVerzoek();
  const t = hubSiteTekst(l).beheerders;
  return (
    <>
      <section className="hp-held">
        <div className="hp-wrap hp-held-binnen">
          <div className="hp-held-tekst">
            <p className="hp-voor">{t.voor}</p>
            <h1 className="hp-titel">{t.h1}</h1>
            <p className="hp-lead">{t.lead}</p>
            <div className="hp-acties">
              <a href="#kennismaking" className="hp-knop">{t.knop}</a>
              <Link href={hubPad(l, '/')} className="hp-knop-lijn">{t.hoeHub}</Link>
            </div>
            <p className="hp-prijsregel">{t.prijsregel}</p>
          </div>
          <div className="hp-foto-held">
            <Image src="/images/over-hero.jpg" alt={t.heldAlt} fill priority sizes="(min-width: 1000px) 50vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="krijgt-titel">
        <div className="hp-wrap">
          <h2 id="krijgt-titel" className="hp-h2">{t.krijgtH2}</h2>
          <ul className="hp-merken">
            {t.aanbod.map((a) => (
              <li key={a.titel}>
                <b>{a.titel}</b>
                <span>{a.tekst}</span>
                <Link href={a.href} className="hp-kaartlink">{a.voet}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="afspraken-titel">
        <div className="hp-wrap hp-twee">
          <div className="hp-waarom-beeld">
            <Image src="/images/collectie-4.jpg" alt={t.afsprakenAlt} fill sizes="(min-width: 1000px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
          </div>
          <div>
            <h2 id="afspraken-titel" className="hp-h2">{t.afsprakenH2}</h2>
            <dl className="hp-lijst">
              {t.afspraken.map(([kop, x]) => (
                <div key={kop}><dt>{kop}</dt><dd>{x}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="hp-sectie" id="kennismaking" aria-labelledby="kennis-titel">
        <div className="hp-wrap hp-twee">
          <div>
            <h2 id="kennis-titel" className="hp-h2">{t.kennisH2}</h2>
            <p className="hp-intro">{t.kennisIntro}</p>
            <div className="hp-mens">
              <Image src="/images/noam-portret.jpg" alt={t.noamAlt} width={56} height={56} className="hp-mens-foto" />
              <p>{t.bellen} <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`}>{site.contact.telefoon}</a></p>
            </div>
          </div>
          <div className="hp-formkaart">
            <ContactForm
              merk="hub"
              soort="property-manager"
              knop={t.knop}
              bedankt={t.bedankt}
              taal={l}
              velden={[
                { naam: 'naam', label: t.velden.naam, verplicht: true },
                { naam: 'bedrijf', label: t.velden.bedrijf, verplicht: true },
                { naam: 'email', label: t.velden.email, type: 'email', verplicht: true },
                { naam: 'telefoon', label: t.velden.telefoon, type: 'tel' },
                { naam: 'regio', label: t.velden.regio, verplicht: true },
                { naam: 'aantal_huizen', label: t.velden.aantal, type: 'select', opties: t.velden.aantalOpties },
                { naam: 'bericht', label: t.velden.bericht, type: 'textarea' },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
