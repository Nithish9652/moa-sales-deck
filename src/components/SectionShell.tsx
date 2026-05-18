import type { DeckSection } from '../data/content'
import { CTAButton } from './CTAButton'
import { StatGrid } from './StatGrid'
import { VideoBackground } from './VideoBackground'
import { VideoPlayer } from './VideoPlayer'
import styles from './SectionShell.module.css'

interface SectionShellProps {
  section: DeckSection
}

export function SectionShell({ section }: SectionShellProps) {
  return (
    <article className={styles.article}>
      <header className={styles.hero}>
        <VideoBackground
          youtubeId={section.heroVideo.youtubeId}
          title={section.heroVideo.title}
          poster={section.imageUrl}
        />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{section.subtitle}</p>
          <h1>{section.title}</h1>
          <p className={styles.tagline}>{section.tagline}</p>
        </div>
      </header>

      <div className={styles.body}>
        <section className={styles.split}>
          <div className={styles.narrative}>
            {section.narrative.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <ul className={styles.highlights}>
              {section.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <CTAButton cta={section.cta} />
          </div>
          <VideoPlayer
            youtubeId={section.heroVideo.youtubeId}
            title={section.heroVideo.title}
            caption={section.heroVideo.caption}
          />
        </section>

        {section.stats && <StatGrid stats={section.stats} />}

        <div
          className={styles.visual}
          style={{ backgroundImage: `url(${section.imageUrl})` }}
          role="img"
          aria-label={`${section.title} environment`}
        />
      </div>
    </article>
  )
}
