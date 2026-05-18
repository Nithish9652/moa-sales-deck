import { CONTACT } from '../data/content'
import { CTAButton } from '../components/CTAButton'
import { StatGrid } from '../components/StatGrid'
import styles from './Module.module.css'

const TIERS = [
  {
    name: 'Premier',
    investment: 'Flagship partnerships',
    benefits: [
      'Naming rights on signature experiences',
      'Year-round rotunda programming',
      'First-party data & post-campaign reporting',
      'Exclusive category protection',
    ],
  },
  {
    name: 'Activate',
    investment: 'Seasonal campaigns',
    benefits: [
      'Branded zones inside Nickelodeon Universe®',
      'Sampling & experiential footprints',
      'Influencer + tourism package integration',
      'Co-branded content series',
    ],
  },
  {
    name: 'Pulse',
    investment: 'High-velocity activations',
    benefits: [
      'Weekend takeover pods',
      'Digital + on-property amplification',
      'Meet-and-greet & product drop formats',
      'Flexible 30–90 day windows',
    ],
  },
]

const AUDIENCE_STATS = [
  { value: '40M+', label: 'Annual visitors', detail: 'Unmatched Midwest reach' },
  { value: '40%', label: 'Tourism mix', detail: 'Out-of-market spending mindset' },
  { value: 'Gen Z–Millennial', label: 'Core demo', detail: 'Experience-first, shareable moments' },
]

export function SponsorshipModule() {
  return (
    <article className={styles.module}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Sponsorship Module</p>
        <h1>Partner where culture happens</h1>
        <p className={styles.lede}>
          Embed your brand inside America&apos;s most visited retail destination — with measurable
          reach, exclusive touchpoints, and activations tourists actually post about.
        </p>
      </header>

      <div className={styles.content}>
        <StatGrid stats={AUDIENCE_STATS} />

        <section className={styles.block}>
          <h2>Partnership tiers</h2>
          <div className={styles.tiers}>
            {TIERS.map((tier) => (
              <div key={tier.name} className={styles.tierCard}>
                <h3>{tier.name}</h3>
                <p className={styles.tierSub}>{tier.investment}</p>
                <ul>
                  {tier.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.block}>
          <h2>Activation examples</h2>
          <p className={styles.copy}>
            PepsiCo as official beverage partner across MOA® and Nickelodeon Universe®. Radisson Blu
            and JW Marriott co-branded tourism packages. Brand pavilions inside SEA LIFE and seasonal
            rotunda takeovers — sponsors don&apos;t rent banners, they own moments.
          </p>
        </section>

        <CTAButton
          cta={{
            label: 'Start sponsorship conversation',
            href: `mailto:${CONTACT.sponsorship}?subject=MOA Sponsorship Inquiry`,
            goal: 'sponsorship',
          }}
        />
      </div>
    </article>
  )
}
