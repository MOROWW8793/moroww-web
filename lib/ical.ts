// Leest een iCal-feed (.ics) en geeft de bezette nachten terug.
// Een afspraak van DTSTART tot DTEND bezet elke nacht van de startdag tot en
// met de dag voor DTEND: de vertrekdag zelf blijft vrij voor een nieuwe aankomst.

function dag(waarde: string): string | null {
  const m = waarde.trim().match(/^(\d{4})(\d{2})(\d{2})/)
  return m ? `${m[1]}-${m[2]}-${m[3]}` : null
}

function plusDag(iso: string, n = 1): string {
  const d = new Date(iso + 'T00:00:00Z')
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export function bezetteNachten(ics: string): Set<string> {
  // Lange regels zijn in iCal gevouwen: een vervolgregel begint met spatie of tab.
  const regels = ics.replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n')
  const bezet = new Set<string>()
  let inAfspraak = false
  let start: string | null = null
  let einde: string | null = null
  let geannuleerd = false

  for (const regel of regels) {
    if (regel === 'BEGIN:VEVENT') {
      inAfspraak = true
      start = einde = null
      geannuleerd = false
      continue
    }
    if (!inAfspraak) continue
    if (regel === 'END:VEVENT') {
      inAfspraak = false
      if (start && !geannuleerd) {
        // Zonder DTEND (of met een DTEND die niet na de start ligt) telt één nacht.
        const tot = einde && einde > start ? einde : plusDag(start)
        // Rem op kapotte feeds: nooit meer dan twee jaar per afspraak.
        for (let d = start, i = 0; d < tot && i < 730; d = plusDag(d), i++) bezet.add(d)
      }
      continue
    }
    const split = regel.indexOf(':')
    if (split < 0) continue
    const naam = regel.slice(0, split).split(';')[0].toUpperCase()
    const waarde = regel.slice(split + 1)
    if (naam === 'DTSTART') start = dag(waarde)
    else if (naam === 'DTEND') einde = dag(waarde)
    else if (naam === 'STATUS' && waarde.trim().toUpperCase() === 'CANCELLED') geannuleerd = true
  }
  return bezet
}
