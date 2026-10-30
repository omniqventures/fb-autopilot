import { getSvgFilters, renderFogOverlay, renderWetReflections, renderVignetteAndGrain } from '../effects/effects.js';

/**
 * 8+ Dark Cinematic Scenes with Car Silhouettes, Glowing Red Taillights,
 * Wet Reflections, Fog and Atmospheric Depth.
 */

// 3 Car Silhouette Variants (Drawn via SVG paths)
function getCarSilhouette(variant = 'hypercar', centerX = 540, baseY = 920, scale = 1.0) {
  if (variant === 'hypercar') {
    // Low-slung wide aero hypercar with full-width blade LED taillight
    return `
      <g class="car-hypercar" transform="translate(${centerX}, ${baseY}) scale(${scale})">
        <!-- Diffuser and underbody shadow -->
        <ellipse cx="0" cy="18" rx="270" ry="24" fill="#000000" opacity="0.95" />
        
        <!-- Main body chassis silhouette -->
        <path d="M-240,10 
                 C-240,-15 -210,-45 -150,-55 
                 C-130,-58 -80,-85 -40,-115 
                 C-20,-130 20,-130 40,-115 
                 C80,-85 130,-58 150,-55 
                 C210,-45 240,-15 240,10 
                 C230,15 200,20 0,20 
                 C-200,20 -230,15 -240,10 Z" 
              fill="#08090c" stroke="#1c1f26" stroke-width="1.5" />
        
        <!-- Greenhouse / Cockpit glass reflection -->
        <path d="M-85,-70 C-50,-115 -25,-122 0,-122 C25,-122 50,-115 85,-70 C40,-74 -40,-74 -85,-70 Z" 
              fill="#0f141c" stroke="#2a3241" stroke-width="1" opacity="0.8" />
        
        <!-- Rear Aero Wing -->
        <rect x="-190" y="-72" width="380" height="8" rx="3" fill="#0c0e14" stroke="#252a36" stroke-width="1" />
        <rect x="-120" y="-64" width="10" height="25" fill="#08090d" />
        <rect x="110" y="-64" width="10" height="25" fill="#08090d" />

        <!-- Continuous Razor-Thin LED Taillight Strip with Glowing Red Core -->
        <path d="M-210,-20 Q0,-14 210,-20" stroke="#ff2244" stroke-width="7" fill="none" filter="url(#redGlow)" />
        <path d="M-210,-20 Q0,-14 210,-20" stroke="#ffffff" stroke-width="2.5" fill="none" />
        <circle cx="-210" cy="-20" r="4" fill="#ff4466" filter="url(#softGlow)" />
        <circle cx="210" cy="-20" r="4" fill="#ff4466" filter="url(#softGlow)" />
      </g>
    `;
  } else if (variant === 'muscle') {
    // Wide muscular fastback coupe with segmented quad taillights
    return `
      <g class="car-muscle" transform="translate(${centerX}, ${baseY}) scale(${scale})">
        <ellipse cx="0" cy="18" rx="260" ry="22" fill="#000000" opacity="0.95" />
        <path d="M-230,12 
                 C-230,-20 -205,-40 -160,-50 
                 C-135,-55 -90,-80 -55,-105 
                 C-30,-120 30,-120 55,-105 
                 C90,-80 135,-55 160,-50 
                 C205,-40 230,-20 230,12 
                 Z" 
              fill="#090b10" stroke="#1a202c" stroke-width="1.5" />
        
        <!-- Rear spoiler lip -->
        <rect x="-170" y="-56" width="340" height="6" rx="2" fill="#141923" />

        <!-- Quad Red Taillight Clusters with Glow -->
        <g filter="url(#redGlow)">
          <rect x="-190" y="-28" width="45" height="12" rx="3" fill="#ff1a3c" />
          <rect x="-135" y="-28" width="45" height="12" rx="3" fill="#ff1a3c" />
          <rect x="90" y="-28" width="45" height="12" rx="3" fill="#ff1a3c" />
          <rect x="145" y="-28" width="45" height="12" rx="3" fill="#ff1a3c" />
        </g>
        <!-- Bright inner cores -->
        <rect x="-185" y="-26" width="35" height="8" rx="2" fill="#ffffff" opacity="0.9" />
        <rect x="-130" y="-26" width="35" height="8" rx="2" fill="#ffffff" opacity="0.9" />
        <rect x="95" y="-26" width="35" height="8" rx="2" fill="#ffffff" opacity="0.9" />
        <rect x="150" y="-26" width="35" height="8" rx="2" fill="#ffffff" opacity="0.9" />
      </g>
    `;
  } else {
    // Flowing luxury GT coupe silhouette with subtle arched LED ribbon
    return `
      <g class="car-gt" transform="translate(${centerX}, ${baseY}) scale(${scale})">
        <ellipse cx="0" cy="18" rx="280" ry="24" fill="#000000" opacity="0.95" />
        <path d="M-250,14 
                 C-250,-10 -220,-38 -170,-48 
                 C-120,-58 -70,-90 -35,-118 
                 C-15,-128 15,-128 35,-118 
                 C70,-90 120,-58 170,-48 
                 C220,-38 250,-10 250,14 
                 Z" 
              fill="#080a0f" stroke="#222733" stroke-width="1.5" />
        <!-- Ducktail lip -->
        <path d="M-140,-48 Q0,-55 140,-48" stroke="#1f2430" stroke-width="4" fill="none" />

        <!-- Arched Sleek Taillight Ribbon -->
        <path d="M-210,-24 Q0,-32 210,-24" stroke="#ff2a4a" stroke-width="6" fill="none" filter="url(#redGlow)" />
        <path d="M-210,-24 Q0,-32 210,-24" stroke="#ffffff" stroke-width="2" fill="none" />
      </g>
    `;
  }
}

