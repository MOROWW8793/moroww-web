import { Header, Footer } from '@/components/merk/Shell';
import { MerkTeken } from '@/components/merk/Logo';
import '@/components/merk/zwitsers.css';

// Kop en voet voor de publieke subpagina's van hub.moroww.com (voor beheerders,
// partner worden). De productpagina zelf staat in app/hub/(product) en heeft
// een eigen, donkere kop en voet.
export default function HubSite({ children }: { children: React.ReactNode }) {
  return (
    <div className="z z-hub">
      <Header
        home="/"
        merk={<MerkTeken merk="hub" op="licht" size={24} />}
        nav={[
          { href: '/#hoe', label: 'Zo werkt het' },
          { href: '/property-managers', label: 'Voor beheerders' },
          { href: '/partner-worden', label: 'Partner worden' },
          { href: '/inloggen', label: 'Inloggen' },
        ]}
        cta={{ href: '/aanmelden', label: 'Word lid' }}
      />
      <main>{children}</main>
      <Footer merk={<MerkTeken merk="hub" op="licht" size={22} />} />
    </div>
  );
}
