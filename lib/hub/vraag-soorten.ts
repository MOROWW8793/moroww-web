// De keuzes bij een nieuwe vraag, met naar wie de vraag eerst gaat.
import { soorten } from '@/lib/hub/vragen';
import { partnerRijen, type EigenPartner } from '@/lib/hub/eigen-partners';
import type { VraagSoort } from '@/components/hub/VraagStellen';

export function vraagKeuzes(eigen: Map<string, EigenPartner>): VraagSoort[] {
  const praktisch = partnerRijen.map((s) => {
    const p = eigen.get(s.sleutel);
    return {
      sleutel: s.sleutel,
      label: s.label,
      voorbeeld: s.voorbeeld,
      eerst: p ? p.naam : 'Het netwerk',
      uitleg: p ? 'Je vaste partner. Kan die niet, dan zoekt de hub verder.' : 'De hub zoekt wie in de buurt het snelst kan.',
    };
  });
  return [
    ...praktisch,
    {
      sleutel: 'operationeel',
      label: 'Vraag voor advisory',
      voorbeeld: 'Ik heb een vraag over ',
      eerst: 'moroww advisory',
      uitleg: 'Verkoop, btw of hoe je je verhuur organiseert: een adviseur van moroww neemt je vraag op.',
      advisory: true,
    },
    {
      sleutel: 'andere',
      label: soorten.find((s) => s.sleutel === 'andere')?.label ?? 'Iets anders',
      voorbeeld: '',
      eerst: 'moroww',
      uitleg: 'We bekijken je vraag en zoeken wie het kan.',
    },
  ];
}
