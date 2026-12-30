import { useId } from 'react'

export function Logo({ inverted = false, size = 'md' }) {
  const gradId = useId()
  const iconSize = size === 'lg' ? 'w-11 h-11' : 'w-9 h-9'
  const textSize = size === 'lg' ? 'text-4xl' : 'text-3xl sm:text-[34px]'
  const handleColor = inverted ? '#ffffff' : 'currentColor'

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 group">
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={`${iconSize} shrink-0 transition-transform duration-300 group-hover:scale-105`}
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="6" x2="36" y2="26" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e31e24" />
            <stop offset="22%" stopColor="#f7941d" />
            <stop offset="44%" stopColor="#00a651" />
            <stop offset="68%" stopColor="#00aeef" />
            <stop offset="86%" stopColor="#662d91" />
            <stop offset="100%" stopColor="#ec008c" />
          </linearGradient>
        </defs>

        {/* Soft multi-color paint stroke behind roller */}
        <rect
          x="5"
          y="16"
          width="11"
          height="19"
          rx="5.5"
          fill={`url(#${gradId})`}
          fillOpacity="0.22"
        />
        <rect
          x="14"
          y="16"
          width="8"
          height="13"
          rx="4"
          fill="#00aeef"
          fillOpacity="0.22"
        />

        {/* Spectrum paint roller drum */}
        <rect
          x="4"
          y="5"
          width="28"
          height="12"
          rx="4"
          fill={`url(#${gradId})`}
        />
        {/* Crisp top highlight sheen */}
        <rect
          x="7"
          y="7.5"
          width="22"
          height="2.5"
          rx="1.25"
          fill="#ffffff"
          fillOpacity="0.45"
        />

        {/* Curved roller wire frame */}
        <path
          d="M32 11 H36.5 C38.5 11 40 12.5 40 14.5 V19.5 C40 21.5 38.5 23 36.5 23 H24 C22 23 20.5 24.5 20.5 26.5 V28"
          stroke={handleColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Handle */}
        <rect
          x="17"
          y="27.5"
          width="7"
          height="12.5"
          rx="3.5"
          fill={handleColor}
        />

        {/* Tiny joyful paint drop accents */}
        <circle cx="34" cy="31" r="2.2" fill="#f7941d" />
        <circle cx="38.5" cy="35.5" r="1.6" fill="#00a651" />
      </svg>

      <span
        className={`${textSize} leading-none tracking-normal ${
          inverted ? 'text-white' : 'text-ink'
        }`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        CoatCraft<span className="text-accent">.</span>
      </span>
    </span>
  )
}
