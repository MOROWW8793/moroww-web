import Image from 'next/image';

// Het beeld naast het inloggen op hub.moroww.com: een foto uit een moroww-huis,
// met daarop hoe één vraag door de hub loopt. Het speelt één keer af bij het
// laden (alleen CSS); met "minder beweging" staat het meteen in eindstand.
// Het is een voorbeeld en zegt dat ook: geen echte klant, geen echte partner.

type Stap = { uur: string; titel: string; tekst: string; staat: 'klaar' | 'nee' | 'ja' | 'foto' };

const stappen: Stap[] = [
  { uur: '10u12', titel: 'Je vraag komt binnen', tekst: 'Een extra schoonmaak vandaag. De volgende gasten komen om 16u.', staat: 'klaar' },
  { uur: '10u13', titel: 'Eerst naar je vaste partner', tekst: 'Zit vandaag vol.', staat: 'nee' },
  { uur: '10u17', titel: 'Een partner op 2,4 km aanvaardt', tekst: 'Om 12u aan het huis.', staat: 'ja' },
  { uur: '14u38', titel: 'Geregeld, met foto', tekst: 'Je ziet het resultaat en zegt hoe het ging.', staat: 'foto' },
];

export function ToegangBeeld() {
  return (
    <aside className="tg-beeld" aria-label="Voorbeeld: zo loopt een vraag in de hub">
      <Image
        src="/images/standaard/V2-40.jpg"
        alt=""
        fill
        priority
        sizes="(min-width: 960px) 56vw, 100vw"
        className="tg-fotolaag"
        style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
      />
      <div className="tg-stroom">
        <p className="tg-stroom-kop">
          <span>Zo loopt een vraag</span>
          <span className="tg-voorbeeld">Voorbeeld</span>
        </p>
        <ol className="tg-stappen">
          {stappen.map((s, i) => (
            <li key={s.uur} className={`tg-stap tg-st-${s.staat}`} style={{ ['--i' as string]: i }}>
              <span className="tg-punt" aria-hidden />
              <time className="tg-uur">{s.uur}</time>
              <div>
                <strong>{s.titel}</strong>
                <span>{s.tekst}</span>
                {s.staat === 'foto' ? (
                  <span className="tg-duimpje" aria-hidden>
                    <Image src="/images/standaard/V2-12.jpg" alt="" fill sizes="64px" style={{ objectFit: 'cover' }} />
                  </span>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <p className="tg-belofte">
          <b>Binnen 2 uur</b> een antwoord, ook als niemand kan.
        </p>
      </div>
    </aside>
  );
}
