import type { Stat } from '../data/content'
import { useInView } from '../hooks/useInView'
import styles from './StatGrid.module.css'

interface StatGridProps {
  stats: Stat[]
}

export function StatGrid({ stats }: StatGridProps) {
  const { ref, inView } = useInView<HTMLUListElement>(0.15)

  return (
    <ul className={`${styles.grid} ${inView ? styles.visible : ''}`} ref={ref}>
      {stats.map((stat) => (
        <li key={stat.label} className={styles.card}>
          <span className={styles.value}>{stat.value}</span>
          <span className={styles.label}>{stat.label}</span>
          {stat.detail && <span className={styles.detail}>{stat.detail}</span>}
        </li>
      ))}
    </ul>
  )
}
