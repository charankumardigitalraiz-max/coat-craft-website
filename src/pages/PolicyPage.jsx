import { Icon } from '../components/Icons'
import { PHONE_DISPLAY, PHONE_HREF } from '../data/content'

const POLICY_TABS = [
  { path: '/privacy-policy', label: 'Privacy Policy', icon: 'shield' },
  { path: '/terms', label: 'Terms & Conditions', icon: 'layers' },
  { path: '/warranty-policy', label: 'Warranty Policy', icon: 'check' },
]

const POLICY_CONTENT = {
  '/privacy-policy': {
    eyebrow: 'Legal & privacy',
    title: 'Privacy Policy',
    updated: 'Last updated: December 2026',
    intro:
      'CoatCraft Painting Service ("CoatCraft", "we", "us") respects your privacy. This policy explains what limited information is collected when you browse our website or contact us by phone or WhatsApp.',
    sections: [
      {
        id: 'information-shared',
        title: 'Information You Share Directly',
        body: 'This website does not require account registration or online checkout. When you call us or message us on WhatsApp to request a site inspection or painting estimate, you may voluntarily share your name, phone number, locality in Hyderabad or Bengaluru, and basic project details.',
      },
      {
        id: 'how-we-use',
        title: 'How We Use Your Information',
        body: 'We use your contact and project details solely to schedule free site visits, prepare written painting quotations, coordinate painting crews, provide after-service warranty support, and respond to your inquiries. We do not sell, rent, or trade your personal information to third parties.',
      },
      {
        id: 'local-preferences',
        title: 'Local Browser Preferences',
        body: 'To keep your display settings consistent across visits, our website stores your selected color accent theme and light/dark mode preference locally in your browser (localStorage). This data stays on your device and is not sent to our servers.',
      },
      {
        id: 'third-party-links',
        title: 'Third-Party Links',
        body: 'Our website includes links to external services such as WhatsApp for messaging, phone dialer links, and Google Fonts. Those third-party services operate under their own privacy policies.',
      },
      {
        id: 'data-retention',
        title: 'Data Retention & Removal',
        body: 'If you have contacted us for a quote or project and would like your contact details updated or deleted from our records, please call us directly and we will address your request promptly.',
      },
      {
        id: 'privacy-contact',
        title: 'Contact Us',
        body: `For any privacy-related questions, call CoatCraft Painting Service at ${PHONE_DISPLAY} (Monday – Saturday, 9:00 AM – 7:00 PM).`,
      },
    ],
  },
  '/terms': {
    eyebrow: 'Service agreement',
    title: 'Terms & Conditions',
    updated: 'Last updated: December 2026',
    intro:
      'By browsing the CoatCraft Painting Service website or booking a painting project with us in Hyderabad or Bengaluru, you agree to the following standard service terms.',
    sections: [
      {
        id: 'estimates-quotes',
        title: 'Estimates & Final Quotations',
        body: 'All prices shown on our Pricing page (With Paint, Without Paint, and Other Painting Services) are starting estimates. Final project pricing is confirmed in writing only after a free on-site inspection covering wall condition, dampness, repairs, putty/primer requirements, number of coats, ceiling height, access, and total area.',
      },
      {
        id: 'paint-options',
        title: 'With Paint vs. Without Paint Bookings',
        body: 'In "With Paint" packages, CoatCraft supplies the agreed paint, primer, putty, and standard masking consumables. In "Without Paint" bookings, the customer supplies the paint and materials, while CoatCraft provides trained painters, surface preparation, protection, application, cleanup, and final inspection. Workmanship standards remain identical in both options.',
      },
      {
        id: 'site-access',
        title: 'Customer Preparation & Access',
        body: 'Customers are requested to clear fragile valuables, electronics, and personal items before work begins, and ensure electricity, water, and timely access to the premises during agreed working hours (typically 9:00 AM – 7:00 PM).',
      },
      {
        id: 'timelines',
        title: 'Timelines & Site Conditions',
        body: 'Estimated project durations depend on drying times, humidity, weather (for exterior jobs), wall moisture levels, and any additional repairs discovered during preparation. CoatCraft will communicate any schedule adjustments promptly.',
      },
      {
        id: 'payments-scope',
        title: 'Payments & Changes in Scope',
        body: 'Payment milestones are agreed directly in the written quotation prior to project commencement. Any extra rooms, texture walls, structural repairs, or paint-grade upgrades requested after work begins will be quoted and approved before execution.',
      },
      {
        id: 'terms-updates',
        title: 'Changes to These Terms',
        body: `We may update these terms occasionally to reflect service improvements. For questions about any project terms, call ${PHONE_DISPLAY}.`,
      },
    ],
  },
  '/warranty-policy': {
    eyebrow: 'Quality assurance',
    title: 'Warranty & Service Policy',
    updated: 'Last updated: December 2026',
    intro:
      'CoatCraft Painting Service stands behind the workmanship of our trained in-house crews across Hyderabad and Bengaluru with up to a 7-year service warranty on eligible full painting scopes.',
    sections: [
      {
        id: 'covered',
        title: 'What Is Covered',
        body: 'Eligible full interior and exterior repaint projects completed using CoatCraft-supplied materials and recommended preparation steps are covered against workmanship-related peeling, flaking, blistering, and premature coating failure during the agreed warranty period stated on your written quotation.',
      },
      {
        id: 'not-covered',
        title: 'What Is Not Covered',
        body: 'Warranty does not cover damage caused by active structural water seepage, plumbing leaks, roof dampness, external flooding, accidental scratches, nail holes, harsh chemical cleaners, fire, or customer-supplied paints that fail manufacturer specifications.',
      },
      {
        id: 'rescheduling',
        title: 'Cancellation & Rescheduling',
        body: 'Site visits are free and may be rescheduled anytime by calling us in advance. For confirmed painting jobs, please notify us before material dispatch or crew mobilization to avoid restocking deductions on custom-tinted paints.',
      },
      {
        id: 'warranty-claim',
        title: 'How to Raise a Warranty Request',
        body: `Simply call ${PHONE_DISPLAY} with your project name, address, and approximate completion date. Our supervisor will arrange an inspection and schedule necessary touch-ups under warranty terms.`,
      },
    ],
  },
}

