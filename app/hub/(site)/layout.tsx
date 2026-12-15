import { HubKop, HubVoet } from '@/components/hub/HubSchil';
import '@/components/hub/product.css';

// De publieke hub op hub.moroww.com: productpagina, voor beheerders en partner
// worden. Donkere stijl (components/hub/product.css), met een gedeelde kop en voet.
export default function HubSite({ children }: { children: React.ReactNode }) {
  return (
    <div className="hp ve tak-hub">
      <HubKop />
      <main>{children}</main>
      <HubVoet />
    </div>
  );
}
