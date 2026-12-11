import type { Metadata } from 'next';
import { revalidatePath } from 'next/cache';
import { eisLid, tekst, datumNL } from '@/lib/hub/supabase';

export const metadata: Metadata = { title: 'Academy en ledenbrief', robots: { index: false } };
export const dynamic = 'force-dynamic';

interface Sessie { id: string; titel: string; tekst: string | null; datum: string; plaats: string | null }
interface Brief { id: string; titel: string; tekst: string; datum: string }

async function inschrijven(formData: FormData) {
  'use server';
  const { sb, user } = await eisLid('/leden/academy');
  const sessie = tekst(formData.get('sessie'), 60);
  if (formData.get('actie') === 'uit') await sb.from('hub_inschrijvingen').delete().eq('sessie_id', sessie).eq('profiel_id', user.id);
  else await sb.from('hub_inschrijvingen').insert({ sessie_id: sessie, profiel_id: user.id });
  revalidatePath('/hub/leden/academy');
}

const deel = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('nl-BE', { timeZone: 'Europe/Brussels', ...o }).format(new Date(iso));
const vink = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7FA0C9" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

export default async function LedenAcademy() {
  const { sb, user } = await eisLid('/leden/academy');
  const [{ data: s }, { data: mijn }, { data: b }] = await Promise.all([
    sb.from('hub_sessies').select('id,titel,tekst,datum,plaats').gte('datum', new Date().toISOString()).order('datum').limit(8),
    sb.from('hub_inschrijvingen').select('sessie_id').eq('profiel_id', user.id),
    sb.from('hub_ledenbrieven').select('id,titel,tekst,datum').order('datum', { ascending: false }).limit(12),
  ]);
  const sessies = (s ?? []) as Sessie[];
  const brieven = (b ?? []) as Brief[];
  const ingeschreven = new Set(((mijn ?? []) as { sessie_id: string }[]).map((m) => m.sessie_id));

  return (
    <div className="hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">Academy en ledenbrief.</h1>
          <p>Kleine sessies in een moroww-huis, voor eigenaars, hosts en de teams van property managers. En een brief met wat er in de hub verandert.</p>
        </div>
      </header>
      <div className="hb-kolommen">
        <section aria-labelledby="hb-sessies" className="hb-hoofd hb-sectie">
          <h2 id="hb-sessies">Volgende sessies</h2>
          {sessies.length ? sessies.map((x) => {
            const ja = ingeschreven.has(x.id);
            return (
              <article key={x.id} className="hb-blok hb-sessie">
                <div className="hb-datum" aria-hidden><b>{deel(x.datum, { day: 'numeric' })}</b><span>{deel(x.datum, { month: 'short' })}</span></div>
                <div className="hb-sessie-tekst">
                  <strong>{x.titel}</strong>
                  {x.tekst ? <p className="hb-zacht">{x.tekst}</p> : null}
                  <span className="hb-zacht">{datumNL(x.datum, true)}{x.plaats ? ` · ${x.plaats}` : ''}</span>
                  <form action={inschrijven}>
                    <input type="hidden" name="sessie" value={x.id} />
                    <input type="hidden" name="actie" value={ja ? 'uit' : 'in'} />
                    {ja ? (
                      <span className="hb-staat">{vink}Je bent ingeschreven · <button type="submit" className="os-zacht">schrijf je uit</button></span>
                    ) : (
                      <button type="submit" className="hb-pil aan">Schrijf me in</button>
                    )}
                  </form>
                </div>
              </article>
            );
          }) : <div className="hb-leeg"><strong>Er staat nog geen sessie gepland.</strong><span>We laten het weten via de ledenbrief.</span></div>}
        </section>
        <section aria-labelledby="hb-brief" className="hb-zij hb-blok hb-brieven">
          <h2 id="hb-brief">Ledenbrief</h2>
          {brieven.length ? brieven.map((x, i) => (
            <details key={x.id} open={i === 0}>
              <summary><span className="hb-zacht">{datumNL(x.datum)}</span><strong>{x.titel}</strong></summary>
              <p className="hb-zacht">{x.tekst}</p>
            </details>
          )) : <p className="hb-zacht">De eerste ledenbrief komt eraan.</p>}
        </section>
      </div>
    </div>
  );
}
