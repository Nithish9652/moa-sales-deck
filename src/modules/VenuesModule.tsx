import { CONTACT } from '../data/content'
import { CTAButton } from '../components/CTAButton'
import { VideoPlayer } from '../components/VideoPlayer'
import styles from './Module.module.css'

const VENUES = [
  {
    name: 'North Atrium & Rotunda',
    type: 'Mega-stage environments',
    capacity: '5,000–12,000 guests',
    use: 'Concerts, launches, festivals, broadcast',
  },
  {
    name: 'MOA® Event Spaces',
    type: 'Corporate & convention',
    capacity: 'Flexible breakout to expo scale',
    use: 'Conventions, shareholder meetings, trade shows',
  },
  {
    name: 'Performing Arts (Concept)',
    type: 'Premium seated entertainment',
    capacity: '1,800–2,500 seats',
    use: 'Theatre, comedy, touring acts — hypothetical expansion module',
  },
  {
    name: 'Exposition Center (Concept)',
    type: 'Trade show & expo hall',
    capacity: '100,000+ sq. ft. contiguous',
    use: 'Auto shows, fan expos, B2B conventions',
  },
]

export function VenuesModule() {
  return (
    <article className={styles.module}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Venue Spaces</p>
        <h1>Dedicated environments</h1>
        <p className={styles.lede}>
          From atrium-scale spectacle to intimate corporate gatherings — plus expandable performing
          arts and exposition modules designed for long-term growth.
        </p>
      </header>

      <div className={styles.content}>
        <VideoPlayer
          youtubeId="8Lpq5q50SIA"
          title="Scale of MOA event environments"
          caption="Atrium & common-area production capacity"
        />

        <div className={styles.venueGrid}>
          {VENUES.map((v) => (
            <div key={v.name} className={styles.venueCard}>
              <h3>{v.name}</h3>
              <p className={styles.venueType}>{v.type}</p>
              <dl>
                <div>
                  <dt>Capacity</dt>
                  <dd>{v.capacity}</dd>
                </div>
                <div>
                  <dt>Ideal for</dt>
                  <dd>{v.use}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        <CTAButton
          cta={{
            label: 'Venue availability inquiry',
            href: `mailto:${CONTACT.events}?subject=MOA Venue Inquiry`,
            goal: 'venue',
          }}
        />
      </div>
    </article>
  )
}
