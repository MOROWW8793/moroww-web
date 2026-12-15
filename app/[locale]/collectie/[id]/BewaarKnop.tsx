'use client'

import { useEffect, useState } from 'react'
import { useLocale } from 'next-intl'
import { Heart } from 'lucide-react'
import { useRouter } from '@/i18n/navigation'

// Bewaar een huis in je account. Niet aangemeld: naar de aanmeldpagina en
// daarna terug naar dit huis. De status komt in de browser op, zodat de
// pandpagina statisch kan blijven.
export function BewaarKnop({ woningId, className = '' }: { woningId: string; className?: string }) {
  const locale = useLocale()
  const nl = locale === 'nl'
  const fr = locale === 'fr'
  const router = useRouter()
  const [staat, setStaat] = useState<{ ingelogd: boolean; bewaard: boolean } | null>(null)
  const [bezig, setBezig] = useState(false)

  useEffect(() => {
    fetch(`/api/account/favoriet?woning=${encodeURIComponent(woningId)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setStaat(d))
      .catch(() => {})
  }, [woningId])

  async function klik() {
    if (!staat?.ingelogd) {
      const terug = nl ? `/collectie/${woningId}` : fr ? `/fr/collection/${woningId}` : `/en/collection/${woningId}`
      router.push({ pathname: '/account', query: { naar: terug } })
      return
    }
    setBezig(true)
    const nieuw = !staat.bewaard
    setStaat({ ...staat, bewaard: nieuw })
    const r = await fetch('/api/account/favoriet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ woningId, bewaar: nieuw }),
    }).catch(() => null)
    if (!r?.ok) setStaat({ ...staat, bewaard: !nieuw })
    setBezig(false)
  }

  const bewaard = !!staat?.bewaard
  return (
    <button
      type="button"
      onClick={klik}
      disabled={bezig}
      aria-pressed={bewaard}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${className}`}
    >
      <Heart className={`h-4 w-4 ${bewaard ? 'fill-current' : ''}`} strokeWidth={1.8} aria-hidden />
      {bewaard ? (nl ? 'bewaard' : fr ? 'enregistrée' : 'saved') : nl ? 'bewaar' : fr ? 'enregistrer' : 'save'}
    </button>
  )
}
