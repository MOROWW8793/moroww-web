import Image from 'next/image';
import { toegangTekst } from '@/lib/hub/tekst-toegang';
import type { Locale } from '@/lib/woningen';

// Het beeld naast het inloggen op hub.moroww.com: een foto uit een moroww-huis
// met onderaan in één regel wat de hub doet. Geen kaart, geen voorbeeldstroom.

export function ToegangBeeld({ taal = 'nl' }: { taal?: Locale }) {
  const [kop, tekst] = toegangTekst(taal).inloggen.beeld;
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
        <p className="tg-onderschrift-kop">{kop}</p>
        <p className="tg-onderschrift-tekst">{tekst}</p>
      </div>
    </aside>
  );
}
