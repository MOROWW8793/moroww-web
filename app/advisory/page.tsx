import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/merk/site';
import { ZHeld, ZSectie, ZSectieTwee, ZRaster, ZRegister, ZTijdlijn, ZFaq } from '@/components/merk/Zwitsers';
import { advisoryTekst } from '@/lib/eigenaars/advisory';
import { eigenaarsPad, hubAdres } from '@/lib/eigenaars/taal';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

const talen = (sleutel: 'advisory' | 'advisoryWebsite' | 'advisoryContact') => ({
  'nl-BE': eigenaarsPad(sleutel, 'nl'), en: eigenaarsPad(sleutel, 'en'), fr: eigenaarsPad(sleutel, 'fr'), 'x-default': eigenaarsPad(sleutel, 'nl'),
});

export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  return { alternates: { canonical: eigenaarsPad('advisory', l), languages: talen('advisory') } };
}

export default async function Advisory() {
  const l = await taalVanVerzoek();
  const t = advisoryTekst(l).home;
  const contact = eigenaarsPad('advisoryContact', l);
  return (
    <div className="wrap">
      <ZHeld
        nr={t.nr}
        titel={<>{t.titel[0]}<br />{t.titel[1]}</>}
        fotos={[
          { src: '/images/advisory-terras-zee.jpg', alt: t.fotoAlts[0] },
          { src: '/images/over-hero.jpg', alt: t.fotoAlts[1] },
          { src: '/images/collectie-1.jpg', alt: t.fotoAlts[2] },
        ]}
        lead={t.lead}
        acties={
          <>
            <Link href={contact} className="z-knop">{t.knop}</Link>
            <a href="#werkwijze" className="z-link">{t.linkHoe}</a>
          </>
        }
        object={
          <figure className="z-object" style={{ margin: 0 }}>
            <div className="z-object-kop"><span>{t.plan.kop[0]}</span><span className="z-nr">{t.plan.kop[1]}</span></div>
            <p style={{ margin: 0, padding: '20px 22px 16px', fontSize: 21, lineHeight: 1.3, fontWeight: 500 }}>{t.plan.vraag}</p>
            {t.plan.stappen.map(([stap, wanneer], i) => (
              <div key={stap} className="z-object-rij" style={i === 0 ? { borderTop: '1px solid var(--line)' } : undefined}>
                <span className="z-nr" style={{ flex: '0 0 32px' }}>{String(i + 1).padStart(2, '0')}</span>
                <span>{stap}</span>
                {wanneer && <span style={{ fontWeight: 300 }}>{wanneer}</span>}
              </div>
            ))}
            <figcaption className="z-object-voet">{t.plan.voet}</figcaption>
          </figure>
        }
      />

      <ZSectie id="werkwijze" nr={t.werkwijzeNr} titel={t.werkwijzeTitel}>
        <ZTijdlijn items={t.werkwijze} />
      </ZSectie>

      <ZSectieTwee nr={t.vragenNr} titel={t.vragenTitel} tekst={t.vragenTekst}>
        <ZRegister items={t.vragen} />
      </ZSectieTwee>

      <section className="z-sectie" data-mw-reveal style={{ paddingTop: 0, paddingBottom: 0, borderBottom: 0 }}>
        <div className="z-foto" style={{ aspectRatio: '21 / 9', marginTop: 88 }}>
          <Image src="/images/advisory-terras-zee.jpg" alt={t.fotoAlts[0]} fill sizes="(min-width: 1280px) 1200px, 100vw" style={{ objectFit: 'cover' }} />
        </div>
      </section>

      <ZSectie nr={t.krijgNr} titel={t.krijgTitel}>
        <ZRaster items={t.belofte} />
      </ZSectie>

      <section className="z-sectie" data-mw-reveal>
        <div className="z-twee" style={{ alignItems: 'stretch' }}>
          <figure style={{ flex: '1 1 380px', minWidth: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="z-foto" style={{ aspectRatio: '4 / 3' }}>
              <Image src="/images/noam-portret.jpg" alt={`${site.contact.naam} ${t.noamAlt}`} fill sizes="(min-width: 1024px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
            </div>
            <figcaption className="z-foto-onder"><span style={{ fontWeight: 500 }}>{site.contact.naam}</span><span style={{ fontWeight: 300 }}>{t.noamRol}</span></figcaption>
          </figure>
          <div className="z-smal" style={{ flex: '1 1 420px', justifyContent: 'space-between', gap: 32 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <span className="z-nr">{t.wieNr}</span>
              <h2 className="z-h2">{t.wieTitel}</h2>
              <p className="z-tekst" style={{ fontSize: 19 }}>{t.wieTekst}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', borderTop: '1px solid var(--line)' }}>
              <a href={`tel:${site.contact.telefoon.replace(/\s/g, '')}`} style={{ flex: '1 1 200px', padding: '18px 0', fontSize: 18, textDecoration: 'none', borderBottom: '1px solid var(--line)' }}>{site.contact.telefoon}</a>
              <a href={`mailto:${site.contact.email}`} style={{ flex: '1 1 200px', padding: '18px 0', fontSize: 18, textDecoration: 'none', borderBottom: '1px solid var(--line)' }}>{site.contact.email}</a>
            </div>
          </div>
        </div>
      </section>

      <ZSectieTwee nr={t.faqNr} titel={t.faqTitel}>
        <ZFaq items={t.faq} />
      </ZSectieTwee>

      <section className="z-sectie" data-mw-reveal>
        <div className="z-twee" style={{ alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="z-h2" style={{ flex: '999 1 480px' }}>{t.slotTitel}</h2>
          <div className="z-knoppen">
            <Link href={contact} className="z-knop">{t.knop}</Link>
            <a href={hubAdres(l)} className="z-link">{t.slotHub}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
