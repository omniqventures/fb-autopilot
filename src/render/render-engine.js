import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { validateImage } from '../qa/image-qa.js';
import { generateQuoteScene } from '../visuals/scenes/quote-scenes.js';
import { getFactIllustration } from '../visuals/scenes/fact-subjects.js';
import { getBrandProps } from '../visuals/props/props.js';
import { renderCartoonFace, EXPRESSIONS } from '../visuals/characters/cartoon-faces.js';
import { isVisualNearDuplicate } from '../visuals/variation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_DIR = path.resolve(__dirname, '../../output/images');
const TEMP_DIR = path.resolve(__dirname, '../../temp');

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapText(text, maxChars = 32) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3); // Max 3 lines enforced
}

/**
 * 100% Code-Only Visual Renderer
 * Generates lossless 1080x1350 PNG images entirely in code.
 */
async function renderCodeOnlyPost(props, outPath, seed = 1) {
  const { style, text, topText, brandA, brandB, keyPhrase, source, handle = '@ApexDaily' } = props;
  const width = 1080;
  const height = 1350;

  let fullSvg = '';

  if (style === 'quote') {
    // 1. Generate dark cinematic code scene (car silhouette, glowing taillights, wet reflections, fog, grain)
    const sceneBackgroundSvg = generateQuoteScene(seed);
    const lines = wrapText(text || "Discipline will carry you when motivation leaves.", 28);
    const textSvg = lines.map((line, idx) => {
      const y = 480 + (idx * 64);
      return `<text x="540" y="${y}" font-family="'Segoe UI', Roboto, -apple-system, sans-serif" font-weight="300" font-size="44" fill="#ffffff" text-anchor="middle" letter-spacing="1">"${escapeXml(line)}"</text>`;
    }).join('\n');

    fullSvg = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
        ${sceneBackgroundSvg.replace(/^<svg[^>]*>|<\/svg>$/gi, '')}
        <!-- Centered Thin Motivational Text with Generous Negative Space -->
        <g id="quote-overlay">
          ${textSvg}
          <text x="540" y="1250" font-family="'Segoe UI', Roboto, sans-serif" font-weight="400" font-size="22" fill="#94a3b8" opacity="0.8" text-anchor="middle" letter-spacing="3">${escapeXml(handle.toUpperCase())}</text>
        </g>
      </svg>
    `;
  } else if (style === 'fact') {
    // 2. Fact Style: Vector illustration of subject + circular zoom inset + pointer arrow + highlighted keyword
    const factSubject = getFactIllustration(props.subject || props.text || '', seed);
    const lines = wrapText(text || "Honey found in ancient tombs is still edible after 3,000 years.", 30);
    const textSvg = lines.map((line, idx) => {
      const y = 1070 + (idx * 50);
      return `<text x="540" y="${y}" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="34" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">${escapeXml(line.toUpperCase())}</text>`;
    }).join('\n');

    // Render-time variation: 5 distinct dark scientific palettes
    const FACT_PALETTES = [
      { bg1: '#070a10', bg2: '#0c121e', bg3: '#040609', ring1: '#38bdf8', ring2: '#0284c7', highlight: '#ffde59', hlText: '#090c10' },
      { bg1: '#04130d', bg2: '#082319', bg3: '#020c08', ring1: '#34d399', ring2: '#059669', highlight: '#facc15', hlText: '#022c22' },
      { bg1: '#0b0717', bg2: '#160e2e', bg3: '#06030c', ring1: '#a78bfa', ring2: '#7c3aed', highlight: '#fde047', hlText: '#2e1065' },
      { bg1: '#090d16', bg2: '#111827', bg3: '#05070c', ring1: '#60a5fa', ring2: '#2563eb', highlight: '#fbbf24', hlText: '#0f172a' },
      { bg1: '#140b05', bg2: '#24140a', bg3: '#0a0502', ring1: '#fb923c', ring2: '#ea580c', highlight: '#38bdf8', hlText: '#082f49' }
    ];
    const pal = FACT_PALETTES[Math.abs(seed) % FACT_PALETTES.length];

    // Composition variation: center, slightly left, or slightly right zoom focus
    const zoomPositions = [
      { cx: 540, cy: 460 },
      { cx: 480, cy: 465 },
      { cx: 600, cy: 465 }
    ];
    const zoomPos = zoomPositions[Math.abs(seed) % zoomPositions.length];

    fullSvg = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="factBg_${seed}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${pal.bg1}" />
            <stop offset="50%" stop-color="${pal.bg2}" />
            <stop offset="100%" stop-color="${pal.bg3}" />
          </linearGradient>
          <clipPath id="zoomClip_${seed}">
            <circle cx="${zoomPos.cx}" cy="${zoomPos.cy}" r="195" />
          </clipPath>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="${width}" height="${height}" fill="url(#factBg_${seed})" />

        <!-- Header Badge -->
        <rect x="420" y="90" width="240" height="42" rx="21" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
        <circle cx="445" cy="111" r="5" fill="${pal.highlight}"/>
        <text x="545" y="117" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="16" fill="#f8fafc" text-anchor="middle" letter-spacing="2">DID YOU KNOW?</text>

        <!-- Main Vector Subject Illustration -->
        ${factSubject.renderMain()}

        <!-- Circular Zoom Inset with high-magnification detail -->
        <g id="zoom-inset">
          <!-- Background drop shadow circle -->
          <circle cx="${zoomPos.cx}" cy="${zoomPos.cy}" r="200" fill="#000000" opacity="0.6" filter="url(#softGlow)" />
          
          <!-- Zoomed Content clipped inside circle -->
          <g clip-path="url(#zoomClip_${seed})">
            <g transform="translate(${zoomPos.cx - 210}, ${zoomPos.cy - 210})">
              ${factSubject.renderZoom()}
            </g>
          </g>

          <!-- Outer Precision Neon Border Ring -->
          <circle cx="${zoomPos.cx}" cy="${zoomPos.cy}" r="198" fill="none" stroke="${pal.ring1}" stroke-width="6" />
          <circle cx="${zoomPos.cx}" cy="${zoomPos.cy}" r="190" fill="none" stroke="${pal.ring2}" stroke-width="2" stroke-dasharray="10 6" />

          <!-- Indicator pointer arrow pointing to feature -->
          <line x1="${zoomPos.cx + 140}" y1="${zoomPos.cy - 100}" x2="${zoomPos.cx + 200}" y2="${zoomPos.cy - 160}" stroke="${pal.highlight}" stroke-width="4" stroke-dasharray="6 4" />
          <polygon points="${zoomPos.cx + 200},${zoomPos.cy - 170} ${zoomPos.cx + 215},${zoomPos.cy - 155} ${zoomPos.cx + 190},${zoomPos.cy - 148}" fill="${pal.highlight}" />

          <!-- Zoom Label Badge -->
          <rect x="${zoomPos.cx - 150}" y="${zoomPos.cy + 165}" width="300" height="36" rx="18" fill="#090c10" stroke="${pal.ring1}" stroke-width="2"/>
          <text x="${zoomPos.cx}" y="${zoomPos.cy + 189}" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="14" fill="${pal.ring1}" text-anchor="middle" letter-spacing="2">${escapeXml(factSubject.zoomLabel)}</text>
        </g>

        <!-- Highlighted Keyphrase Box -->
        <rect x="200" y="940" width="680" height="48" rx="8" fill="${pal.highlight}"/>
        <text x="540" y="973" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="24" fill="${pal.hlText}" text-anchor="middle" letter-spacing="2">${escapeXml((keyPhrase || 'VERIFIED FACT').toUpperCase())}</text>

        <!-- Main Fact Text -->
        ${textSvg}

        <!-- Footer -->
        <line x1="120" y1="1230" x2="960" y2="1230" stroke="#334155" stroke-width="1" stroke-opacity="0.4"/>
        <text x="140" y="1260" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="16" fill="#94a3b8" letter-spacing="1">SOURCE: ${escapeXml((source || 'SCIENTIFIC STUDY').toUpperCase())}</text>
        <text x="940" y="1260" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="16" fill="#94a3b8" text-anchor="end" letter-spacing="1">${escapeXml(handle.toUpperCase())}</text>
      </svg>
    `;
  } else if (style === 'brand') {
    // 3. Brand Rivalry Style: Real competitor names as styled text, vector props in brand colors
    const brandProps = getBrandProps(brandA || 'Brand A', brandB || 'Brand B', props.category);
    const lines = wrapText(text || "Coke fans vs Pepsi fans arguing online. Me: opening whatever is in the fridge.", 30);
    const textSvg = lines.map((line, idx) => {
      const y = 1060 + (idx * 48);
      return `<text x="540" y="${y}" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="28" fill="#f4f4f5" text-anchor="middle">"${escapeXml(line)}"</text>`;
    }).join('\n');

    // Render-time variation: 4 distinct arena themes and prop angles
    const BRAND_THEMES = [
      { bg1: '#1f1f26', bg2: '#0b0b0e', vsBg: '#f59e0b', vsText: '#121214', border: '#2a2a34' },
      { bg1: '#1e293b', bg2: '#0f172a', vsBg: '#ef4444', vsText: '#ffffff', border: '#334155' },
      { bg1: '#1e1b4b', bg2: '#0f0d26', vsBg: '#06b6d4', vsText: '#082f49', border: '#312e81' },
      { bg1: '#062c20', bg2: '#02140e', vsBg: '#facc15', vsText: '#064e3b', border: '#065f46' }
    ];
    const bTheme = BRAND_THEMES[Math.abs(seed) % BRAND_THEMES.length];
    const tiltA = ((seed % 7) - 3);
    const tiltB = (((seed + 3) % 7) - 3);
    const scaleA = 1.3 + ((seed % 3) * 0.05);
    const scaleB = 1.3 + (((seed + 1) % 3) * 0.05);

    fullSvg = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="brandBg_${seed}" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stop-color="${bTheme.bg1}" />
            <stop offset="100%" stop-color="${bTheme.bg2}" />
          </radialGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="${width}" height="${height}" fill="url(#brandBg_${seed})" />

        <!-- Top Rivalry Arena Blocks (Styled Brand Names, No Logos) -->
        <rect x="80" y="90" width="410" height="110" rx="20" fill="#18181d" stroke="${bTheme.border}" stroke-width="2"/>
        <text x="285" y="130" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="14" fill="#94a3b8" text-anchor="middle" letter-spacing="2">CORNER A</text>
        <text x="285" y="170" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle">${escapeXml((brandA || 'BRAND A').toUpperCase())}</text>

        <!-- VS Badge in Center -->
        <circle cx="540" cy="145" r="34" fill="${bTheme.vsBg}" filter="url(#softGlow)" />
        <text x="540" y="153" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="22" fill="${bTheme.vsText}" text-anchor="middle">VS</text>

        <rect x="590" y="90" width="410" height="110" rx="20" fill="#18181d" stroke="${bTheme.border}" stroke-width="2"/>
        <text x="795" y="130" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="14" fill="#94a3b8" text-anchor="middle" letter-spacing="2">CORNER B</text>
        <text x="795" y="170" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle">${escapeXml((brandB || 'BRAND B').toUpperCase())}</text>

        <!-- Middle Arena: Clean Vector Props in Brand-Inspired Colors -->
        <rect x="80" y="240" width="920" height="710" rx="24" fill="#141417" stroke="${bTheme.border}" stroke-width="2" />
        
        <!-- Arena Floor Reflection Grid -->
        <line x1="80" y1="780" x2="1000" y2="780" stroke="${bTheme.border}" stroke-width="2" />
        <ellipse cx="320" cy="780" rx="140" ry="24" fill="#09090b" opacity="0.6" />
        <ellipse cx="760" cy="780" rx="140" ry="24" fill="#09090b" opacity="0.6" />

        <!-- Prop A with Dynamic Tilt & Scale -->
        <g transform="translate(320, 580) rotate(${tiltA}) scale(${scaleA})">
          ${brandProps.propA}
        </g>

        <!-- Prop B with Dynamic Tilt & Scale -->
        <g transform="translate(760, 580) rotate(${tiltB}) scale(${scaleB})">
          ${brandProps.propB}
        </g>

        <!-- Bottom Joke Card -->
        <rect x="80" y="980" width="920" height="250" rx="20" fill="#18181b" stroke="${bTheme.border}" stroke-width="1.5"/>
        ${textSvg}

        <line x1="120" y1="1175" x2="960" y2="1175" stroke="${bTheme.border}" stroke-width="1"/>
        <text x="140" y="1205" font-family="'Segoe UI', Arial, sans-serif" font-weight="500" font-size="14" fill="#71717a">Satire / Consumer Commentary (No affiliation)</text>
        <text x="940" y="1205" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="14" fill="#a1a1aa" text-anchor="end">${escapeXml(handle)}</text>
      </svg>
    `;
  } else {
    // 4. Meme Style: Parametric Cartoon Face Engine (12+ expressions)
    const expression = EXPRESSIONS[seed % EXPRESSIONS.length];
    const characterSvg = renderCartoonFace(expression, { seed, scale: 1.4 });
    const lines = wrapText(topText || text || "Me opening my fridge for the 14th time expecting new food to spawn.", 30);
    const textSvg = lines.map((line, idx) => {
      const y = 175 + (idx * 50);
      return `<text x="110" y="${y}" font-family="'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="34" fill="#0f172a">${escapeXml(line)}</text>`;
    }).join('\n');

    // Render-time variation: 4 distinct container color schemes
    const MEME_THEMES = [
      { outerBg: '#0a0d14', containerBg: '#131b2a', border: '#1e293b', glow: '#1e293b', accentText: '#64748b' },
      { outerBg: '#0d0a14', containerBg: '#1c152c', border: '#2e2348', glow: '#3b2d5c', accentText: '#a78bfa' },
      { outerBg: '#081111', containerBg: '#0e2321', border: '#163835', glow: '#1d4844', accentText: '#2dd4bf' },
      { outerBg: '#140e0a', containerBg: '#271912', border: '#3d281d', glow: '#523627', accentText: '#fb923c' }
    ];
    const mTheme = MEME_THEMES[Math.abs(seed) % MEME_THEMES.length];

    fullSvg = `
      <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${width}" height="${height}" fill="${mTheme.outerBg}"/>

        <!-- Top White Card -->
        <rect x="60" y="60" width="960" height="280" rx="24" fill="#ffffff" stroke="#e2e8f0" stroke-width="2"/>
        <text x="110" y="115" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="15" fill="${mTheme.accentText}" letter-spacing="2">RELATABLE MOMENT &#183; ${expression.toUpperCase()}</text>
        ${textSvg}

        <!-- Reaction Frame Container with dynamic background theme -->
        <rect x="60" y="370" width="960" height="880" rx="24" fill="${mTheme.containerBg}" stroke="${mTheme.border}" stroke-width="3"/>
        
        <!-- Atmospheric Interior Glow in Reaction Box -->
        <circle cx="540" cy="780" r="280" fill="${mTheme.glow}" opacity="0.4" />

        <!-- Parametric Character Face -->
        ${characterSvg}

        <!-- Footer -->
        <text x="100" y="1290" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="16" fill="${mTheme.accentText}">DAILY CHUCKLE</text>
        <text x="980" y="1290" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="16" fill="#94a3b8" text-anchor="end">${escapeXml(handle)}</text>
      </svg>
    `;
  }

  await sharp(Buffer.from(fullSvg))
    .png()
    .toFile(outPath);
}

