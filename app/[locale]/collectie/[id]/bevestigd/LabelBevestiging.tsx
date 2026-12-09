import Image from 'next/image'
import { Register } from '@/components/Register'
import { Link } from '@/i18n/navigation'
import { db, type LabelBoeking, type LabelWoningBoekbaar } from '@/lib/labelBoeken'
import { demoAan } from '@/lib/demo'

// Bevestiging na betaling van een labelhuis via moroww. De Stripe-webhook zet
// de reservatie in Hostaway; dat duurt meestal enkele seconden. Zolang de
// status nog niet vaststaat, ververst de pagina zichzelf.

export async function LabelBevestiging({
  woning,
  sessie,
  locale,
  demo,
}: {
  woning: LabelWoningBoekbaar
  sessie: string
  locale: string
  /** Demomodus: de boeking komt uit de link, niet uit de database. */
  demo?: Record<string, string | undefined>
}) {
  const nl = locale === 'nl'
  let b: LabelBoeking | null
  if (demoAan() && sessie.startsWith('cs_demo_') && demo?.aankomst && demo.vertrek) {
    b = {
      id: 'demo', aangemaakt_op: new Date().toISOString(), woning_id: woning.id, listing_id: woning.listingId,
      aankomst: demo.aankomst, vertrek: demo.vertrek, gasten: Number(demo.gasten) || 2,
      voornaam: demo.voornaam ?? '', achternaam: '', email: '', telefoon: '', bedrag: Number(demo.bedrag) || 0,
      taal: nl ? 'nl' : 'en', status: 'bevestigd', stripe_sessie: sessie, stripe_betaling: null,
      hostaway_id: null, fout: null, geannuleerd_op: null,
    }
  } else {
    const { data } = await db()
      .from('label_boekingen')
      .select('*')
      .eq('stripe_sessie', sessie)
      .eq('woning_id', woning.id)
      .maybeSingle()
    b = data as LabelBoeking | null
  }

  const datum = (d: string) =>
    new Intl.DateTimeFormat(nl ? 'nl-BE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
      new Date(`${d}T00:00:00Z`),
    )

  const bezig = !b || b.status === 'open' || b.status === 'betaald'
  const kop = !b
    ? nl ? 'We vinden deze boeking niet.' : 'We cannot find this booking.'
    : b.status === 'bevestigd'
      ? nl ? `Tot in ${woning.naam}.` : `See you at ${woning.naam}.`
      : bezig
        ? nl ? 'We zetten je verblijf vast.' : 'We are confirming your stay.'
        : nl ? 'Je boeking is niet gelukt.' : 'Your booking did not go through.'

  const tekst = !b
    ? nl ? 'Mail naar info@moroww.com, dan zoeken we het voor je uit.' : 'Email info@moroww.com and we will look into it.'
    : b.status === 'bevestigd'
      ? nl
        ? `Je verblijf van ${datum(b.aankomst)} tot ${datum(b.vertrek)} staat vast. De bevestiging staat in je mailbox. Enkele dagen voor aankomst krijg je alles om binnen te komen.`
        : `Your stay from ${datum(b.aankomst)} to ${datum(b.vertrek)} is confirmed. The confirmation is in your inbox. A few days before arrival you receive everything you need to get in.`
      : bezig
        ? nl ? 'Je betaling is binnen. Dit duurt enkele seconden.' : 'Your payment is in. This takes a few seconds.'
        : b.status === 'terugbetaald'
          ? nl
            ? 'Je data werden net door iemand anders geboekt. Je betaling is teruggestort. We helpen je graag aan andere data: mail naar info@moroww.com.'
            : 'Your dates were just booked by someone else. Your payment has been refunded. We are happy to help with other dates: email info@moroww.com.'
          : nl
            ? 'Er liep iets mis bij het vastzetten. We nemen vandaag nog contact met je op.'
            : 'Something went wrong while confirming. We will contact you today.'

  return (
    <Register kant="gast">
      {bezig && b && (
        <script dangerouslySetInnerHTML={{ __html: 'setTimeout(function(){location.reload()},4000)' }} />
      )}
      <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
        <Image src={woning.heroFoto} alt={woning.naam} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/30" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-mw-4 pb-mw-6">
          <h1 className="text-display text-white" style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}>
            {kop}
          </h1>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-mw-4 py-mw-8">
        <p className="max-w-mw-gast text-body-lg text-moroww-dark" role="status">
          {tekst}
        </p>
        <Link
          href={{ pathname: '/collectie/[id]', params: { id: woning.id } }}
          className="mt-mw-6 inline-block text-body text-moroww-dark underline underline-offset-4"
        >
          {nl ? `terug naar ${woning.naam}` : `back to ${woning.naam}`}
        </Link>
      </div>
    </Register>
  )
}
