import type { Metadata } from 'next'

// Oude gastenlinks (moroww.com/welkom/<token>) liepen tot dec 2026 via
// moroww-os op host.moroww.com. Die app bestaat niet meer. Een gast die nog
// zo'n link opent, krijgt hier uitleg in plaats van een foutpagina.

export const metadata: Metadata = { title: 'moroww', robots: { index: false } }

export default function OudeWelkomLink() {
  return (
    <html lang="nl">
      <body style={{ margin: 0, minHeight: '100vh', background: '#FAE4D6', color: '#1A1A1A', fontFamily: 'system-ui, sans-serif' }}>
        <main style={{ maxWidth: 560, margin: '0 auto', padding: '96px 24px' }}>
          <p style={{ fontSize: 14, color: '#6B6863' }}>moroww</p>
          <h1 style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.02em', margin: '8px 0 16px' }}>
            Deze welkomstpagina bestaat niet meer.
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.6 }}>
            Alles voor je verblijf staat in de berichten van je host. Vind je iets niet terug, mail dan naar{' '}
            <a href="mailto:info@moroww.com" style={{ color: 'inherit' }}>info@moroww.com</a> of bel +32 456 91 20 24.
          </p>
          <p style={{ fontSize: 17, lineHeight: 1.6, marginTop: 24, color: '#6B6863' }}>
            This welcome page no longer exists. Everything for your stay is in your host&apos;s messages. Questions: info@moroww.com.
          </p>
        </main>
      </body>
    </html>
  )
}
