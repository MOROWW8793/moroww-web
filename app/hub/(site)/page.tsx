import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { publiekeMerken, academyThemas } from '@/lib/merk/hub';
import { soorten } from '@/lib/hub/vragen';
import { site } from '@/lib/merk/site';
import { HUB_URL } from '@/lib/hub/adres';
import { hubPad, soortLabelIn } from '@/lib/hub/taal';
import { hubSiteTekst } from '@/lib/hub/tekst-site';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';

// hub.moroww.com: de productpagina. Kop, voet en stijl komen uit app/hub/(site)/layout.tsx.
// Het venster bovenaan toont het product zelf (de tabel per huis); de cijfers
// erin zijn een voorbeeld en dat staat erbij. De teksten, de prijs incluis,
// staan per taal in lib/hub/tekst-site.ts.

const talen = (pad: string) => ({ 'nl-BE': `${HUB_URL}${pad}`, en: `${HUB_URL}/en${pad}`, fr: `${HUB_URL}/fr${pad}`, 'x-default': `${HUB_URL}${pad}` });

export async function generateMetadata(): Promise<Metadata> {
  const l = await taalVanVerzoek();
  return {
    alternates: { canonical: `${HUB_URL}${hubPad(l, '')}`, languages: talen('') },
    title: { absolute: hubSiteTekst(l).home.metaTitel },
  };
}

