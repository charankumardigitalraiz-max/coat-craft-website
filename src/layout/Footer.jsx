import { Icon } from '../components/Icons'
import { Logo } from '../components/Logo'
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, SERVICES } from '../data/content'

const SERVICE_COLORS = ['#ff6b6f', '#5ce1ff', '#5be09b', '#ffb84d', '#e58de0']

const QUICK_LINK_META = {
  '#top': { icon: 'sparkles', color: '#ffb84d' },
  '#services': { icon: 'roller', color: '#5ce1ff' },
  '#projects': { icon: 'layers', color: '#5be09b' },
  '/pricing': { icon: 'palette', color: '#ffd166' },
  '#quote': { icon: 'phone', color: '#ff6b6f' },
}

export function Footer({ onNavigate }) {
  const handleNav = (e, href) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }
  return (
    <footer className="bg-footer-bg text-white theme-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              aria-label="CoatCraft Painting Service home"
              className="inline-block"
            >
              <Logo inverted size="lg" />
            </a>
            <p className="text-sm text-white/75 leading-relaxed max-w-xs">
              Professional interior, exterior, and architectural painting service
              across <strong className="text-white">Hyderabad &amp; Bengaluru</strong>.
            </p>
            <p className="text-xs text-white/65 leading-relaxed max-w-xs">
              Trained in-house painters, proper surface preparation, full furniture
              masking, clean application, and a neat handover backed by up to a
              7-year service warranty.
            </p>
          </div>

          {/* Services Column — clean borderless colored icons */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                Painting Services
              </h3>
              <span className="block w-8 h-[2px] bg-accent mt-2 rounded-full" aria-hidden="true" />
            </div>
            <ul className="space-y-3">
              {SERVICES.slice(0, 5).map((service, idx) => {
                const color = SERVICE_COLORS[idx % SERVICE_COLORS.length]
                return (
                  <li key={service.id}>
                    <a
                      href="#services"
                      onClick={(e) => handleNav(e, '#services')}
                      className="group inline-flex items-center gap-3 text-sm text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1"
                    >
                      <span
                        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                        style={{ color }}
                      >
                        <Icon name={service.icon} className="w-4 h-4" />
                      </span>
                      <span className="border-b border-transparent group-hover:border-white/40 pb-0.5 transition-colors">
                        {service.title}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Quick Links Column — clean borderless colored icons */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                Quick Links
              </h3>
              <span className="block w-8 h-[2px] bg-accent mt-2 rounded-full" aria-hidden="true" />
            </div>
            <ul className="space-y-3">
              {[{ href: '#top', label: 'Home' }, ...NAV_LINKS].map((link) => {
                const meta = QUICK_LINK_META[link.href] ?? { icon: 'arrow-right', color: '#5ce1ff' }
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="group inline-flex items-center gap-3 text-sm text-white/80 hover:text-white transition-all duration-200 hover:translate-x-1"
                    >
                      <span
                        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                        style={{ color: meta.color }}
                      >
                        <Icon name={meta.icon} className="w-4 h-4" />
                      </span>
                      <span className="border-b border-transparent group-hover:border-white/40 pb-0.5 transition-colors">
                        {link.label}
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Call & Hours Column */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                Call &amp; Hours
              </h3>
              <span className="block w-8 h-[2px] bg-accent mt-2 rounded-full" aria-hidden="true" />
            </div>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-accent text-accent-contrast text-sm font-bold shadow-md hover:bg-accent-hover transition tabular-nums"
            >
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Icon name="phone" className="w-3.5 h-3.5" />
              </span>
              <span>{PHONE_DISPLAY}</span>
            </a>
            <div className="text-sm text-white/75 space-y-1">
              <p>Monday – Saturday</p>
              <p className="font-medium text-white">9:00 AM – 7:00 PM</p>
              <p className="text-xs text-white/60 pt-1">
                Free on-site walkthroughs by appointment.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
            <p>© 2027 CoatCraft Painting Service. All rights reserved.</p>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">·</span>
            <p>
              Designed by{' '}
              <a
                href="https://digitalraiz.co.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white/90 hover:text-white underline decoration-white/30 hover:decoration-white underline-offset-4 transition-colors"
              >
                DigitalRaiz Creative Solutions
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            <a
              href="/privacy-policy"
              onClick={(e) => handleNav(e, '/privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleNav(e, '/terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/warranty-policy"
              onClick={(e) => handleNav(e, '/warranty-policy')}
              className="hover:text-white transition-colors"
            >
              Warranty Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
