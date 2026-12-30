export const PHONE_DISPLAY = '+91 94946 13601'
export const PHONE_HREF = 'tel:+919494613601'

export const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#areas', label: 'Areas' },
  { href: '#quote', label: 'Contact' },
]

export const HERO_TILES = [
  {
    id: 'exterior',
    title: 'Exterior painting',
    subtitle: 'Trained facade coating crew',
    bg: 'var(--pastel-mint)',
    image: '/images/cat-exterior.jpg',
    alt: 'Professional exterior painter applying weatherproof coating on stucco wall',
    href: '#services',
    cta: 'View service',
  },
  {
    id: 'texture',
    title: 'Texture & plaster',
    subtitle: 'Hand-troweled wall artisans',
    bg: 'var(--pastel-lavender)',
    image: '/images/cat-texture.jpg',
    alt: 'Artisan painter applying limewash plaster texture with steel trowel',
    href: '#projects',
    cta: 'See work',
  },
  {
    id: 'color',
    title: 'Site consultation',
    subtitle: 'Daylight shade matching visit',
    bg: 'var(--pastel-blush)',
    image: '/images/cat-color.jpg',
    alt: 'Painting specialist checking shade cards against natural wall light',
    href: '#quote',
    cta: 'Book visit',
  },
  {
    id: 'cabinet',
    title: 'Door & trim service',
    subtitle: 'Precision masking & spraying',
    bg: 'var(--pastel-sky)',
    image: '/images/cat-cabinet.jpg',
    alt: 'Painter edging crisp trim line along masked white door frame',
    href: '#quote',
    cta: 'Book service',
  },
]

export const PROMISES = [
  { icon: 'roller', title: 'Trained In-House Crew', text: 'Uniformed, background-checked painters' },
  { icon: 'shield', title: '7-Year Service Warranty', text: 'Peel, crack & blister coverage' },
  { icon: 'palette', title: 'Free Site Inspection', text: 'Moisture check & daylight shade test' },
  { icon: 'sparkles', title: 'Zero-Mess Handover', text: 'Full masking & post-job cleanup' },
]

export const SERVICES = [
  {
    id: 'interior',
    title: 'Interior Wall & Ceiling',
    description:
      'Clean-line rolling, crisp ceiling cut-ins, low-VOC zero-odor coatings, and careful masking of floors and furniture.',
    meta: 'Low-VOC • 2–3 Day Turnaround',
    icon: 'roller',
  },
  {
    id: 'exterior',
    title: 'Exterior Weather Shield',
    description:
      'UV-resistant elastomeric and acrylic systems designed to handle sun, monsoon moisture, and seasonal expansion.',
    meta: '7-Year Finish Warranty',
    icon: 'sun',
  },
  {
    id: 'cabinets',
    title: 'Cabinet & Millwork',
    description:
      'Factory-smooth sprayed enamel finishes for kitchen cabinets, doors, wardrobes, and built-in architectural trim.',
    meta: 'Fine-Finish HVLP Spray',
    icon: 'layers',
  },
  {
    id: 'accent',
    title: 'Accent & Textured Walls',
    description:
      'Limewash, Venetian plaster, subtle geometric taping, and curated feature walls that anchor your space.',
    meta: 'Artisan Hand-Applied',
    icon: 'sparkles',
  },
  {
    id: 'consultation',
    title: 'Color Consultation',
    description:
      'In-home swatch testing under morning and evening light so your chosen highlight and neutral tones feel effortless.',
    meta: 'Complimentary with Booking',
    icon: 'palette',
  },
  {
    id: 'commercial',
    title: 'Commercial & Studios',
    description:
      'After-hours scheduling, durable scrubbable coatings, and consistent brand accent matching for offices and retail.',
    meta: 'Weekend & Night Crews',
    icon: 'building',
  },
]

