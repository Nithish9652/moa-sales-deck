import { CONTACT } from '../data/content'
import { CTAButton } from '../components/CTAButton'
import { VideoPlayer } from '../components/VideoPlayer'
import { StatGrid } from '../components/StatGrid'
import styles from './Module.module.css'

const EVENT_STATS = [
  { value: '400+', label: 'Annual activations', detail: 'Concerts, launches, meet-and-greets' },
  { value: '5,000+', label: 'Rotunda capacity', detail: 'Standing concert & festival configuration' },
  { value: '12,000', label: 'North Atrium', detail: 'Product launches & broadcast events' },
  { value: '24/7', label: 'Production support', detail: 'Load-in, security, marketing amplification' },
]

const PAST_HIGHLIGHTS = [
  'Celebrity appearances & influencer takeovers',
  'National product launches with broadcast partners',
  'Seasonal festivals — holidays drive 2× tourism traffic',
  'Corporate conventions & shareholder events',
]

export function EventsModule() {
  return (
    <article className={styles.module}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Events Module</p>
        <h1>Book the platform</h1>
        <p className={styles.lede}>
          MOA® isn&apos;t a rental space — it&apos;s a turnkey audience engine with built-in foot
          traffic, media reach, and production infrastructure.
        </p>
      </header>

      <div className={styles.content}>
        <VideoPlayer
          youtubeId="nkNDuWERJHE"
          title="Event-ready environments at MOA"
          caption="Nickelodeon Universe & atrium-scale programming"
        />
        <StatGrid stats={EVENT_STATS} />

        <section className={styles.block}>
          <h2>Past highlights</h2>
          <ul className={styles.list}>
            {PAST_HIGHLIGHTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className={styles.block}>
          <h2>Booking workflow</h2>
          <ol className={styles.steps}>
            <li>
              <strong>Discovery call</strong> — align on audience, format, and business goals
            </li>
            <li>
              <strong>Venue match</strong> — rotunda, atrium, attraction overlay, or expo hall
            </li>
            <li>
              <strong>Production plan</strong> — load-in, staffing, security, and amplification
            </li>
            <li>
              <strong>Execute & measure</strong> — foot traffic, social, and sponsor ROI reporting
            </li>
          </ol>
        </section>

        <CTAButton
          cta={{
            label: 'Request event availability',
            href: `mailto:${CONTACT.events}?subject=MOA Event Booking Inquiry`,
            goal: 'events',
          }}
        />
      </div>
    </article>
  )
}
