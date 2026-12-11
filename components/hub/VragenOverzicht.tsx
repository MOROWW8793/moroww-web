import Link from 'next/link';
import { soortLabel, statusNaam, statusKleur, wanneer, kort, type Vraag, type VraagUpdate } from '@/lib/hub/vragen';
import { huisLabel, type Huis } from '@/lib/hub/huizen';
import { VraagKaart } from '@/components/hub/VraagKaart';

// Het overzicht van de eigenaar als tabel: eerst per huis, dan alle vragen.
// Een klik op een vraag opent het detail (tijdlijn, foto, score) onder die rij.
// Alles loopt via de url (?huis, ?toon, ?vraag, ?huizen), zonder JavaScript.

type HuisKort = Pick<Huis, 'id' | 'naam' | 'gemeente'>;
export type OverzichtFilter = { huis?: string; toon?: string; vraag?: string; huizen?: string };

type Toon = 'loopt' | 'geregeld' | 'alles';

const loopt = (v: Vraag) => v.status === 'binnen' || v.status === 'ingepland';
const tijd = (iso: string | null) => (iso ? new Date(iso).getTime() : Infinity);

// Een vraag hangt aan een huis via huis_id. Oudere vragen of vragen die moroww
// noteerde hebben alleen de naam als tekst: die koppelen we op de naam.
function sleutel(v: Vraag, huizen: HuisKort[]): string {
  if (v.huis_id) return v.huis_id;
  const h = huizen.find((x) => huisLabel(x) === v.huis || x.naam === v.huis);
  return h ? h.id : `t:${v.huis}`;
}

interface HuisRij {
  sleutel: string;
  naam: string;
  binnen: number;
  ingepland: number;
  geregeld: number;
  volgende: string | null;
  laatste: number;
}

