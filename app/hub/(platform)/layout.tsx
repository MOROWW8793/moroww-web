import Link from 'next/link';
import type { Metadata } from 'next';
import { MerkTeken } from '@/components/merk/Logo';
import { PlatNav } from '@/components/hub/PlatNav';
import { hubSessie, hubBeheerClient, inOpstart } from '@/lib/hub/supabase';
import { site } from '@/lib/merk/site';
import '@/components/merk/zwitsers.css';
import '@/components/hub/platform.css';

export const metadata: Metadata = { robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function HubPlatform({ children }: { children: React.ReactNode }) {
  const { user, profiel, beheerder } = await hubSessie();

  // Buiten de app: niet ingelogd, nog niet actief, of nog in de opstart. Geen menu.
  if (!user || profiel?.status !== 'actief' || inOpstart(profiel, beheerder)) {
    return (
      <div className="plat plat-los plat-donker z z-hub">
        <header className="plat-los-kop">
          <Link href="/" className="plat-logo" aria-label="moroww hub"><MerkTeken merk="hub" op="donker" size={24} /></Link>
          {inOpstart(profiel, beheerder) ? (
            // Wat je invult, is per stap al bewaard: uitloggen is later verdergaan.
            <form action="/uitloggen" method="post"><button type="submit" className="plat-terug plat-terug-knop">Opslaan en later verder</button></form>
          ) : (
            <Link href="/" className="plat-terug">Naar moroww hub</Link>
          )}
        </header>
        <main>{children}</main>
      </div>
    );
  }

  let open = 0;
  if (beheerder) {
    const { count } = await hubBeheerClient().from('hub_vragen').select('id', { count: 'exact', head: true }).in('status', ['binnen', 'ingepland']);
    open = count ?? 0;
  }

  return (
    <div className="plat plat-app z z-hub">
      <PlatNav
        naam={profiel.naam}
        huis={profiel.huis}
        rol={profiel.rol}
        beheerder={beheerder}
        open={open}
        telefoon={site.contact.telefoon}
      />
      <main className="plat-main">{children}</main>
    </div>
  );
}
