import { useEffect, useState } from 'react'
import { FloatingCallButton } from './components/FloatingCallButton'
import { HeroMasonry } from './components/HeroMasonry'
import { PricingSection } from './components/PricingSection'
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

  const currentTheme = ACCENT_THEMES.find((t) => t.id === accent) ?? ACCENT_THEMES[0]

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
      />

      <main id="top">
        <HeroMasonry />
        <ProjectsSection onRequestQuote={handleServiceBooking} />
        <ServicesSection onRequestQuote={handleServiceBooking} />
        <ProcessSection />
        <ReviewsSection />
        <PricingSection />
        <ServiceAreasSection mode={mode} />
        <QuoteSection />
      </main>

      <Footer currentTheme={currentTheme} />

      <FloatingCallButton />
    </div>
  )
}