export const FINISH_GUIDE = [
  {
    id: 'matte',
    name: 'Matte / Flat',
    sheen: '0–5% Sheen',
    washability: 'Moderate',
    bestFor: 'Ceilings, formal living rooms, adult bedrooms',
    summary:
      'Absorbs light softly to conceal minor drywall imperfections and give calm, velvety depth to neutral walls.',
    barWidth: '18%',
  },
  {
    id: 'eggshell',
    name: 'Eggshell',
    sheen: '10–25% Sheen',
    washability: 'Good',
    bestFor: 'Living spaces, dining rooms, hallways',
    summary:
      'Our most popular architectural finish—delivers a subtle glow while resisting everyday scuffs and fingerprints.',
    barWidth: '42%',
  },
  {
    id: 'satin',
    name: 'Satin',
    sheen: '25–40% Sheen',
    washability: 'High',
    bestFor: 'Kitchens, bathrooms, kids’ rooms, stairwells',
    summary:
      'A silky pearl-like finish built for humid spaces and high-touch corridors that need regular wiping.',
    barWidth: '68%',
  },
  {
    id: 'semigloss',
    name: 'Semi-Gloss',
    sheen: '40–65% Sheen',
    washability: 'Very High',
    bestFor: 'Doors, baseboards, window frames, cabinetry',
    summary:
      'Hard, luminous enamel coating that frames matte or eggshell walls with crisp contrast and effortless cleaning.',
    barWidth: '90%',
  },
]

export const PROJECTS = [
  {
    id: 'p1',
    title: 'Interior Wall Painting Service',
    location: 'Surface Prep + 2 Coats',
    category: 'Interior',
    finish: 'Matte Finish · 3 Days',
    area: '1,450 sq ft',
    image: '/images/hero-interior.jpg',
    swatchPrimary: '#ede6de',
    swatchAccent: '#e31e24',
    swatchTrim: '#1e3a5f',
    note: 'Complete dust-free sanding, crack filling, primer coat, crisp masking, and two uniform matte finish coats by our trained crew.',
    scope: [
      'Full floor & fixture masking',
      'Moisture & crack inspection',
      'Putty leveling & primer coat',
      '2 uniform low-VOC finish coats',
    ],
  },
  {
    id: 'p2',
    title: 'Exterior Facade Coating Service',
    location: 'Weatherproof Protection',
    category: 'Exterior',
    finish: 'Elastomeric Shield · 5 Days',
    area: '3,200 sq ft',
    image: '/images/cat-exterior.jpg',
    swatchPrimary: '#f1f3f5',
    swatchAccent: '#00aeef',
    swatchTrim: '#1e3a5f',
    note: 'Pressure wash cleaning, damp-proof crack sealing, exterior primer, and UV-resistant weather shield rolling for lasting facade protection.',
    scope: [
      'High-pressure surface wash',
      'Crack & damp-spot sealing',
      'Anti-algal exterior primer',
      '2 weather-shield masonry coats',
    ],
  },
  {
    id: 'p3',
    title: 'Door & Trim Enamel Service',
    location: 'Precision Masking & Brush',
    category: 'Interior',
    finish: 'Satin Enamel · 2 Days',
    area: '620 sq ft',
    image: '/images/projects/project-3.jpg',
    swatchPrimary: '#f4f2ec',
    swatchAccent: '#00a651',
    swatchTrim: '#1e3a5f',
    note: 'Smooth sanding, wood primer, crisp painter’s tape masking, and silky satin enamel coating on doors, moldings, and frames.',
    scope: [
      'Hardware masking & protection',
      'Fine-grit wood sanding',
      'Stain-blocking wood primer',
      '2 smooth satin enamel coats',
    ],
  },
  {
    id: 'p4',
    title: 'Limewash & Texture Application',
    location: 'Hand-Troweled Wall Crew',
    category: 'Commercial',
    finish: 'Mineral Plaster · 4 Days',
    area: '2,100 sq ft',
    image: '/images/projects/project-4.jpg',
    swatchPrimary: '#eceae4',
    swatchAccent: '#f7941d',
    swatchTrim: '#1e3a5f',
    note: 'Artisan-applied limewash and subtle textured plaster finishes designed to add depth and character to feature walls.',
    scope: [
      'Base wall skim-coat prep',
      'Custom texture sample approval',
      'Hand-troweled mineral layers',
      'Protective matte sealer coat',
    ],
  },
  {
    id: 'p5',
    title: 'Feature Wall Coating Service',
    location: 'Razor-Sharp Cut-Lines',
    category: 'Interior',
    finish: 'Low-Sheen Silk · 1–2 Days',
    area: '980 sq ft',
    image: '/images/projects/project-5.jpg',
    swatchPrimary: '#ede9ec',
    swatchAccent: '#662d91',
    swatchTrim: '#1e3a5f',
    note: 'Single or multi-wall accent painting with laser-straight tape lines, even sheen rolling, and zero-mess handover.',
    scope: [
      'Daylight shade matching check',
      'Laser-aligned masking tape',
      '2 even low-sheen silk coats',
      'Clean tape peel & inspection',
    ],
  },
  {
    id: 'p6',
    title: 'Commercial Studio Repainting',
    location: 'Weekend & Night Crew',
    category: 'Commercial',
    finish: 'Scrubbable Satin · 4 Days',
    area: '4,500 sq ft',
    image: '/images/projects/project-6.jpg',
    swatchPrimary: '#eef0f2',
    swatchAccent: '#ec008c',
    swatchTrim: '#1e3a5f',
    note: 'Low-odor, fast-drying repainting executed after business hours with full workspace protection and minimal downtime.',
    scope: [
      'After-hours crew scheduling',
      'Zero-odor quick-dry coatings',
      'High-traffic scuff protection',
      'Same-week spotless handover',
    ],
  },
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Walkthrough & Light Check',
    description:
      'We inspect every wall, crack, and moisture spot—and test highlight swatches in your natural lighting.',
  },
  {
    step: '02',
    title: 'Masking & Surface Prep',
    description:
      'Floors, fixtures, and furniture are sealed. We sand, patch, caulk gaps, and apply the right primer coat.',
  },
  {
    step: '03',
    title: 'Precision Coating',
    description:
      'Two uniform finish coats applied with crisp laser-straight lines, proper dry times, and zero mess.',
  },
  {
    step: '04',
    title: 'Final Inspection & Warranty',
    description:
      'Together we review every room under bright light, hand over touch-up paint, and activate your warranty.',
  },
]

