/**
 * Visual Effects Engine (SVG & CSS filters)
 * Generates procedural noise, grain, volumetric fog, neon glow, and wet reflections in code.
 */

export function getSvgFilters() {
  return `
    <defs>
      <!-- Film Grain / Noise Filter -->
      <filter id="filmGrain" x="0%" y="0%" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" result="noise" />
        <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.07 0" />
        <feComposite operator="in" in2="SourceGraphic" />
      </filter>

      <!-- Atmospheric Neon Glow Filter -->
      <filter id="redGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="12" result="blur1" />
        <feGaussianBlur stdDeviation="28" result="blur2" />
        <feMerge>
          <feMergeNode in="blur2" />
          <feMergeNode in="blur1" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <!-- Cinematic Vignette -->
      <radialGradient id="vignetteGrad" cx="50%" cy="50%" r="65%">
        <stop offset="35%" stop-color="#000000" stop-opacity="0" />
        <stop offset="70%" stop-color="#000000" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.92" />
      </radialGradient>

      <!-- Wet Ground Asphalt Surface Gradient -->
      <linearGradient id="wetGroundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0d1117" />
        <stop offset="25%" stop-color="#161b22" />
        <stop offset="60%" stop-color="#0c0e12" />
        <stop offset="100%" stop-color="#05070a" />
      </linearGradient>

      <!-- Street Light Cone Gradient -->
      <linearGradient id="lightConeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.35" />
        <stop offset="30%" stop-color="#fef08a" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#fef08a" stop-opacity="0" />
      </linearGradient>

      <!-- Volumetric Fog Band 1 -->
      <radialGradient id="fogBand1" cx="50%" cy="75%" r="60%">
        <stop offset="0%" stop-color="#334155" stop-opacity="0.45" />
        <stop offset="50%" stop-color="#1e293b" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
      </radialGradient>

      <!-- Volumetric Fog Band 2 -->
      <radialGradient id="fogBand2" cx="30%" cy="60%" r="50%">
        <stop offset="0%" stop-color="#475569" stop-opacity="0.3" />
        <stop offset="60%" stop-color="#1e293b" stop-opacity="0.1" />
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
      </radialGradient>
    </defs>
  `;
}

/**
 * Generates random atmospheric fog layers
 */
export function renderFogOverlay(width = 1080, height = 1350, seed = 1) {
  const op1 = 0.25 + ((seed * 17) % 20) / 100;
  const op2 = 0.2 + ((seed * 31) % 20) / 100;
  const yShift = ((seed * 23) % 100) - 50;

  return `
    <g class="fog-layers" opacity="0.9">
      <ellipse cx="${width * 0.5}" cy="${height * 0.7 + yShift}" rx="${width * 0.7}" ry="${height * 0.25}" fill="url(#fogBand1)" opacity="${op1}" />
      <ellipse cx="${width * 0.35}" cy="${height * 0.6 + yShift}" rx="${width * 0.6}" ry="${height * 0.2}" fill="url(#fogBand2)" opacity="${op2}" />
    </g>
  `;
}

/**
 * Generates wet ground reflections of light points
 */
export function renderWetReflections(width = 1080, height = 1350, lights = []) {
  if (!lights || lights.length === 0) return '';
  return lights.map(light => {
    const { x, y, color = '#ef4444', radius = 30, length = 220, opacity = 0.4 } = light;
    return `
      <g class="wet-reflection" opacity="${opacity}">
        <ellipse cx="${x}" cy="${y + 20}" rx="${radius * 1.4}" ry="6" fill="${color}" filter="url(#softGlow)" />
        <polygon points="${x - radius},${y + 20} ${x + radius},${y + 20} ${x + radius * 0.4},${y + length} ${x - radius * 0.4},${y + length}"
                 fill="${color}" opacity="0.25" filter="url(#softGlow)" />
        <line x1="${x - radius * 1.5}" y1="${y + 40}" x2="${x + radius * 1.5}" y2="${y + 40}" stroke="${color}" stroke-width="2" opacity="0.5" stroke-dasharray="6 4" />
        <line x1="${x - radius * 1.2}" y1="${y + 70}" x2="${x + radius * 1.2}" y2="${y + 70}" stroke="${color}" stroke-width="1.5" opacity="0.4" stroke-dasharray="12 6" />
        <line x1="${x - radius}" y1="${y + 110}" x2="${x + radius}" y2="${y + 110}" stroke="${color}" stroke-width="1" opacity="0.3" stroke-dasharray="8 8" />
      </g>
    `;
  }).join('\n');
}

/**
 * Top-level film grain & vignette pass
 */
export function renderVignetteAndGrain(width = 1080, height = 1350) {
  return `
    <rect width="${width}" height="${height}" fill="url(#vignetteGrad)" pointer-events="none" />
    <rect width="${width}" height="${height}" fill="#ffffff" filter="url(#filmGrain)" opacity="0.4" pointer-events="none" />
  `;
}

