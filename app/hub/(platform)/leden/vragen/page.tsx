import type { Metadata } from 'next';
import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { eisLid, hubBeheerClient, tekst } from '@/lib/hub/supabase';
import { fotoLinks, type Vraag, type VraagUpdate } from '@/lib/hub/vragen';
import { VragenOverzicht } from '@/components/hub/VragenOverzicht';
import type { Huis } from '@/lib/hub/huizen';

// Al je vragen, per huis en per status te filteren. Het overzicht toont alleen
// wat loopt en wat op je wacht; hier staat alles.

export const metadata: Metadata = { title: 'Je vragen', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function geefScore(formData: FormData) {
  'use server';
  const { sb, user } = await eisLid('/leden/vragen');
  const score = Number(tekst(formData.get('score'), 2));
  if (score >= 1 && score <= 5) await sb.from('hub_vragen').update({ score }).eq('id', tekst(formData.get('id'), 60)).eq('eigenaar', user.id);
  revalidatePath('/hub/leden/vragen');
  revalidatePath('/hub/leden');
}

export default async function JeVragen({ searchParams }: { searchParams: Promise<{ huis?: string; toon?: string; vraag?: string; huizen?: string }> }) {
  const sp = await searchParams;
  const { sb, user } = await eisLid('/leden/vragen');
  const { data: rijen } = await sb.from('hub_vragen').select('*').eq('eigenaar', user.id).order('created_at', { ascending: false }).limit(500);
  const vragen = (rijen ?? []) as Vraag[];
  const ids = vragen.map((v) => v.id);
  const [{ data: ups }, { data: ptn }, { data: hzn }] = await Promise.all([
    ids.length ? sb.from('hub_vraag_updates').select('*').in('vraag_id', ids).order('created_at') : Promise.resolve({ data: [] }),
    hubBeheerClient().from('hub_partners').select('id,naam').in('id', [...new Set(vragen.map((v) => v.partner_id).filter(Boolean))] as string[]),
    sb.from('hub_huizen').select('id,naam,gemeente').eq('profiel_id', user.id).order('naam'),
  ]);
  const updates = (ups ?? []) as VraagUpdate[];
  const fotos = await fotoLinks([...vragen.map((v) => v.foto), ...updates.map((u) => u.foto)]);

  return (
    <div className="hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">Je vragen.</h1>
          <p>Alles wat je vroeg, per huis. Klik op een vraag voor wat er gebeurde, de foto en je score.</p>
        </div>
        <Link href="/leden/vraag" className="btn btn-primair hb-nieuw">Nieuwe vraag</Link>
      </header>
      <div className="plat-blok">
        <VragenOverzicht
          vragen={vragen}
          huizen={(hzn ?? []) as Pick<Huis, 'id' | 'naam' | 'gemeente'>[]}
          updates={updates}
          partnerNaam={new Map(((ptn ?? []) as { id: string; naam: string }[]).map((p) => [p.id, p.naam]))}
          fotos={fotos}
          scoreActie={geefScore}
          filter={{ huis: sp.huis, toon: sp.toon, vraag: sp.vraag, huizen: sp.huizen }}
        />
      </div>
    </div>
  );
}
