import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../data/navigation'
import styles from './SideNav.module.css'

interface SideNavProps {
  open: boolean
  onClose: () => void
}

export function SideNav({ open, onClose }: SideNavProps) {
  const story = NAV_ITEMS.filter((n) => n.group === 'story' || n.group === 'home')
  const modules = NAV_ITEMS.filter((n) => n.group === 'modules')

  return (
    <nav className={`${styles.nav} ${open ? styles.open : ''}`} aria-label="Deck navigation">
      <div className={styles.brand}>
        <span className={styles.brandMark}>MOA®</span>
        <span className={styles.brandSub}>Partnership Deck</span>
      </div>

      <div className={styles.group}>
        <span className={styles.groupLabel}>Story</span>
        <ul className={styles.list}>
          {story.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.group}>
        <span className={styles.groupLabel}>Deep Dive</span>
        <ul className={styles.list}>
          {modules.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                className={({ isActive }) => `${styles.link} ${styles.moduleLink} ${isActive ? styles.active : ''}`}
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.footer}>
        <p>Navigate freely — no linear path required.</p>
        <a href="mailto:leasing@mallofamerica.com" className={styles.contact}>
          Start a conversation →
        </a>
      </div>
    </nav>
  )
}
