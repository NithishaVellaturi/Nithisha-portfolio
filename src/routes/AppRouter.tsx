import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'

const PortfolioPage = lazy(() => import('../pages/PortfolioPage'))
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'))

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass-panel rounded-[2rem] px-8 py-6 text-sm text-[var(--text-secondary)]">
        Loading portfolio experience...
      </div>
    </div>
  )
}

export function AppRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
