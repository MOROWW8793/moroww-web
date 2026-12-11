import { toegangSoorten } from '@/lib/hub/toegang-soorten';
import type { Huis } from '@/lib/hub/huizen';

// De velden van een huis, voor het lid zelf en voor het beheer.
export function HuisVelden({ h }: { h?: Huis }) {
  const k = h?.id ?? 'nieuw';
  return (
    <>
      <div className="rij-velden">
        <div className="veld"><label htmlFor={`naam-${k}`}>Naam van het huis</label><input id={`naam-${k}`} name="naam" required maxLength={120} defaultValue={h?.naam ?? ''} /></div>
        <div className="veld"><label htmlFor={`adres-${k}`}>Straat, nummer en bus</label><input id={`adres-${k}`} name="adres" required autoComplete="street-address" defaultValue={h?.adres ?? ''} /></div>
      </div>
      <div className="rij-velden">
        <div className="veld"><label htmlFor={`postcode-${k}`}>Postcode</label><input id={`postcode-${k}`} name="postcode" required autoComplete="postal-code" defaultValue={h?.postcode ?? ''} /></div>
        <div className="veld"><label htmlFor={`gemeente-${k}`}>Gemeente</label><input id={`gemeente-${k}`} name="gemeente" required autoComplete="address-level2" defaultValue={h?.gemeente ?? ''} /></div>
      </div>
      <div className="rij-velden">
        <div className="veld"><label htmlFor={`slk-${k}`}>Slaapkamers</label><input id={`slk-${k}`} name="slaapkamers" type="number" min={0} max={50} defaultValue={h?.slaapkamers ?? ''} /></div>
        <div className="veld"><label htmlFor={`bk-${k}`}>Badkamers</label><input id={`bk-${k}`} name="badkamers" type="number" min={0} max={50} defaultValue={h?.badkamers ?? ''} /></div>
        <div className="veld"><label htmlFor={`bedden-${k}`}>Bedden</label><input id={`bedden-${k}`} name="bedden" placeholder="2 tweepersoons, 1 stapelbed" defaultValue={h?.bedden ?? ''} /></div>
      </div>
      <div className="veld"><label htmlFor={`ts-${k}`}>Binnenkomen met</label><select id={`ts-${k}`} name="toegang_soort" defaultValue={h?.toegang_soort ?? ''}><option value="">Kies</option>{toegangSoorten.map((t) => <option key={t.sleutel} value={t.sleutel}>{t.label}</option>)}</select></div>
      <div className="veld"><label htmlFor={`toegang-${k}`}>Hoe komen we binnen</label><textarea id={`toegang-${k}`} name="toegang" placeholder="slot met code, sleutelkluis of iemand ter plaatse" defaultValue={h?.toegang ?? ''} /></div>
      <div className="rij-velden">
        <div className="veld"><label htmlFor={`park-${k}`}>Parkeren</label><input id={`park-${k}`} name="parkeren" placeholder="oprit, straat, betalend" defaultValue={h?.parkeren ?? ''} /></div>
        <div className="veld"><label htmlFor={`cn-${k}`}>Contact ter plaatse</label><input id={`cn-${k}`} name="contact_naam" defaultValue={h?.contact_naam ?? ''} /></div>
        <div className="veld"><label htmlFor={`ct-${k}`}>Telefoon van dat contact</label><input id={`ct-${k}`} name="contact_telefoon" type="tel" defaultValue={h?.contact_telefoon ?? ''} /></div>
      </div>
      <div className="veld"><label htmlFor={`opm-${k}`}>Wat we nog moeten weten</label><textarea id={`opm-${k}`} name="opmerkingen" placeholder="alarm, huisdieren, waar het poetsmateriaal staat" defaultValue={h?.opmerkingen ?? ''} /></div>
    </>
  );
}
