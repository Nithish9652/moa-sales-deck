import { useLocation, Navigate } from 'react-router-dom'
import { SECTIONS } from '../data/content'
import { SectionShell } from '../components/SectionShell'

export function SectionPage() {
  const { pathname } = useLocation()
  const section = SECTIONS.find((s) => s.path === pathname)

  if (!section) return <Navigate to="/" replace />

  return <SectionShell section={section} />
}
