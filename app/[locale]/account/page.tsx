import type { Metadata } from 'next'
import Image from 'next/image'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { Register } from '@/components/Register'
import { PandKaart } from '@/components/PandKaart'
import { Link } from '@/i18n/navigation'
import { basisUrl, geldigEmail } from '@/lib/hub/toegang'
import { gastClient, gastSessie, mijnFavorieten, mijnVerblijven, veiligeTerug } from '@/lib/gast'
import { liveLabelWoningen, labelPlaats } from '@/lib/labelWoningen'
import { liveWoningen } from '@/lib/woningen'
import { nachtenTussen } from '@/lib/labelBoeken'

// Gastenaccount. Aanmelden en inloggen zijn één stap: e-mail invullen, link
// in je mailbox. Daarna: je verblijven en de huizen die je bewaarde.

export const metadata: Metadata = { title: 'je account', robots: { index: false } }
export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ verstuurd?: string; fout?: string; naar?: string }>
}

async function stuurLink(formData: FormData) {
  'use server'
  const email = String(formData.get('email') ?? '').trim().toLowerCase().slice(0, 200)
  const taal = formData.get('taal')
  const account = taal === 'en' ? '/en/account' : taal === 'fr' ? '/fr/account' : '/account'
  if (!geldigEmail(email)) redirect(`${account}?fout=email`)
  const naar = veiligeTerug(String(formData.get('naar') ?? '') || account)
  const sb = await gastClient()
  const { error } = await sb.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, emailRedirectTo: `${await basisUrl()}/api/account/terug?naar=${encodeURIComponent(naar)}` },
  })
  if (error) {
    console.error('[account] link', error.message)
    redirect(`${account}?fout=versturen`)
  }
  redirect(`${account}?verstuurd=${encodeURIComponent(email)}`)
}

async function logUit(formData: FormData) {
  'use server'
  const sb = await gastClient()
  await sb.auth.signOut()
  revalidatePath('/account')
  const taal = formData.get('taal')
  redirect(taal === 'en' ? '/en/account' : taal === 'fr' ? '/fr/account' : '/account')
}

