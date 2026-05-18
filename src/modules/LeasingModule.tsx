import { CONTACT } from '../data/content'
import { CTAButton } from '../components/CTAButton'
import styles from './Module.module.css'

const PATHS = [
  {
    id: 'luxury',
    title: 'Luxury',
    pitch:
      'Capture affluent tourists and locals who already choose MOA® for high-end purchases. Premium adjacencies, concierge traffic, VIP packages.',
    specs: ['Street-front visibility', 'VIP tourism integration', 'Co-marketing with hotels'],
  },
  {
    id: 'retail',
    title: 'Flagship Retail',
    pitch:
      'From global flagships to high-growth specialty — leverage 40M+ annual visits and top-quartile sales productivity.',
    specs: ['520+ store ecosystem', '$718+ sales / sq. ft.', 'Pop-up to permanent pathway'],
  },
  {
    id: 'fnb',
    title: 'Food & Beverage',
    pitch:
      'Dining as destination. All-day dayparts, tourism-driven late night, and chef-driven concepts that extend dwell time.',
    specs: ['50+ restaurant district', 'Tourism & event adjacency', 'Seasonal culinary festivals'],
  },
  {
    id: 'popup',
    title: 'Pop-Up & Seasonal',
    pitch:
      'Test, learn, and scale. Short-term footprints with full access to MOA® marketing engine and foot traffic.',
    specs: ['Flexible 30–180 day terms', 'Built-in audience', 'Fast-track to permanent lease'],
  },
]

export function LeasingModule() {
  return (
    <article className={styles.module}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Leasing Paths</p>
        <h1>Find your footprint</h1>
        <p className={styles.lede}>
          Segmented pitches by category — because a luxury maison, a QSR brand, and a pop-up DTC
          don&apos;t need the same story. They need the same traffic.
        </p>
      </header>

      <div className={styles.content}>
        <div className={styles.paths}>
          {PATHS.map((path) => (
            <section key={path.id} id={path.id} className={styles.pathCard}>
              <h2>{path.title}</h2>
              <p className={styles.copy}>{path.pitch}</p>
              <ul className={styles.specList}>
                {path.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <CTAButton
                cta={{
                  label: `Inquire — ${path.title}`,
                  href: `mailto:${CONTACT.leasing}?subject=MOA ${path.title} Leasing Inquiry`,
                  goal: 'leasing',
                }}
                variant="ghost"
              />
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
