import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { runWhisper } from '../../tools/whisper/whisper-wrapper.js';
import { detectSilence, burnSubtitles } from '../../tools/ffmpeg/ffmpeg-wrapper.js';
import { validateVideo } from '../../src/qa/video-qa.js';
import { synthesizeSoundtrack, mixAndNormalizeVoiceover } from './audio/synthesizer.js';
import { buildZombieScenePlates } from './scenes/scene-builder.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SCENARIOS_FILE = path.join(__dirname, 'scenarios.json');
const OUTPUT_DIR = path.resolve(__dirname, '../../output/videos/zombie');
const TEMP_DIR = path.resolve(__dirname, '../../temp/zombie');

function parseArgs() {
  const args = process.argv.slice(2);
  let count = 1;
  let customScenario = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--count' && args[i + 1]) {
      count = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--scenario' && args[i + 1]) {
      customScenario = args[i + 1];
      i++;
    }
  }
  return { count, customScenario };
}

export async function generateZombieVideo() {
  const { count, customScenario } = parseArgs();
  if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

  const rawScenarios = JSON.parse(fs.readFileSync(SCENARIOS_FILE, 'utf-8'));
  const scenario = customScenario
    ? { id: 'custom', hook: customScenario, narration: customScenario, title: 'Survival Scenario' }
    : rawScenarios[0];

  console.log(`\n======================================================`);
  console.log(`  Zombie Video Engine (Code-Only Visuals): "${scenario.title}"`);
  console.log(`======================================================\n`);

  const id = `zombie_${Date.now()}`;
  const rawVoiceFile = path.join(TEMP_DIR, `${id}_raw_voice.mp3`);
  const synthMusicFile = path.join(TEMP_DIR, `${id}_synth_bed.wav`);
  const mixedAudioFile = path.join(TEMP_DIR, `${id}_mixed.wav`);
  const whisperJsonFile = path.join(TEMP_DIR, `${id}_transcript.json`);
  const whisperAssFile = path.join(TEMP_DIR, `${id}_captions.ass`);
  const rawVideoFile = path.join(TEMP_DIR, `${id}_visuals.mp4`);
  const finalVideoFile = path.join(OUTPUT_DIR, `${id}.mp4`);
  const captionTxtFile = path.join(OUTPUT_DIR, `${id}.txt`);

  // 1. Generate Voiceover using edge-tts (ChristopherNeural)
  console.log(`[Audio] Generating voiceover via edge-tts (en-US-ChristopherNeural)...`);
  const ttsCmd = `edge-tts --voice en-US-ChristopherNeural --text "${scenario.narration.replace(/"/g, '\\"')}" --write-media "${rawVoiceFile}"`;
  execSync(ttsCmd, { stdio: 'inherit' });

  // 2. Measure voice duration
  const probeCmd = `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${rawVoiceFile}"`;
  const voiceDuration = parseFloat(execSync(probeCmd, { encoding: 'utf-8' }).trim());
  console.log(`[Audio] Voiceover duration: ${voiceDuration.toFixed(2)}s`);

  // 3. Weak-Moment Cuts check: detect pauses >0.3s
  const silences = detectSilence(rawVoiceFile, -30, 0.3);
  console.log(`[Audio Pacing] Detected ${silences.length} pauses over 0.3s.`);

  // 4. Synthesize Code Soundtrack & Mix with Loudness Normalization (-16 LUFS)
  synthesizeSoundtrack(voiceDuration + 1.5, synthMusicFile);
  mixAndNormalizeVoiceover(rawVoiceFile, synthMusicFile, mixedAudioFile, -16);

  // 5. Whisper Word-Level Timestamps and Dynamic Highlighted ASS Subtitles
  console.log(`[Whisper] Generating word-level timed captions...`);
  runWhisper(rawVoiceFile, whisperJsonFile, whisperAssFile);

  // 6. Build 7 Code-Only Vector Scene Plates (1080x1920)
  console.log(`[Visual Engine] Generating 7 Code-Only Scene Plates...`);
  const plates = await buildZombieScenePlates(scenario, TEMP_DIR);

  // 7. Assemble Video Stream: Paced scene cuts with no scene >4s
  // Repeat/cycle scenes so cuts happen every ~3.5s across total duration
  const targetSceneDuration = 3.8;
  const cutsCount = Math.ceil(voiceDuration / targetSceneDuration);
  const sequence = [];
  for (let c = 0; c < cutsCount; c++) {
    const platePath = plates[c % plates.length];
    sequence.push({ path: platePath, duration: (voiceDuration / cutsCount).toFixed(3) });
  }

  const concatList = sequence.map(s => `file '${s.path.replace(/\\/g, '/')}'\nduration ${s.duration}`).join('\n') + `\nfile '${sequence[sequence.length - 1].path.replace(/\\/g, '/')}'\n`;
  const concatFile = path.join(TEMP_DIR, 'concat.txt');
  fs.writeFileSync(concatFile, concatList);

  console.log(`[FFmpeg] Assembling ${sequence.length} visual cuts into 1080x1920 MP4 stream...`);
  const assembleCmd = `ffmpeg -y -f concat -safe 0 -i "${concatFile}" -vf "fps=30,format=yuv420p" -c:v libx264 -preset fast "${rawVideoFile}"`;
  execSync(assembleCmd, { stdio: 'pipe' });

  // 8. Composite video + audio + burn subtitles
  console.log(`[FFmpeg] Compositing video with ducked audio and burning word-by-word subtitles...`);
  const cleanAss = whisperAssFile.replace(/\\/g, '/').replace(/:/g, '\\:');
  const finalCmd = `ffmpeg -y -i "${rawVideoFile}" -i "${mixedAudioFile}" -vf "subtitles='${cleanAss}'" -c:v libx264 -preset fast -c:a aac -b:a 192k -shortest "${finalVideoFile}"`;
  execSync(finalCmd, { stdio: 'inherit' });

  // 9. Write Caption & Hashtags
  const captionText = [
    `Hook: ${scenario.hook}`,
    `Line: In a split second, your choice determines whether you survive or get cornered.`,
    `Q: Which option are you picking? Comment A, B, or C below!`,
    `Hashtags: #whatwouldyoudo #survivalsimulator #zombiesurvival #dilemma #survivalstory`
  ].join('\n\n');
  fs.writeFileSync(captionTxtFile, captionText, 'utf-8');

  // 10. Video QA Gate
  console.log(`[QA Gate] Running QA frame and audio verification...`);
  const qaRes = await validateVideo(finalVideoFile, [30, 48]);
  if (qaRes.passed) {
    console.log(`[QA Gate] VIDEO QA PASSED! Duration: ${qaRes.duration.toFixed(2)}s, Audio: Clean, Frames: Verified.`);
  } else {
    console.warn(`[QA Warning] Video QA flagged:`, qaRes.errors);
  }

  console.log(`\n======================================================`);
  console.log(`  Zombie Video Rendered Successfully (Code-Only Visuals)!`);
  console.log(`  Output Video: ${finalVideoFile}`);
  console.log(`  Output Caption: ${captionTxtFile}`);
  console.log(`======================================================\n`);

  return { id, videoPath: finalVideoFile, qa: qaRes };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateZombieVideo().catch(err => {
    console.error("Zombie generator error:", err);
    process.exit(1);
  });
}
