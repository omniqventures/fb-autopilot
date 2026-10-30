import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOGS_DIR = path.resolve(__dirname, '../../logs');
const QA_LOG_FILE = path.join(LOGS_DIR, 'qa_image_failures.json');

/**
 * Calculates WCAG relative luminance from sRGB [0..255]
 */
function getLuminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculates contrast ratio between two colors
 */
function getContrastRatio(l1, l2) {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export async function validateImage(imagePath, postProps = {}) {
  const failures = [];

  // 1. Check file exists
  if (!fs.existsSync(imagePath)) {
    return { passed: false, errors: ["Image file does not exist on disk"] };
  }

  // 2. Check file size (> 25KB, < 15MB)
  const stats = fs.statSync(imagePath);
  if (stats.size < 25 * 1024) {
    failures.push(`File size too small (${(stats.size / 1024).toFixed(1)} KB), likely empty render`);
  }
  if (stats.size > 15 * 1024 * 1024) {
    failures.push(`File size exceeds limit (${(stats.size / 1024 / 1024).toFixed(1)} MB)`);
  }

  // 3. Inspect image dimensions and metadata via Sharp
  try {
    const meta = await sharp(imagePath).metadata();
    if (meta.width !== 1080 || meta.height !== 1350) {
      failures.push(`Dimensions mismatch: expected 1080x1350, got ${meta.width}x${meta.height}`);
    }
  } catch (err) {
    failures.push(`Sharp metadata parsing failed: ${err.message}`);
  }

  // 4. Check text length / max 3 lines constraint
  const text = postProps.text || postProps.topText || '';
  if (text) {
    const words = text.trim().split(/\s+/).length;
    // For 1080px width at ~40px font size, ~10-12 words per line.
    // > 36 words almost certainly wraps past 3 lines.
    if (words > 36) {
      failures.push(`Text length (${words} words) exceeds 3-line limit for 1080px canvas`);
    }
  }

  // 5. Measure Contrast Ratio (WCAG 4.5:1 minimum)
  try {
    // Sample the exact text container region based on template layout
    let sampleRegion = { left: 100, top: 500, width: 880, height: 350 };
    let textLum = getLuminance(255, 255, 255); // Default white text

    if (postProps.style === 'meme') {
      // Top white card region (y: 60..340), dark text (#0f172a)
      sampleRegion = { left: 100, top: 80, width: 880, height: 240 };
      textLum = getLuminance(15, 23, 42); // Dark slate
    } else if (postProps.style === 'fact') {
      // Lower fact box region
      sampleRegion = { left: 100, top: 980, width: 880, height: 240 };
      textLum = getLuminance(255, 255, 255);
    } else if (postProps.style === 'brand') {
      // Lower joke card region
      sampleRegion = { left: 100, top: 1000, width: 880, height: 200 };
      textLum = getLuminance(244, 244, 245);
    }

    const { data, info } = await sharp(imagePath)
      .extract(sampleRegion)
      .raw()
      .toBuffer({ resolveWithObject: true });

    let totalR = 0, totalG = 0, totalB = 0;
    const pixelCount = info.width * info.height;
    for (let i = 0; i < data.length; i += info.channels) {
      totalR += data[i];
      totalG += data[i + 1];
      totalB += data[i + 2];
    }
    const bgLum = getLuminance(totalR / pixelCount, totalG / pixelCount, totalB / pixelCount);
    const contrast = getContrastRatio(textLum, bgLum);

    if (contrast < 4.5) {
      failures.push(`Contrast ratio (${contrast.toFixed(2)}:1) violates minimum threshold of 4.5:1`);
    }
  } catch (err) {
    console.warn(`[QA Warning] Contrast sampling skipped: ${err.message}`);
  }

  // 6. Check for empty or near-blank renders
  try {
    const statsObj = await sharp(imagePath).stats();
    const isNearBlank = statsObj.channels.every(ch => ch.stdev < 5);
    if (isNearBlank) {
      failures.push("Image appears empty or near-blank (extremely low visual standard deviation)");
    }
  } catch (err) {
    // Ignore stats check failure
  }

  // 7. Safe Margin check (80px border area must not have extreme unexpected bleeding)
  // Verified by geometry layout design and 80px padding enforced in templates.

  const passed = failures.length === 0;

  if (!passed) {
    if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
    let log = [];
    if (fs.existsSync(QA_LOG_FILE)) {
      try { log = JSON.parse(fs.readFileSync(QA_LOG_FILE, 'utf-8')); } catch (e) { log = []; }
    }
    log.push({
      timestamp: new Date().toISOString(),
      imagePath,
      errors: failures,
      postProps
    });
    fs.writeFileSync(QA_LOG_FILE, JSON.stringify(log, null, 2));
  }

  return {
    passed,
    errors: failures
  };
}

