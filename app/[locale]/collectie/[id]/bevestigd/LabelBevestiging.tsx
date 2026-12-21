import Image from 'next/image'
import { Register } from '@/components/Register'
import { Link } from '@/i18n/navigation'
import { db, type HostawayHuis, type LabelBoeking } from '@/lib/labelBoeken'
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
  woning: Pick<HostawayHuis, 'id' | 'naam' | 'listingId' | 'heroFoto'>
  sessie: string
  locale: string
  /** Demomodus: de boeking komt uit de link, niet uit de database. */
  demo?: Record<string, string | undefined>
}) {
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  let b: LabelBoeking | null
  if (demoAan() && sessie.startsWith('cs_demo_') && demo?.aankomst && demo.vertrek) {
    b = {
      id: 'demo', aangemaakt_op: new Date().toISOString(), woning_id: woning.id, listing_id: woning.listingId,
      aankomst: demo.aankomst, vertrek: demo.vertrek, gasten: Number(demo.gasten) || 2,
      voornaam: demo.voornaam ?? '', achternaam: '', email: '', telefoon: '', bedrag: Number(demo.bedrag) || 0,
      taal: nl ? 'nl' : fr ? 'fr' : 'en', status: 'bevestigd', stripe_sessie: sessie, stripe_betaling: null,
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
    new Intl.DateTimeFormat(nl ? 'nl-BE' : fr ? 'fr-BE' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
      new Date(`${d}T00:00:00Z`),
    )

  const bezig = !b || b.status === 'open' || b.status === 'betaald'
  const kop = !b
    ? nl ? 'We vinden deze boeking niet.' : fr ? 'Nous ne trouvons pas cette réservation.' : 'We cannot find this booking.'
    : b.status === 'bevestigd'
      ? nl ? `Tot in ${woning.naam}.` : fr ? `À bientôt à ${woning.naam}.` : `See you at ${woning.naam}.`
      : bezig
        ? nl ? 'We zetten je verblijf vast.' : fr ? 'Nous confirmons votre séjour.' : 'We are confirming your stay.'
        : nl ? 'Je boeking is niet gelukt.' : fr ? 'Votre réservation n\'a pas abouti.' : 'Your booking did not go through.'

  const tekst = !b
    ? nl ? 'Mail naar info@moroww.com, dan zoeken we het voor je uit.' : fr ? 'Écrivez à info@moroww.com et nous regardons cela.' : 'Email info@moroww.com and we will look into it.'
    : b.status === 'bevestigd'
      ? nl
        ? `Je verblijf van ${datum(b.aankomst)} tot ${datum(b.vertrek)} staat vast. De bevestiging staat in je mailbox. Enkele dagen voor aankomst krijg je alles om binnen te komen.`
        : fr ? `Votre séjour du ${datum(b.aankomst)} au ${datum(b.vertrek)} est confirmé. La confirmation se trouve dans votre boîte mail. Quelques jours avant l'arrivée, vous recevez tout ce qu'il faut pour entrer.` : `Your stay from ${datum(b.aankomst)} to ${datum(b.vertrek)} is confirmed. The confirmation is in your inbox. A few days before arrival you receive everything you need to get in.`
      : bezig
        ? nl ? 'Je betaling is binnen. Dit duurt enkele seconden.' : fr ? 'Votre paiement est arrivé. Cela prend quelques secondes.' : 'Your payment is in. This takes a few seconds.'
        : b.status === 'terugbetaald'
          ? nl
            ? 'Je data werden net door iemand anders geboekt. Je betaling is teruggestort. We helpen je graag aan andere data: mail naar info@moroww.com.'
            : fr ? 'Vos dates viennent d\'être réservées par quelqu\'un d\'autre. Votre paiement a été remboursé. Nous vous aidons volontiers pour d\'autres dates : écrivez à info@moroww.com.' : 'Your dates were just booked by someone else. Your payment has been refunded. We are happy to help with other dates: email info@moroww.com.'
          : nl
            ? 'Er liep iets mis bij het vastzetten. We nemen vandaag nog contact met je op.'
            : fr ? 'Un problème est survenu lors de la confirmation. Nous vous contactons aujourd\'hui.' : 'Something went wrong while confirming. We will contact you today.'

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
          {nl ? `terug naar ${woning.naam}` : fr ? `retour à ${woning.naam}` : `back to ${woning.naam}`}
        </Link>
      </div>
    </Register>
  )
}
