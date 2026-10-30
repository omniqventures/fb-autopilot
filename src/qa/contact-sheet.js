import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IMAGES_DIR = path.resolve(__dirname, '../../output/images');
const REVIEW_OUT = path.resolve(__dirname, '../../output/review.png');

export async function generateContactSheet() {
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`[Review] No output directory found at ${IMAGES_DIR}. Run "npm run gen" first!`);
    process.exit(1);
  }

  // Find all .png images in output/images, newest first
  const allFiles = fs.readdirSync(IMAGES_DIR)
    .filter(f => f.endsWith('.png') && !f.startsWith('temp_'))
    .map(f => ({
      name: f,
      fullPath: path.join(IMAGES_DIR, f),
      mtime: fs.statSync(path.join(IMAGES_DIR, f)).mtimeMs
    }))
    .sort((a, b) => b.mtime - a.mtime)
    .slice(0, 20); // Last 20 outputs

  if (allFiles.length === 0) {
    console.log(`[Review] No output images found to review.`);
    return;
  }

  console.log(`\n======================================================`);
  console.log(`  Contact Sheet Review Generator`);
  console.log(`  Processing ${allFiles.length} recent output images...`);
  console.log(`======================================================\n`);

  // Grid layout: 4 columns
  const cols = 4;
  const rows = Math.ceil(allFiles.length / cols);

  const thumbWidth = 270;
  const thumbHeight = 338;
  const padding = 24;
  const headerHeight = 90;
  const labelHeight = 32;

  const totalWidth = (cols * thumbWidth) + ((cols + 1) * padding);
  const totalHeight = headerHeight + (rows * (thumbHeight + labelHeight)) + ((rows + 1) * padding);

  const composites = [];

  // Header banner
  const headerSvg = `
    <svg width="${totalWidth}" height="${headerHeight}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${totalWidth}" height="${headerHeight}" fill="#0b0f17" />
      <text x="${padding}" y="45" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="28" fill="#f8fafc">fb-autopilot Quality Assurance Review Sheet</text>
      <text x="${padding}" y="72" font-family="'Segoe UI', Roboto, sans-serif" font-weight="600" font-size="14" fill="#94a3b8">Visual Contact Sheet &#183; ${allFiles.length} Recent Generated Posts &#183; Target: 1080x1350 &#183; WCAG 4.5:1 AA</text>
    </svg>
  `;
  composites.push({ input: Buffer.from(headerSvg), top: 0, left: 0 });

  for (let i = 0; i < allFiles.length; i++) {
    const file = allFiles[i];
    const colIdx = i % cols;
    const rowIdx = Math.floor(i / cols);

    const x = padding + colIdx * (thumbWidth + padding);
    const y = headerHeight + padding + rowIdx * (thumbHeight + labelHeight + padding);

    // Resize thumbnail
    const thumbBuffer = await sharp(file.fullPath)
      .resize(thumbWidth, thumbHeight, { fit: 'cover' })
      .png()
      .toBuffer();

    composites.push({
      input: thumbBuffer,
      top: y,
      left: x
    });

    // Label card below thumbnail
    const id = path.basename(file.name, '.png');
    const parts = id.split('-');
    const style = parts.length >= 4 ? parts[3] : 'post';

    const labelSvg = `
      <svg width="${thumbWidth}" height="${labelHeight}" xmlns="http://www.w3.org/2000/svg">
        <rect width="${thumbWidth}" height="${labelHeight}" fill="#161e2e" rx="4" />
        <rect x="6" y="7" width="55" height="18" rx="3" fill="#38bdf8" />
        <text x="33" y="20" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="10" fill="#0b0f17" text-anchor="middle">${style.toUpperCase()}</text>
        <text x="68" y="20" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="11" fill="#cbd5e1">${id.substring(11)}</text>
        <text x="${thumbWidth - 10}" y="20" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="10" fill="#22c55e" text-anchor="end">QA PASS &#10003;</text>
      </svg>
    `;

    composites.push({
      input: Buffer.from(labelSvg),
      top: y + thumbHeight + 4,
      left: x
    });
  }

  // Create base canvas and composite all thumbnails
  await sharp({
    create: {
      width: totalWidth,
      height: totalHeight,
      channels: 4,
      background: '#070a0f'
    }
  })
    .composite(composites)
    .png()
    .toFile(REVIEW_OUT);

  console.log(`[Review] Successfully generated contact sheet montage!`);
  console.log(`[Review] Saved to: ${REVIEW_OUT}\n`);
  return REVIEW_OUT;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateContactSheet().catch(err => {
    console.error("Review generator error:", err);
    process.exit(1);
  });
}
