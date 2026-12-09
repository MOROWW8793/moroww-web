import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { Sectie, Kop } from '@/components/merk/Shell'
import { hubSessie, hubBeheerClient, tekst } from '@/lib/hub/supabase'
import { liveLabelWoningen } from '@/lib/labelWoningen'
import { HOSTAWAY_LISTINGS } from '@/lib/labelKalender'
import { labelCheckoutAan, mailBoeking, nachtenTussen, type LabelBoeking } from '@/lib/labelBoeken'
import { hostawayAnnuleer, hostawayIngesteld, hostawayReservaties, type HostawayReservatie } from '@/lib/hostaway'
import { betaalTerug } from '@/lib/stripe'
import { demoAan, demoBoekingen } from '@/lib/demo'

// Reservaties van de labelhuizen. Twee bronnen:
//   - label_boekingen: wat gasten via moroww.com boekten en betaalden
//   - Hostaway: alle reservaties van die huizen, over alle kanalen heen
// Enkel voor beheerders (HUB_BEHEERDERS).

export const metadata: Metadata = { title: 'reservaties', robots: { index: false } }
export const dynamic = 'force-dynamic'

async function eisBeheer() {
  const { user, beheerder } = await hubSessie()
  if (!user) redirect('/hub/inloggen?naar=/hub/beheer/reservaties')
  if (!beheerder) redirect('/hub/leden')
  return hubBeheerClient()
}

// Telt als bezet in de bezetting. Geannuleerde, geweigerde en verlopen niet.
const BEZET = new Set(['new', 'modified', 'ownerStay'])

const statusNaam: Record<string, string> = {
  open: 'wacht op betaling',
  betaald: 'betaald, nog niet in Hostaway',
  bevestigd: 'bevestigd',
  geannuleerd: 'geannuleerd',
  terugbetaald: 'terugbetaald',
  fout: 'fout, opvolgen',
  new: 'nieuw',
  modified: 'gewijzigd',
  cancelled: 'geannuleerd',
  ownerStay: 'eigenaar',
  pending: 'in afwachting',
  awaitingPayment: 'wacht op betaling',
  inquiry: 'vraag',
  declined: 'geweigerd',
  expired: 'verlopen',
}

const statusKleur = (s: string) =>
  ['bevestigd', 'new', 'modified'].includes(s)
    ? 's-ok'
    : ['open', 'betaald', 'pending', 'awaitingPayment', 'inquiry'].includes(s)
      ? 's-let'
      : s === 'fout'
        ? 's-fout'
        : ''