/**
 * Generates one of 8+ dark cinematic scenes entirely in code
 */
export function generateQuoteScene(seed = 1) {
  const width = 1080;
  const height = 1350;

  const scenes = [
    'cyberpunk-alley',
    'misty-streetlight',
    'brutalist-overlook',
    'rainy-highway',
    'estate-gates',
    'concrete-underpass',
    'coastal-pier',
    'architectural-portal'
  ];

  const carVariants = ['hypercar', 'muscle', 'gt'];
  const sceneType = scenes[seed % scenes.length];
  const carVariant = carVariants[(seed + 1) % carVariants.length];

  let environmentSvg = '';
  let lightReflections = [];

  if (sceneType === 'cyberpunk-alley') {
    // Narrow dark alley with towering brick walls and steam vents
    environmentSvg = `
      <!-- Deep dark alley background -->
      <rect width="${width}" height="${height}" fill="#06080c" />
      <!-- Left wall perspective -->
      <polygon points="0,0 240,400 240,1100 0,1350" fill="#0b0e14" stroke="#18202c" stroke-width="1" />
      <!-- Right wall perspective -->
      <polygon points="1080,0 840,400 840,1100 1080,1350" fill="#0b0e14" stroke="#18202c" stroke-width="1" />
      <!-- Distant end alley portal -->
      <rect x="360" y="460" width="360" height="420" fill="#090d15" opacity="0.9" />
      <line x1="240" y1="880" x2="840" y2="880" stroke="#1e293b" stroke-width="2" />
      <!-- Wet ground surface -->
      <polygon points="240,880 840,880 1080,1350 0,1350" fill="url(#wetGroundGrad)" />
      <!-- Subtle neon sign reflections on brick -->
      <rect x="60" y="320" width="12" height="180" fill="#06b6d4" opacity="0.3" filter="url(#softGlow)" />
      <rect x="1008" y="280" width="12" height="220" fill="#f43f5e" opacity="0.25" filter="url(#softGlow)" />
    `;
    lightReflections = [
      { x: 380, y: 920, color: '#ff2244', radius: 45, length: 300, opacity: 0.6 },
      { x: 700, y: 920, color: '#ff2244', radius: 45, length: 300, opacity: 0.6 },
      { x: 540, y: 930, color: '#ff1133', radius: 90, length: 340, opacity: 0.45 }
    ];
  } else if (sceneType === 'misty-streetlight') {
    // Single atmospheric streetlamp illuminating car silhouette
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#07090e" />
      <!-- Streetlamp post and warm cone -->
      <line x1="220" y1="200" x2="220" y2="920" stroke="#1e293b" stroke-width="8" />
      <path d="M220,200 Q220,160 270,160 L310,160" stroke="#1e293b" stroke-width="6" fill="none" />
      <circle cx="310" cy="165" r="14" fill="#fef08a" filter="url(#softGlow)" />
      <polygon points="310,170 110,950 560,950" fill="url(#lightConeGrad)" opacity="0.6" />
      <!-- Wet road -->
      <rect x="0" y="870" width="${width}" height="480" fill="url(#wetGroundGrad)" />
    `;
    lightReflections = [
      { x: 310, y: 910, color: '#fef08a', radius: 60, length: 240, opacity: 0.35 },
      { x: 420, y: 920, color: '#ff2244', radius: 40, length: 280, opacity: 0.55 },
      { x: 660, y: 920, color: '#ff2244', radius: 40, length: 280, opacity: 0.55 }
    ];
  } else if (sceneType === 'brutalist-overlook') {
    // Concrete balcony overlooking distant misty skyline
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#05070a" />
      <!-- Distant cityscape skyline bars with bokeh dots -->
      <g opacity="0.25">
        <rect x="180" y="560" width="60" height="280" fill="#1e293b" />
        <rect x="260" y="520" width="80" height="320" fill="#1e293b" />
        <rect x="420" y="500" width="70" height="340" fill="#1e293b" />
        <rect x="680" y="540" width="90" height="300" fill="#1e293b" />
        <rect x="800" y="490" width="75" height="350" fill="#1e293b" />
        <circle cx="320" cy="540" r="3" fill="#fef08a" />
        <circle cx="450" cy="520" r="3" fill="#38bdf8" />
        <circle cx="730" cy="560" r="3" fill="#f43f5e" />
      </g>
      <!-- Concrete ledge barrier -->
      <line x1="0" y1="840" x2="${width}" y2="840" stroke="#334155" stroke-width="8" />
      <rect x="0" y="844" width="${width}" height="506" fill="url(#wetGroundGrad)" />
    `;
    lightReflections = [
      { x: 400, y: 920, color: '#ff2244', radius: 50, length: 300, opacity: 0.55 },
      { x: 680, y: 920, color: '#ff2244', radius: 50, length: 300, opacity: 0.55 }
    ];
  } else if (sceneType === 'rainy-highway') {
    // Highway vanishing point with road dividers and rain streaks
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#06080d" />
      <!-- Vanishing point perspective lines -->
      <polygon points="540,650 0,1350 1080,1350" fill="url(#wetGroundGrad)" />
      <!-- Road markings receding -->
      <polygon points="538,680 542,680 546,740 534,740" fill="#ffffff" opacity="0.3" />
      <polygon points="534,770 546,770 552,860 528,860" fill="#ffffff" opacity="0.4" />
      <polygon points="526,900 554,900 564,1030 516,1030" fill="#ffffff" opacity="0.5" />
      <polygon points="510,1080 570,1080 584,1280 496,1280" fill="#ffffff" opacity="0.6" />
      <!-- Overhead gantry bridge -->
      <line x1="120" y1="520" x2="960" y2="520" stroke="#1e293b" stroke-width="12" />
      <line x1="240" y1="520" x2="240" y2="750" stroke="#1e293b" stroke-width="8" />
      <line x1="840" y1="520" x2="840" y2="750" stroke="#1e293b" stroke-width="8" />
    `;
    lightReflections = [
      { x: 420, y: 920, color: '#ff1e38', radius: 55, length: 350, opacity: 0.65 },
      { x: 660, y: 920, color: '#ff1e38', radius: 55, length: 350, opacity: 0.65 }
    ];
  } else if (sceneType === 'estate-gates') {
    // Grand wrought iron gates with dark trees and circular wet driveway
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#07090e" />
      <!-- Dark tree canopies on flanks -->
      <path d="M-50,300 Q140,200 220,500 L220,850 L-50,850 Z" fill="#090d14" opacity="0.8" />
      <path d="M1130,300 Q940,200 860,500 L860,850 L1130,850 Z" fill="#090d14" opacity="0.8" />
      <!-- Gate pillars -->
      <rect x="220" y="440" width="80" height="420" fill="#0f172a" stroke="#1e293b" stroke-width="3" />
      <rect x="780" y="440" width="80" height="420" fill="#0f172a" stroke="#1e293b" stroke-width="3" />
      <!-- Gate arch -->
      <path d="M300,500 Q540,380 780,500" stroke="#1e293b" stroke-width="6" fill="none" />
      <!-- Wet ground -->
      <rect x="0" y="850" width="${width}" height="500" fill="url(#wetGroundGrad)" />
    `;
    lightReflections = [
      { x: 410, y: 920, color: '#ff2244', radius: 50, length: 320, opacity: 0.6 },
      { x: 670, y: 920, color: '#ff2244', radius: 50, length: 320, opacity: 0.6 }
    ];
  } else if (sceneType === 'concrete-underpass') {
    // Brutalist tunnel with linear light fixtures
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#080a0f" />
      <polygon points="120,0 320,400 320,860 120,1350" fill="#0d1117" stroke="#1e293b" stroke-width="2" />
      <polygon points="960,0 760,400 760,860 960,1350" fill="#0d1117" stroke="#1e293b" stroke-width="2" />
      <!-- Overhead ceiling fixture -->
      <rect x="420" y="240" width="240" height="12" rx="4" fill="#94a3b8" opacity="0.4" filter="url(#softGlow)" />
      <!-- Wet floor -->
      <rect x="0" y="860" width="${width}" height="490" fill="url(#wetGroundGrad)" />
    `;
    lightReflections = [
      { x: 540, y: 900, color: '#94a3b8', radius: 70, length: 220, opacity: 0.25 },
      { x: 420, y: 920, color: '#ff2244', radius: 45, length: 320, opacity: 0.6 },
      { x: 660, y: 920, color: '#ff2244', radius: 45, length: 320, opacity: 0.6 }
    ];
  } else if (sceneType === 'coastal-pier') {
    // Wet pier dock with bollards and mist horizon
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#060911" />
      <!-- Horizon glow line -->
      <line x1="0" y1="740" x2="${width}" y2="740" stroke="#1e293b" stroke-width="2" opacity="0.5" />
      <!-- Distant water ripples -->
      <line x1="200" y1="770" x2="480" y2="770" stroke="#0ea5e9" stroke-width="1" opacity="0.2" />
      <line x1="600" y1="785" x2="880" y2="785" stroke="#0ea5e9" stroke-width="1" opacity="0.2" />
      <!-- Wooden pier dock planks -->
      <rect x="0" y="840" width="${width}" height="510" fill="url(#wetGroundGrad)" />
      <!-- Pier bollards -->
      <rect x="80" y="810" width="36" height="70" rx="6" fill="#1e293b" />
      <rect x="964" y="810" width="36" height="70" rx="6" fill="#1e293b" />
    `;
    lightReflections = [
      { x: 410, y: 920, color: '#ff2244', radius: 48, length: 320, opacity: 0.55 },
      { x: 670, y: 920, color: '#ff2244', radius: 48, length: 320, opacity: 0.55 }
    ];
  } else {
    // Architectural portal / minimalist illuminated archway
    environmentSvg = `
      <rect width="${width}" height="${height}" fill="#06080d" />
      <!-- Geometric illuminated archway portal -->
      <path d="M240,860 L240,420 Q540,260 840,420 L840,860" stroke="#334155" stroke-width="6" fill="none" opacity="0.6" />
      <path d="M260,860 L260,435 Q540,285 820,435 L820,860" stroke="#0ea5e9" stroke-width="2" fill="none" opacity="0.4" filter="url(#softGlow)" />
      <rect x="0" y="860" width="${width}" height="490" fill="url(#wetGroundGrad)" />
    `;
    lightReflections = [
      { x: 420, y: 920, color: '#ff2244', radius: 45, length: 300, opacity: 0.6 },
      { x: 660, y: 920, color: '#ff2244', radius: 45, length: 300, opacity: 0.6 }
    ];
  }

  const carSvg = getCarSilhouette(carVariant, 540, 920, 1.0);
  const fogSvg = renderFogOverlay(width, height, seed);
  const wetReflectionsSvg = renderWetReflections(width, height, lightReflections);
  const vignetteAndGrainSvg = renderVignetteAndGrain(width, height);

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      ${getSvgFilters()}
      ${environmentSvg}
      ${wetReflectionsSvg}
      ${carSvg}
      ${fogSvg}
      ${vignetteAndGrainSvg}
    </svg>
  `;
}

