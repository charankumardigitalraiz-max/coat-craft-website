import { HERO_TILES } from '../data/content'

export function HeroMasonry() {
  return (
    <section
      aria-label="Painting service categories"
      className="p-2.5 lg:h-[calc(100svh-5rem)] lg:min-h-[520px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5 lg:h-full">
        {/* Large Left Pastel Tile */}
        <article
          className="hero-enter relative overflow-hidden min-h-[380px] sm:min-h-[440px] lg:min-h-0 lg:h-full flex items-center"
          style={{ backgroundColor: 'var(--pastel-peach)' }}
        >
          <img
            src="/images/hero-interior.jpg"
            alt="Professional house painter rolling smooth matte paint onto an interior wall"
            className="absolute inset-0 w-full h-full object-cover object-right select-none pointer-events-none"
          />
          <div
            className="absolute inset-y-0 left-0 w-3/4 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, #fae2d2 0%, rgba(250,226,210,0.94) 52%, rgba(250,226,210,0) 100%)',
            }}
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-md px-8 sm:px-12 xl:px-16 py-8 space-y-4 text-[#111111]">
            <h1
              className="text-5xl sm:text-6xl xl:text-7xl leading-[0.95] font-normal text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Interior painting
            </h1>
            <p className="text-sm leading-relaxed text-[#444444] max-w-xs">
              End-to-end professional painting service — moisture checks, dust-free prep,
              full masking, crisp two-coat application, and spotless handover.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-6">
              <a href="#quote" className="ashion-link text-[#111111]">
                Book site visit
              </a>
              <a
                href="#services"
                className="text-xs font-semibold uppercase tracking-[0.06em] text-[#444444] hover:text-[#111111] transition"
              >
                Our services →
              </a>
            </div>
          </div>
        </article>

        {/* Right 2x2 Pastel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-rows-2 gap-2.5 lg:h-full">
          {HERO_TILES.map((tile, idx) => (
            <article
              key={tile.id}
              className="hero-enter relative overflow-hidden min-h-[220px] sm:min-h-[240px] lg:min-h-0 lg:h-full flex items-center group"
              style={{
                backgroundColor: tile.bg,
                animationDelay: `${110 + idx * 85}ms`,
              }}
            >
              <img
                src={tile.image}
                alt={tile.alt}
                className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-500 group-hover:scale-105 select-none pointer-events-none"
              />
              <div
                className="absolute inset-y-0 left-0 w-2/3 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, ${tile.bg} 0%, ${tile.bg} 45%, transparent 100%)`,
                }}
                aria-hidden="true"
              />
              <div className="relative z-10 px-6 xl:px-8 py-5 text-[#111111] max-w-[66%]">
                <h2 className="text-lg sm:text-xl xl:text-2xl font-bold tracking-tight leading-snug text-[#111111]">
                  {tile.title}
                </h2>
                <p className="text-xs text-[#4a4a4a] mt-1 mb-3">{tile.subtitle}</p>
                <a href={tile.href} className="ashion-link text-[#111111]">
                  {tile.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
