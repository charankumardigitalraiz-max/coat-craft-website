import { useEffect, useState } from 'react'
import { Icon } from '../components/Icons'
import { Logo } from '../components/Logo'
import { ThemeSwitcher } from '../components/ThemeSwitcher'
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF } from '../data/content'

export function Navbar({
  accent,
  onAccentChange,
  mode,
  onModeToggle,
  route = '/',
  onNavigate,
}) {
  const [activeHref, setActiveHref] = useState(NAV_LINKS[0]?.href ?? '#services')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const currentActiveHref = route === '/pricing' ? '/pricing' : activeHref

  useEffect(() => {
    const hashLinks = NAV_LINKS.filter((link) => link.href.startsWith('#'))
    const sections = hashLinks
      .map((link) => ({
        href: link.href,
        el: document.getElementById(link.href.slice(1)),
      }))
      .filter((item) => item.el)

    let rafId = 0

    const updateOnScroll = () => {
      rafId = 0
      const scrollY = window.scrollY
      setScrolled(scrollY > 20)

      if (route === '/pricing') {
        setActiveHref('/pricing')
        return
      }

      if (!sections.length) return

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40
      if (nearBottom) {
        setActiveHref(sections[sections.length - 1].href)
        return
      }

      const probe = scrollY + Math.min(200, window.innerHeight * 0.3)
      let current = sections[0].href
      for (const section of sections) {
        if (section.el.offsetTop <= probe) {
          current = section.href
        }
      }
      setActiveHref(current)
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(updateOnScroll)
    }

    updateOnScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [route])

  const handleLinkClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
    setActiveHref(href === '/' ? '#services' : href)
    setMobileMenuOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ease-out ${
        scrolled ? 'px-0 pt-0 pb-0' : 'px-3 sm:px-5 pt-3 pb-1'
      }`}
    >
      <div
        className={`mx-auto backdrop-blur-lg flex items-center justify-between gap-4 transition-all duration-300 ease-out theme-surface ${
          scrolled
            ? 'max-w-full w-full h-16 px-4 sm:px-8 rounded-none bg-surface/96 shadow-[0_8px_28px_rgba(30,58,95,0.12)]'
            : 'max-w-[1440px] h-16 px-4 sm:px-6 rounded-2xl bg-surface/88 shadow-[0_8px_28px_rgba(30,58,95,0.08)]'
        }`}
      >
        {/* Signature Multi-Color Paint Roller Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="CoatCraft Painting Service home"
          className="text-ink shrink-0"
        >
          <Logo />
        </a>

        {/* Unique Center Segmented Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-surface-subtle/90"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActiveHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`px-5 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-[0.07em] transition-all duration-200 ${
                  isActive
                    ? 'bg-surface text-accent shadow-xs'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-2">
          <ThemeSwitcher
            accent={accent}
            onAccentChange={onAccentChange}
            mode={mode}
            onModeToggle={onModeToggle}
          />
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="hidden md:inline-flex items-center gap-2 pl-2 pr-3.5 py-1.5 rounded-full bg-accent-soft border border-accent-border text-accent text-xs font-bold tracking-wide hover:bg-accent hover:text-accent-contrast transition tabular-nums"
          >
            <span className="w-6 h-6 rounded-full bg-accent text-accent-contrast flex items-center justify-center shrink-0">
              <Icon name="phone" className="w-3.5 h-3.5" />
            </span>
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a
            href="#quote"
            onClick={(e) => handleLinkClick(e, '#quote')}
            className="hidden sm:inline-flex items-center gap-1.5 pl-5 pr-4 py-2 rounded-full bg-accent text-accent-contrast text-xs font-semibold uppercase tracking-[0.08em] hover:bg-accent-hover transition shadow-sm group"
          >
            <span>Book Visit</span>
            <Icon
              name="arrow-right"
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-subtle text-ink cursor-pointer"
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Mobile Drawer (no harsh border-bottom) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden max-w-[1440px] mx-auto mt-2 rounded-2xl bg-surface/95 backdrop-blur-lg shadow-[0_12px_32px_rgba(30,58,95,0.12)] p-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentActiveHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-[0.08em] transition ${
                  isActive
                    ? 'bg-accent-soft text-accent'
                    : 'text-ink hover:bg-surface-subtle'
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href={PHONE_HREF}
            className="mt-2 px-4 py-2.5 rounded-xl bg-accent-soft border border-accent-border text-accent text-sm font-bold flex items-center justify-center gap-2 tabular-nums"
          >
            <Icon name="phone" className="w-4 h-4" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a
            href="#quote"
            onClick={(e) => handleLinkClick(e, '#quote')}
            className="mt-2 px-5 py-2.5 rounded-full bg-accent text-accent-contrast text-xs font-semibold uppercase tracking-[0.08em] text-center"
          >
            Book Site Visit
          </a>
        </nav>
      )}
    </header>
  )
}
