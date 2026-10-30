import { execSync, spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

/**
 * Normalizes audio loudness to standard social media target (-16 LUFS)
 */
export function normalizeAudio(inputAudio, outputAudio, targetLufs = -16) {
  const cmd = `ffmpeg -y -i "${inputAudio}" -af loudnorm=I=${targetLufs}:TP=-1.5:LRA=11 "${outputAudio}"`;
  console.log(`[FFmpeg] Normalizing loudness to ${targetLufs} LUFS...`);
  execSync(cmd, { stdio: 'pipe' });
  return outputAudio;
}

/**
 * Detects silences longer than maxDuration (seconds) using silencedetect filter
 */
export function detectSilence(inputFile, noiseDb = -30, minDuration = 0.4) {
  const cmd = `ffmpeg -i "${inputFile}" -af silencedetect=n=${noiseDb}dB:d=${minDuration} -f null -`;
  try {
    execSync(cmd, { stdio: 'pipe' });
    return [];
  } catch (err) {
    const stderr = err.stderr ? err.stderr.toString() : '';
    const silences = [];
    const startRegex = /silence_start:\s*([0-9.]+)/g;
    const endRegex = /silence_end:\s*([0-9.]+)\s*\|\s*silence_duration:\s*([0-9.]+)/g;

    let match;
    const starts = [];
    while ((match = startRegex.exec(stderr)) !== null) {
      starts.push(parseFloat(match[1]));
    }

    let endIdx = 0;
    while ((match = endRegex.exec(stderr)) !== null) {
      const end = parseFloat(match[1]);
      const duration = parseFloat(match[2]);
      const start = starts[endIdx] !== undefined ? starts[endIdx] : Math.max(0, end - duration);
      silences.push({ start, end, duration });
      endIdx++;
    }

    return silences;
  }
}

/**
 * Extracts verification frames at specific timestamps for QA inspection
 */
export function extractFrame(videoFile, timestampSec, outputImagePath) {
  const cmd = `ffmpeg -y -ss ${timestampSec} -i "${videoFile}" -vframes 1 -q:v 2 "${outputImagePath}"`;
  execSync(cmd, { stdio: 'pipe' });
  return outputImagePath;
}

/**
 * Burns subtitles onto video file
 */
export function burnSubtitles(inputVideo, subtitleFile, outputVideo) {
  // Use forward slashes for subtitle path in filter
  const cleanSubPath = subtitleFile.replace(/\\/g, '/').replace(/:/g, '\\:');
  const cmd = `ffmpeg -y -i "${inputVideo}" -vf "subtitles='${cleanSubPath}'" -c:a copy "${outputVideo}"`;
  console.log(`[FFmpeg] Burning subtitles...`);
  execSync(cmd, { stdio: 'pipe' });
  return outputVideo;
}

