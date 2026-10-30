/**
 * 20+ Vector Subjects for Fact Posts (Clean, Detailed Vector Illustrations)
 * Each subject includes:
 *  - Main subject SVG art
 *  - Circular zoom inset showing high-magnification internal detail
 *  - Connecting indicator line/arrow to the feature
 *  - Zoom detail label
 */

export const FACT_ILLUSTRATIONS = {
  'honey-bee': {
    title: 'Honey Bee & Hexagonal Comb',
    zoomLabel: '3000-YEAR WAX SEAL',
    matchTerms: ['honey', 'bee', 'honeycomb'],
    renderMain: () => `
      <g id="art-honey-bee">
        <!-- Hexagonal honeycomb lattice backdrop -->
        <g stroke="#d97706" stroke-width="2" fill="#78350f" fill-opacity="0.3" opacity="0.6">
          <polygon points="340,380 370,360 400,380 400,420 370,440 340,420" />
          <polygon points="400,380 430,360 460,380 460,420 430,440 400,420" />
          <polygon points="460,380 490,360 520,380 520,420 490,440 460,420" />
          <polygon points="520,380 550,360 580,380 580,420 550,440 520,420" />
          <polygon points="370,440 400,420 430,440 430,480 400,500 370,480" />
          <polygon points="430,440 460,420 490,440 490,480 460,500 430,480" fill="#f59e0b" fill-opacity="0.5" />
          <polygon points="490,440 520,420 550,440 550,480 520,500 490,480" />
          <polygon points="550,440 580,420 610,440 610,480 580,500 550,480" />
          <polygon points="610,440 640,420 670,440 670,480 640,500 610,480" />
        </g>
        <!-- Honey Bee Body -->
        <g transform="translate(540, 470)">
          <!-- Wings -->
          <ellipse cx="-45" cy="-60" rx="65" ry="25" transform="rotate(-35 -45 -60)" fill="#bae6fd" fill-opacity="0.6" stroke="#38bdf8" stroke-width="2" />
          <ellipse cx="45" cy="-60" rx="65" ry="25" transform="rotate(35 45 -60)" fill="#bae6fd" fill-opacity="0.6" stroke="#38bdf8" stroke-width="2" />
          <!-- Abdomen with yellow/black stripes -->
          <ellipse cx="0" cy="30" rx="42" ry="60" fill="#fbbf24" stroke="#d97706" stroke-width="3" />
          <path d="M-36,5 Q0,10 36,5 L38,20 Q0,26 -38,20 Z" fill="#18181b" />
          <path d="M-34,35 Q0,40 34,35 L30,50 Q0,56 -30,50 Z" fill="#18181b" />
          <path d="M-22,65 Q0,70 22,65 L10,80 Q0,84 -10,80 Z" fill="#18181b" />
          <!-- Thorax & Head -->
          <circle cx="0" cy="-30" r="34" fill="#78350f" stroke="#b45309" stroke-width="3" />
          <circle cx="0" cy="-60" r="22" fill="#1c1917" />
          <!-- Compound Eyes -->
          <ellipse cx="-14" cy="-62" rx="6" ry="12" fill="#000000" stroke="#fef08a" stroke-width="1.5" />
          <ellipse cx="14" cy="-62" rx="6" ry="12" fill="#000000" stroke="#fef08a" stroke-width="1.5" />
          <!-- Antennae -->
          <path d="M-8,-78 Q-24,-105 -35,-95" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" />
          <path d="M8,-78 Q24,-105 35,-95" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" />
        </g>
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#451a03" />
        <!-- Microscopic view of wax hexagon barrier holding eternal liquid honey -->
        <g stroke="#f59e0b" stroke-width="6" fill="#b45309" fill-opacity="0.8">
          <polygon points="110,90 210,30 310,90 310,210 210,270 110,210" />
          <polygon points="310,90 410,30 510,90 510,210 410,270 310,210" />
          <polygon points="210,270 310,210 410,270 410,390 310,450 210,390" />
          <polygon points="10,270 110,210 210,270 210,390 110,450 10,390" />
        </g>
        <circle cx="210" cy="150" r="50" fill="#fde047" fill-opacity="0.85" filter="url(#softGlow)" />
        <text x="210" y="156" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="16" fill="#78350f" text-anchor="middle">PURE GLUCOSE</text>
        <text x="210" y="174" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="12" fill="#78350f" text-anchor="middle">0% WATER ACTIVITY</text>
      </svg>
    `
  },

  'octopus': {
    title: 'Blue-Blooded Octopus',
    zoomLabel: '3 HEARTS & COPPER BLOOD',
    matchTerms: ['octopus', 'hearts', 'ocean', 'underwater'],
    renderMain: () => `
      <g id="art-octopus" transform="translate(540, 480)">
        <!-- Curved octopus tentacles -->
        <path d="M-30,40 Q-140,80 -180,160 Q-200,200 -140,220 Q-100,220 -110,170" stroke="#0284c7" stroke-width="26" fill="none" stroke-linecap="round" />
        <path d="M-10,50 Q-80,140 -80,240 Q-70,270 -30,250 Q0,230 -20,180" stroke="#0369a1" stroke-width="24" fill="none" stroke-linecap="round" />
        <path d="M10,50 Q80,140 80,240 Q70,270 30,250 Q0,230 20,180" stroke="#0369a1" stroke-width="24" fill="none" stroke-linecap="round" />
        <path d="M30,40 Q140,80 180,160 Q200,200 140,220 Q100,220 110,170" stroke="#0284c7" stroke-width="26" fill="none" stroke-linecap="round" />
        <!-- Head mantle -->
        <ellipse cx="0" cy="-40" rx="75" ry="90" fill="#38bdf8" stroke="#0284c7" stroke-width="4" />
        <!-- Eyes -->
        <ellipse cx="-38" cy="20" rx="14" ry="10" fill="#ffffff" stroke="#0c4a6e" stroke-width="3" />
        <ellipse cx="38" cy="20" rx="14" ry="10" fill="#ffffff" stroke="#0c4a6e" stroke-width="3" />
        <line x1="-46" y1="20" x2="-30" y2="20" stroke="#082f49" stroke-width="5" stroke-linecap="round" />
        <line x1="30" y1="20" x2="46" y2="20" stroke="#082f49" stroke-width="5" stroke-linecap="round" />
        <!-- Suction dots -->
        <circle cx="-160" cy="180" r="7" fill="#e0f2fe" />
        <circle cx="-130" cy="205" r="7" fill="#e0f2fe" />
        <circle cx="160" cy="180" r="7" fill="#e0f2fe" />
        <circle cx="130" cy="205" r="7" fill="#e0f2fe" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#082f49" />
        <!-- Tri-Heart Anatomy with Cyan Copper Hemocyanin -->
        <g transform="translate(210, 200)">
          <path d="M-70,-30 C-70,-60 -30,-60 -30,-30 C-30,-60 10,-60 10,-30 C10,10 -30,40 -30,50 C-30,40 -70,10 -70,-30 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="4" filter="url(#softGlow)" />
          <path d="M-10,30 C-10,10 20,10 20,30 C20,10 50,10 50,30 C50,60 20,80 20,90 C20,80 -10,60 -10,30 Z" fill="#0ea5e9" stroke="#0284c7" stroke-width="3" />
          <path d="M50,-40 C50,-65 85,-65 85,-40 C85,-65 120,-65 120,-40 C120,-5 85,15 85,25 C85,15 50,-5 50,-40 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="4" filter="url(#softGlow)" />
        </g>
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#38bdf8" text-anchor="middle" letter-spacing="2">3 ACTIVE HEARTS</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="14" fill="#93c5fd" text-anchor="middle">COPPER HEMOCYANIN</text>
      </svg>
    `
  },

  'flamingo': {
    title: 'Flamingo in Water',
    zoomLabel: 'LAMELLAE FILTER BEAK',
    matchTerms: ['flamingo', 'flamboyance', 'pink', 'water'],
    renderMain: () => `
      <g id="art-flamingo" transform="translate(540, 480)">
        <!-- Water ripples -->
        <ellipse cx="0" cy="180" rx="180" ry="24" fill="#0369a1" fill-opacity="0.3" stroke="#38bdf8" stroke-width="2" />
        <!-- Long thin legs -->
        <line x1="-15" y1="60" x2="-20" y2="180" stroke="#fb7185" stroke-width="6" stroke-linecap="round" />
        <line x1="15" y1="60" x2="40" y2="120" stroke="#fb7185" stroke-width="6" stroke-linecap="round" />
        <line x1="40" y1="120" x2="10" y2="150" stroke="#fb7185" stroke-width="6" stroke-linecap="round" />
        <!-- Oval body -->
        <ellipse cx="0" cy="30" rx="65" ry="45" fill="#f43f5e" stroke="#e11d48" stroke-width="3" />
        <!-- S-curved long neck -->
        <path d="M-40,20 C-90,-40 -30,-120 -60,-170" stroke="#f43f5e" stroke-width="22" fill="none" stroke-linecap="round" />
        <!-- Head -->
        <circle cx="-65" cy="-175" r="22" fill="#fb7185" />
        <circle cx="-72" cy="-180" r="4" fill="#000000" />
        <!-- Curved beak with black tip -->
        <path d="M-75,-165 Q-110,-155 -115,-130 Q-95,-140 -80,-150 Z" fill="#18181b" />
        <path d="M-72,-167 Q-85,-160 -95,-145 Q-85,-155 -75,-158 Z" fill="#fecdd3" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#4c0519" />
        <!-- Macro view of comb-like lamellae inside beak filter -->
        <path d="M60,140 Q210,120 360,260 L330,300 Q180,180 50,170 Z" fill="#fda4af" stroke="#f43f5e" stroke-width="4" />
        <!-- Microscopic filter ridges -->
        <g stroke="#ffffff" stroke-width="3" opacity="0.8">
          <line x1="110" y1="150" x2="110" y2="180" />
          <line x1="130" y1="155" x2="130" y2="190" />
          <line x1="150" y1="160" x2="150" y2="200" />
          <line x1="170" y1="168" x2="170" y2="212" />
          <line x1="190" y1="178" x2="190" y2="225" />
          <line x1="210" y1="190" x2="210" y2="240" />
          <line x1="230" y1="205" x2="230" y2="258" />
          <line x1="250" y1="220" x2="250" y2="275" />
        </g>
        <text x="210" y="350" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fda4af" text-anchor="middle">NATURAL ALGAE SIEVE</text>
        <text x="210" y="375" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#ffe4e6" text-anchor="middle">CAROTENOID TRAP</text>
      </svg>
    `
  },

  'wombat': {
    title: 'Australian Wombat',
    zoomLabel: 'CUBIC SOLID MATRIX',
    matchTerms: ['wombat', 'cube', 'feces', 'australia'],
    renderMain: () => `
      <g id="art-wombat" transform="translate(540, 480)">
        <!-- Rock ledge -->
        <polygon points="-220,130 220,130 250,220 -250,220" fill="#334155" stroke="#475569" stroke-width="3" />
        <!-- Compact quadruped body -->
        <ellipse cx="-20" cy="40" rx="130" ry="75" fill="#713f12" stroke="#451a03" stroke-width="4" />
        <!-- Head -->
        <circle cx="110" cy="20" r="55" fill="#854d0e" stroke="#451a03" stroke-width="4" />
        <ellipse cx="140" cy="30" rx="18" ry="12" fill="#1c1917" />
        <circle cx="120" cy="0" r="6" fill="#000000" />
        <!-- Small ears -->
        <polygon points="80,-25 95,-50 110,-25" fill="#713f12" />
        <!-- Short sturdy legs -->
        <rect x="-110" y="90" width="35" height="50" rx="10" fill="#582d09" />
        <rect x="-20" y="90" width="35" height="50" rx="10" fill="#582d09" />
        <rect x="70" y="85" width="35" height="55" rx="10" fill="#582d09" />
        <!-- Cube on rock behind -->
        <rect x="-170" y="105" width="22" height="22" rx="2" fill="#854d0e" stroke="#451a03" stroke-width="2" transform="rotate(15 -170 105)" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#1c1917" />
        <!-- 3D Isometric View of Cube Pellet -->
        <g transform="translate(210, 190) scale(1.6)">
          <!-- Top face -->
          <polygon points="0,-40 50,-15 0,10 -50,-15" fill="#a16207" stroke="#ca8a04" stroke-width="2" />
          <!-- Left face -->
          <polygon points="-50,-15 0,10 0,65 -50,40" fill="#713f12" stroke="#ca8a04" stroke-width="2" />
          <!-- Right face -->
          <polygon points="0,10 50,-15 50,40 0,65" fill="#854d0e" stroke="#ca8a04" stroke-width="2" />
        </g>
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fde047" text-anchor="middle">GEOMETRIC EDGES</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#cbd5e1" text-anchor="middle">PREVENTS ROLLING OFF ROCKS</text>
      </svg>
    `
  },

  'shark': {
    title: 'Oceanic Apex Shark',
    zoomLabel: 'DERMAL DENTICLES',
    matchTerms: ['shark', 'trees', 'ocean', 'predator'],
    renderMain: () => `
      <g id="art-shark" transform="translate(540, 480)">
        <!-- Streamlined shark body -->
        <path d="M-220,10 C-120,-60 100,-70 200,-10 C220,5 210,30 180,40 C100,65 -120,60 -220,10 Z" fill="#334155" stroke="#1e293b" stroke-width="4" />
        <!-- Dorsal Fin -->
        <path d="M-10,-55 L40,-150 L65,-55 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
        <!-- Caudal / Tail Fin -->
        <path d="M-210,10 L-280,-70 L-250,5 L-275,70 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
        <!-- Pectoral Fin -->
        <path d="M60,20 L40,110 L10,35 Z" fill="#1e293b" />
        <!-- Gills & Eye -->
        <circle cx="150" cy="-5" r="7" fill="#000000" stroke="#64748b" stroke-width="2" />
        <line x1="90" y1="-10" x2="88" y2="15" stroke="#0f172a" stroke-width="3" />
        <line x1="102" y1="-10" x2="100" y2="15" stroke="#0f172a" stroke-width="3" />
        <line x1="114" y1="-10" x2="112" y2="15" stroke="#0f172a" stroke-width="3" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#0f172a" />
        <!-- Microscopic V-shaped interlocking riblet denticles -->
        <g fill="#475569" stroke="#94a3b8" stroke-width="3" transform="translate(70, 70)">
          <path d="M50,40 L90,120 L50,100 L10,120 Z" />
          <path d="M150,40 L190,120 L150,100 L110,120 Z" />
          <path d="M250,40 L290,120 L250,100 L210,120 Z" />
          <path d="M100,120 L140,200 L100,180 L60,200 Z" fill="#64748b" />
          <path d="M200,120 L240,200 L200,180 L160,200 Z" fill="#64748b" />
        </g>
        <text x="210" y="335" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#38bdf8" text-anchor="middle">MICRO SCALE ARMOR</text>
        <text x="210" y="360" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#cbd5e1" text-anchor="middle">DISRUPTS WATER TURBULENCE</text>
      </svg>
    `
  },

  'crow': {
    title: 'Corvid Facial Recognition',
    zoomLabel: 'FACIAL MEMORY CORTEX',
    matchTerms: ['crow', 'faces', 'bird', 'raven'],
    renderMain: () => `
      <g id="art-crow" transform="translate(540, 480)">
        <!-- Wood perch -->
        <line x1="-200" y1="130" x2="200" y2="130" stroke="#78350f" stroke-width="14" stroke-linecap="round" />
        <!-- Perched bird silhouette -->
        <path d="M-100,110 C-110,30 -50,-60 10,-80 C40,-90 90,-90 120,-60 C130,-50 170,-40 180,-30 L115,-10 C100,40 50,110 -60,120 Z" fill="#090a0f" stroke="#1e293b" stroke-width="4" />
        <!-- Large glossy beak -->
        <polygon points="120,-60 185,-35 110,-25" fill="#18181b" stroke="#334155" stroke-width="2" />
        <!-- Intelligent eye -->
        <circle cx="85" cy="-55" r="8" fill="#e2e8f0" />
        <circle cx="86" cy="-55" r="4" fill="#000000" />
        <!-- Tail feathers down -->
        <polygon points="-90,110 -150,220 -80,115" fill="#0f172a" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#020617" />
        <!-- Neural face processing mapping -->
        <circle cx="210" cy="180" r="100" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 6" />
        <circle cx="170" cy="160" r="14" fill="#38bdf8" />
        <circle cx="250" cy="160" r="14" fill="#38bdf8" />
        <line x1="210" y1="160" x2="210" y2="200" stroke="#38bdf8" stroke-width="4" />
        <path d="M180,225 Q210,245 240,225" stroke="#38bdf8" stroke-width="4" fill="none" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#38bdf8" text-anchor="middle">5-YEAR RECALL</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#94a3b8" text-anchor="middle">INDIVIDUAL HUMAN PROFILES</text>
      </svg>
    `
  },

  'venus-planet': {
    title: 'Retrograde Venus',
    zoomLabel: 'CLOCKWISE RETROGRADE',
    matchTerms: ['venus', 'planet', 'clockwise', 'solar'],
    renderMain: () => `
      <g id="art-venus" transform="translate(540, 480)">
        <!-- Planet sphere with atmospheric haze -->
        <circle cx="0" cy="0" r="150" fill="#d97706" stroke="#b45309" stroke-width="4" />
        <!-- Atmospheric cloud bands -->
        <path d="M-140,-40 Q0,-10 140,-40" stroke="#fde68a" stroke-width="18" fill="none" opacity="0.6" />
        <path d="M-145,20 Q0,50 145,20" stroke="#f59e0b" stroke-width="24" fill="none" opacity="0.7" />
        <path d="M-130,80 Q0,105 130,80" stroke="#fbbf24" stroke-width="16" fill="none" opacity="0.5" />
        <!-- Rotation Arrow (Clockwise) -->
        <path d="M-170,0 A170,170 0 0,1 170,0" stroke="#ffde59" stroke-width="6" fill="none" stroke-dasharray="16 8" filter="url(#softGlow)" />
        <polygon points="175,-15 195,5 165,15" fill="#ffde59" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#1c1917" />
        <!-- Polar vortex spinning opposite all other planets -->
        <circle cx="210" cy="180" r="120" fill="#78350f" stroke="#d97706" stroke-width="4" />
        <path d="M210,180 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0" fill="none" stroke="#fde047" stroke-width="6" stroke-dasharray="24 12" />
        <polygon points="295,175 315,195 285,205" fill="#fde047" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fde047" text-anchor="middle">243 EARTH DAYS</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#fef08a" text-anchor="middle">SUN RISES IN THE WEST</text>
      </svg>
    `
  },

  'sea-otter': {
    title: 'Sea Otter Clasped Paws',
    zoomLabel: 'LOCKED PAW MECHANISM',
    matchTerms: ['otter', 'hands', 'sleeping', 'ocean'],
    renderMain: () => `
      <g id="art-otter" transform="translate(540, 480)">
        <!-- Kelp and water surface -->
        <ellipse cx="0" cy="80" rx="200" ry="35" fill="#065f46" fill-opacity="0.4" stroke="#10b981" stroke-width="2" />
        <!-- Otter body floating on back -->
        <ellipse cx="0" cy="30" rx="140" ry="55" fill="#78350f" stroke="#451a03" stroke-width="4" />
        <!-- Cream chest -->
        <ellipse cx="-40" cy="20" rx="60" ry="38" fill="#fef3c7" />
        <!-- Head -->
        <circle cx="-130" cy="0" r="45" fill="#fef3c7" stroke="#b45309" stroke-width="3" />
        <circle cx="-145" cy="-8" r="5" fill="#1c1917" />
        <ellipse cx="-150" cy="10" rx="12" ry="8" fill="#1c1917" />
        <!-- Clasped paws in center of chest -->
        <circle cx="-25" cy="15" r="16" fill="#451a03" stroke="#fde68a" stroke-width="2" />
        <circle cx="-10" cy="15" r="16" fill="#451a03" stroke="#fde68a" stroke-width="2" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#022c22" />
        <!-- Interlocked webbed paws -->
        <g transform="translate(210, 180) scale(1.4)">
          <path d="M-40,-10 C-40,-35 0,-35 0,-10 C0,20 -40,20 -40,-10 Z" fill="#78350f" stroke="#fde68a" stroke-width="3" />
          <path d="M-10,-5 C-10,-30 30,-30 30,-5 C30,25 -10,25 -10,-5 Z" fill="#92400e" stroke="#fde68a" stroke-width="3" />
        </g>
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#34d399" text-anchor="middle">RAFT SURVIVAL</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#a7f3d0" text-anchor="middle">PREVENTS TIDE SEPARATION</text>
      </svg>
    `
  },

  'cumulus-cloud': {
    title: 'Massive Cumulus Cloud',
    zoomLabel: '1.1M LBS DROPLET DENSITY',
    matchTerms: ['cloud', 'pounds', 'weigh', 'water'],
    renderMain: () => `
      <g id="art-cloud" transform="translate(540, 480)">
        <!-- Massive volumetric cloud puffs -->
        <circle cx="-90" cy="10" r="85" fill="#f8fafc" stroke="#94a3b8" stroke-width="3" />
        <circle cx="20" cy="-45" r="115" fill="#ffffff" stroke="#94a3b8" stroke-width="3" />
        <circle cx="110" cy="20" r="90" fill="#f1f5f9" stroke="#94a3b8" stroke-width="3" />
        <rect x="-140" y="30" width="310" height="60" rx="30" fill="#e2e8f0" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#0369a1" />
        <!-- Microscopic droplet grid distribution -->
        <g fill="#bae6fd" opacity="0.9">
          <circle cx="80" cy="90" r="10" />
          <circle cx="140" cy="140" r="14" />
          <circle cx="210" cy="80" r="12" />
          <circle cx="280" cy="130" r="16" />
          <circle cx="340" cy="90" r="9" />
          <circle cx="110" cy="220" r="15" />
          <circle cx="190" cy="190" r="20" />
          <circle cx="260" cy="230" r="12" />
          <circle cx="320" cy="190" r="14" />
        </g>
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle">500,000 KG SUSPENDED</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#bae6fd" text-anchor="middle">HELD BY RISING THERMAL AIR</text>
      </svg>
    `
  },

  'cow': {
    title: 'Bovine Social Bonds',
    zoomLabel: 'CARDIAC CALM PROXIMITY',
    matchTerms: ['cows', 'friends', 'pasture', 'separated'],
    renderMain: () => `
      <g id="art-cow" transform="translate(540, 480)">
        <!-- Rolling pasture -->
        <path d="M-220,130 Q0,80 220,130 L220,200 L-220,200 Z" fill="#15803d" />
        <!-- Cow head & torso -->
        <ellipse cx="0" cy="20" rx="120" ry="85" fill="#f8fafc" stroke="#334155" stroke-width="4" />
        <ellipse cx="-40" cy="0" rx="40" ry="30" fill="#1e293b" />
        <ellipse cx="50" cy="30" rx="35" ry="25" fill="#1e293b" />
        <!-- Ears & Horns -->
        <polygon points="-80,-40 -110,-55 -85,-25" fill="#f8fafc" stroke="#334155" stroke-width="2" />
        <polygon points="80,-40 110,-55 85,-25" fill="#f8fafc" stroke="#334155" stroke-width="2" />
        <ellipse cx="0" cy="55" rx="45" ry="25" fill="#fda4af" stroke="#f43f5e" stroke-width="2" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#0f172a" />
        <!-- Heart rate monitor calm rhythm next to best friend -->
        <path d="M30,190 L110,190 L130,120 L160,260 L185,160 L210,190 L390,190" stroke="#22c55e" stroke-width="6" fill="none" filter="url(#softGlow)" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#4ade80" text-anchor="middle">STABILIZED BPM</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#cbd5e1" text-anchor="middle">LOW CORTISOL IN PAIRS</text>
      </svg>
    `
  },

  'hummingbird': {
    title: 'Hovering Hummingbird',
    zoomLabel: 'FIGURE-8 WING REVERSAL',
    matchTerms: ['hummingbird', 'backwards', 'flying', 'flower'],
    renderMain: () => `
      <g id="art-hummingbird" transform="translate(540, 480)">
        <!-- Iridescent body -->
        <ellipse cx="-20" cy="10" rx="55" ry="28" fill="#10b981" stroke="#047857" stroke-width="3" transform="rotate(-30 -20 10)" />
        <circle cx="25" cy="-25" r="22" fill="#059669" stroke="#047857" stroke-width="2" />
        <!-- Long slender needle beak -->
        <line x1="45" y1="-25" x2="160" y2="-10" stroke="#18181b" stroke-width="5" stroke-linecap="round" />
        <!-- Blurred wings in figure-8 -->
        <ellipse cx="-40" cy="-60" rx="80" ry="20" fill="#38bdf8" fill-opacity="0.5" transform="rotate(-60 -40 -60)" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#064e3b" />
        <!-- Infinity / Figure 8 Kinetic Trajectory -->
        <path d="M120,180 C120,110 210,110 210,180 C210,250 300,250 300,180 C300,110 210,110 210,180 C210,250 120,250 120,180 Z" 
              stroke="#ffde59" stroke-width="8" fill="none" stroke-dasharray="16 8" filter="url(#softGlow)" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fde047" text-anchor="middle">80 WINGBEATS / SEC</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#a7f3d0" text-anchor="middle">ONLY INVERTIBLE AVIAN JOINT</text>
      </svg>
    `
  },

  'lightning-bolt': {
    title: 'Plasma Lightning Strike',
    zoomLabel: '30,000 KELVIN CHANNEL',
    matchTerms: ['lightning', 'hotter', 'sun', 'thunderstorm'],
    renderMain: () => `
      <g id="art-lightning" transform="translate(540, 480)">
        <!-- Jagged stepped leader lightning bolt -->
        <path d="M0,-200 L-40,-50 L20,-30 L-70,110 L10,130 L-50,230" stroke="#fde047" stroke-width="16" fill="none" filter="url(#softGlow)" />
        <path d="M0,-200 L-40,-50 L20,-30 L-70,110 L10,130 L-50,230" stroke="#ffffff" stroke-width="6" fill="none" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#0f172a" />
        <!-- Microscopic superheated thermal plasma core -->
        <circle cx="210" cy="180" r="80" fill="#ffffff" filter="url(#softGlow)" />
        <circle cx="210" cy="180" r="120" fill="none" stroke="#f59e0b" stroke-width="14" opacity="0.6" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fde047" text-anchor="middle">53,540 °FAHRENHEIT</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#fed7aa" text-anchor="middle">5X HOTTER THAN SOLAR SURFACE</text>
      </svg>
    `
  },

  'praying-mantis': {
    title: 'Thoracic Mantis Ear',
    zoomLabel: 'MID-THORAX EAR VESSEL',
    matchTerms: ['mantis', 'ear', 'chest', 'insect'],
    renderMain: () => `
      <g id="art-mantis" transform="translate(540, 480)">
        <!-- Slender thorax and raptorial arms -->
        <line x1="0" y1="-120" x2="0" y2="90" stroke="#16a34a" stroke-width="20" stroke-linecap="round" />
        <!-- Triangular head and big eyes -->
        <polygon points="0,-160 -40,-130 40,-130" fill="#22c55e" stroke="#15803d" stroke-width="3" />
        <circle cx="-32" cy="-140" r="12" fill="#86efac" />
        <circle cx="32" cy="-140" r="12" fill="#86efac" />
        <!-- Spiked folded arms -->
        <path d="M-8,-80 L-60,-20 L-40,40" stroke="#15803d" stroke-width="10" fill="none" />
        <path d="M8,-80 L60,-20 L40,40" stroke="#15803d" stroke-width="10" fill="none" />
        <!-- Thoracic indicator on chest -->
        <circle cx="0" cy="0" r="12" fill="#facc15" stroke="#ca8a04" stroke-width="3" filter="url(#softGlow)" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#052e16" />
        <!-- Deep teardrop groove of the cyclopean ear -->
        <ellipse cx="210" cy="180" rx="35" ry="85" fill="#14532d" stroke="#4ade80" stroke-width="6" />
        <ellipse cx="210" cy="180" rx="14" ry="55" fill="#022c22" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#4ade80" text-anchor="middle">ULTRASONIC BAT SENSOR</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#bbf7d0" text-anchor="middle">TUNED TO 25-130 KHZ</text>
      </svg>
    `
  },

  'koala': {
    title: 'Koala Fingerprint Ridges',
    zoomLabel: 'HUMAN DENT RIDGES',
    matchTerms: ['koala', 'fingerprints', 'human', 'eucalyptus'],
    renderMain: () => `
      <g id="art-koala" transform="translate(540, 480)">
        <ellipse cx="0" cy="20" rx="90" ry="110" fill="#94a3b8" stroke="#475569" stroke-width="4" />
        <!-- Large round furry ears -->
        <circle cx="-95" cy="-60" r="48" fill="#cbd5e1" stroke="#475569" stroke-width="4" />
        <circle cx="95" cy="-60" r="48" fill="#cbd5e1" stroke="#475569" stroke-width="4" />
        <!-- Leathery large black nose -->
        <ellipse cx="0" cy="-10" rx="32" ry="46" fill="#1e293b" />
        <circle cx="-40" cy="-30" r="7" fill="#000000" />
        <circle cx="40" cy="-30" r="7" fill="#000000" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#0f172a" />
        <!-- Forensic whorl fingerprint pattern -->
        <g stroke="#94a3b8" stroke-width="4" fill="none" transform="translate(210, 180)">
          <circle cx="0" cy="0" r="18" />
          <circle cx="0" cy="0" r="38" />
          <circle cx="0" cy="0" r="58" />
          <circle cx="0" cy="0" r="78" />
          <circle cx="0" cy="0" r="98" />
        </g>
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#f8fafc" text-anchor="middle">INDISTINGUISHABLE</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#94a3b8" text-anchor="middle">ELECTRON MICROSCOPE MATCH</text>
      </svg>
    `
  },

  'banana-tree': {
    title: 'Curved Banana Bunch',
    zoomLabel: 'NEGATIVE GEOTROPISM',
    matchTerms: ['banana', 'curved', 'gravity', 'sun'],
    renderMain: () => `
      <g id="art-banana" transform="translate(540, 480)">
        <!-- Banana stalk holding fruit bunch -->
        <path d="M-80,-140 Q0,-100 0,60" stroke="#65a30d" stroke-width="26" fill="none" />
        <!-- Bananas curving upward against gravity -->
        <path d="M0,0 Q60,30 120,-40" stroke="#facc15" stroke-width="24" fill="none" stroke-linecap="round" />
        <path d="M-10,30 Q50,70 110,0" stroke="#eab308" stroke-width="24" fill="none" stroke-linecap="round" />
        <path d="M-5,70 Q40,110 95,40" stroke="#facc15" stroke-width="24" fill="none" stroke-linecap="round" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#14532d" />
        <!-- Upward cellular auxin migration vector -->
        <path d="M80,240 Q210,280 340,100" stroke="#fde047" stroke-width="22" fill="none" stroke-linecap="round" />
        <line x1="210" y1="260" x2="210" y2="80" stroke="#ffffff" stroke-width="6" stroke-dasharray="12 8" />
        <polygon points="210,60 190,90 230,90" fill="#ffffff" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fde047" text-anchor="middle">AUXIN CELL GROWTH</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#d9f99d" text-anchor="middle">FIGHTS GRAVITY TOWARD LIGHT</text>
      </svg>
    `
  },

  'human-brain': {
    title: 'Human Brain & Synaptic Network',
    zoomLabel: '86 BILLION NEURONS',
    matchTerms: ['brain', 'neuron', 'memory', 'synapse', 'mind', 'iq', 'head', 'thought'],
    renderMain: () => `
      <g id="art-brain" transform="translate(540, 470)">
        <!-- Left & Right Cerebral Hemispheres -->
        <path d="M-120,-40 C-130,-120 0,-150 0,-50 C0,-150 130,-120 120,-40 C140,40 100,100 20,90 L0,120 L-20,90 C-100,100 -140,40 -120,-40 Z" fill="#818cf8" stroke="#4f46e5" stroke-width="6" />
        <!-- Gyri / Sulci Convolution Grooves -->
        <path d="M-80,-70 Q-40,-30 -70,20 Q-30,50 -20,80" stroke="#312e81" stroke-width="5" fill="none" stroke-linecap="round" />
        <path d="M80,-70 Q40,-30 70,20 Q30,50 20,80" stroke="#312e81" stroke-width="5" fill="none" stroke-linecap="round" />
        <path d="M-50,-100 Q0,-60 -10,0" stroke="#312e81" stroke-width="5" fill="none" stroke-linecap="round" />
        <path d="M50,-100 Q0,-60 10,0" stroke="#312e81" stroke-width="5" fill="none" stroke-linecap="round" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#1e1b4b" />
        <!-- Microscopic Synaptic Cleft & Neurotransmitter Vesicles -->
        <line x1="80" y1="180" x2="190" y2="180" stroke="#a5b4fc" stroke-width="12" stroke-linecap="round" />
        <circle cx="190" cy="180" r="28" fill="#6366f1" />
        <line x1="230" y1="180" x2="340" y2="180" stroke="#c7d2fe" stroke-width="12" stroke-linecap="round" />
        <!-- Firing Neurotransmitter bursts -->
        <circle cx="210" cy="165" r="4" fill="#fde047" />
        <circle cx="205" cy="180" r="5" fill="#fde047" />
        <circle cx="215" cy="195" r="4" fill="#fde047" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#a5b4fc" text-anchor="middle">SYNAPTIC FIRING</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#818cf8" text-anchor="middle">100 TRILLION ELECTRICAL PATHWAYS</text>
      </svg>
    `
  },

  'dna-helix': {
    title: 'Double Helix DNA Strand',
    zoomLabel: '3 BILLION BASE PAIRS',
    matchTerms: ['dna', 'gene', 'genetic', 'chromosome', 'helix', 'code', 'heredity', 'biology'],
    renderMain: () => `
      <g id="art-dna" transform="translate(540, 480)">
        <!-- DNA Double Helix Strands -->
        <path d="M-50,-180 Q0,-120 50,-60 Q-50,0 50,60 Q0,120 -50,180" stroke="#06b6d4" stroke-width="10" fill="none" />
        <path d="M50,-180 Q0,-120 -50,-60 Q50,0 -50,60 Q0,120 50,180" stroke="#ec4899" stroke-width="10" fill="none" />
        <!-- Base Pair Rungs -->
        <line x1="-30" y1="-150" x2="30" y2="-150" stroke="#facc15" stroke-width="5" />
        <line x1="-48" y1="-90" x2="48" y2="-90" stroke="#10b981" stroke-width="5" />
        <line x1="-30" y1="-30" x2="30" y2="-30" stroke="#facc15" stroke-width="5" />
        <line x1="-48" y1="30" x2="48" y2="30" stroke="#10b981" stroke-width="5" />
        <line x1="-30" y1="90" x2="30" y2="90" stroke="#facc15" stroke-width="5" />
        <line x1="-48" y1="150" x2="48" y2="150" stroke="#10b981" stroke-width="5" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#082f49" />
        <!-- Nucleotide Base Pairing Zoom -->
        <rect x="70" y="160" width="120" height="40" rx="8" fill="#0284c7" />
        <text x="130" y="186" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="20" fill="#ffffff" text-anchor="middle">ADENINE</text>
        <line x1="195" y1="172" x2="225" y2="172" stroke="#facc15" stroke-width="4" stroke-dasharray="4 4" />
        <line x1="195" y1="188" x2="225" y2="188" stroke="#facc15" stroke-width="4" stroke-dasharray="4 4" />
        <rect x="230" y="160" width="120" height="40" rx="8" fill="#e11d48" />
        <text x="290" y="186" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="20" fill="#ffffff" text-anchor="middle">THYMINE</text>
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#38bdf8" text-anchor="middle">HYDROGEN BONDING</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#bae6fd" text-anchor="middle">UNZIPPED DURING REPLICATION</text>
      </svg>
    `
  },

  'volcano-eruption': {
    title: 'Active Magma Volcano',
    zoomLabel: '1,200 °C LAVA CHAMBER',
    matchTerms: ['volcano', 'magma', 'lava', 'eruption', 'tectonic', 'earthquake', 'mantle', 'crust'],
    renderMain: () => `
      <g id="art-volcano" transform="translate(540, 480)">
        <!-- Ash Cloud Plume -->
        <circle cx="0" cy="-140" r="60" fill="#475569" opacity="0.8" />
        <circle cx="-50" cy="-160" r="45" fill="#334155" opacity="0.85" />
        <circle cx="50" cy="-160" r="45" fill="#334155" opacity="0.85" />
        <!-- Volcanic Cone Mountain -->
        <polygon points="-180,180 -40,-60 40,-60 180,180" fill="#1e293b" stroke="#0f172a" stroke-width="4" />
        <!-- Glowing Magma Vents -->
        <path d="M-15,-60 Q-30,40 -60,180" stroke="#f97316" stroke-width="8" fill="none" />
        <path d="M15,-60 Q30,40 60,180" stroke="#ef4444" stroke-width="8" fill="none" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#450a0a" />
        <!-- Molten Rock Liquid Magma Matrix -->
        <circle cx="210" cy="180" r="90" fill="#f97316" filter="url(#softGlow)" />
        <circle cx="210" cy="180" r="60" fill="#fde047" />
        <path d="M140,160 Q210,130 280,160 Q210,240 140,160 Z" fill="#b91c1c" opacity="0.6" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fed7aa" text-anchor="middle">SUBTERRANEAN PLUME</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#fca5a5" text-anchor="middle">PRESSURIZED SILICA RESERVOIR</text>
      </svg>
    `
  },

  'deep-ocean': {
    title: 'Abyssal Ocean Trench',
    zoomLabel: '1,000 ATMOSPHERES PRESSURE',
    matchTerms: ['ocean', 'mariana', 'trench', 'deep sea', 'abyss', 'marine', 'submarine', 'water depth'],
    renderMain: () => `
      <g id="art-ocean" transform="translate(540, 480)">
        <!-- Abyssal Trench Walls -->
        <polygon points="-220,-160 -80,180 -160,200 -240,-140" fill="#020617" />
        <polygon points="220,-160 80,180 160,200 240,-140" fill="#020617" />
        <!-- Anglerfish Bioluminescent Lure -->
        <path d="M-30,40 Q0,0 20,-40 Q30,-60 15,-70" stroke="#38bdf8" stroke-width="4" fill="none" />
        <circle cx="15" cy="-70" r="10" fill="#67e8f9" filter="url(#softGlow)" />
        <ellipse cx="-40" cy="50" rx="60" ry="35" fill="#0f172a" stroke="#1e293b" stroke-width="3" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#030712" />
        <!-- Bioluminescent Luciferin Chemical Chamber -->
        <circle cx="210" cy="180" r="75" fill="#06b6d4" opacity="0.3" filter="url(#softGlow)" />
        <circle cx="210" cy="180" r="45" fill="#67e8f9" />
        <circle cx="210" cy="180" r="20" fill="#ffffff" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#67e8f9" text-anchor="middle">LUCIFERIN EMISSION</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#bae6fd" text-anchor="middle">COLD LIGHT WITHOUT HEAT WASTE</text>
      </svg>
    `
  },

  'saturn-planet': {
    title: 'Saturn & Ice Ring System',
    zoomLabel: 'PURE WATER ICE PARTICLES',
    matchTerms: ['saturn', 'rings', 'planet', 'solar system', 'jupiter', 'space', 'orbit'],
    renderMain: () => `
      <g id="art-saturn" transform="translate(540, 480)">
        <!-- Planetary Sphere -->
        <circle cx="0" cy="0" r="95" fill="#fde68a" stroke="#d97706" stroke-width="4" />
        <ellipse cx="0" cy="0" rx="95" ry="30" fill="#f59e0b" opacity="0.3" />
        <!-- Wide Planetary Ring System -->
        <ellipse cx="0" cy="0" rx="230" ry="45" fill="none" stroke="#d97706" stroke-width="16" opacity="0.7" transform="rotate(-18)" />
        <ellipse cx="0" cy="0" rx="200" ry="38" fill="none" stroke="#fef3c7" stroke-width="8" opacity="0.8" transform="rotate(-18)" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#18181b" />
        <!-- Micro-Asteroids and Crystalline Ice Shards -->
        <polygon points="170,140 210,120 230,160 190,180" fill="#f8fafc" stroke="#38bdf8" stroke-width="3" />
        <polygon points="240,190 280,180 290,210 260,230" fill="#e2e8f0" stroke="#38bdf8" stroke-width="3" />
        <polygon points="120,200 150,190 160,220 130,230" fill="#cbd5e1" stroke="#38bdf8" stroke-width="3" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fef08a" text-anchor="middle">99% CUBIC WATER ICE</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#fde68a" text-anchor="middle">MILLIMETERS TO METERS IN DIAMETER</text>
      </svg>
    `
  },

  'cheetah': {
    title: 'Apex Sprint Cheetah',
    zoomLabel: '0 TO 60 MPH IN 3 SECONDS',
    matchTerms: ['cheetah', 'speed', 'run', 'fastest', 'sprint', 'mammal', 'cat'],
    renderMain: () => `
      <g id="art-cheetah" transform="translate(540, 480)">
        <!-- Streamlined sprinting body -->
        <ellipse cx="0" cy="10" rx="90" ry="38" fill="#f59e0b" stroke="#d97706" stroke-width="3" />
        <circle cx="85" cy="-25" r="30" fill="#f59e0b" stroke="#d97706" stroke-width="3" />
        <!-- Black Tear Stripes -->
        <path d="M92,-28 Q96,-15 90,-5" stroke="#18181b" stroke-width="4" fill="none" />
        <!-- Paws & Claws non-retractable -->
        <line x1="-60" y1="35" x2="-100" y2="120" stroke="#d97706" stroke-width="12" stroke-linecap="round" />
        <line x1="60" y1="35" x2="110" y2="120" stroke="#d97706" stroke-width="12" stroke-linecap="round" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#78350f" />
        <!-- Non-retractable traction cleat claw -->
        <path d="M160,240 Q190,140 230,120 Q240,110 250,130 Q230,170 210,240 Z" fill="#18181b" stroke="#f59e0b" stroke-width="4" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fef08a" text-anchor="middle">NATURAL TRACK CLEATS</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#fed7aa" text-anchor="middle">NON-RETRACTABLE TRACTION GRIP</text>
      </svg>
    `
  },

  'chameleon': {
    title: 'Chromatophore Chameleon',
    zoomLabel: 'PHOTONIC CRYSTAL CELLS',
    matchTerms: ['chameleon', 'camouflage', 'color change', 'reptile', 'lizard', 'crystal'],
    renderMain: () => `
      <g id="art-chameleon" transform="translate(540, 480)">
        <!-- Curved prehensile tail & body -->
        <path d="M-120,40 C-180,20 -180,100 -120,100 C-80,100 -60,60 0,60 C60,60 90,30 90,-10 C90,-40 50,-50 0,-40 C-60,-30 -80,20 -120,40 Z" fill="#10b981" stroke="#047857" stroke-width="4" />
        <!-- Turret Eye with 360 vision -->
        <circle cx="55" cy="-20" r="16" fill="#34d399" stroke="#065f46" stroke-width="3" />
        <circle cx="55" cy="-20" r="6" fill="#064e3b" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#064e3b" />
        <!-- Microscopic Iridophore Lattice Grid -->
        <circle cx="150" cy="150" r="22" fill="#38bdf8" />
        <circle cx="210" cy="150" r="22" fill="#a855f7" />
        <circle cx="270" cy="150" r="22" fill="#ef4444" />
        <circle cx="180" cy="210" r="22" fill="#facc15" />
        <circle cx="240" cy="210" r="22" fill="#10b981" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#6ee7b7" text-anchor="middle">IRIDOPHORE CRYSTALS</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#a7f3d0" text-anchor="middle">SPACING TUNES REFLECTED WAVELENGTHS</text>
      </svg>
    `
  },

  'polar-bear': {
    title: 'Arctic Polar Bear',
    zoomLabel: 'HOLLOW FIBER OPTIC FUR',
    matchTerms: ['polar bear', 'arctic', 'tundra', 'bear', 'ice', 'snow', 'cold'],
    renderMain: () => `
      <g id="art-polar-bear" transform="translate(540, 480)">
        <!-- Massive muscular bear silhouette -->
        <ellipse cx="-20" cy="20" rx="100" ry="60" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="4" />
        <circle cx="80" cy="-20" r="42" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3" />
        <circle cx="110" cy="-22" r="10" fill="#0f172a" />
        <!-- Rounded Ears -->
        <circle cx="68" cy="-56" r="14" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#0f172a" />
        <!-- Hollow hair shaft guiding solar heat to black skin -->
        <rect x="130" y="80" width="160" height="180" rx="16" fill="#f8fafc" opacity="0.3" stroke="#e2e8f0" stroke-width="4" />
        <rect x="170" y="80" width="80" height="180" fill="#000000" opacity="0.6" />
        <line x1="210" y1="80" x2="210" y2="260" stroke="#f59e0b" stroke-width="6" stroke-dasharray="12 6" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#f8fafc" text-anchor="middle">HOLLOW KERATIN CORE</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#cbd5e1" text-anchor="middle">PIPES UV DIRECTLY TO BLACK SKIN</text>
      </svg>
    `
  },

  'stealth-owl': {
    title: 'Barn Owl Silent Flight',
    zoomLabel: 'ACOUSTIC SERRATED EDGES',
    matchTerms: ['owl', 'bird', 'feather', 'night', 'flight', 'silent', 'predator', 'wings'],
    renderMain: () => `
      <g id="art-owl" transform="translate(540, 480)">
        <!-- Heart-shaped facial disc -->
        <ellipse cx="0" cy="-40" rx="55" ry="65" fill="#fef3c7" stroke="#d97706" stroke-width="3" />
        <ellipse cx="-18" cy="-40" rx="14" ry="20" fill="#18181b" stroke="#f59e0b" stroke-width="2" />
        <ellipse cx="18" cy="-40" rx="14" ry="20" fill="#18181b" stroke="#f59e0b" stroke-width="2" />
        <!-- Serrated leading wing edge -->
        <path d="M-40,10 Q-140,-20 -200,60" stroke="#b45309" stroke-width="18" fill="none" stroke-linecap="round" />
        <path d="M40,10 Q140,-20 200,60" stroke="#b45309" stroke-width="18" fill="none" stroke-linecap="round" />
      </g>
    `,
    renderZoom: () => `
      <svg width="420" height="420" viewBox="0 0 420 420">
        <rect width="420" height="420" fill="#451a03" />
        <!-- Micro-comb teeth breaking turbulence -->
        <path d="M80,180 L340,180" stroke="#f59e0b" stroke-width="12" />
        <line x1="120" y1="180" x2="120" y2="120" stroke="#fde047" stroke-width="6" stroke-linecap="round" />
        <line x1="160" y1="180" x2="160" y2="120" stroke="#fde047" stroke-width="6" stroke-linecap="round" />
        <line x1="200" y1="180" x2="200" y2="120" stroke="#fde047" stroke-width="6" stroke-linecap="round" />
        <line x1="240" y1="180" x2="240" y2="120" stroke="#fde047" stroke-width="6" stroke-linecap="round" />
        <line x1="280" y1="180" x2="280" y2="120" stroke="#fde047" stroke-width="6" stroke-linecap="round" />
        <text x="210" y="340" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#fde047" text-anchor="middle">AERO-ACOUSTIC COMB</text>
        <text x="210" y="365" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#fed7aa" text-anchor="middle">SHREDS MICRO-TURBULENT AIR EDDIES</text>
      </svg>
    `
  }
};

/**
 * Resolves the best matching illustration for a given fact query.
 * Falls back to seed-based rotation if no direct keyword matches.
 */
export function getFactIllustration(query = '', seed = 0) {
  const qLower = String(query).toLowerCase();
  for (const [key, item] of Object.entries(FACT_ILLUSTRATIONS)) {
    if (item.matchTerms.some(term => qLower.includes(term))) {
      return item;
    }
  }
  const keys = Object.keys(FACT_ILLUSTRATIONS);
  const selectedKey = keys[Math.abs(Number(seed) || 0) % keys.length];
  return FACT_ILLUSTRATIONS[selectedKey];
}

/**
 * Finds a fact from an array that matches one of our available illustrations
 */
export function matchFactToIllustration(fact) {
  if (!fact) return null;
  const qLower = `${fact.subject || ''} ${fact.text || ''}`.toLowerCase();
  for (const [key, item] of Object.entries(FACT_ILLUSTRATIONS)) {
    if (item.matchTerms.some(term => qLower.includes(term))) {
      return { key, illustration: item };
    }
  }
  return null;
}
