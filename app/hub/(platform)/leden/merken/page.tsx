import type { Metadata } from 'next';
import { revalidatePath } from 'next/cache';
import { eisLid, tekst } from '@/lib/hub/supabase';
import { meldBeheer } from '@/lib/hub/mail';
import { fotoLinks } from '@/lib/hub/vragen';

export const metadata: Metadata = { title: 'Merken', robots: { index: false } };
export const dynamic = 'force-dynamic';

interface Merk { id: string; naam: string; wat: string | null; plek: string | null; voordeel: string | null; url: string | null; logo: string | null; foto: string | null }

async function vraagMerk(formData: FormData) {
  'use server';
  const { sb, user, profiel } = await eisLid('/leden/merken');
  const partner = tekst(formData.get('partner'), 60);
  const naam = tekst(formData.get('naam'), 120);
  const { error } = await sb.from('hub_merk_aanvragen').insert({ profiel_id: user.id, partner_id: partner, huis: profiel.huis, status: 'aangevraagd' });
  if (!error) await meldBeheer(`merk aangevraagd · ${naam}`, [['eigenaar', profiel.naam], ['huis', profiel.huis ?? ''], ['merk', naam]]);
  revalidatePath('/hub/leden/merken');
}

const vink = <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7FA0C9" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;

export default async function LedenMerken() {
  const { sb, user } = await eisLid('/leden/merken');
  const [{ data }, { data: mijn }] = await Promise.all([
    sb.from('hub_partners').select('id,naam,wat,plek,voordeel,url,logo,foto').eq('status', 'live').eq('soort', 'merk').order('naam'),
    sb.from('hub_merk_aanvragen').select('partner_id,status').eq('profiel_id', user.id),
  ]);
  const merken = (data ?? []) as Merk[];
  const beeld = await fotoLinks(merken.flatMap((m) => [m.logo, m.foto]));
  const status = new Map(((mijn ?? []) as { partner_id: string; status: string }[]).map((m) => [m.partner_id, m.status]));

  return (
    <div className="hb">
      <header className="hb-kopregel">
        <div className="hb-kop">
          <h1 className="hb-titel">Merken in je huizen.</h1>
          <p>Kleine merken die in moroww-huizen staan: in de badkamer, de keuken, de living. Vraag er een aan voor je huis, dan plaatst moroww het.</p>
        </div>
      </header>
      {merken.length ? (
        <div className="hb-raster-3">
          {merken.map((m) => {
            const st = status.get(m.id);
            const foto = m.foto ? beeld.get(m.foto) : undefined;
            const logo = m.logo ? beeld.get(m.logo) : undefined;
            return (
              <article key={m.id} className="hb-blok hb-merk">
                <div className="hb-merk-beeld">
                  {foto || logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={(foto ?? logo) as string} alt="" className={foto ? '' : 'logo'} />
                  ) : <span>{m.naam}</span>}
                </div>
                <div className="hb-merk-tekst">
                  <span className="hb-zacht">{m.plek || 'In het huis'}</span>
                  <strong>{m.naam}</strong>
                  {m.wat ? <p className="hb-zacht">{m.wat}</p> : null}
                  {m.voordeel ? <p className="hb-voordeel">{m.voordeel}</p> : null}
                  <div className="hb-merk-voet">
                    {st ? (
                      <span className="hb-staat">{st === 'geplaatst' ? <>{vink}Staat in je huis</> : st === 'gestopt' ? 'Gestopt' : <>{vink}Aangevraagd</>}</span>
                    ) : (
                      <form action={vraagMerk}>
                        <input type="hidden" name="partner" value={m.id} />
                        <input type="hidden" name="naam" value={m.naam} />
                        <button type="submit" className="hb-pil aan">Vraag aan voor mijn huis</button>
                      </form>
                    )}
                    {m.url ? <a href={m.url} target="_blank" rel="noopener noreferrer" className="hb-link">Website</a> : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="hb-leeg"><strong>De eerste merken worden nog gekozen.</strong></div>
      )}
      <p className="hb-zacht hb-binnenkort"><b>Binnenkort:</b> een kaartje in het huis, de gast scant het en krijgt het thuis geleverd. Voor elk stuk dat je gasten kopen, verdien je mee. Dat werken we uit met de eerste merken.</p>
    </div>
  );
}
