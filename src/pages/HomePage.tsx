import { Link } from 'react-router-dom'
import { GLOBAL_STATS, HERO_VIDEO, MODULES, PROPERTY, SECTIONS } from '../data/content'
import { VideoBackground } from '../components/VideoBackground'
import { StatGrid } from '../components/StatGrid'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <VideoBackground
          youtubeId={HERO_VIDEO.youtubeId}
          title={HERO_VIDEO.title}
          poster="https://images.unsplash.com/photo-1519427507035-0c40d2bfc026?w=1920&q=80&auto=format&fit=crop"
        />
        <div className={styles.introContent}>
          <p className={styles.prehead}>North America&apos;s Largest Destination</p>
          <h1>
            {PROPERTY.name}
            <span className={styles.headlineAccent}> {PROPERTY.tagline}</span>
          </h1>
          <p className={styles.lede}>
            5.6 million square feet. 40+ million visitors. One address for retail, luxury, dining,
            entertainment, and live events — where brands don&apos;t just open stores, they launch
            movements.
          </p>
          <div className={styles.introActions}>
            <Link to="/why" className={styles.primaryCta}>
              Explore the opportunity
            </Link>
            <a href="mailto:leasing@mallofamerica.com" className={styles.secondaryCta}>
              Talk to our team
            </a>
          </div>
          <p className={styles.scrollHint}>Choose your path below — navigate in any order</p>
        </div>
      </section>

      <section className={styles.statsSection}>
        <StatGrid stats={GLOBAL_STATS} />
      </section>

      <section className={styles.hub}>
        <div className={styles.hubHeader}>
          <h2>Your journey</h2>
          <p>Non-linear navigation built for live calls and self-guided exploration.</p>
        </div>
        <div className={styles.grid}>
          {SECTIONS.map((section, i) => (
            <Link
              key={section.id}
              to={section.path}
              className={styles.card}
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className={styles.cardIndex}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{section.title}</h3>
              <p>{section.tagline}</p>
              <span className={styles.cardCta}>Enter →</span>
              <div
                className={styles.cardBg}
                style={{ backgroundImage: `url(${section.imageUrl})` }}
              />
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.modules}>
        <div className={styles.hubHeader}>
          <h2>Deep dive modules</h2>
          <p>Phase 2-ready — leasing paths, sponsorship tiers, events, and venues.</p>
        </div>
        <div className={styles.moduleGrid}>
          {MODULES.map((mod) => (
            <Link key={mod.id} to={mod.path} className={styles.moduleCard}>
              <h3>{mod.title}</h3>
              <p>{mod.description}</p>
              <span className={styles.moduleTag}>{mod.goal}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
