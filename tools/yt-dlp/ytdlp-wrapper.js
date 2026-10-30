import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOGS_FILE = path.resolve(__dirname, '../../logs/downloads.json');

function logDownload(url, license, destination) {
  const dir = path.dirname(LOGS_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  let log = [];
  if (fs.existsSync(LOGS_FILE)) {
    try {
      log = JSON.parse(fs.readFileSync(LOGS_FILE, 'utf-8'));
    } catch (e) {
      log = [];
    }
  }

  log.push({
    timestamp: new Date().toISOString(),
    sourceUrl: url,
    licenseDeclared: license,
    destinationFile: destination
  });

  fs.writeFileSync(LOGS_FILE, JSON.stringify(log, null, 2));
}

export function downloadWithYtDlp(sourceUrl, license, outputTemplate) {
  // STRICT GUARD: Must supply declared source URL and valid license flag
  if (!sourceUrl || !sourceUrl.startsWith('http')) {
    throw new Error("[YT-DLP Guard] Refusing execution: --source-url must be provided and must be a valid HTTP(S) URL.");
  }
  if (!license || license.trim().length === 0) {
    throw new Error("[YT-DLP Guard] Refusing execution: --license flag is required. You must declare CC0, CC-BY, or 'Own Clip'.");
  }

  const validLicenses = ['cc0', 'cc-by', 'royalty-free', 'own clip', 'creative commons', 'public domain'];
  const licLower = license.toLowerCase();
  const isPermitted = validLicenses.some(l => licLower.includes(l));
  if (!isPermitted) {
    throw new Error(`[YT-DLP Guard] Refusing execution: Declared license '${license}' is not permitted. Only own clips and CC0/CC-BY royalty-free material may be processed.`);
  }

  console.log(`[YT-DLP Guard] License verified: "${license}" for ${sourceUrl}`);
  const cmd = `yt-dlp -f "bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best" -o "${outputTemplate}" "${sourceUrl}"`;
  execSync(cmd, { stdio: 'inherit' });

  logDownload(sourceUrl, license, outputTemplate);
  console.log(`[YT-DLP Guard] Download logged to logs/downloads.json`);
}

// CLI usage
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let sourceUrl = null;
  let license = null;
  let output = 'output/videos/%(title)s.%(ext)s';

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--source-url' && args[i + 1]) {
      sourceUrl = args[i + 1];
      i++;
    } else if (args[i] === '--license' && args[i + 1]) {
      license = args[i + 1];
      i++;
    } else if (args[i] === '--output' && args[i + 1]) {
      output = args[i + 1];
      i++;
    }
  }

  try {
    downloadWithYtDlp(sourceUrl, license, output);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}

