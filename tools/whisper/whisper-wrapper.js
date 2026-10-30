import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function runWhisper(audioPath, outputJsonPath, outputAssPath) {
  const scriptPath = path.join(__dirname, 'transcribe.py');
  let cmd = `python "${scriptPath}" "${audioPath}" "${outputJsonPath}"`;
  if (outputAssPath) {
    cmd += ` "${outputAssPath}"`;
  }
  console.log(`[WhisperWrapper] Executing transcription: ${audioPath}`);
  execSync(cmd, { stdio: 'inherit' });

  if (fs.existsSync(outputJsonPath)) {
    return JSON.parse(fs.readFileSync(outputJsonPath, 'utf-8'));
  }
  return null;
}

