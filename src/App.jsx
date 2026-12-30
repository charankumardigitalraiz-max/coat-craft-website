import { useCallback, useEffect, useState } from 'react'
import { FloatingCallButton } from './components/FloatingCallButton'
import { HeroMasonry } from './components/HeroMasonry'
import { ProcessSection } from './components/ProcessSection'
import { ProjectsSection } from './components/ProjectsSection'
import { QuoteSection } from './components/QuoteSection'
import { ReviewsSection } from './components/ReviewsSection'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { ServiceAreasSection } from './components/ServiceAreasSection'
import { ServicesSection } from './components/ServicesSection'
import { ACCENT_THEMES, DEFAULT_ACCENT } from './data/themes'
import { Footer } from './layout/Footer'
import { Navbar } from './layout/Navbar'
import { PolicyPage } from './pages/PolicyPage'
import { PricingPage } from './pages/PricingPage'

const POLICY_ROUTES = ['/privacy-policy', '/terms', '/warranty-policy']

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/pricing') return '/pricing'
  if (POLICY_ROUTES.includes(clean)) return clean
  return '/'
}

function getInitialAccent() {
  try {
    const saved = localStorage.getItem('coatcraft-accent')
    if (saved && ACCENT_THEMES.some((t) => t.id === saved)) return saved
  } catch {
    // Ignore storage access errors
  }
  return DEFAULT_ACCENT
}

function getInitialMode() {
  try {
    const saved = localStorage.getItem('coatcraft-mode')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Ignore storage access errors
  }
  return 'light'
}

export default function App() {
  const [accent, setAccent] = useState(getInitialAccent)
  const [mode, setMode] = useState(getInitialMode)
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname))

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname))
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = useCallback((to) => {
    if (!to) return

    if (to === '/pricing' || POLICY_ROUTES.includes(to)) {
      if (window.location.pathname !== to) {
        window.history.pushState({}, '', to)
      }
      setRoute(to)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (to === '/' || to === '#top') {
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/')
        setRoute('/')
      }
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (to.startsWith('#')) {
      const targetId = to.slice(1)
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/')
        setRoute('/')
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
        }, 80)
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.accent = accent
    try {
      localStorage.setItem('coatcraft-accent', accent)
    } catch {
      // Ignore storage access errors
    }
  }, [accent])

  useEffect(() => {
    document.documentElement.dataset.mode = mode
    try {
      localStorage.setItem('coatcraft-mode', mode)
    } catch {
      // Ignore storage access errors
    }
  }, [mode])

  const handleServiceBooking = () => {
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-bg text-ink theme-surface overflow-x-clip">
      <ScrollProgressBar />

      <Navbar
        accent={accent}
        onAccentChange={setAccent}
        mode={mode}
        onModeToggle={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
        route={route}
        onNavigate={navigate}
      />

      <main id="top">
        {route === '/pricing' ? (
          <PricingPage />
        ) : POLICY_ROUTES.includes(route) ? (
          <PolicyPage route={route} onNavigate={navigate} />
        ) : (
          <>
            <HeroMasonry />
            <ProjectsSection onRequestQuote={handleServiceBooking} />
            <ServicesSection onRequestQuote={handleServiceBooking} />
            <ProcessSection />
            <ReviewsSection />
            <ServiceAreasSection />
            <QuoteSection />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      <FloatingCallButton />
    </div>
  )
}
