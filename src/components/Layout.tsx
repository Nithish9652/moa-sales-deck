import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SideNav } from './SideNav'
import styles from './Layout.module.css'

export function Layout() {
  const [navOpen, setNavOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setNavOpen(false)
  }, [location.pathname])

  return (
    <div className={styles.shell}>
      <SideNav open={navOpen} onClose={() => setNavOpen(false)} />
      <div className={styles.main}>
        <header className={styles.header}>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setNavOpen(true)}
            aria-label="Open navigation"
          >
            <span />
            <span />
          </button>
          <span className={styles.headerBrand}>MOA® Partnership Deck</span>
        </header>
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
      {navOpen && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close navigation"
          onClick={() => setNavOpen(false)}
        />
      )}
    </div>
  )
}
