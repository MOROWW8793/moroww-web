import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { eisLid, tekst } from '@/lib/hub/supabase';
import { huisVelden, toegangLabel, type Huis } from '@/lib/hub/huizen';
import { soortLabel, wanneer } from '@/lib/hub/vragen';
import { OpstartHuis } from '@/components/hub/OpstartHuis';

export const metadata: Metadata = { title: 'Mijn huizen', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function bewaarHuis(formData: FormData) {
  'use server';
  const { sb, user } = await eisLid('/leden/huizen');
  const v = huisVelden(formData);
  const id = tekst(formData.get('id'), 60);
  const terug = id ? `/leden/huizen?huis=${id}` : '/leden/huizen?nieuw=1';
  if (!v.naam || !v.adres || !v.postcode || !v.gemeente) redirect(`${terug}&fout=leeg`);
  const { error } = id
    ? await sb.from('hub_huizen').update({ ...v, updated_at: new Date().toISOString() }).eq('id', id).eq('profiel_id', user.id)
    : await sb.from('hub_huizen').insert({ ...v, profiel_id: user.id });
  if (error) redirect(`${terug}&fout=opslaan`);
  revalidatePath('/hub/leden/huizen');
  revalidatePath('/hub/leden');
  redirect('/leden/huizen?bewaard=1');
}

async function verwijderHuis(formData: FormData) {
  'use server';
  const { sb, user } = await eisLid('/leden/huizen');
  await sb.from('hub_huizen').delete().eq('id', tekst(formData.get('id'), 60)).eq('profiel_id', user.id);
  revalidatePath('/hub/leden/huizen');
  revalidatePath('/hub/leden');
  redirect('/leden/huizen');
}

const fouten: Record<string, string> = {
  leeg: 'Vul de naam, het adres, de postcode en de gemeente in.',
  opslaan: 'Bewaren lukte niet. Probeer het opnieuw, of bel ons.',
};

export default async function LedenHuizen({ searchParams }: { searchParams: Promise<{ fout?: string; bewaard?: string; huis?: string; nieuw?: string }> }) {
  const sp = await searchParams;
  const { sb, user } = await eisLid('/leden/huizen');
  const [{ data }, { data: vr }] = await Promise.all([
    sb.from('hub_huizen').select('*').eq('profiel_id', user.id).order('naam'),
    sb.from('hub_vragen').select('huis_id,soort,status,created_at,ingepland_om').eq('eigenaar', user.id).order('created_at', { ascending: false }).limit(300),
  ]);
  const huizen = (data ?? []) as Huis[];
  const vragen = (vr ?? []) as { huis_id: string | null; soort: string; status: string; created_at: string; ingepland_om: string | null }[];

  // Een huis toevoegen of aanpassen: hetzelfde formulier als in de opstart.
  const bewerk = sp.huis ? huizen.find((h) => h.id === sp.huis) : undefined;
  if (sp.nieuw || bewerk) {
    return (
      <div className="hb">
        <OpstartHuis actie={bewaarHuis} h={bewerk ?? null} eerste={!huizen.length} fout={sp.fout ? fouten[sp.fout] : undefined} terug={{ href: '/leden/huizen', label: 'Terug naar je huizen' }} />
        {bewerk ? (
          <form action={verwijderHuis} className="hb-verwijder">
            <input type="hidden" name="id" value={bewerk.id} />
            <button type="submit" className="os-zacht">Verwijder {bewerk.naam} uit de hub</button>
          </form>
        ) : null}
      </div>
    );
  }

  return (
    <div className="hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">Je huizen.</h1>
          <p>Bij een vraag kies je het huis. Wij en de partner weten dan waar het is, hoe we binnenkomen en wat er staat. Alleen jij en moroww zien deze gegevens.</p>
        </div>
        <Link href="/leden/huizen?nieuw=1" className="btn btn-primair hb-nieuw">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          Huis toevoegen
        </Link>
      </header>
      {sp.bewaard ? <p className="plat-ok">Bewaard.</p> : null}
      <div className="hb-raster-2">
        {huizen.map((h) => {
          const vanHuis = vragen.filter((v) => v.huis_id === h.id);
          const loopt = vanHuis.filter((v) => v.status === 'binnen' || v.status === 'ingepland').length;
          const laatste = vanHuis[0];
          const kamers = [h.slaapkamers != null ? `${h.slaapkamers} slaapkamers` : '', h.badkamers != null ? `${h.badkamers} badkamers` : ''].filter(Boolean).join(' · ');
          return (
            <article key={h.id} className="hb-blok hb-huiskaart">
              <div className="hb-sectie-kop">
                <div><h2>{h.naam}</h2><span className="hb-zacht">{h.adres}, {h.postcode} {h.gemeente}</span></div>
                {loopt ? <span className="hb-status blauw">{loopt} loopt</span> : null}
              </div>
              <dl className="hb-feiten">
                <div><dt>Kamers</dt><dd>{kamers || 'Nog niet ingevuld'}</dd></div>
                <div><dt>Binnenkomen</dt><dd>{toegangLabel(h.toegang_soort) ?? (h.toegang ? 'Zie uitleg' : 'Nog niet ingevuld')}</dd></div>
                <div className="breed"><dt>Laatste vraag</dt><dd>{laatste ? `${soortLabel(laatste.soort)}, ${wanneer(laatste.created_at)}` : 'Nog geen vraag'}</dd></div>
              </dl>
              <div className="hb-knoppen">
                <Link href={`/leden/vraag?huis=${h.id}`} className="hb-pil aan">Vraag voor dit huis</Link>
                <Link href={`/leden/huizen?huis=${h.id}`} className="hb-pil">Pas aan</Link>
              </div>
            </article>
          );
        })}
        <Link href="/leden/huizen?nieuw=1" className="hb-nieuwkaart"><span aria-hidden>+</span>{huizen.length ? 'Nog een huis toevoegen' : 'Zet je eerste huis in de hub'}</Link>
      </div>
    </div>
  );
}
