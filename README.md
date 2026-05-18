# Mall of America® — Interactive Partnership Deck

A cinematic, video-first, non-linear sales tool for prospective retail tenants, sponsors, and event partners. Built as a self-contained web experience for live screen-share calls and standalone prospect exploration.

**Subject property:** [Mall of America®](https://www.mallofamerica.com/) — North America's largest retail & entertainment destination (5.6M sq ft, 40M+ annual visitors).

## Live demo

Deploy to Vercel/Netlify/GitHub Pages and add your URL here:

```bash
npm run build && npx vercel --prod
# or: npm run build && npx netlify deploy --prod --dir=dist
```

## Quick start

```bash
cd moa-sales-deck
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Tech stack

- **React 19** + **TypeScript** + **Vite 8**
- **React Router** — non-linear section routing
- **CSS Modules** — luxury UI without heavy runtime CSS-in-JS
- **Intersection Observer** — lazy video load, scroll-triggered stats
- Code-split **Phase 2 modules** (Events, Sponsorship, Leasing, Venues)

## Architecture (expandable)

```
src/
  data/           # Content model — edit copy/stats without touching UI
  components/     # Reusable shells: video, stats, CTAs, nav
  pages/          # Home hub + section router
  modules/        # Deep-dive sub-decks (lazy-loaded)
```

Add a new module: create `src/modules/YourModule.tsx`, register route in `App.tsx`, add entry to `MODULES` in `data/content.ts`.

## Story structure (Phase 1)

| Section | Path | Business goal |
|---------|------|---------------|
| Opening / Hub | `/` | Emotional buy-in, journey selection |
| Why This Property | `/why` | Location, scale, demographics |
| Retail | `/retail` | Leasing |
| Luxury | `/luxury` | Premium leasing & sponsorship |
| Dining & Lifestyle | `/dining` | F&B leasing |
| Attractions | `/attractions` | Sponsorship, differentiation |
| Events & Platform | `/events` | Event bookings |

## Phase 2 modules (working)

- **Events** — `/modules/events` — capacities, highlights, booking CTA
- **Sponsorship** — `/modules/sponsorship` — tiers, audience data, activations
- **Leasing** — `/modules/leasing` — luxury, retail, F&B, pop-up paths
- **Venues** — `/modules/venues` — atrium, expo, performing arts (incl. concept expansion)

## Design decisions

- **Digideck-style hub**: overview with clickable destinations, persistent side nav — no forced linear slides
- **Video-first**: YouTube nocookie embeds (public tour/promotional footage); hero background autoplays muted; section players activate on scroll
- **Luxury UI**: Cormorant Garamond + DM Sans, dark canvas, gold accent — inspired by Apple/Hermès restraint with destination energy
- **Performance**: lazy iframes, route-based code splitting, minimal dependencies, CSS animations over JS libraries

## Media & data sources

- Visitor/demographic figures: [Triple Five MOA tourism facts](https://www.triplefive.com/moa/tourism-facts), MOA lease book (public PDF)
- Video: publicly available YouTube tours (credited in-player)
- Imagery: Unsplash (placeholder lifestyle); replace with official MOA press assets for production

## AI tools used

- **Cursor / Claude** — architecture, component library, content structure, styling
- **Recommended for production**: AI image generation for hero stills, expo/performing arts concept renderings, and custom thumbnail art where official assets are limited

## Deployment

### Vercel (recommended)

```bash
npm i -g vercel
npm run build
vercel --prod
```

### GitHub Pages

Set `base` in `vite.config.ts` to your repo name, then:

```bash
npm run build
# deploy dist/ to gh-pages branch
```

## Contact CTAs (demo)

Mailto links use illustrative addresses (`leasing@mallofamerica.com`, etc.). Replace with your commercial team's real inboxes before production.

---

Built as an interview project demonstrating product thinking, luxury UX, modular architecture, and AI-accelerated delivery.