export default async function AccountPage({ params, searchParams }: Props) {
  const { locale } = await params
  const q = await searchParams
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const gast = await gastSessie().catch(() => null)

  if (!gast) {
    return (
      <Register kant="gast">
        <div className="mx-auto max-w-6xl px-mw-4 pb-mw-10 pt-32 lg:grid lg:grid-cols-12 lg:gap-mw-8">
          <div className="lg:col-span-6">
            <p className="text-audit text-moroww-label-tekst">{nl ? 'je account' : fr ? 'votre compte' : 'your account'}</p>
            <h1 className="mt-mw-2 text-h2 text-moroww-dark">
              {nl ? 'Al je verblijven op één plek.' : fr ? 'Tous vos séjours au même endroit.' : 'All your stays in one place.'}
            </h1>
            <p className="mt-mw-3 max-w-mw-gast text-body-lg text-moroww-ink-2">
              {nl
                ? 'Vul je e-mail in. Je krijgt een link om aan te melden. Geen wachtwoord nodig.'
                : fr ? 'Saisissez votre e-mail. Vous recevez un lien pour vous connecter. Pas de mot de passe.' : 'Enter your email. You receive a link to sign in. No password needed.'}
            </p>

            {q.verstuurd ? (
              <div className="mt-mw-6 rounded-3xl border border-moroww-rule bg-white p-mw-5" role="status">
                <p className="text-h3 text-moroww-dark">{nl ? 'Kijk in je mailbox.' : fr ? 'Consultez votre boîte mail.' : 'Check your inbox.'}</p>
                <p className="mt-mw-2 text-body text-moroww-ink-2">
                  {nl ? `We stuurden een link naar ${q.verstuurd}. Klik erop en je bent aangemeld.` : fr ? `Nous avons envoyé un lien à ${q.verstuurd}. Cliquez dessus et vous êtes connecté.` : `We sent a link to ${q.verstuurd}. Click it and you are signed in.`}
                </p>
                <Link href={{ pathname: '/account' }} className="mt-mw-3 inline-block text-sm text-moroww-ink-2 underline underline-offset-2">
                  {nl ? 'ander e-mailadres' : fr ? 'autre e-mail' : 'different email'}
                </Link>
              </div>
            ) : (
              <form action={stuurLink} className="mt-mw-6 max-w-md space-y-mw-3">
                <input type="hidden" name="taal" value={locale} />
                <input type="hidden" name="naar" value={q.naar ?? ''} />
                <label className="block text-sm text-moroww-ink-2">
                  E-mail
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-1 block w-full rounded-xl border border-moroww-rule bg-white px-4 py-3 text-body text-moroww-dark focus:border-moroww-dark focus:outline-none"
                  />
                </label>
                {q.fout && (
                  <p className="text-body text-moroww-dark" role="alert">
                    {q.fout === 'link'
                      ? nl ? 'Die link werkt niet meer. Vraag een nieuwe aan.' : fr ? 'Ce lien ne fonctionne plus. Demandez-en un nouveau.' : 'That link no longer works. Request a new one.'
                      : nl ? 'Dat lukte niet. Kijk je e-mailadres na en probeer opnieuw.' : fr ? 'Cela n\'a pas fonctionné. Vérifiez votre e-mail et réessayez.' : 'That did not work. Check your email and try again.'}
                  </p>
                )}
                <button
                  type="submit"
                  className="flex min-h-[52px] w-full items-center justify-center rounded-full bg-moroww-orange px-mw-5 font-semibold text-moroww-dark transition-colors hover:bg-moroww-orange/85"
                >
                  {nl ? 'stuur me een link' : fr ? 'envoyez-moi un lien' : 'send me a link'}
                </button>
              </form>
            )}
          </div>

          <ul className="mt-mw-8 space-y-mw-4 lg:col-span-5 lg:col-start-8 lg:mt-mw-6">
            {(nl
              ? [
                  ['Je verblijven', 'Al je boekingen via moroww, met data en wat je betaalde.'],
                  ['Huizen bewaren', 'Bewaar een huis dat je bevalt en vind het later terug.'],
                  ['Sneller boeken', 'Je gegevens staan de volgende keer al ingevuld.'],
                ]
              : fr
                ? [
                    ['Vos séjours', 'Toutes vos réservations via moroww, avec les dates et ce que vous avez payé.'],
                    ['Enregistrer des maisons', 'Enregistrez une maison qui vous plaît et retrouvez-la plus tard.'],
                    ['Réserver plus vite', 'Vos coordonnées sont déjà remplies la prochaine fois.'],
                  ]
                : [
                  ['Your stays', 'All your bookings through moroww, with dates and what you paid.'],
                  ['Save homes', 'Save a home you like and find it again later.'],
                  ['Book faster', 'Your details are filled in next time.'],
                ]
            ).map(([kop, tekst]) => (
              <li key={kop} className="rounded-3xl border border-moroww-rule bg-white/70 p-mw-4">
                <p className="text-body font-semibold text-moroww-dark">{kop}</p>
                <p className="mt-1 text-body text-moroww-ink-2">{tekst}</p>
              </li>
            ))}
          </ul>
        </div>
      </Register>
    )
  }

  const [verblijven, favorieten] = await Promise.all([mijnVerblijven(gast), mijnFavorieten()])
  const vandaag = new Date().toISOString().slice(0, 10)
  const komend = verblijven.filter((b) => b.vertrek >= vandaag && b.status === 'bevestigd').sort((a, b) => a.aankomst.localeCompare(b.aankomst))
  const voorbij = verblijven.filter((b) => !komend.includes(b))

  const label = liveLabelWoningen()
  const huis = (id: string) => {
    const l = label.find((w) => w.id === id)
    if (l) return { id, naam: l.naam, plaats: labelPlaats(l, locale), foto: l.heroFoto, prijs: l.prijs }
    const w = liveWoningen().find((x) => x.id === id)
    return w ? { id, naam: w.naam, plaats: w.locatie, foto: w.heroFoto, prijs: w.prijs } : null
  }
  const datum = (d: string) =>
    new Intl.DateTimeFormat(nl ? 'nl-BE' : fr ? 'fr-BE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`))
  const euro = (n: number) => new Intl.NumberFormat(nl ? 'nl-BE' : fr ? 'fr-BE' : 'en-GB', { style: 'currency', currency: 'EUR' }).format(n)
  const statusTekst: Record<string, string> = nl
    ? { bevestigd: 'bevestigd', geannuleerd: 'geannuleerd', terugbetaald: 'terugbetaald' }
    : fr
      ? { bevestigd: 'confirmé', geannuleerd: 'annulé', terugbetaald: 'remboursé' }
      : { bevestigd: 'confirmed', geannuleerd: 'cancelled', terugbetaald: 'refunded' }

  const VerblijfKaart = ({ b }: { b: (typeof verblijven)[number] }) => {
    const h = huis(b.woning_id)
    return (
      <Link
        href={{ pathname: '/collectie/[id]', params: { id: b.woning_id } }}
        className="group flex gap-mw-4 overflow-hidden rounded-3xl border border-moroww-rule bg-white p-mw-3"
      >
        {h && (
          <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl">
            <Image src={h.foto} alt={h.naam} fill sizes="112px" className="object-cover" />
          </div>
        )}
        <div className="min-w-0 py-1">
          <p className="text-body font-semibold text-moroww-dark group-hover:underline">{h?.naam ?? b.woning_id}</p>
          <p className="text-sm text-moroww-ink-2">{h?.plaats}</p>
          <p className="mt-1 text-sm text-moroww-dark">
            {datum(b.aankomst)} – {datum(b.vertrek)} · {nachtenTussen(b.aankomst, b.vertrek)} {nl ? 'nachten' : fr ? 'nuits' : 'nights'}
          </p>
          <p className="text-sm text-moroww-ink-2">
            {euro(Number(b.bedrag))} · {statusTekst[b.status] ?? b.status}
          </p>
        </div>
      </Link>
    )
  }

  return (
    <Register kant="gast">
      <div className="mx-auto max-w-6xl px-mw-4 pb-mw-10 pt-32">
        <div className="flex flex-wrap items-end justify-between gap-mw-4">
          <div>
            <p className="text-audit text-moroww-label-tekst">{gast.email}</p>
            <h1 className="mt-mw-2 text-h2 text-moroww-dark">
              {gast.voornaam ? (nl ? `Dag ${gast.voornaam}.` : fr ? `Bonjour ${gast.voornaam}.` : `Hi ${gast.voornaam}.`) : nl ? 'Je account.' : fr ? 'Votre compte.' : 'Your account.'}
            </h1>
          </div>
          <form action={logUit}>
            <input type="hidden" name="taal" value={locale} />
            <button type="submit" className="text-sm text-moroww-ink-2 underline underline-offset-2 hover:text-moroww-dark">
              {nl ? 'afmelden' : fr ? 'se déconnecter' : 'sign out'}
            </button>
          </form>
        </div>

        <section className="mt-mw-8">
          <h2 className="text-h3 text-moroww-dark">{nl ? 'Komende verblijven' : fr ? 'Séjours à venir' : 'Upcoming stays'}</h2>
          {komend.length ? (
            <div className="mt-mw-4 grid gap-mw-4 md:grid-cols-2">{komend.map((b) => <VerblijfKaart key={b.id} b={b} />)}</div>
          ) : (
            <p className="mt-mw-3 text-body text-moroww-ink-2">
              {nl ? 'Nog niets gepland. ' : fr ? 'Rien de prévu pour l\'instant. ' : 'Nothing planned yet. '}
              <Link href={{ pathname: '/collectie' }} className="underline underline-offset-2 hover:text-moroww-dark">
                {nl ? 'Bekijk de collectie' : fr ? 'Voir la collection' : 'See the collection'}
              </Link>
            </p>
          )}
        </section>

        <section className="mt-mw-8">
          <h2 className="text-h3 text-moroww-dark">{nl ? 'Bewaarde huizen' : fr ? 'Maisons enregistrées' : 'Saved homes'}</h2>
          {favorieten.length ? (
            <div className="mt-mw-4 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {favorieten.map((id) => {
                const h = huis(id)
                return h ? (
                  <PandKaart
                    key={id}
                    href={{ pathname: '/collectie/[id]', params: { id } }}
                    beeld={h.foto}
                    beeldAlt={h.naam}
                    titel={h.naam}
                    plaats={h.plaats}
                    auditItems={[h.prijs ? `${nl ? 'vanaf' : fr ? 'à partir de' : 'from'} €${h.prijs} ${nl ? 'per nacht' : fr ? 'par nuit' : 'per night'}` : '']}
                  />
                ) : null
              })}
            </div>
          ) : (
            <p className="mt-mw-3 text-body text-moroww-ink-2">
              {nl ? 'Tik op "bewaar" bij een huis om het hier terug te vinden.' : fr ? 'Touchez « enregistrer » sur une maison pour la retrouver ici.' : 'Tap "save" on a home to find it here.'}
            </p>
          )}
        </section>

        {voorbij.length > 0 && (
          <section className="mt-mw-8">
            <h2 className="text-h3 text-moroww-dark">{nl ? 'Eerdere verblijven' : fr ? 'Séjours passés' : 'Past stays'}</h2>
            <div className="mt-mw-4 grid gap-mw-4 md:grid-cols-2">{voorbij.map((b) => <VerblijfKaart key={b.id} b={b} />)}</div>
          </section>
        )}
      </div>
    </Register>
  )
}
