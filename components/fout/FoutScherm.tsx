'use client'

import { useEffect } from 'react'
import { FoutMelden } from './FoutMelden'

// Wat een bezoeker ziet als een pagina breekt: opnieuw proberen, of melden.
export function FoutScherm({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])
  const taal = typeof window !== 'undefined' && window.location.pathname.startsWith('/en') ? 'en' : 'nl'
  const nl = taal === 'nl'
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-32">
      <div className="w-full max-w-md">
        <p className="text-audit text-moroww-label-tekst">{nl ? 'er ging iets mis' : 'something went wrong'}</p>
        <h1 className="mt-3 text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-moroww-dark">
          {nl ? 'deze pagina laadt niet.' : 'this page did not load.'}
        </h1>
        <p className="mt-4 text-body text-moroww-ink-2">
          {nl ? 'Probeer het opnieuw. Lukt het nog altijd niet, laat het ons weten: dan lossen we het op.' : 'Try again. If it still fails, let us know and we will fix it.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" onClick={reset} className="rounded-full bg-moroww-orange px-6 py-3 text-sm font-semibold text-moroww-dark">
            {nl ? 'probeer opnieuw' : 'try again'}
          </button>
          <a href={nl ? '/' : '/en'} className="text-sm text-moroww-dark underline underline-offset-4">
            {nl ? 'naar de homepage' : 'to the homepage'}
          </a>
        </div>
        <div className="mt-8 rounded-2xl border border-moroww-rule bg-white/60 p-5">
          <FoutMelden fout={error.digest ?? error.message} context="paginafout" taal={taal} open />
        </div>
      </div>
    </main>
  )
}