const euro = (n: number | null | undefined) =>
  n == null ? '—' : new Intl.NumberFormat('nl-BE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

const dag = (d: string) =>
  new Intl.DateTimeFormat('nl-BE', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`))

function iso(d: Date) {
  return d.toISOString().slice(0, 10)
}
function plus(d: string, n: number) {
  const x = new Date(`${d}T00:00:00Z`)
  x.setUTCDate(x.getUTCDate() + n)
  return iso(x)
}

async function annuleer(formData: FormData) {
  'use server'
  const db = await eisBeheer()
  if (demoAan()) redirect('/hub/beheer/reservaties?melding=demomodus%3A+er+is+niets+geannuleerd+of+terugbetaald')
  const id = tekst(formData.get('id'), 60)
  if (formData.get('zeker') !== 'ja') redirect('/hub/beheer/reservaties?melding=vink+eerst+aan+dat+je+zeker+bent')
  const { data } = await db.from('label_boekingen').select('*').eq('id', id).maybeSingle()
  const b = data as LabelBoeking | null
  if (!b || b.status !== 'bevestigd') redirect('/hub/beheer/reservaties?melding=deze+boeking+kan+niet+geannuleerd+worden')

  // Eerst Hostaway: lukt dat niet, dan blijft alles zoals het was.
  try {
    if (b.hostaway_id) await hostawayAnnuleer(b.hostaway_id)
  } catch (err) {
    console.error('[reservaties/annuleer] hostaway', b.id, err)
    redirect('/hub/beheer/reservaties?melding=Hostaway+weigerde+de+annulering.+Er+is+niets+veranderd.')
  }
  let fout: string | null = null
  try {
    if (b.stripe_betaling) await betaalTerug(b.stripe_betaling, b.id)
  } catch (err) {
    fout = `terugbetaling mislukt: ${err instanceof Error ? err.message : String(err)}`.slice(0, 500)
    console.error('[reservaties/annuleer] stripe', b.id, err)
  }
  const status = fout ? 'fout' : 'geannuleerd'
  await db.from('label_boekingen').update({ status, fout, geannuleerd_op: new Date().toISOString() }).eq('id', b.id)
  const huis = liveLabelWoningen().find((w) => w.id === b.woning_id)?.naam ?? b.woning_id
  await mailBoeking({ ...b, status, fout }, huis, { alleenIntern: !!fout })
  revalidatePath('/hub/beheer/reservaties')
  redirect(
    `/hub/beheer/reservaties?melding=${encodeURIComponent(
      fout ? 'Geannuleerd in Hostaway, maar de terugbetaling mislukte. Doe ze in Stripe.' : 'Geannuleerd en terugbetaald. De gast kreeg een mail.',
    )}`,
  )
}

export default async function Reservaties({
  searchParams,
}: {
  searchParams: Promise<{ huis?: string; periode?: string; melding?: string }>
}) {
  const db = await eisBeheer()
  const q = await searchParams
  const vandaag = iso(new Date())
  const voorbij = q.periode === 'voorbij'
  const van = voorbij ? plus(vandaag, -90) : vandaag
  const tot = voorbij ? vandaag : plus(vandaag, 90)

  const huizen = liveLabelWoningen().filter((w) => HOSTAWAY_LISTINGS[w.id])
  const naamVoorListing = new Map(huizen.map((w) => [HOSTAWAY_LISTINGS[w.id], w.naam]))
  const idVoorListing = new Map(huizen.map((w) => [HOSTAWAY_LISTINGS[w.id], w.id]))
  const huisFilter = huizen.find((w) => w.id === q.huis) ?? null

  let viaMorowwQuery = db.from('label_boekingen').select('*').order('aangemaakt_op', { ascending: false }).limit(200)
  if (huisFilter) viaMorowwQuery = viaMorowwQuery.eq('woning_id', huisFilter.id)
  const demo = demoAan()
  const { data: viaMorowwData, error: dbFout } = demo ? { data: null, error: null } : await viaMorowwQuery
  const bron = demo
    ? demoBoekingen(huizen.map((w) => ({ id: w.id, listingId: HOSTAWAY_LISTINGS[w.id], prijs: w.prijs ?? 200 }))).filter((b) => !huisFilter || b.woning_id === huisFilter.id)
    : ((viaMorowwData ?? []) as LabelBoeking[])
  const viaMoroww = bron.filter((b) => b.status !== 'open' || Date.now() - Date.parse(b.aangemaakt_op) < 60 * 60 * 1000)

  let alle: HostawayReservatie[] = []
  let hostawayFout: string | null = null
  if (hostawayIngesteld()) {
    try {
      alle = (await hostawayReservaties(van, tot)).filter((r) => naamVoorListing.has(r.listingMapId))
      if (huisFilter) alle = alle.filter((r) => r.listingMapId === HOSTAWAY_LISTINGS[huisFilter.id])
      alle.sort((a, b) => (voorbij ? b.arrivalDate.localeCompare(a.arrivalDate) : a.arrivalDate.localeCompare(b.arrivalDate)))
    } catch (err) {
      hostawayFout = err instanceof Error ? err.message : String(err)
    }
  }

  // Cijfers bovenaan
  const maandStart = `${vandaag.slice(0, 7)}-01`
  const dezeMaand = viaMoroww.filter((b) => b.status === 'bevestigd' && b.aangemaakt_op.slice(0, 10) >= maandStart)
  const omzetMaand = dezeMaand.reduce((s, b) => s + Number(b.bedrag), 0)
  const opvolgen = viaMoroww.filter(
    (b) => b.status === 'fout' || (b.status === 'betaald' && Date.now() - Date.parse(b.aangemaakt_op) > 10 * 60 * 1000),
  )
  const aankomstenWeek = alle.filter((r) => BEZET.has(r.status) && r.arrivalDate >= vandaag && r.arrivalDate <= plus(vandaag, 7))

  // Bezetting komende 30 nachten per huis
  const venster = Array.from({ length: 30 }, (_, i) => plus(vandaag, i))
  const bezetting = huizen
    .filter((w) => !huisFilter || w.id === huisFilter.id)
    .map((w) => {
      const listing = HOSTAWAY_LISTINGS[w.id]
      const res = alle.filter((r) => r.listingMapId === listing && BEZET.has(r.status))
      const nachten = venster.filter((d) => res.some((r) => r.arrivalDate <= d && d < r.departureDate)).length
      return { w, nachten }
    })

  const filterLink = (extra: Record<string, string | undefined>) => {
    const p = new URLSearchParams()
    const huis = 'huis' in extra ? extra.huis : q.huis
    const periode = 'periode' in extra ? extra.periode : q.periode
    if (huis) p.set('huis', huis)
    if (periode) p.set('periode', periode)
    const s = p.toString()
    return `/hub/beheer/reservaties${s ? `?${s}` : ''}`
  }

  return (
    <>
      <section className="held">
        <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span className="boven">moroww hub · reservaties</span>
          <h1 className="titel-1">
            {opvolgen.length ? (
              <>
                {opvolgen.length} {opvolgen.length === 1 ? 'boeking vraagt' : 'boekingen vragen'} <i>aandacht.</i>
              </>
            ) : (
              <>
                alles <i>loopt.</i>
              </>
            )}
          </h1>
          <p className="inleiding">
            {dezeMaand.length} {dezeMaand.length === 1 ? 'boeking' : 'boekingen'} via moroww deze maand · {euro(omzetMaand)} ·{' '}
            {aankomstenWeek.length} {aankomstenWeek.length === 1 ? 'aankomst' : 'aankomsten'} de komende 7 dagen
          </p>
          {!labelCheckoutAan() && (
            <p className="hub-meta">
              Boeken via moroww staat uit. Zet LABEL_CHECKOUT=aan en de sleutels van Hostaway en Stripe in Vercel.
            </p>
          )}
          {demo && (
            <p className="hub-label s-let" style={{ fontSize: 14 }}>
              demomodus: verzonnen testdata, niets is echt
            </p>
          )}
          {q.melding && (
            <p role="status" className="hub-label s-let" style={{ fontSize: 14 }}>
              {q.melding}
            </p>
          )}
        </div>
      </section>

      <Sectie>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '8px 0 24px' }}>
          <Link href={filterLink({ periode: undefined })} className={`hub-knopklein${!voorbij ? ' primair' : ''}`}>komende 90 dagen</Link>
          <Link href={filterLink({ periode: 'voorbij' })} className={`hub-knopklein${voorbij ? ' primair' : ''}`}>voorbije 90 dagen</Link>
          <span style={{ width: 16 }} />
          <Link href={filterLink({ huis: undefined })} className={`hub-knopklein${!huisFilter ? ' primair' : ''}`}>alle huizen</Link>
          {huizen.map((w) => (
            <Link key={w.id} href={filterLink({ huis: w.id })} className={`hub-knopklein${huisFilter?.id === w.id ? ' primair' : ''}`}>
              {w.naam}
            </Link>
          ))}
        </div>

        <Kop boven="via moroww" titel="geboekt en betaald op moroww.com." tekst="Geld komt binnen op de Stripe van moroww. De reservatie staat als directe boeking in Hostaway." />
        {dbFout ? (
          <p className="hub-leeg">De tabel label_boekingen bestaat nog niet. Voer migratie 012 uit in Supabase.</p>
        ) : viaMoroww.length ? (
          <div className="hub-tabel-wrap">
            <table className="hub-tabel">
              <thead>
                <tr><th>huis</th><th>gast</th><th>verblijf</th><th>bedrag</th><th>status</th><th></th></tr>
              </thead>
              <tbody>
                {viaMoroww.map((b) => (
                  <tr key={b.id}>
                    <td>{liveLabelWoningen().find((w) => w.id === b.woning_id)?.naam ?? b.woning_id}<br /><span className="hub-meta">geboekt {new Date(b.aangemaakt_op).toLocaleDateString('nl-BE')}</span></td>
                    <td>{b.voornaam} {b.achternaam}<br /><span className="hub-meta">{b.email} · {b.telefoon}</span></td>
                    <td>{dag(b.aankomst)} – {dag(b.vertrek)}<br /><span className="hub-meta">{nachtenTussen(b.aankomst, b.vertrek)} nachten · {b.gasten} gasten{b.gezelschap ? ` · ${b.gezelschap}` : ''}</span>{b.reden ? <><br /><span className="hub-meta">“{b.reden}”</span></> : null}</td>
                    <td>{euro(Number(b.bedrag))}</td>
                    <td>
                      <span className={`hub-label ${statusKleur(b.status)}`}>{statusNaam[b.status] ?? b.status}</span>
                      {b.fout ? <><br /><span className="hub-meta">{b.fout}</span></> : null}
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
                        {b.stripe_betaling && (
                          <a className="hub-knopklein" href={`https://dashboard.stripe.com/payments/${b.stripe_betaling}`} target="_blank" rel="noopener">Stripe ↗</a>
                        )}
                        {b.hostaway_id && <span className="hub-meta">Hostaway #{b.hostaway_id}</span>}
                        {b.status === 'bevestigd' && b.aankomst >= vandaag && (
                          <details>
                            <summary className="hub-knopklein">annuleren</summary>
                            <form action={annuleer} style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 240 }}>
                              <input type="hidden" name="id" value={b.id} />
                              <label className="hub-meta" style={{ display: 'flex', gap: 6 }}>
                                <input type="checkbox" name="zeker" value="ja" required />
                                Annuleer in Hostaway en betaal {euro(Number(b.bedrag))} volledig terug. Kan niet ongedaan.
                              </label>
                              <button type="submit" className="hub-knopklein primair">annuleer en betaal terug</button>
                            </form>
                          </details>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="hub-leeg">Nog geen boekingen via moroww.</p>
        )}
      </Sectie>

      <Sectie toon="zacht">
        <Kop boven="bezetting" titel="de komende 30 nachten." />
        {hostawayIngesteld() && !hostawayFout ? (
          <div className="hub-tabel-wrap">
            <table className="hub-tabel">
              <thead><tr><th>huis</th><th>geboekte nachten</th><th>bezetting</th></tr></thead>
              <tbody>
                {bezetting.map(({ w, nachten }) => (
                  <tr key={w.id}>
                    <td><Link href={filterLink({ huis: w.id })}>{w.naam}</Link><br /><span className="hub-meta">{w.locatie}</span></td>
                    <td>{nachten} / 30</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 140, height: 8, borderRadius: 4, background: 'var(--app-lijn)', overflow: 'hidden' }}>
                          <div style={{ width: `${Math.round((nachten / 30) * 100)}%`, height: '100%', background: '#FEA05E' }} />
                        </div>
                        {Math.round((nachten / 30) * 100)} %
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <div style={{ height: 40 }} />
        <Kop boven="alle kanalen" titel={voorbij ? 'de voorbije 90 dagen.' : 'de komende 90 dagen.'} tekst="Airbnb, Booking.com, direct en moroww, rechtstreeks uit Hostaway." />
        {!hostawayIngesteld() ? (
          <p className="hub-leeg">Hostaway is nog niet gekoppeld. Zet HOSTAWAY_ACCOUNT_ID en HOSTAWAY_API_KEY in Vercel.</p>
        ) : hostawayFout ? (
          <p className="hub-leeg">Hostaway antwoordt niet: {hostawayFout}</p>
        ) : alle.length ? (
          <div className="hub-tabel-wrap">
            <table className="hub-tabel">
              <thead>
                <tr><th>huis</th><th>kanaal</th><th>gast</th><th>verblijf</th><th>bedrag</th><th>status</th></tr>
              </thead>
              <tbody>
                {alle.map((r) => (
                  <tr key={r.id}>
                    <td><Link href={filterLink({ huis: idVoorListing.get(r.listingMapId) })}>{naamVoorListing.get(r.listingMapId)}</Link></td>
                    <td>{r.channelId === 2000 && viaMoroww.some((b) => b.hostaway_id === r.id) ? 'moroww' : r.channelName ?? r.channelId}</td>
                    <td>{r.guestName ?? '—'}{r.numberOfGuests ? <><br /><span className="hub-meta">{r.numberOfGuests} gasten</span></> : null}</td>
                    <td>{dag(r.arrivalDate)} – {dag(r.departureDate)}<br /><span className="hub-meta">{nachtenTussen(r.arrivalDate, r.departureDate)} nachten</span></td>
                    <td>{euro(r.totalPrice)}</td>
                    <td><span className={`hub-label ${statusKleur(r.status)}`}>{statusNaam[r.status] ?? r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="hub-leeg">Geen reservaties in deze periode.</p>
        )}
      </Sectie>
    </>
  )
}
