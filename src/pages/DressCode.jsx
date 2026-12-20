import { Link } from 'react-router-dom'
import woman01 from '../assets/dress-code/woman-01-blue-halter-gown.webp'
import woman02 from '../assets/dress-code/woman-02-sage-wrap-dress.webp'
import woman03 from '../assets/dress-code/woman-03-blush-slip-dress.webp'
import woman04 from '../assets/dress-code/woman-04-yellow-pleated-dress.webp'
import woman05 from '../assets/dress-code/woman-05-ivory-jumpsuit.webp'
import man01 from '../assets/dress-code/man-01-navy-suit.webp'
import man02 from '../assets/dress-code/man-02-charcoal-suit.webp'
import man03 from '../assets/dress-code/man-03-black-suit.webp'
import shoe from '../assets/dress-code/accessory-01-black-lace-up-shoe.webp'
import sandal from '../assets/dress-code/accessory-02-blush-heeled-sandal.webp'
import clutch from '../assets/dress-code/accessory-03-black-envelope-clutch.webp'

// Bilderna har samma mått inom varje grupp, så bildtexterna linjerar.
const WOMEN = [
  { src: woman01, title: 'Långklänning', note: 'valfritt', alt: 'Ljusblå långklänning med halterneck' },
  { src: woman02, title: 'Midiklänning', note: 'knälång–vaden', alt: 'Salviagrön omlottklänning i midilängd' },
  { src: woman03, title: 'Ljusare färger', note: 'går bra', alt: 'Rosa slipklänning i satin' },
  { src: woman04, title: 'Klänning', note: 'elegant', alt: 'Gul klänning med plisserad kjol' },
  { src: woman05, title: 'Byxdress', note: 'festlig', alt: 'Benvit byxdress med kavajkrage' },
]
const MEN = [
  { src: man01, title: 'Mörkblå kostym', note: 'skjorta + slips', alt: 'Mörkblå kostym med vit skjorta och slips' },
  { src: man02, title: 'Mörkgrå kostym', note: 'skjorta + slips', alt: 'Mörkgrå kostym med vit skjorta och slips' },
  { src: man03, title: 'Svart kostym', note: 'skjorta + slips', alt: 'Svart kostym med vit skjorta och slips' },
]
const ACCESSORIES = [
  { src: shoe, title: 'Finskor', note: 'svarta, gärna läder', alt: 'Svarta snörskor i läder' },
  { src: sandal, title: 'Festliga skor', note: 'klackar eller eleganta sandaler', alt: 'Ljusrosa sandal med klack' },
  { src: clutch, title: 'Väska & detaljer', note: 't.ex. slips, näsduk, smycken', alt: 'Svart kuvertväska' },
]
const COLOURS = [
  { name: 'Mörkblå', hex: '#2E4265' },
  { name: 'Mörkgrå', hex: '#5B5B5B' },
  { name: 'Svart', hex: '#262626' },
  { name: 'Salviagrön', hex: '#8FA68A' },
  { name: 'Vinröd', hex: '#8E4A55' },
  { name: 'Rosa', hex: '#E6B1AE' },
  { name: 'Ljusblå', hex: '#A9BCD8' },
  { name: 'Ljusgul', hex: '#F5D98C' },
  { name: 'Beige', hex: '#D8C9B3' },
]

function Looks({ items, variant, width, height }) {
  return (
    <ul className={`dress-looks dress-looks--${variant}`}>
      {items.map(item => (
        <li key={item.title} className="dress-look">
          <img src={item.src} alt={item.alt} width={width} height={height} loading="lazy" decoding="async" />
          <p className="dress-look-title">{item.title}</p>
          <p className="dress-look-note">({item.note})</p>
        </li>
      ))}
    </ul>
  )
}

const StopIcon = () => (
  <svg className="dress-stop-icon" viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeWidth="4" />
    <path d="M10.6 10.6l26.8 26.8" stroke="currentColor" strokeWidth="4" />
  </svg>
)

export default function DressCode() {
  return (
    <div className="page dress-code">
      <div className="page-header">
        <p className="dress-eyebrow">Klädkod</p>
        <h1 className="page-title">Mörk kostym</h1>
        <p className="dress-intro">
          Vi ser fram emot att fira vår stora dag tillsammans med er! Klädseln för kvällen är mörk kostym.
        </p>
      </div>

      <div className="dress-code-wide">
        <section className="dress-section" aria-labelledby="dress-women">
          <h2 id="dress-women" className="dress-heading">För kvinnor</h2>
          <p className="dress-lead">En elegant klänning, kjol med fin överdel eller en festlig byxdress passar utmärkt.</p>
          <Looks items={WOMEN} variant="women" width={368} height={880} />
        </section>

        <section className="dress-section" aria-labelledby="dress-men">
          <h2 id="dress-men" className="dress-heading">För män</h2>
          <p className="dress-lead">Mörk kostym innebär en kostym i mörkblått, mörkgrått eller svart, med skjorta och slips.</p>
          <Looks items={MEN} variant="men" width={400} height={1024} />
        </section>

        <section className="dress-section" aria-labelledby="dress-colours">
          <h2 id="dress-colours" className="dress-heading">Färger som passar</h2>
          <ul className="dress-swatches">
            {COLOURS.map(colour => (
              <li key={colour.name} className="dress-swatch" style={{ background: colour.hex }} title={colour.name}>
                <span className="visually-hidden">{colour.name}</span>
              </li>
            ))}
          </ul>
          <p className="dress-lead">
            Välj gärna färger som känns festliga och personliga. Det finns inga krav på att klädkoden ska vara mörk för kvinnor.
          </p>
        </section>

        <section className="dress-section" aria-labelledby="dress-accessories">
          <h2 id="dress-accessories" className="dress-heading">Skor &amp; accessoarer</h2>
          <Looks items={ACCESSORIES} variant="accessories" width={432} height={304} />
        </section>

        <section className="dress-section dress-avoid" aria-labelledby="dress-avoid">
          <h2 id="dress-avoid" className="dress-heading">Tänk på</h2>
          <div className="dress-avoid-body">
            <StopIcon />
            <ul>
              <li>Undvik helvitt eller kläder som kan konkurrera med brudarna.</li>
              <li>Jeans, sneakers och alltför avslappnade plagg passar inte vid denna tillställning.</li>
            </ul>
          </div>
        </section>
      </div>

      <p className="dress-back"><Link to="/faq">Tillbaka till vanliga frågor</Link></p>
    </div>
  )
}
