'use client'

import { useState } from 'react'
import { site } from '@/lib/merk/site'

// "Meld het ons": een korte melding naar moroww, via /api/aanvraag.
// De pagina, de foutcode en de browser gaan automatisch mee; de gast schrijft
// enkel wat er gebeurde. E-mail is vrij, voor wie een antwoord wil.
export function FoutMelden({
  fout,
  context,
  open: openBijStart = false,
  taal = 'nl',
  className = '',
}: {
  fout?: string
  context?: string
  open?: boolean
  taal?: string
  className?: string
}) {
  const nl = taal === 'nl'
  const fr = taal === 'fr'
  const [open, setOpen] = useState(openBijStart)
  const [status, setStatus] = useState<'idle' | 'bezig' | 'klaar' | 'fout'>('idle')

  if (status === 'klaar')
    return (
      <p className={`text-sm text-moroww-dark ${className}`} role="status">
        {nl ? 'Bedankt. We bekijken het en lossen het op.' : fr ? 'Merci. Nous regardons cela et nous le corrigeons.' : 'Thank you. We will look into it and fix it.'}
      </p>
    )

  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className={`text-sm text-moroww-dark underline underline-offset-4 decoration-moroww-label hover:decoration-moroww-dark ${className}`}>
        {nl ? 'meld dit aan ons' : fr ? 'signalez-le-nous' : 'report this to us'}
      </button>
    )

  async function verstuur(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const adres = String(f.get('email') ?? '').trim()
    setStatus('bezig')
    try {
      const r = await fetch('/api/aanvraag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          merk: 'moroww',
          soort: 'foutmelding',
          naam: adres || 'bezoeker',
          email: adres,
          bericht: String(f.get('bericht') ?? ''),
          website_url: String(f.get('website_url') ?? ''),
          extra: {
            pagina: window.location.href,
            fout: fout ?? '',
            waar: context ?? '',
            browser: navigator.userAgent,
            scherm: `${window.innerWidth}x${window.innerHeight}`,
          },
        }),
      })
      setStatus(r.ok ? 'klaar' : 'fout')
    } catch {
      setStatus('fout')
    }
  }

  return (
    <form onSubmit={verstuur} className={`space-y-2 text-left ${className}`}>
      <input type="text" name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <label className="block text-sm text-moroww-dark">
        {nl ? 'Wat deed je toen het misging?' : fr ? 'Que faisiez-vous quand le problème est survenu ?' : 'What were you doing when it went wrong?'}
        <textarea name="bericht" rows={3} className="mt-1 w-full rounded-xl border border-moroww-rule bg-white px-3 py-2 text-sm" />
      </label>
      <label className="block text-sm text-moroww-dark">
        {nl ? 'Je e-mail, als je een antwoord wil (mag leeg)' : fr ? 'Votre e-mail, si vous souhaitez une réponse (facultatif)' : 'Your email, if you want a reply (optional)'}
        <input type="email" name="email" className="mt-1 w-full rounded-xl border border-moroww-rule bg-white px-3 py-2 text-sm" />
      </label>
      <button type="submit" disabled={status === 'bezig'} className="rounded-full bg-moroww-dark px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
        {status === 'bezig' ? (nl ? 'versturen…' : fr ? 'envoi…' : 'sending…') : nl ? 'verstuur melding' : fr ? 'envoyer le signalement' : 'send report'}
      </button>
      {status === 'fout' && (
        <p className="text-sm text-moroww-dark" role="alert">
          {nl ? `Versturen lukte niet. Mail ons op ${site.contact.email}.` : fr ? `L'envoi a échoué. Écrivez-nous à ${site.contact.email}.` : `Sending failed. Email us at ${site.contact.email}.`}
        </p>
      )}
    </form>
  )
}