export default async function Hub() {
  const l = await taalVanVerzoek();
  const t = hubSiteTekst(l).home;
  const v = t.venster;
  const academy = l === 'nl' ? academyThemas : t.academy;
  const aanmelden = hubPad(l, '/aanmelden');
  const tel = site.contact.telefoon;
  return (
    <>
        {/* ---------- bovenaan: de belofte en het product ---------- */}
        <section className="hp-held">
          <div className="hp-wrap hp-held-binnen">
            <div className="hp-held-tekst">
              <p className="hp-voor">{t.voor}</p>
              <h1 className="hp-titel">{t.h1}</h1>
              <p className="hp-lead">{t.lead}</p>
              <div className="hp-acties">
                <Link href={aanmelden} className="hp-knop">{t.wordLid}</Link>
                <a href="#hoe" className="hp-knop-lijn">{t.hoe}</a>
              </div>
              <p className="hp-prijsregel">{t.prijs.regel[0]} <b>€ {t.prijs.bedrag}</b> {t.prijs.regel[1]}</p>
            </div>

            <div className="hp-venster" aria-label={v.aria}>
              <div className="hp-venster-balk" aria-hidden>
                <span /><span /><span />
                <em>hub.moroww.com/leden</em>
              </div>
              <div className="hp-venster-kop">
                <div>
                  <p className="hp-venster-groet">{v.groet}</p>
                  <p className="hp-venster-sub">{v.sub}</p>
                </div>
                <span className="hp-voorbeeld">{v.voorbeeld}</span>
              </div>
              <div className="hp-cijfers">
                {v.cijfers.map(([cijfer, wat]) => <div key={wat}><b>{cijfer}</b><span>{wat}</span></div>)}
              </div>
              <table className="hp-tabel">
                <thead>
                  <tr>{v.kolommen.map((k) => <th key={k}>{k}</th>)}</tr>
                </thead>
                <tbody>
                  {v.huizen.map((h, i) => (
                    <tr key={h.huis} className={i === 1 ? 'hp-rij-live' : ''}>
                      <td>{h.huis}<span>{h.volgende ? `${v.eerstvolgende} ${h.volgende}` : v.nietsOpen}</span></td>
                      {i === 1 ? (
                        <>
                          <td><span className="hp-wissel"><span className="hp-w1">1</span><span className="hp-w2 hp-nul">0</span></span></td>
                          <td><span className="hp-wissel"><span className="hp-w1 hp-nul">0</span><span className="hp-w2">1</span></span></td>
                        </>
                      ) : (
                        <>
                          <td className={h.binnen ? '' : 'hp-nul'}>{h.binnen}</td>
                          <td className={h.ingepland ? '' : 'hp-nul'}>{h.ingepland}</td>
                        </>
                      )}
                      <td>{h.geregeld}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="hp-melding" aria-hidden>
                <span className="hp-melding-punt" />
                <p><b>{v.melding[0]}</b> {v.melding[1]}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- zo werkt het ---------- */}
        <section className="hp-sectie" id="hoe" aria-labelledby="hoe-titel">
          <div className="hp-wrap">
            <h2 id="hoe-titel" className="hp-h2">{t.hoeH2}</h2>
            <p className="hp-intro">{t.hoeIntro}</p>
            <ol className="hp-stappen">
              {t.stappen.map((s, i) => (
                <li key={s.titel}>
                  <span className="hp-stapnr">{i + 1}</span>
                  <h3>{s.titel}</h3>
                  <p>{s.tekst}</p>
                </li>
              ))}
            </ol>

            <div className="hp-volgorde">
              <div className="hp-volgorde-tekst">
                <h3>{t.wieH3}</h3>
                <p>{t.wieP}</p>
              </div>
              <ol className="hp-schema" aria-label={t.schemaAria}>
                {t.schema.map(([wie, wat], i) => (
                  <li key={wie} className={i === t.schema.length - 1 ? 'hp-schema-belofte' : undefined}><b>{wie}</b><span>{wat}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- wat je kan vragen ---------- */}
        <section className="hp-sectie hp-sectie-smal" aria-labelledby="vragen-titel">
          <div className="hp-wrap hp-twee">
            <div>
              <h2 id="vragen-titel" className="hp-h2">{t.vragenH2}</h2>
              <p className="hp-intro">{t.vragenIntro}</p>
            </div>
            <ul className="hp-chips">
              {soorten.map((s) => <li key={s.sleutel}>{soortLabelIn(l, s.sleutel, s.label)}</li>)}
            </ul>
          </div>
        </section>

        {/* ---------- waarom ---------- */}
        <section className="hp-sectie" aria-labelledby="waarom-titel">
          <div className="hp-wrap hp-twee">
            <div className="hp-waarom-beeld">
              <Image src="/images/hub/huis-moro-badkamer.jpg" alt={t.waaromAlt} fill sizes="(min-width: 960px) 40vw, 100vw" style={{ objectFit: 'cover' }} />
            </div>
            <div>
              <h2 id="waarom-titel" className="hp-h2">{t.waaromH2}</h2>
              <dl className="hp-lijst">
                {t.waarom.map(([kop, x]) => (
                  <div key={kop}><dt>{kop}</dt><dd>{x}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- merken en software ---------- */}
        <section className="hp-sectie" aria-labelledby="merken-titel">
          <div className="hp-wrap">
            <h2 id="merken-titel" className="hp-h2">{t.merkenH2}</h2>
            <p className="hp-intro">{t.merkenIntro}</p>
            <ul className="hp-merken">
              {publiekeMerken.map((m) => (
                <li key={m.naam}>
                  <b>{m.naam}</b>
                  <span>{t.merken[m.naam]?.wat ?? m.wat}</span>
                  <em>{t.merken[m.naam]?.categorie ?? m.categorie}</em>
                </li>
              ))}
              <li className="hp-merk-open">
                <b>{t.merkOpen[0]}</b>
                <span>{t.merkOpen[1]}</span>
                <Link href={hubPad(l, '/partner-worden')}>{t.merkOpen[2]}</Link>
              </li>
            </ul>
          </div>
        </section>

        {/* ---------- academy ---------- */}
        <section className="hp-sectie" id="academy" aria-labelledby="academy-titel">
          <div className="hp-wrap hp-twee">
            <div>
              <h2 id="academy-titel" className="hp-h2">{t.academyH2}</h2>
              <p className="hp-intro">{t.academyIntro}</p>
            </div>
            <dl className="hp-lijst hp-lijst-compact">
              {academy.map(([kop, x]) => (
                <div key={kop}><dt>{kop}</dt><dd>{x}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- lid worden ---------- */}
        <section className="hp-sectie" id="lid-worden" aria-labelledby="lid-titel">
          <div className="hp-wrap hp-twee hp-lid">
            <div>
              <h2 id="lid-titel" className="hp-h2">{t.lidH2}</h2>
              <div className="hp-mens">
                <Image src="/images/noam-portret.jpg" alt={t.noamAlt} width={56} height={56} className="hp-mens-foto" />
                <p>{t.mens} <a href={`tel:${tel.replace(/\s/g, '')}`}>{tel}</a></p>
              </div>
            </div>
            <div className="hp-prijs">
              <p className="hp-prijs-naam">moroww hub</p>
              <p className="hp-prijs-bedrag"><span>€</span>{t.prijs.bedrag}</p>
              <p className="hp-prijs-voet">{t.prijs.voet}</p>
              <ul>
                {t.inbegrepen.map((x) => <li key={x}>{x}</li>)}
              </ul>
              <Link href={aanmelden} className="hp-knop">{t.wordLid}</Link>
              <p className="hp-prijs-login">{t.alLid} <Link href={hubPad(l, '/inloggen')}>{t.logIn}</Link></p>
            </div>
          </div>
        </section>

        {/* ---------- doorverwijzen ---------- */}
        <section className="hp-sectie hp-sectie-smal">
          <div className="hp-wrap hp-door">
            <Link href={hubPad(l, '/property-managers')}>
              <b>{t.door[0][0]}</b>
              <span>{t.door[0][1]}</span>
            </Link>
            <Link href={hubPad(l, '/partner-worden')}>
              <b>{t.door[1][0]}</b>
              <span>{t.door[1][1]}</span>
            </Link>
          </div>
        </section>
    </>
  );
}
