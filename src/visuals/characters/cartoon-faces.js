/**
 * Parametric Original Cartoon Face Engine (12+ Expressions)
 * 100% vector drawn in code. Original character designs only.
 * No copyrighted characters, no real people, no celebrities.
 */

export const EXPRESSIONS = [
  'side-eye',
  'deadpan',
  'shocked',
  'crying-laughing',
  'smug',
  'tired',
  'panicked',
  'confused',
  'scheming',
  'suspicious',
  'crying',
  'ecstatic'
];

export const PALETTES = [
  { skin: '#facc15', stroke: '#ca8a04', blush: '#f43f5e' }, // Classic Cartoon Yellow
  { skin: '#93c5fd', stroke: '#3b82f6', blush: '#60a5fa' }, // Cool Blue
  { skin: '#86efac', stroke: '#22c55e', blush: '#4ade80' }, // Mint Green
  { skin: '#f472b6', stroke: '#db2777', blush: '#fb7185' }, // Bubblegum Pink
  { skin: '#cbd5e1', stroke: '#64748b', blush: '#94a3b8' }, // Slate Ghost
  { skin: '#fed7aa', stroke: '#ea580c', blush: '#fb923c' }  // Warm Peach
];

/**
 * Generates an SVG string of a parametric character face
 */
export function renderCartoonFace(expression = 'side-eye', options = {}) {
  const seed = options.seed || 1;
  const palette = PALETTES[seed % PALETTES.length];
  const scale = options.scale || 1.0;

  let eyesSvg = '';
  let browsSvg = '';
  let mouthSvg = '';
  let extrasSvg = '';

  // Render Features by Expression
  switch (expression) {
    case 'side-eye':
      browsSvg = `
        <path d="M-65,-65 Q-40,-85 -15,-65" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M15,-55 Q40,-65 65,-55" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
      `;
      eyesSvg = `
        <!-- White Sclera -->
        <circle cx="-40" cy="-25" r="28" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <circle cx="40" cy="-25" r="28" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <!-- Pupils shifted far right/side -->
        <circle cx="-25" cy="-25" r="12" fill="#0f172a" />
        <circle cx="55" cy="-25" r="12" fill="#0f172a" />
      `;
      mouthSvg = `
        <path d="M-20,45 Q15,40 35,30" stroke="#1c1917" stroke-width="6" stroke-linecap="round" fill="none" />
      `;
      break;

    case 'deadpan':
      browsSvg = `
        <line x1="-65" y1="-55" x2="-15" y2="-55" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
        <line x1="15" y1="-55" x2="65" y2="-55" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
      `;
      eyesSvg = `
        <circle cx="-40" cy="-25" r="10" fill="#0f172a" />
        <circle cx="40" cy="-25" r="10" fill="#0f172a" />
      `;
      mouthSvg = `
        <line x1="-35" y1="40" x2="35" y2="40" stroke="#1c1917" stroke-width="6" stroke-linecap="round" />
      `;
      break;

    case 'shocked':
      browsSvg = `
        <path d="M-65,-80 Q-40,-100 -15,-80" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M15,-80 Q40,-100 65,-80" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
      `;
      eyesSvg = `
        <circle cx="-42" cy="-30" r="32" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <circle cx="42" cy="-30" r="32" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <!-- Tiny pinhole pupils -->
        <circle cx="-42" cy="-30" r="6" fill="#0f172a" />
        <circle cx="42" cy="-30" r="6" fill="#0f172a" />
      `;
      mouthSvg = `
        <ellipse cx="0" cy="45" rx="26" ry="38" fill="#18181b" stroke="#1c1917" stroke-width="4" />
      `;
      break;

    case 'crying-laughing':
      browsSvg = `
        <path d="M-60,-55 Q-35,-40 -15,-55" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M15,-55 Q35,-40 60,-55" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
      `;
      eyesSvg = `
        <!-- Squinting arc eyes -->
        <path d="M-60,-20 Q-35,-45 -10,-20" stroke="#1c1917" stroke-width="8" stroke-linecap="round" fill="none" />
        <path d="M10,-20 Q35,-45 60,-20" stroke="#1c1917" stroke-width="8" stroke-linecap="round" fill="none" />
      `;
      mouthSvg = `
        <path d="M-45,25 Q0,75 45,25 Z" fill="#18181b" stroke="#1c1917" stroke-width="5" />
        <!-- Tongue -->
        <path d="M-15,48 Q0,35 15,48 Q0,65 -15,48 Z" fill="#f43f5e" />
      `;
      extrasSvg = `
        <!-- Tears streaming -->
        <ellipse cx="-80" cy="-10" rx="14" ry="24" fill="#38bdf8" transform="rotate(-30 -80 -10)" />
        <ellipse cx="80" cy="-10" rx="14" ry="24" fill="#38bdf8" transform="rotate(30 80 -10)" />
      `;
      break;

    case 'smug':
      browsSvg = `
        <path d="M-65,-75 Q-40,-90 -15,-70" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
        <line x1="15" y1="-60" x2="65" y2="-60" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
      `;
      eyesSvg = `
        <path d="M-60,-25 Q-35,-5 -10,-25" stroke="#1c1917" stroke-width="8" stroke-linecap="round" fill="none" />
        <path d="M10,-25 Q35,-5 60,-25" stroke="#1c1917" stroke-width="8" stroke-linecap="round" fill="none" />
      `;
      mouthSvg = `
        <path d="M-20,40 Q15,45 40,20" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
      `;
      break;

    case 'tired':
      browsSvg = `
        <line x1="-60" y1="-50" x2="-15" y2="-45" stroke="#1c1917" stroke-width="6" stroke-linecap="round" />
        <line x1="15" y1="-45" x2="60" y2="-50" stroke="#1c1917" stroke-width="6" stroke-linecap="round" />
      `;
      eyesSvg = `
        <circle cx="-38" cy="-20" r="24" fill="#ffffff" stroke="#1c1917" stroke-width="4" />
        <circle cx="38" cy="-20" r="24" fill="#ffffff" stroke="#1c1917" stroke-width="4" />
        <!-- Drooping heavy eyelids -->
        <path d="M-62,-20 L-14,-20 A24,24 0 0,0 -62,-20" fill="${palette.skin}" stroke="#1c1917" stroke-width="3" />
        <path d="M14,-20 L62,-20 A24,24 0 0,0 14,-20" fill="${palette.skin}" stroke="#1c1917" stroke-width="3" />
        <circle cx="-38" cy="-10" r="7" fill="#0f172a" />
        <circle cx="38" cy="-10" r="7" fill="#0f172a" />
        <!-- Eye bags -->
        <path d="M-55,-2 Q-38,10 -21,-2" stroke="#64748b" stroke-width="2" fill="none" />
        <path d="M21,-2 Q38,10 55,-2" stroke="#64748b" stroke-width="2" fill="none" />
      `;
      mouthSvg = `
        <path d="M-30,40 Q0,32 30,38" stroke="#1c1917" stroke-width="5" stroke-linecap="round" fill="none" />
      `;
      break;

    case 'panicked':
      browsSvg = `
        <line x1="-65" y1="-50" x2="-20" y2="-75" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
        <line x1="20" y1="-75" x2="65" y2="-50" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
      `;
      eyesSvg = `
        <circle cx="-40" cy="-20" r="26" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <circle cx="40" cy="-20" r="26" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <!-- Shaking spiraled pupils -->
        <circle cx="-40" cy="-20" r="9" fill="#dc2626" />
        <circle cx="40" cy="-20" r="9" fill="#dc2626" />
      `;
      mouthSvg = `
        <path d="M-35,45 Q-15,35 0,45 Q15,55 35,45" stroke="#1c1917" stroke-width="6" stroke-linecap="round" fill="none" />
      `;
      extrasSvg = `
        <!-- Sweat droplet -->
        <ellipse cx="75" cy="-60" rx="9" ry="16" fill="#38bdf8" transform="rotate(35 75 -60)" />
      `;
      break;

    case 'confused':
      browsSvg = `
        <path d="M-65,-80 Q-40,-95 -15,-75" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M15,-50 Q40,-65 65,-50" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
      `;
      eyesSvg = `
        <circle cx="-40" cy="-25" r="26" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <circle cx="-40" cy="-25" r="10" fill="#0f172a" />
        <circle cx="40" cy="-25" r="14" fill="#ffffff" stroke="#1c1917" stroke-width="5" />
        <circle cx="40" cy="-25" r="6" fill="#0f172a" />
      `;
      mouthSvg = `
        <path d="M-25,35 Q0,50 25,35" stroke="#1c1917" stroke-width="6" stroke-linecap="round" fill="none" transform="rotate(12 0 40)" />
      `;
      break;

    case 'scheming':
      browsSvg = `
        <line x1="-65" y1="-80" x2="-15" y2="-55" stroke="#1c1917" stroke-width="8" stroke-linecap="round" />
        <line x1="15" y1="-55" x2="65" y2="-80" stroke="#1c1917" stroke-width="8" stroke-linecap="round" />
      `;
      eyesSvg = `
        <!-- Sly half-closed eyes -->
        <path d="M-60,-25 Q-35,-45 -10,-25 Q-35,-15 -60,-25 Z" fill="#ffffff" stroke="#1c1917" stroke-width="4" />
        <circle cx="-35" cy="-25" r="7" fill="#0f172a" />
        <path d="M10,-25 Q35,-45 60,-25 Q35,-15 10,-25 Z" fill="#ffffff" stroke="#1c1917" stroke-width="4" />
        <circle cx="35" cy="-25" r="7" fill="#0f172a" />
      `;
      mouthSvg = `
        <path d="M-35,30 Q0,55 35,30 Q25,20 0,35 Q-25,20 -35,30 Z" fill="#18181b" stroke="#1c1917" stroke-width="4" />
      `;
      break;

    case 'suspicious':
      browsSvg = `
        <path d="M-60,-65 L-15,-50" stroke="#1c1917" stroke-width="8" stroke-linecap="round" />
        <path d="M15,-50 L60,-65" stroke="#1c1917" stroke-width="8" stroke-linecap="round" />
      `;
      eyesSvg = `
        <rect x="-60" y="-30" width="45" height="12" rx="4" fill="#ffffff" stroke="#1c1917" stroke-width="4" />
        <circle cx="-30" cy="-24" r="5" fill="#0f172a" />
        <rect x="15" y="-30" width="45" height="12" rx="4" fill="#ffffff" stroke="#1c1917" stroke-width="4" />
        <circle cx="45" cy="-24" r="5" fill="#0f172a" />
      `;
      mouthSvg = `
        <path d="M-25,40 L25,40" stroke="#1c1917" stroke-width="6" stroke-linecap="round" />
      `;
      break;

    case 'crying':
      browsSvg = `
        <path d="M-60,-45 L-15,-65" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
        <path d="M15,-65 L60,-45" stroke="#1c1917" stroke-width="7" stroke-linecap="round" />
      `;
      eyesSvg = `
        <path d="M-60,-20 Q-35,-35 -10,-20" stroke="#1c1917" stroke-width="8" stroke-linecap="round" fill="none" />
        <path d="M10,-20 Q35,-35 60,-20" stroke="#1c1917" stroke-width="8" stroke-linecap="round" fill="none" />
      `;
      mouthSvg = `
        <path d="M-30,45 Q0,25 30,45" stroke="#1c1917" stroke-width="6" stroke-linecap="round" fill="none" />
      `;
      extrasSvg = `
        <!-- Giant rivers of tears -->
        <rect x="-42" y="-15" width="12" height="140" rx="6" fill="#38bdf8" />
        <rect x="30" y="-15" width="12" height="140" rx="6" fill="#38bdf8" />
      `;
      break;

    case 'ecstatic':
    default:
      browsSvg = `
        <path d="M-65,-75 Q-40,-95 -15,-75" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
        <path d="M15,-75 Q40,-95 65,-75" stroke="#1c1917" stroke-width="7" stroke-linecap="round" fill="none" />
      `;
      eyesSvg = `
        <circle cx="-40" cy="-25" r="28" fill="#0f172a" />
        <circle cx="40" cy="-25" r="28" fill="#0f172a" />
        <!-- Big glistening star sparkles -->
        <circle cx="-46" cy="-30" r="10" fill="#ffffff" />
        <circle cx="-34" cy="-18" r="4" fill="#ffffff" />
        <circle cx="34" cy="-30" r="10" fill="#ffffff" />
        <circle cx="46" cy="-18" r="4" fill="#ffffff" />
      `;
      mouthSvg = `
        <path d="M-45,25 Q0,85 45,25 Z" fill="#18181b" stroke="#1c1917" stroke-width="5" />
        <path d="M-20,50 Q0,40 20,50 Q0,75 -20,50 Z" fill="#fb7185" />
      `;
      extrasSvg = `
        <circle cx="-80" cy="15" r="16" fill="${palette.blush}" opacity="0.6" />
        <circle cx="80" cy="15" r="16" fill="${palette.blush}" opacity="0.6" />
      `;
      break;
  }

  return `
    <g class="cartoon-character" transform="translate(540, 780) scale(${scale})">
      <!-- Head Shape -->
      <ellipse cx="0" cy="0" rx="140" ry="150" fill="${palette.skin}" stroke="${palette.stroke}" stroke-width="8" />
      <!-- Cheeks -->
      <circle cx="-75" cy="20" r="14" fill="${palette.blush}" opacity="0.3" />
      <circle cx="75" cy="20" r="14" fill="${palette.blush}" opacity="0.3" />
      <!-- Brows, Eyes, Mouth & Extras -->
      ${browsSvg}
      ${eyesSvg}
      ${mouthSvg}
      ${extrasSvg}
    </g>
  `;
}

