import { hubLink } from '@/lib/hub/adres';
import { Header } from '@/components/merk/Shell';
import { NlFooter } from '@/components/layout/NlFooter';
import { MerkTeken } from '@/components/merk/Logo';
import '@/components/merk/zwitsers.css';

export default function HubSite({ children }: { children: React.ReactNode }) {
  return (
    <div className="z z-hub">
      <Header
        home="/hub"
        merk={<MerkTeken merk="hub" op="licht" size={24} />}
        nav={[
          { href: '/hub/partners', label: 'partners' },
          { href: '/hub/academy', label: 'academy' },
          { href: '/hub/market', label: 'market' },
          { href: '/hub/property-managers', label: 'voor beheerders' },
          { href: hubLink('/inloggen'), label: 'inloggen' },
        ]}
        cta={{ href: hubLink('/aanmelden'), label: 'meld je aan' }}
        terug={{ href: '/voor-eigenaars', label: 'voor eigenaars' }}
      />
      <main>{children}</main>
      <NlFooter />
    </div>
  );
}