export function PolicyPage({ route, onNavigate }) {
  const activePath = POLICY_CONTENT[route] ? route : '/privacy-policy'
  const doc = POLICY_CONTENT[activePath]

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="bg-bg text-ink pt-10 sm:pt-14 pb-20 sm:pb-24 theme-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
        {/* Clean Open Editorial Header */}
        <header className="max-w-3xl space-y-4 pb-8 border-b border-border">
          <div className="flex flex-wrap items-center gap-3">
            <p
              className="text-3xl text-accent leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {doc.eyebrow}
            </p>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-subtle border border-border text-[11px] font-semibold text-ink-subtle">
              {doc.updated}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink leading-tight">
            {doc.title}
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            {doc.intro}
          </p>
        </header>

        {/* Mobile Policy Switcher */}
        <div className="flex lg:hidden flex-wrap items-center gap-2">
          {POLICY_TABS.map((tab) => {
            const active = tab.path === activePath
            return (
              <button
                key={tab.path}
                type="button"
                onClick={() => onNavigate?.(tab.path)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-accent text-accent-contrast shadow-xs'
                    : 'bg-surface-subtle text-ink-muted hover:text-ink border border-border'
                }`}
              >
                <Icon name={tab.icon} className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* 2-Column Editorial Legal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            {/* Policy Menu */}
            <nav aria-label="Legal policies" className="space-y-2">
              <p className="px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-subtle mb-3">
                Policies
              </p>
              {POLICY_TABS.map((tab) => {
                const active = tab.path === activePath
                return (
                  <button
                    key={tab.path}
                    type="button"
                    onClick={() => onNavigate?.(tab.path)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl text-sm font-semibold transition cursor-pointer text-left ${
                      active
                        ? 'bg-accent-soft text-accent'
                        : 'text-ink-muted hover:text-ink hover:bg-surface-subtle'
                    }`}
                  >
                    <Icon name={tab.icon} className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* On This Page Jump Links */}
            <div className="space-y-2 pt-6 border-t border-border">
              <p className="px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-subtle mb-3">
                On This Page
              </p>
              <ul className="space-y-1">
                {doc.sections.map((section, idx) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className="w-full flex items-baseline gap-2.5 px-3 py-1.5 rounded-xl text-xs font-medium text-ink-muted hover:text-accent hover:bg-surface-subtle/70 transition cursor-pointer text-left"
                    >
                      <span className="text-[10px] font-bold text-ink-subtle tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{section.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Compact Help Box */}
            <div className="rounded-2xl bg-surface-subtle/80 border border-border p-5 space-y-2.5 theme-surface">
              <p className="text-xs font-bold text-ink">Questions about our policies?</p>
              <p className="text-xs text-ink-muted leading-relaxed">
                Speak directly with our Hyderabad &amp; Bengaluru team.
              </p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 text-xs font-bold text-accent hover:underline tabular-nums pt-0.5"
              >
                <Icon name="phone" className="w-3.5 h-3.5" />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </aside>

          {/* Right Open Reading Column */}
          <article key={activePath} className="hero-enter lg:col-span-8 divide-y divide-border/70">
            {doc.sections.map((section, idx) => (
              <div
                key={section.id}
                id={section.id}
                className="scroll-mt-24 py-7 first:pt-0 last:pb-0 space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-accent/10 text-accent text-xs font-extrabold tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-ink">
                    {section.title}
                  </h2>
                </div>
                <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.75] pl-10">
                  {section.body}
                </p>
              </div>
            ))}
          </article>
        </div>
      </div>
    </section>
  )
}
