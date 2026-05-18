import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { SectionPage } from './pages/SectionPage'
import { SECTIONS } from './data/content'

const EventsModule = lazy(() =>
  import('./modules/EventsModule').then((m) => ({ default: m.EventsModule })),
)
const SponsorshipModule = lazy(() =>
  import('./modules/SponsorshipModule').then((m) => ({ default: m.SponsorshipModule })),
)
const LeasingModule = lazy(() =>
  import('./modules/LeasingModule').then((m) => ({ default: m.LeasingModule })),
)
const VenuesModule = lazy(() =>
  import('./modules/VenuesModule').then((m) => ({ default: m.VenuesModule })),
)

function ModuleFallback() {
  return (
    <div
      style={{
        padding: '4rem',
        color: 'rgba(244,242,238,0.5)',
        letterSpacing: '0.2em',
        fontSize: '0.75rem',
        textTransform: 'uppercase',
      }}
    >
      Loading module…
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        {SECTIONS.map((s) => (
          <Route key={s.id} path={s.path.slice(1)} element={<SectionPage />} />
        ))}
        <Route
          path="modules/events"
          element={
            <Suspense fallback={<ModuleFallback />}>
              <EventsModule />
            </Suspense>
          }
        />
        <Route
          path="modules/sponsorship"
          element={
            <Suspense fallback={<ModuleFallback />}>
              <SponsorshipModule />
            </Suspense>
          }
        />
        <Route
          path="modules/leasing"
          element={
            <Suspense fallback={<ModuleFallback />}>
              <LeasingModule />
            </Suspense>
          }
        />
        <Route
          path="modules/venues"
          element={
            <Suspense fallback={<ModuleFallback />}>
              <VenuesModule />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
