/** Central content model — extend sections/modules without touching UI shells */

export type BusinessGoal = 'leasing' | 'sponsorship' | 'events' | 'venue'

export interface CTA {
  label: string
  href: string
  goal: BusinessGoal
}

export interface Stat {
  value: string
  label: string
  detail?: string
}

export interface VideoAsset {
  youtubeId: string
  title: string
  caption?: string
}

export interface DeckSection {
  id: string
  path: string
  title: string
  subtitle: string
  tagline: string
  goals: BusinessGoal[]
  heroVideo: VideoAsset
  stats?: Stat[]
  narrative: string[]
  highlights: string[]
  imageUrl: string
  cta: CTA
}

export const PROPERTY = {
  name: 'Mall of America®',
  tagline: 'Where retail becomes destination.',
  location: 'Bloomington, Minnesota — at the heart of the Twin Cities metro',
  operator: 'Triple Five Group',
} as const

export const HERO_VIDEO: VideoAsset = {
  youtubeId: 'bQhGkO2sD4k',
  title: 'Inside America’s largest mall',
  caption: 'Public tour footage — scale, energy, and foot traffic at MOA®',
}

export const GLOBAL_STATS: Stat[] = [
  { value: '5.6M', label: 'Square feet', detail: 'Largest retail & entertainment destination under one roof in North America' },
  { value: '40M+', label: 'Annual visitors', detail: 'Minnesota’s 3rd-largest “city” on peak days' },
  { value: '$1B+', label: 'Annual sales', detail: '$704+ sales per square foot' },
  { value: '46M', label: 'Trade-area shoppers', detail: '18-state reach; 30M within a day’s drive' },
]