/**
 * Main render function with QA gate + Visual Dedupe verification
 */
export async function renderPostImage(item, options = {}) {
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  const id = item.id || `post_${Date.now()}`;
  const outPath = path.join(OUTPUT_DIR, `${id}.png`);
  const sidecarPath = path.join(OUTPUT_DIR, `${id}.json`);

  let maxAttempts = 3;
  let attempt = 0;
  let qaResult = { passed: false };
  let seed = options.seed || Math.floor(Math.random() * 1000) + 1;
  let finalVisualHash = null;

  while (attempt < maxAttempts && !qaResult.passed) {
    attempt++;
    const tempFile = path.join(TEMP_DIR, `temp_${id}_attempt_${attempt}.png`);

    try {
      console.log(`[RenderEngine] Code-Rendering ${id} (${item.style}) - Attempt ${attempt}/${maxAttempts} (seed: ${seed})...`);
      await renderCodeOnlyPost(item, tempFile, seed);

      // QA Check Gate
      qaResult = await validateImage(tempFile, item);
      if (qaResult.passed) {
        // Visual near-duplicate check
        const dedupeCheck = await isVisualNearDuplicate(tempFile, id);
        if (dedupeCheck.isDuplicate) {
          console.warn(`[VisualDedupe] Near-duplicate detected for ${id}: ${dedupeCheck.reason}. Retrying with different seed...`);
          seed += 37;
          qaResult.passed = false;
          if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
          continue;
        }

        finalVisualHash = dedupeCheck.visualHash;
        fs.copyFileSync(tempFile, outPath);
        if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
        console.log(`[QA Gate] PASSED for ${id}! Saved to: ${outPath}`);
        break;
      } else {
        console.warn(`[QA Gate] FAILED attempt ${attempt} for ${id}:`, qaResult.errors);
        if (fs.existsSync(tempFile)) fs.unlinkSync(tempFile);
        seed += 13;
        if (attempt < maxAttempts && item.text && item.text.length > 80) {
          item.text = item.text.substring(0, 75).trim() + "...";
        }
      }
    } catch (err) {
      console.error(`[RenderEngine Error] Attempt ${attempt} failed: ${err.message}`);
      seed += 5;
    }
  }

  if (!qaResult.passed) {
    console.error(`[QA Gate] DISCARDED: Image ${id} failed all render QA attempts.`);
    return { passed: false, id, errors: qaResult.errors };
  }

  const sidecar = {
    id,
    style: item.style,
    pair: item.style === 'brand' ? [item.brandA, item.brandB] : undefined,
    source: "code:vector",
    visualHash: finalVisualHash,
    qa: "passed",
    renderedAt: new Date().toISOString()
  };
  fs.writeFileSync(sidecarPath, JSON.stringify(sidecar, null, 2));

  return {
    passed: true,
    id,
    imagePath: outPath,
    sidecarPath,
    sidecar
  };
}
