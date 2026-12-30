import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect, useMemo, useRef, useState } from 'react'
import { PHONE_DISPLAY, PHONE_HREF, SERVICE_AREAS } from '../data/content'
import { Icon } from './Icons'
import { ScrollReveal } from './ScrollReveal'

const ZONE_META = {
  West: {
    label: 'West',
    color: '#e31e24',
    center: [17.468, 78.368],
    radius: 5600,
  },
  Central: {
    label: 'Central',
    color: '#0077b6',
    center: [17.432, 78.452],
    radius: 4800,
  },
  'East & North': {
    label: 'East & North',
    color: '#00a651',
    center: [17.462, 78.51],
    radius: 9500,
  },
}

const ZONES = ['All', 'West', 'Central', 'East & North']
const ALL_BOUNDS = L.latLngBounds(SERVICE_AREAS.map((a) => [a.lat, a.lng]))

function makePinIcon(color, isActive) {
  const w = isActive ? 36 : 24
  const h = isActive ? 46 : 31
  return L.divIcon({
    className: 'coatcraft-pin',
    html: `<div style="position:relative;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;">
      ${
        isActive
          ? `<span class="coatcraft-pin-active" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:14px;height:14px;border-radius:9999px;background:${color}44;"></span>`
          : ''
      }
      <svg width="${w}" height="${h}" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 3px 6px rgba(15,23,42,0.32));transition:transform 200ms ease;">
        <path d="M14 1C7.373 1 2 6.373 2 13c0 8.25 12 21.5 12 21.5S26 21.25 26 13C26 6.373 20.627 1 14 1Z" fill="${color}" stroke="#ffffff" stroke-width="2.2"/>
        <circle cx="14" cy="13" r="${isActive ? 5.2 : 4.2}" fill="#ffffff"/>
      </svg>
    </div>`,
    iconSize: [w, h],
    iconAnchor: [w / 2, h - 2],
    popupAnchor: [0, -h],
  })
}

export function ServiceAreasSection({ mode = 'light' }) {
  const [activeZone, setActiveZone] = useState('All')
  const [search, setSearch] = useState('')
  const [selectedArea, setSelectedArea] = useState(null)

  const mapContainerRef = useRef(null)
  const mapRef = useRef(null)
  const tileLayerRef = useRef(null)
  const markersLayerRef = useRef(null)

  const filteredAreas = useMemo(() => {
    const query = search.trim().toLowerCase()
    return SERVICE_AREAS.filter((area) => {
      const zoneMatch = activeZone === 'All' || area.zone === activeZone
      const textMatch = !query || area.name.toLowerCase().includes(query)
      return zoneMatch && textMatch
    })
  }, [activeZone, search])

  // Initialize Leaflet map framing ALL 20 Hyderabad service pins cleanly
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    const map = L.map(mapContainerRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: false,
    })

    const fitAll = () => {
      map.invalidateSize()
      map.fitBounds(ALL_BOUNDS, {
        paddingTopLeft: [42, 54],
        paddingBottomRight: [42, 72],
        maxZoom: 11,
      })
    }

    fitAll()
    const sizeTimer = setTimeout(fitAll, 180)

    markersLayerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    return () => {
      clearTimeout(sizeTimer)
      map.remove()
      mapRef.current = null
      tileLayerRef.current = null
      markersLayerRef.current = null
    }
  }, [])

  // Ultra-clean zero-API-key Esri Light Gray Canvas (minimal Apple/Airbnb style)
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current)
    }

    tileLayerRef.current = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 16,
        className: mode === 'dark' ? 'coatcraft-dark-tiles' : '',
      }
    ).addTo(map)
  }, [mode])

  // Render exact color-coded markers with clean tooltips
  useEffect(() => {
    const layer = markersLayerRef.current
    if (!layer) return

    layer.clearLayers()

    filteredAreas.forEach((area) => {
      const meta = ZONE_META[area.zone]
      const isActive = selectedArea?.name === area.name
      const marker = L.marker([area.lat, area.lng], {
        icon: makePinIcon(meta.color, isActive),
        zIndexOffset: isActive ? 500 : 0,
      })

      marker.bindTooltip(area.name, {
        direction: 'top',
        offset: [0, isActive ? -44 : -30],
        permanent: isActive,
        className: 'coatcraft-tooltip',
      })

      marker.on('click', () => {
        setSelectedArea(area)
        mapRef.current?.flyTo([area.lat, area.lng], 13, { duration: 0.65 })
      })

      marker.addTo(layer)
    })
  }, [filteredAreas, selectedArea])

  const handleSelectArea = (area) => {
    setSelectedArea(area)
    const map = mapRef.current
    if (!map) return
    map.stop()
    map.invalidateSize()
    map.flyTo([area.lat, area.lng], 13, { duration: 0.65 })
  }

  const handleZoneChange = (zone) => {
    setActiveZone(zone)
    setSelectedArea(null)
    const map = mapRef.current
    if (!map) return
    map.stop()

    if (zone === 'All') {
      map.flyToBounds(ALL_BOUNDS, {
        paddingTopLeft: [42, 54],
        paddingBottomRight: [42, 72],
        maxZoom: 11,
        duration: 0.7,
      })
      return
    }

    const zoneAreas = SERVICE_AREAS.filter((a) => a.zone === zone)
    if (zoneAreas.length > 0) {
      const bounds = L.latLngBounds(zoneAreas.map((a) => [a.lat, a.lng]))
      map.flyToBounds(bounds, {
        paddingTopLeft: [48, 60],
        paddingBottomRight: [48, 72],
        maxZoom: 13,
        duration: 0.7,
      })
    }
  }

  const handleResetView = () => {
    setActiveZone('All')
    setSearch('')
    setSelectedArea(null)
    const map = mapRef.current
    if (!map) return
    map.stop()
    map.flyToBounds(ALL_BOUNDS, {
      paddingTopLeft: [42, 54],
      paddingBottomRight: [42, 72],
      maxZoom: 11,
      duration: 0.7,
    })
  }

  const focusPlace = selectedArea ?? filteredAreas[0] ?? SERVICE_AREAS[0]
  const activeColor = ZONE_META[focusPlace.zone]?.color ?? '#e31e24'
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${focusPlace.name}, Hyderabad`
  )}`

  return (
    <section
      id="areas"
      className="bg-bg py-16 sm:py-20 theme-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header + Zone Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <ScrollReveal variant="left">
            <p
              className="text-3xl text-accent leading-none mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Hyderabad coverage map
            </p>
            <h2 className="ashion-section-title text-2xl sm:text-3xl text-ink">
              Service Areas
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="right">
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-surface-subtle border border-border"
              role="group"
              aria-label="Filter service zones"
            >
              {ZONES.map((zone) => {
                const isActive = zone === activeZone
                const dotColor = zone === 'All' ? null : ZONE_META[zone].color
                return (
                  <button
                    key={zone}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleZoneChange(zone)}
                    className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? 'bg-accent text-accent-contrast shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {dotColor && (
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: isActive ? '#ffffff' : dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{zone}</span>
                  </button>
                )
              })}
            </div>
          </ScrollReveal>
        </div>

        {/* Balanced Split: Searchable Area Directory + Wide City Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Panel */}
          <ScrollReveal
            variant="left"
            className="lg:col-span-4 rounded-3xl border border-border bg-surface-subtle/60 p-5 sm:p-6 flex flex-col justify-between gap-5 theme-surface"
          >
            <div className="space-y-4">
              {/* Quick Search Box */}
              <div className="relative">
                <input
                  id="service-area-search"
                  name="serviceAreaSearch"
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setSelectedArea(null)
                  }}
                  placeholder="Search area (e.g. Madhapur, Uppal)..."
                  aria-label="Search service area"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-border bg-surface text-xs font-medium text-ink placeholder:text-ink-subtle focus:border-accent transition"
                />
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle">
                  <Icon name="map-pin" className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold uppercase tracking-[0.1em] text-ink-subtle">
                  {activeZone === 'All' ? 'All Covered Zones' : `${activeZone} Zone`}
                </span>
                <span className="font-bold text-ink tabular-nums">
                  {filteredAreas.length} Pins
                </span>
              </div>

              {filteredAreas.length === 0 ? (
                <p className="text-xs text-ink-muted py-4">
                  No exact match. Call us below — our crews also cover nearby suburbs.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {filteredAreas.map((area) => {
                    const meta = ZONE_META[area.zone]
                    const isActive = selectedArea?.name === area.name
                    return (
                      <button
                        key={area.name}
                        type="button"
                        onClick={() => handleSelectArea(area)}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                          isActive
                            ? 'text-white border-transparent shadow-sm scale-[1.03]'
                            : 'bg-surface border-border text-ink hover:border-border-strong'
                        }`}
                        style={isActive ? { backgroundColor: meta.color } : undefined}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: isActive ? '#ffffff' : meta.color }}
                          aria-hidden="true"
                        />
                        <span>{area.name}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Active Pin Info & Direct Call */}
            <div className="pt-4 border-t border-border space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p
                    className="text-[10px] font-bold uppercase tracking-[0.1em]"
                    style={{ color: activeColor }}
                  >
                    {selectedArea ? `Focused · ${focusPlace.zone}` : 'Serving All Hyderabad'}
                  </p>
                  <p className="text-base font-bold text-ink leading-tight mt-0.5">
                    {selectedArea ? `${focusPlace.name}, Hyderabad` : '20+ Active Locations'}
                  </p>
                </div>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold text-accent hover:underline shrink-0"
                >
                  Open Map ↗
                </a>
              </div>

              <a
                href={PHONE_HREF}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-accent text-accent-contrast text-xs font-bold shadow-xs hover:bg-accent-hover transition tabular-nums"
              >
                <Icon name="phone" className="w-3.5 h-3.5" />
                <span>Call Crew · {PHONE_DISPLAY}</span>
              </a>
            </div>
          </ScrollReveal>

          {/* Right Wide Interactive Map */}
          <ScrollReveal variant="right" delay={70} className="lg:col-span-8">
            <div className="relative h-[440px] lg:h-full lg:min-h-[480px] rounded-3xl overflow-hidden border border-border shadow-md bg-surface theme-surface">
              <div
                ref={mapContainerRef}
                className="w-full h-full z-0"
                aria-label="Interactive map showing all 20 CoatCraft painting service locations across Hyderabad"
              />

              {/* Top-Right Reset View Button */}
              <button
                type="button"
                onClick={handleResetView}
                className="absolute top-3 right-3 z-[400] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface/95 backdrop-blur-md border border-border shadow-sm text-[11px] font-bold text-ink hover:border-accent hover:text-accent transition cursor-pointer theme-surface"
              >
                <Icon name="map-pin" className="w-3.5 h-3.5" />
                <span>Full City View</span>
              </button>

              {/* Floating Zone Legend + Clean Attribution (avoids Call Now overlap) */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-[400] inline-flex flex-wrap items-center gap-3 px-3.5 py-2 rounded-full bg-surface/94 backdrop-blur-md border border-border shadow-sm text-[11px] font-semibold text-ink theme-surface">
                {Object.values(ZONE_META).map((meta) => (
                  <span key={meta.label} className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: meta.color }}
                      aria-hidden="true"
                    />
                    <span>{meta.label}</span>
                  </span>
                ))}
                <span className="w-px h-3 bg-border" aria-hidden="true" />
                <span className="text-[10px] font-medium text-ink-subtle">
                  Tiles &copy; Esri
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
