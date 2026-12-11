import Image from 'next/image';

// Het beeld naast het inloggen op hub.moroww.com: een foto uit een moroww-huis
// met onderaan in één regel wat de hub doet. Geen kaart, geen voorbeeldstroom.

export function ToegangBeeld() {
  return (
    <aside className="tg-beeld" aria-label="moroww hub">
      <Image
        src="/images/standaard/V2-40.jpg"
        alt=""
        fill
        priority
        sizes="(min-width: 960px) 56vw, 100vw"
        className="tg-fotolaag"
        style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
      />
      <div className="tg-onderschrift">
        <p className="tg-onderschrift-kop">Vraag het moroww.</p>
        <p className="tg-onderschrift-tekst">Van een extra schoonmaak tot een vraag over btw of de verkoop van je woning. Binnen 2 uur een antwoord, ook als niemand kan.</p>
      </div>
    </aside>
  );
}
