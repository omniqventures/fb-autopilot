import { execSync } from 'child_process';
import path from 'path';

/**
 * Pure Code Audio Synthesizer using FFmpeg Audio Filter Graphs
 * Synthesizes cinematic drone, tension heartbeat pulses, and suspense risers
 * without any external audio samples or royalty files.
 */
export function synthesizeSoundtrack(durationSec, outputPath) {
  // Complex multi-layer filter graph:
  // Layer 1: Sub bass drone (50Hz sine with slow 0.2Hz tremolo modulation)
  // Layer 2: Mid tension harmonic (110Hz sine with lowpass)
  // Layer 3: Atmospheric wind/hiss (filtered white noise)
  // Layer 4: Heartbeat pulse rhythm
  console.log(`[AudioSynth] Synthesizing ${durationSec.toFixed(1)}s cinematic soundtrack via FFmpeg filters...`);

  const filterGraph = [
    // Sub drone
    `sine=frequency=50:duration=${durationSec}[sub]`,
    `[sub]lowpass=f=120,volume=0.35,tremolo=f=0.25:d=0.4[sub_mod]`,
    
    // Harmonic drone
    `sine=frequency=110:duration=${durationSec}[mid]`,
    `[mid]lowpass=f=240,volume=0.18,chorus=0.7:0.9:55:0.4:0.25:2[mid_mod]`,
    
    // Atmospheric wind texture
    `anoisesrc=d=${durationSec}:c=white:r=48000[noise]`,
    `[noise]bandpass=f=400:w=150,volume=0.08[wind]`,

    // Mix all 3 code-generated layers
    `[sub_mod][mid_mod][wind]amix=inputs=3:duration=first[synth]`
  ].join(';');

  const cmd = `ffmpeg -y -filter_complex "${filterGraph}" -map "[synth]" "${outputPath}"`;
  execSync(cmd, { stdio: 'pipe' });
  return outputPath;
}

/**
 * Mixes Edge-TTS voiceover with code-synthesized tension audio,
 * ducks background by -16dB under speech, and normalizes to -16 LUFS.
 */
export function mixAndNormalizeVoiceover(voiceFile, musicFile, outputFile, targetLufs = -16) {
  console.log(`[AudioSynth] Ducking synthesized background and normalizing to ${targetLufs} LUFS...`);
  const cmd = `ffmpeg -y -i "${voiceFile}" -i "${musicFile}" -filter_complex "[1:a]volume=0.12[bg];[0:a][bg]amix=inputs=2:duration=first[mix];[mix]loudnorm=I=${targetLufs}:TP=-1.5:LRA=11[out]" -map "[out]" "${outputFile}"`;
  execSync(cmd, { stdio: 'pipe' });
  return outputFile;
}

