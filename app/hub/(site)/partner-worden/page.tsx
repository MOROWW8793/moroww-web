import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ContactForm } from '@/components/merk/ContactForm';
import { hoeWeKiezen, partnerCategorieen } from '@/lib/merk/hub';
import { HUB_URL } from '@/lib/hub/adres';
import { hubPad } from '@/lib/hub/taal';
import { hubSiteTekst } from '@/lib/hub/tekst-site';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  const t = hubSiteTekst(l).partner;
  const pad = '/partner-worden';
  return {
    alternates: { canonical: `${HUB_URL}${hubPad(l, pad)}`, languages: { 'nl-BE': `${HUB_URL}${pad}`, en: `${HUB_URL}/en${pad}`, fr: `${HUB_URL}/fr${pad}`, 'x-default': `${HUB_URL}${pad}` } },
    title: t.metaTitel,
    description: t.metaBeschrijving,
  };
}

export default async function PartnerWorden() {
  const l = await taalVanVerzoek();
  const t = hubSiteTekst(l).partner;
  const kiezen = l === 'nl' ? hoeWeKiezen : t.kiezen;
  const categorieen = l === 'nl' ? [...partnerCategorieen.map((c) => c.label), 'Iets anders'] : t.categorieen;
  const merkAanmelden = hubPad(l, '/merk-aanmelden');
  return (
    <>
      <section className="hp-held">
        <div className="hp-wrap hp-held-binnen">
          <div className="hp-held-tekst">
            <p className="hp-voor">{t.voor}</p>
            <h1 className="hp-titel">{t.h1}</h1>
            <p className="hp-lead">{t.lead}</p>
            <div className="hp-acties">
              <Link href={merkAanmelden} className="hp-knop">{t.merkKnop}</Link>
              <a href="#aanmelden" className="hp-knop-lijn">{t.vakmanKnop}</a>
            </div>
          </div>
          <div className="hp-collage" aria-hidden title={t.collageTitel}>
            <div className="hp-collage-groot">
              <Image src="/images/hub/moro-logo-amelie-bauwens.jpg" alt="" fill priority sizes="(min-width: 1000px) 34vw, 80vw" style={{ objectFit: 'cover', objectPosition: 'center 55%' }} />
            </div>
            <div className="hp-collage-klein">
              <Image src="/images/hub/moro-lavabo-amelie-bauwens.jpg" alt="" fill sizes="(min-width: 1000px) 20vw, 40vw" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="soorten-titel">
        <div className="hp-wrap">
          <h2 id="soorten-titel" className="hp-h2">{t.soortenH2}</h2>
          <p className="hp-intro">{t.soortenIntro}</p>
          <ul className="hp-merken">
            {t.soorten.map((s) => (
              <li key={s.titel}><b>{s.titel}</b><span>{s.tekst}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="kiezen-titel">
        <div className="hp-wrap hp-twee">
          <div>
            <h2 id="kiezen-titel" className="hp-h2">{t.kiezenH2}</h2>
            <p className="hp-intro">{t.kiezenIntro}</p>
          </div>
          <dl className="hp-lijst hp-lijst-compact">
            {kiezen.map(([kop, x]) => (
              <div key={kop}><dt>{kop}</dt><dd>{x}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="hp-sectie" aria-labelledby="gang-titel">
        <div className="hp-wrap">
          <h2 id="gang-titel" className="hp-h2">{t.gangH2}</h2>
          <ol className="hp-stappen hp-stappen-4">
            {t.stappen.map((s, i) => (
              <li key={s.titel}>
                <span className="hp-stapnr">{i + 1}</span>
                <h3>{s.titel}</h3>
                <p>{s.tekst}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hp-sectie" id="aanmelden" aria-labelledby="aanmelden-titel">
        <div className="hp-wrap hp-twee">
          <div>
            <h2 id="aanmelden-titel" className="hp-h2">{t.aanmeldenH2}</h2>
            <p className="hp-intro">{t.aanmeldenIntro}</p>
            <p className="hp-intro"><Link href={merkAanmelden} className="hp-tekstlink">{t.merkKnop}</Link></p>
          </div>
          <div className="hp-formkaart">
            <ContactForm
              merk="hub"
              soort="partner"
              knop={t.knop}
              bedankt={t.bedankt}
              taal={l}
              velden={[
                { naam: 'naam', label: t.velden.naam, verplicht: true },
                { naam: 'bedrijf', label: t.velden.bedrijf, verplicht: true },
                { naam: 'email', label: t.velden.email, type: 'email', verplicht: true },
                { naam: 'categorie', label: t.velden.categorie, type: 'select', opties: categorieen },
                { naam: 'regio', label: t.velden.regio },
                { naam: 'bericht', label: t.velden.bericht, type: 'textarea', verplicht: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
