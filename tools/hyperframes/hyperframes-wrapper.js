import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

export function renderWithHyperFrames(projectDir, outputFile, options = {}) {
  const fps = options.fps || 30;
  const width = options.width || 1080;
  const height = options.height || 1920;

  console.log(`[HyperFrames] Rendering composition from ${projectDir} to ${outputFile}...`);
  const cmd = `npx hyperframes render "${projectDir}" -o "${outputFile}" --fps ${fps} --width ${width} --height ${height}`;
  execSync(cmd, { stdio: 'inherit' });
  return outputFile;
}

export function inspectHyperFrames(projectDir) {
  const cmd = `npx hyperframes inspect "${projectDir}"`;
  return execSync(cmd, { encoding: 'utf-8' });
}

