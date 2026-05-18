import { MODULES, SECTIONS } from './content'

export interface NavItem {
  id: string
  label: string
  path: string
  group: 'story' | 'modules' | 'home'
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Overview', path: '/', group: 'home' },
  ...SECTIONS.map((s) => ({
    id: s.id,
    label: s.title,
    path: s.path,
    group: 'story' as const,
  })),
  ...MODULES.map((m) => ({
    id: m.id,
    label: m.title.replace(' Module', '').replace(' Paths', ''),
    path: m.path,
    group: 'modules' as const,
  })),
]