export const SERVICE_AREAS = [
  { name: 'Gachibowli', zone: 'West', lat: 17.4401, lng: 78.3489 },
  { name: 'HITEC City', zone: 'West', lat: 17.4435, lng: 78.3772 },
  { name: 'Kondapur', zone: 'West', lat: 17.4622, lng: 78.3568 },
  { name: 'Madhapur', zone: 'West', lat: 17.4483, lng: 78.3915 },
  { name: 'Miyapur', zone: 'West', lat: 17.4969, lng: 78.3614 },
  { name: 'Kukatpally', zone: 'West', lat: 17.4948, lng: 78.3996 },
  { name: 'KPHB Colony', zone: 'West', lat: 17.4849, lng: 78.3894 },
  { name: 'Chanda Nagar', zone: 'West', lat: 17.4942, lng: 78.3275 },
  { name: 'Banjara Hills', zone: 'Central', lat: 17.4156, lng: 78.4347 },
  { name: 'Jubilee Hills', zone: 'Central', lat: 17.4326, lng: 78.4071 },
  { name: 'Begumpet', zone: 'Central', lat: 17.4447, lng: 78.4664 },
  { name: 'Ameerpet', zone: 'Central', lat: 17.4375, lng: 78.4482 },
  { name: 'Secunderabad', zone: 'Central', lat: 17.4399, lng: 78.4983 },
  { name: 'Somajiguda', zone: 'Central', lat: 17.4239, lng: 78.4596 },
  { name: 'Suchitra', zone: 'East & North', lat: 17.4964, lng: 78.4772 },
  { name: 'Kompally', zone: 'East & North', lat: 17.5378, lng: 78.4867 },
  { name: 'Pragati Nagar', zone: 'East & North', lat: 17.5159, lng: 78.3945 },
  { name: 'Uppal', zone: 'East & North', lat: 17.3984, lng: 78.5583 },
  { name: 'LB Nagar', zone: 'East & North', lat: 17.3457, lng: 78.5522 },
  { name: 'Alwal', zone: 'East & North', lat: 17.5034, lng: 78.5082 },
]

export const TESTIMONIALS = [
  {
    quote:
      'They helped us keep 90% of the apartment in a calm warm white and use just one terracotta highlight wall. The cut-lines around our ceiling beams look razor sharp.',
    name: 'Ananya Rao',
    role: 'Homeowner, 3BHK Renovation',
  },
  {
    quote:
      'Our entire studio was repainted over one weekend without a single paint drop on the floors or lingering odor on Monday morning.',
    name: 'Rohan Mehta',
    role: 'Founder, Studio Nine',
  },
  {
    quote:
      'The exterior weather-shield finish still looks fresh after two heavy monsoons. Punctual crew and clear daily updates from the team lead.',
    name: 'Meera Nair',
    role: 'Villa Owner',
  },
]
