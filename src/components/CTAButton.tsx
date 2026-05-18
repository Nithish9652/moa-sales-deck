import { Link } from 'react-router-dom'
import type { CTA } from '../data/content'
import styles from './CTAButton.module.css'

interface CTAButtonProps {
  cta: CTA
  variant?: 'primary' | 'ghost'
}

export function CTAButton({ cta, variant = 'primary' }: CTAButtonProps) {
  const className = `${styles.btn} ${styles[variant]}`
  const isExternal = cta.href.startsWith('http') || cta.href.startsWith('mailto')

  if (isExternal) {
    return (
      <a className={className} href={cta.href} target={cta.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">
        <span>{cta.label}</span>
        <span className={styles.arrow} aria-hidden>→</span>
      </a>
    )
  }

  return (
    <Link className={className} to={cta.href}>
      <span>{cta.label}</span>
      <span className={styles.arrow} aria-hidden>→</span>
    </Link>
  )
}
