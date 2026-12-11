import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { Sectie } from '@/components/merk/Shell';
import { eisLid } from '@/lib/hub/supabase';
import { partnerRijen as rijen, partnerKort as kort, bewaarEigenPartners, haalEigenPartners } from '@/lib/hub/eigen-partners';

export const metadata: Metadata = { title: 'Mijn partners', robots: { index: false } };
export const dynamic = 'force-dynamic';

async function bewaar(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/mijn-partners');
  if (!(await bewaarEigenPartners(sb, user.id, profiel.naam, formData))) redirect('/leden/mijn-partners?fout=opslaan');
  revalidatePath('/hub/leden');
  redirect('/leden/mijn-partners?bewaard=1');
}

// Wie geen vaste partners heeft, slaat de stap over: het netwerk zoekt.
async function slaOver() {
  'use server';
  await eisLid('/leden/mijn-partners');
  (await cookies()).set('hub_start_over', '1', { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
  redirect('/leden');
}

export default async function MijnPartners({ searchParams }: { searchParams: Promise<{ fout?: string; bewaard?: string }> }) {
  const sp = await searchParams;
  const { sb, user } = await eisLid('/leden/mijn-partners');
  const per = await haalEigenPartners(sb, user.id);

  return (
    <>
      <section className="held">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="boven">moroww hub · mijn partners</span>
          <h1 className="titel-1">Je vaste partners.</h1>
          <p className="inleiding">Wie vandaag voor je werkt, krijgt je vraag eerst. Kan die niet, dan zoekt de hub verder in het netwerk.</p>
        </div>
      </section>
      <Sectie>
        <form action={bewaar} className="hub-form">
          <div className="eigen-partners">
            {rijen.map((r) => {
              const p = per.get(r.sleutel);
              return (
                <div key={r.sleutel} className="eigen-partner">
                  <strong>{kort(r.label)}</strong>
                  <div className="veld"><label htmlFor={`naam-${r.sleutel}`}>Naam</label><input id={`naam-${r.sleutel}`} name={`naam-${r.sleutel}`} maxLength={120} defaultValue={p?.naam ?? ''} placeholder="geen: het netwerk zoekt" /></div>
                  <div className="veld"><label htmlFor={`telefoon-${r.sleutel}`}>Telefoon</label><input id={`telefoon-${r.sleutel}`} name={`telefoon-${r.sleutel}`} type="tel" defaultValue={p?.telefoon ?? ''} /></div>
                  <div className="veld"><label htmlFor={`email-${r.sleutel}`}>E-mailadres</label><input id={`email-${r.sleutel}`} name={`email-${r.sleutel}`} type="email" defaultValue={p?.email ?? ''} /></div>
                  {p?.uitgenodigd_op ? (
                    <span className="eigen-partner-uit">Uitgenodigd in de hub</span>
                  ) : (
                    <label className="eigen-partner-uit"><input type="checkbox" name={`uitnodigen-${r.sleutel}`} value="1" defaultChecked /> Nodig uit in de hub</label>
                  )}
                </div>
              );
            })}
          </div>
          <p className="klein" style={{ margin: 0 }}>Met een e-mailadres nodigen we je partner uit in de hub, met jouw naam erin. Op opdrachten voor je eigen partners rekenen we geen marge. Alleen jij en moroww zien deze gegevens.</p>
          {sp.bewaard ? <p className="plat-ok">Bewaard.</p> : null}
          {sp.fout ? <p className="hub-fout">Bewaren lukte niet. Probeer het opnieuw, of bel ons.</p> : null}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="submit" className="btn btn-primair">Bewaar</button>
            {per.size ? null : <button type="submit" formAction={slaOver} className="btn btn-lijn">sla over, gebruik het netwerk</button>}
          </div>
        </form>
      </Sectie>
    </>
  );
}
