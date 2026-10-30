import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const GENERATED_DIR = path.resolve(__dirname, '../../assets/generated');

/**
 * Creates high-aesthetic procedural background plates when online stock is offline/bypassed.
 * Generates 1080x1350 images tailored to each style.
 */
export async function getOrCreateGeneratedImage(style, topic = 'general') {
  if (!fs.existsSync(GENERATED_DIR)) {
    fs.mkdirSync(GENERATED_DIR, { recursive: true });
  }

  const safeTopic = topic.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase().substring(0, 20);
  const outPath = path.join(GENERATED_DIR, `${style}_${safeTopic}.png`);

  if (fs.existsSync(outPath)) {
    return {
      filePath: outPath,
      source: "local-procedural-art",
      attribution: "fb-autopilot aesthetic generator"
    };
  }

  let svgOverlay = '';

  if (style === 'quote') {
    // Dark moody architectural gradient with subtle golden/cyan ambient lighting
    svgOverlay = `
      <svg width="1080" height="1350" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0a0c10"/>
            <stop offset="40%" stop-color="#141820"/>
            <stop offset="100%" stop-color="#07080a"/>
          </linearGradient>
          <radialGradient id="amb" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stop-color="#1e293b" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#050608" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1080" height="1350" fill="url(#g1)"/>
        <rect width="1080" height="1350" fill="url(#amb)"/>
        <!-- Minimal architectural geometry lines -->
        <line x1="120" y1="200" x2="960" y2="200" stroke="#334155" stroke-width="1" stroke-opacity="0.3"/>
        <line x1="120" y1="1150" x2="960" y2="1150" stroke="#334155" stroke-width="1" stroke-opacity="0.3"/>
        <circle cx="540" cy="550" r="280" fill="none" stroke="#1e293b" stroke-width="2" stroke-opacity="0.25"/>
      </svg>
    `;
  } else if (style === 'fact') {
    // Deep science / nature dark slate backdrop with grid points and subject ring
    svgOverlay = `
      <svg width="1080" height="1350" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gf" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#090d16"/>
            <stop offset="50%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#020617"/>
          </linearGradient>
          <radialGradient id="ringglow" cx="50%" cy="36%" r="35%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#020617" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1080" height="1350" fill="url(#gf)"/>
        <rect width="1080" height="1350" fill="url(#ringglow)"/>
        <!-- Zoom ring target guide -->
        <circle cx="540" cy="460" r="220" fill="#0b1120" stroke="#38bdf8" stroke-width="4"/>
        <circle cx="540" cy="460" r="212" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="8 6"/>
        <text x="540" y="470" font-family="Arial, sans-serif" font-size="28" font-weight="bold" fill="#38bdf8" text-anchor="middle" letter-spacing="4">ZOOM INSET</text>
      </svg>
    `;
  } else if (style === 'brand') {
    // Elegant two-tone versus neutral cards
    svgOverlay = `
      <svg width="1080" height="1350" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gb" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#121214"/>
            <stop offset="100%" stop-color="#1a1a1e"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1350" fill="url(#gb)"/>
        <!-- Split arena blocks -->
        <rect x="80" y="180" width="440" height="520" rx="24" fill="#202024" stroke="#2e2e34" stroke-width="2"/>
        <rect x="560" y="180" width="440" height="520" rx="24" fill="#202024" stroke="#2e2e34" stroke-width="2"/>
        <!-- VS Badge in center -->
        <circle cx="540" cy="440" r="48" fill="#f59e0b"/>
        <text x="540" y="450" font-family="Arial, sans-serif" font-size="24" font-weight="900" fill="#18181b" text-anchor="middle">VS</text>
      </svg>
    `;
  } else {
    // Meme: clean card frame with rounded reaction container
    svgOverlay = `
      <svg width="1080" height="1350" xmlns="http://www.w3.org/2000/svg">
        <rect width="1080" height="1350" fill="#0f172a"/>
        <!-- Top text container card -->
        <rect x="60" y="60" width="960" height="340" rx="20" fill="#ffffff"/>
        <!-- Reaction image canvas below -->
        <rect x="60" y="430" width="960" height="840" rx="24" fill="#1e293b" stroke="#334155" stroke-width="2"/>
        <!-- Subtle expressive graphic icon -->
        <circle cx="540" cy="850" r="160" fill="#334155" fill-opacity="0.3"/>
        <text x="540" y="865" font-family="Arial, sans-serif" font-size="36" fill="#94a3b8" text-anchor="middle">REACTION SCENE</text>
      </svg>
    `;
  }

  await sharp(Buffer.from(svgOverlay))
    .resize(1080, 1350)
    .png()
    .toFile(outPath);

  return {
    filePath: outPath,
    source: "local-procedural-art",
    attribution: "fb-autopilot visual engine"
  };
}

