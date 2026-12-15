import { HubKop, HubVoet } from '@/components/hub/HubSchil';
import { taalVanVerzoek } from '@/lib/eigenaars/verzoek';
import '@/components/hub/product.css';

// De publieke hub op hub.moroww.com: productpagina, voor beheerders en partner
// worden. Donkere stijl (components/hub/product.css), met een gedeelde kop en voet.
export default async function HubSite({ children }: { children: React.ReactNode }) {
  const l = await taalVanVerzoek();
  return (
    <div className="hp ve tak-hub">
      <HubKop locale={l} />
      <main>{children}</main>
      <HubVoet locale={l} />
    </div>
  );
}