export function VragenOverzicht({
  vragen,
  huizen,
  updates,
  partnerNaam,
  fotos,
  scoreActie,
  filter,
}: {
  vragen: Vraag[];
  huizen: HuisKort[];
  updates: VraagUpdate[];
  partnerNaam: Map<string, string>;
  fotos: Map<string, string>;
  scoreActie: (f: FormData) => Promise<void>;
  filter: OverzichtFilter;
}) {
  const nu = Date.now();

  // ---------- per huis ----------
  const rijen = new Map<string, HuisRij>();
  for (const h of huizen) rijen.set(h.id, { sleutel: h.id, naam: huisLabel(h), binnen: 0, ingepland: 0, geregeld: 0, volgende: null, laatste: 0 });
  for (const v of vragen) {
    const k = sleutel(v, huizen);
    const r = rijen.get(k) ?? { sleutel: k, naam: v.huis, binnen: 0, ingepland: 0, geregeld: 0, volgende: null, laatste: 0 };
    if (v.status === 'binnen') r.binnen++;
    else if (v.status === 'ingepland') r.ingepland++;
    else if (v.status === 'geregeld') r.geregeld++;
    if (loopt(v) && v.tegen && tijd(v.tegen) < tijd(r.volgende)) r.volgende = v.tegen;
    r.laatste = Math.max(r.laatste, new Date(v.created_at).getTime());
    rijen.set(k, r);
  }
  const perHuis = [...rijen.values()].sort(
    (a, b) => b.binnen + b.ingepland - (a.binnen + a.ingepland) || tijd(a.volgende) - tijd(b.volgende) || b.laatste - a.laatste || a.naam.localeCompare(b.naam, 'nl'),
  );
  const metActiviteit = perHuis.filter((r) => r.laatste > 0);
  const alleHuizen = filter.huizen === 'alle' || perHuis.length <= 10;
  const toonHuizen = alleHuizen ? perHuis : metActiviteit.length ? metActiviteit : perHuis.slice(0, 10);

  // ---------- de vragen ----------
  const gekozenHuis = filter.huis ? rijen.get(filter.huis) : undefined;
  const vanHuis = gekozenHuis ? vragen.filter((v) => sleutel(v, huizen) === gekozenHuis.sleutel) : vragen;
  const aantal = {
    loopt: vanHuis.filter(loopt).length,
    geregeld: vanHuis.filter((v) => !loopt(v)).length,
    alles: vanHuis.length,
  };
  const toon: Toon = filter.toon === 'geregeld' || filter.toon === 'alles' || filter.toon === 'loopt' ? filter.toon : aantal.loopt ? 'loopt' : 'alles';
  const lijst = vanHuis
    .filter((v) => (toon === 'loopt' ? loopt(v) : toon === 'geregeld' ? !loopt(v) : true))
    .sort((a, b) => {
      if (loopt(a) !== loopt(b)) return loopt(a) ? -1 : 1;
      if (loopt(a)) return tijd(a.tegen) - tijd(b.tegen) || tijd(b.created_at) - tijd(a.created_at);
      return tijd(b.geregeld_om ?? b.created_at) - tijd(a.geregeld_om ?? a.created_at);
    });

  const href = (wijzig: Partial<OverzichtFilter>, anker = 'vragen') => {
    const p = new URLSearchParams();
    const samen = { ...filter, ...wijzig };
    (Object.keys(samen) as (keyof OverzichtFilter)[]).forEach((k) => {
      const w = samen[k];
      if (w) p.set(k, w);
    });
    const q = p.toString();
    return `/leden/vragen${q ? `?${q}` : ''}#${anker}`;
  };

  const getal = (n: number) => <span className={n ? 'vo-getal' : 'vo-getal vo-nul'}>{n}</span>;

  return (
    <>
      {perHuis.length > 1 ? (
        <section className="plat-paneel" aria-labelledby="huizen-titel">
          <div className="vo-kop">
            <h2 id="huizen-titel" className="plat-paneel-titel">Per <i>huis.</i></h2>
            <span className="hub-meta">{perHuis.length} huizen in de hub</span>
          </div>
          <div className="hub-tabel-wrap">
            <table className="hub-tabel">
              <thead>
                <tr><th>Huis</th><th>Binnen</th><th>Ingepland</th><th>Geregeld</th><th>Eerstvolgende</th></tr>
              </thead>
              <tbody>
                {toonHuizen.map((r) => {
                  const open = r.binnen + r.ingepland;
                  const laat = r.volgende && tijd(r.volgende) < nu;
                  return (
                    <tr key={r.sleutel} className="vo-rij" aria-selected={filter.huis === r.sleutel}>
                      <td>
                        <Link className="vo-open" href={href({ huis: r.sleutel, toon: open ? 'loopt' : 'alles', vraag: undefined })}>{r.naam}</Link>
                      </td>
                      <td>{getal(r.binnen)}</td>
                      <td>{getal(r.ingepland)}</td>
                      <td>{getal(r.geregeld)}</td>
                      <td className="hub-meta">{r.volgende ? <span className={laat ? 'vo-laat' : ''}>{laat ? 'Te laat · ' : ''}{wanneer(r.volgende)}</span> : open ? 'Geen deadline' : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {!alleHuizen ? (
            <p className="hub-meta" style={{ margin: 0 }}>
              {toonHuizen.length} van {perHuis.length} huizen, die met een vraag. <Link href={href({ huizen: 'alle' }, 'huizen-titel')}>Toon alle huizen</Link>
            </p>
          ) : null}
        </section>
      ) : null}

      <section className="plat-paneel" aria-labelledby="vragen-titel" id="vragen">
        <div className="vo-kop">
          <h2 id="vragen-titel" className="plat-paneel-titel">
            {gekozenHuis ? <>Vragen voor <i>{gekozenHuis.naam}.</i></> : <>Je <i>vragen.</i></>}
          </h2>
          <nav className="vo-tabs" aria-label="Welke vragen">
            {(['loopt', 'geregeld', 'alles'] as Toon[]).map((t) => (
              <Link key={t} href={href({ toon: t, vraag: undefined })} aria-current={toon === t}>
                {t === 'loopt' ? 'Loopt nu' : t === 'geregeld' ? 'Geregeld' : 'Alles'}<span>{aantal[t]}</span>
              </Link>
            ))}
          </nav>
        </div>
        {gekozenHuis ? (
          <p className="vo-filter">Alleen dit huis · <Link href={href({ huis: undefined, vraag: undefined })}>alle huizen</Link></p>
        ) : null}

        {lijst.length ? (
          <div className="hub-tabel-wrap">
            <table className="hub-tabel">
              <thead>
                <tr><th>Huis</th><th>Vraag</th><th>Klaar tegen</th><th>Wie</th><th>Status</th></tr>
              </thead>
              <tbody>
                {lijst.map((v) => {
                  const open = filter.vraag === v.id;
                  const laat = loopt(v) && v.tegen && tijd(v.tegen) < nu;
                  const partner = v.partner_id ? partnerNaam.get(v.partner_id) ?? null : null;
                  return [
                    <tr key={v.id} className="vo-rij" aria-selected={open}>
                      <td>{rijen.get(sleutel(v, huizen))?.naam || v.huis}</td>
                      <td>
                        <Link className="vo-open" href={open ? href({ vraag: undefined }) : href({ vraag: v.id }, `v-${v.id}`)} aria-expanded={open}>
                          {soortLabel(v.soort)}
                        </Link>
                        <span className="vo-wat">{v.wat}</span>
                      </td>
                      <td className="hub-meta">
                        {loopt(v)
                          ? v.tegen ? <span className={laat ? 'vo-laat' : ''}>{laat ? 'Te laat · ' : ''}{wanneer(v.tegen)}</span> : 'Geen deadline'
                          : v.geregeld_om ? kort(v.geregeld_om) : '—'}
                      </td>
                      <td className="hub-meta">{partner ?? (loopt(v) ? 'moroww zoekt' : '—')}</td>
                      <td><span className={`hub-label ${statusKleur[v.status]}`}>{statusNaam[v.status]}</span></td>
                    </tr>,
                    open ? (
                      <tr key={`${v.id}-d`} className="vo-detail" id={`v-${v.id}`}>
                        <td colSpan={5}>
                          <VraagKaart v={v} updates={updates.filter((u) => u.vraag_id === v.id)} partner={partner} fotos={fotos} scoreActie={scoreActie} />
                          <Link className="hub-knopklein" href={href({ vraag: undefined })}>Sluit</Link>
                        </td>
                      </tr>
                    ) : null,
                  ];
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="plat-leeg">
            {toon === 'loopt' ? (
              <><strong>Alles is geregeld.</strong><span>Heb je iets nodig voor {gekozenHuis ? 'dit huis' : 'je huis'}? <Link href="/leden/vraag">Vraag het moroww</Link>, of bel ons.</span></>
            ) : (
              <><strong>Nog geen vragen.</strong><span>Wat je hier vraagt, volg je in deze tabel op. <Link href="/leden/vraag">Stel je eerste vraag.</Link></span></>
            )}
          </div>
        )}
      </section>
    </>
  );
}
