import { useEffect, useState } from 'react'
import { PROJECTS } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const PROJECT_CATEGORIES = ['All', 'Interior', 'Exterior', 'Commercial']

export function ProjectsSection({ onRequestQuote }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory)

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const handleBookService = (project) => {
    setSelectedProject(null)
    onRequestQuote?.(`${project.title} (${project.finish}, ~${project.area})`)
  }

  return (
    <section
      id="projects"
      className="py-20 theme-surface"
      style={{
        backgroundColor: 'color-mix(in oklab, var(--accent) 8%, var(--surface-subtle))',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Magazine Gallery Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p
              className="text-3xl text-accent leading-none mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Portfolio gallery
            </p>
            <h2 className="ashion-section-title text-2xl sm:text-3xl text-ink">
              Our Painting Work
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-surface border border-border"
            role="group"
            aria-label="Filter painting services"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = category === activeCategory
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.06em] transition cursor-pointer ${
                    active
                      ? 'bg-accent text-accent-contrast shadow-xs'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Full-Width Bento Grid — zero empty gaps on any filter tab */}
        {(() => {
          const count = filteredProjects.length
          const gridClass =
            count === 1
              ? 'grid-cols-1 auto-rows-[340px] sm:auto-rows-[420px]'
              : count === 2
              ? 'grid-cols-1 md:grid-cols-2 auto-rows-[300px] sm:auto-rows-[360px]'
              : count === 3
              ? 'grid-cols-1 md:grid-cols-3 auto-rows-[300px] sm:auto-rows-[340px]'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[250px]'

          return (
            <div className={`grid ${gridClass} gap-4`}>
              {filteredProjects.map((project, idx) => {
                const isHeroFeature = activeCategory === 'All' && idx === 0
                const isWide = activeCategory === 'All' && idx === 5
                const showDescription = isHeroFeature || count <= 2
                const spanClass = isHeroFeature
                  ? 'md:col-span-2 lg:col-span-2 lg:row-span-2'
                  : isWide
                  ? 'md:col-span-2 lg:col-span-2'
                  : ''

                return (
                  <ScrollReveal
                    key={`${activeCategory}-${project.id}`}
                    variant={idx % 2 === 0 ? 'scale' : 'up'}
                    delay={idx * 65}
                    className={spanClass}
                  >
                    <article
                      onClick={() => setSelectedProject(project)}
                      className="group relative h-full w-full rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-xl transition-shadow duration-500"
                    >
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.location}`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      />

                      <div
                        className="absolute inset-0 transition-opacity duration-300"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(12,24,42,0.08) 0%, rgba(12,24,42,0.22) 45%, rgba(12,24,42,0.86) 100%)',
                        }}
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex items-center justify-between p-4">
                        <span
                          className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-xs"
                          style={{ backgroundColor: project.swatchAccent }}
                        >
                          {project.category}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white/90 text-[#111111] flex items-center justify-center opacity-0 -translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                          <Icon name="arrow-right" className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 text-white">
                        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/75">
                          {project.finish} · {project.area}
                        </p>
                        <h3
                          className={`font-bold tracking-tight leading-snug mt-0.5 ${
                            isHeroFeature || count === 1
                              ? 'text-2xl sm:text-3xl'
                              : count === 2
                              ? 'text-xl sm:text-2xl'
                              : 'text-lg'
                          }`}
                        >
                          {project.title}
                        </h3>
                        {showDescription && (
                          <p className="text-sm text-white/80 mt-2 max-w-xl line-clamp-2">
                            {project.note}
                          </p>
                        )}
                      </div>
                    </article>
                  </ScrollReveal>
                )
              })}
            </div>
          )
        })()}
      </div>

      {/* Service Scope Quick-View Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-border bg-surface shadow-2xl overflow-hidden theme-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close service scope"
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/95 text-[#111111] shadow-sm flex items-center justify-center hover:bg-accent hover:text-accent-contrast transition cursor-pointer"
              >
                <Icon name="close" className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                  style={{ color: selectedProject.swatchAccent }}
                >
                  {selectedProject.category} · {selectedProject.area}
                </p>
                <h3
                  id="project-modal-title"
                  className="text-xl font-bold text-ink mt-1"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">
                  {selectedProject.note}
                </p>
              </div>

              <div className="rounded-2xl bg-surface-subtle border border-border p-4 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  What&apos;s Included
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink-muted">
                  {selectedProject.scope.map((step) => (
                    <li key={step} className="flex items-center gap-2">
                      <span
                        className="shrink-0"
                        style={{ color: selectedProject.swatchAccent }}
                      >
                        <Icon name="check" className="w-3.5 h-3.5" />
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                <span className="text-xs font-medium text-ink-muted">
                  Timeline: <strong className="text-ink">{selectedProject.finish}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleBookService(selectedProject)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-accent-contrast text-xs font-semibold uppercase tracking-[0.08em] hover:bg-accent-hover transition cursor-pointer"
                >
                  <span>Book This Service</span>
                  <Icon name="arrow-right" className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
