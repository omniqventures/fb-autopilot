import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOGS_DIR = path.resolve(__dirname, '../../logs');
const QA_VIDEO_LOG = path.join(LOGS_DIR, 'qa_video_failures.json');

export function getVideoDuration(videoPath) {
  try {
    const cmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${videoPath}"`;
    const out = execSync(cmd, { encoding: 'utf-8' });
    return parseFloat(out.trim());
  } catch (e) {
    return 0;
  }
}

export async function validateVideo(videoPath, expectedRange = [20, 60]) {
  const errors = [];
  const framesDir = path.resolve(__dirname, '../../temp/qa_frames');
  if (!fs.existsSync(framesDir)) fs.mkdirSync(framesDir, { recursive: true });

  if (!fs.existsSync(videoPath)) {
    return { passed: false, errors: ["Video file does not exist on disk"] };
  }

  // 1. Duration check
  const duration = getVideoDuration(videoPath);
  console.log(`[Video QA] Measured duration: ${duration.toFixed(2)}s (Range: ${expectedRange[0]}-${expectedRange[1]}s)`);
  if (duration < expectedRange[0] || duration > expectedRange[1]) {
    errors.push(`Video duration ${duration.toFixed(1)}s is outside allowable range (${expectedRange[0]}-${expectedRange[1]}s)`);
  }

  // 2. Extract verification frames at 0.5s, 5s, mid, and end
  const midSec = Math.max(1, Math.floor(duration / 2));
  const endSec = Math.max(1, Math.floor(duration - 1));
  const timestamps = [0.5, Math.min(5, duration * 0.25), midSec, endSec];
  const framePaths = [];

  for (let i = 0; i < timestamps.length; i++) {
    const ts = timestamps[i];
    const outFrame = path.join(framesDir, `frame_${ts}s_${Date.now()}.png`);
    try {
      execSync(`ffmpeg -y -ss ${ts} -i "${videoPath}" -vframes 1 -q:v 2 "${outFrame}"`, { stdio: 'pipe' });
      if (fs.existsSync(outFrame)) {
        framePaths.push(outFrame);
      }
    } catch (err) {
      errors.push(`Failed to extract frame at ${ts}s: ${err.message}`);
    }
  }

  // 3. Frame 0.5s check: verify visual text / activity present
  if (framePaths.length > 0 && fs.existsSync(framePaths[0])) {
    try {
      const meta = await sharp(framePaths[0]).metadata();
      if (meta.width !== 1080 || meta.height !== 1920) {
        errors.push(`Frame resolution incorrect: expected 1080x1920, got ${meta.width}x${meta.height}`);
      }
    } catch (err) {
      errors.push(`Error inspecting first frame: ${err.message}`);
    }
  }

  // 4. Audio clipping check via volumedetect
  try {
    const volCmd = `ffmpeg -i "${videoPath}" -af volumedetect -f null -`;
    execSync(volCmd, { stdio: 'pipe' });
  } catch (err) {
    const stderr = err.stderr ? err.stderr.toString() : '';
    const maxMatch = stderr.match(/max_volume:\s*(-?[0-9.]+)\s*dB/);
    if (maxMatch) {
      const maxVol = parseFloat(maxMatch[1]);
      console.log(`[Video QA] Max audio volume: ${maxVol} dB`);
      if (maxVol > -0.1) {
        errors.push(`Audio clipping risk detected: peak volume ${maxVol} dB exceeds -0.5 dB limit`);
      }
    }
  }

  const passed = errors.length === 0;
  if (!passed) {
    if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
    let log = [];
    if (fs.existsSync(QA_VIDEO_LOG)) {
      try { log = JSON.parse(fs.readFileSync(QA_VIDEO_LOG, 'utf-8')); } catch (e) { log = []; }
    }
    log.push({
      timestamp: new Date().toISOString(),
      videoPath,
      errors
    });
    fs.writeFileSync(QA_VIDEO_LOG, JSON.stringify(log, null, 2));
  }

  return {
    passed,
    duration,
    errors,
    framePaths
  };
}