export const SECTIONS: DeckSection[] = [
  {
    id: 'why',
    path: '/why',
    title: 'Why This Property',
    subtitle: 'Location · Access · Scale',
    tagline: 'A city inside a building.',
    goals: ['leasing', 'sponsorship', 'events'],
    heroVideo: { youtubeId: '8Lpq5q50SIA', title: 'America’s largest mall — walking tour' },
    stats: [
      { value: '40%', label: 'Tourist visits', detail: 'From 150+ miles away' },
      { value: '$104K', label: 'Avg. household income', detail: 'Within 35-mile radius' },
      { value: '78%', label: 'Affluent shoppers', detail: 'Choose MOA for luxury purchases vs. regional malls' },
      { value: '90+', label: 'Intl. travel packages', detail: 'Canada, Japan, China, Mexico & more' },
    ],
    narrative: [
      'Connected to MSP International Airport via light rail. Four on-site hotels. Climate-controlled 365 days a year.',
      'MOA® isn’t competing with malls — it competes with cities for share of wallet, attention, and cultural relevance.',
    ],
    highlights: [
      'Light rail + global airport access',
      'Third-largest daily population in Minnesota on peak days',
      'Higher spend per visit than national average',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80&auto=format&fit=crop',
    cta: { label: 'Request market data pack', href: 'mailto:leasing@mallofamerica.com', goal: 'leasing' },
  },
  {
    id: 'retail',
    path: '/retail',
    title: 'Retail',
    subtitle: 'Flagship · Growth · Performance',
    tagline: '520+ stores. One gravitational center.',
    goals: ['leasing'],
    heroVideo: { youtubeId: 'nkNDuWERJHE', title: 'MOA & Nickelodeon Universe — holiday season' },
    stats: [
      { value: '69%', label: 'Retail GLA', detail: 'Balanced with entertainment & F&B' },
      { value: '520+', label: 'Stores & brands', detail: 'From emerging DTC to global flagships' },
      { value: '$718', label: 'Sales / sq. ft.', detail: 'Top-tier productivity' },
      { value: '1B+', label: 'Lifetime visits', detail: 'Since 1992 opening' },
    ],
    narrative: [
      'The retail mix is curated for discovery — anchor flagships, specialty retail, and high-velocity categories that benefit from destination traffic.',
      'Pop-ups and seasonal activations turn foot traffic into trial; permanent locations turn trial into loyalty.',
    ],
    highlights: ['Nike, Apple, Zara, Lululemon & more', 'Dedicated trend floors & remerchandising', 'Pop-up to permanent pathway'],
    imageUrl: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=1600&q=80&auto=format&fit=crop',
    cta: { label: 'Explore retail leasing', href: '/modules/leasing', goal: 'leasing' },
  },
  {
    id: 'luxury',
    path: '/luxury',
    title: 'Luxury',
    subtitle: 'Elevated · Distinct · Aspirational',
    tagline: 'Where affluent shoppers already come.',
    goals: ['leasing', 'sponsorship'],
    heroVideo: { youtubeId: 'bQhGkO2sD4k', title: 'Luxury retail environment' },
    stats: [
      { value: '56%', label: 'HH income $250K+', detail: 'In Minneapolis/St. Paul shop at MOA' },
      { value: '78%', label: 'Luxury preference', detail: 'Affluent shoppers vs. regional malls' },
      { value: '52%', label: 'Higher spend / visit', detail: 'Vs. nationwide mall average' },
    ],
    narrative: [
      'Luxury at MOA® is amplified by entertainment, hospitality, and international tourism — the customer arrives already in a spending mindset.',
      'Brand adjacencies span fashion, beauty, watches, and experiential luxury services.',
    ],
    highlights: ['Concierge-level guest services', 'VIP tourism & hotel packages', 'Co-branded luxury activations'],
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80&auto=format&fit=crop',
    cta: { label: 'Luxury leasing inquiry', href: '/modules/leasing#luxury', goal: 'leasing' },
  },
  {
    id: 'dining',
    path: '/dining',
    title: 'Dining & Lifestyle',
    subtitle: 'Food as destination',
    tagline: '50+ dining experiences. Not a food court — a culinary district.',
    goals: ['leasing', 'sponsorship'],
    heroVideo: { youtubeId: '8Lpq5q50SIA', title: 'Dining & lifestyle at MOA' },
    stats: [
      { value: '50+', label: 'Restaurants', detail: 'From chef-driven to global QSR' },
      { value: '8.4%', label: 'F&B GLA', detail: 'High velocity per square foot' },
      { value: 'All day', label: 'Daypart capture', detail: 'Tourism extends dining into late night' },
    ],
    narrative: [
      'Dining drives dwell time, and dwell time drives retail conversion. MOA® captures every daypart — breakfast with tourists, lunch with locals, dinner as event prelude.',
    ],
    highlights: ['Hard Rock Cafe · CRAVE · Twin City Grill', 'New concept pipeline & chef collaborations', 'Sponsored culinary festivals'],
    imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80&auto=format&fit=crop',
    cta: { label: 'F&B leasing paths', href: '/modules/leasing#fnb', goal: 'leasing' },
  },
  {
    id: 'attractions',
    path: '/attractions',
    title: 'Attractions & Entertainment',
    subtitle: 'The differentiator',
    tagline: '22% of GLA is pure experience.',
    goals: ['sponsorship', 'events', 'venue'],
    heroVideo: { youtubeId: 'nkNDuWERJHE', title: 'Nickelodeon Universe & attractions' },
    stats: [
      { value: '22.4%', label: 'Entertainment GLA', detail: 'Theme park, aquarium, adventure' },
      { value: '7', label: 'Acres', detail: 'Nickelodeon Universe — indoor theme park' },
      { value: '1.3M', label: 'Gallons', detail: 'SEA LIFE Minnesota Aquarium' },
    ],
    narrative: [
      'Nickelodeon Universe®, SEA LIFE Minnesota, FlyOver America, Crayola Experience, and The Escape Game create repeat visitation independent of retail cycles.',
      'Sponsors embed inside these experiences — not beside them.',
    ],
    highlights: ['Nickelodeon Universe®', 'SEA LIFE Minnesota', 'FlyOver America · Crayola · Escape Game'],
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1600&q=80&auto=format&fit=crop',
    cta: { label: 'Sponsorship activations', href: '/modules/sponsorship', goal: 'sponsorship' },
  },
  {
    id: 'events',
    path: '/events',
    title: 'Events & Platform',
    subtitle: 'Concerts · Activations · Culture',
    tagline: 'Not a venue. A global stage.',
    goals: ['events', 'sponsorship', 'venue'],
    heroVideo: { youtubeId: 'bQhGkO2sD4k', title: 'Events & brand platform' },
    stats: [
      { value: '400+', label: 'Annual events', detail: 'Concerts, launches, festivals, VIP' },
      { value: 'Live', label: 'Broadcast-ready', detail: 'Rotunda & atrium scale productions' },
      { value: '365', label: 'Days programmable', detail: 'Climate-controlled mega-stages' },
    ],
    narrative: [
      'From product launches in the North Atrium to concert series, celebrity appearances, and cultural festivals — MOA® is where brands meet mass audiences in person.',
    ],
    highlights: ['Rotunda & North Atrium stages', 'Celebrity & influencer appearances', 'Corporate & festival programming'],
    imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1600&q=80&auto=format&fit=crop',
    cta: { label: 'Book an event', href: '/modules/events', goal: 'events' },
  },
]

export const MODULES = [
  {
    id: 'events',
    path: '/modules/events',
    title: 'Events Module',
    description: 'Venues, capacities, past highlights, and booking workflow.',
    goal: 'events' as BusinessGoal,
  },
  {
    id: 'sponsorship',
    path: '/modules/sponsorship',
    title: 'Sponsorship Module',
    description: 'Partnership tiers, audience data, and activation case studies.',
    goal: 'sponsorship' as BusinessGoal,
  },
  {
    id: 'leasing',
    path: '/modules/leasing',
    title: 'Leasing Paths',
    description: 'Luxury, retail, F&B, and pop-up — tailored pitches by category.',
    goal: 'leasing' as BusinessGoal,
  },
  {
    id: 'venues',
    path: '/modules/venues',
    title: 'Venue Spaces',
    description: 'Performing arts, exposition, and premium event environments.',
    goal: 'venue' as BusinessGoal,
  },
]

export const CONTACT = {
  leasing: 'leasing@mallofamerica.com',
  sponsorship: 'partnerships@mallofamerica.com',
  events: 'events@mallofamerica.com',
}
