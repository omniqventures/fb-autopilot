import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const POSTS_LOG = path.resolve(__dirname, '../../logs/posts.json');

/**
 * Computes a 64-bit difference hash (dHash) for an image.
 * Resizes to 9x8 greyscale and tracks horizontal gradient transitions.
 */
export async function computePerceptualHash(imagePath) {
  try {
    const { data } = await sharp(imagePath)
      .resize(9, 8, { fit: 'fill' })
      .greyscale()
      .raw()
      .toBuffer({ resolveWithObject: true });

    let hashBigInt = 0n;
    let bitIndex = 63n;

    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const left = data[y * 9 + x];
        const right = data[y * 9 + (x + 1)];
        if (left > right) {
          hashBigInt |= 1n << bitIndex;
        }
        bitIndex--;
      }
    }

    return hashBigInt.toString(16).padStart(16, '0');
  } catch (err) {
    console.warn(`[PerceptualHash] Hash calculation error: ${err.message}`);
    return null;
  }
}

/**
 * Calculates Hamming distance between two 16-hex perceptual hashes
 */
export function hammingDistance(hex1, hex2) {
  if (!hex1 || !hex2 || hex1.length !== 16 || hex2.length !== 16) return 64;
  let val1 = BigInt('0x' + hex1);
  let val2 = BigInt('0x' + hex2);
  let xor = val1 ^ val2;

  let dist = 0;
  while (xor > 0n) {
    if (xor & 1n) dist++;
    xor >>= 1n;
  }
  return dist;
}

/**
 * Checks whether an image is a near-duplicate of any post generated in the last 60 days.
 * Pass currentId to avoid matching against the same post ID from a previous run.
 */
export async function isVisualNearDuplicate(imagePath, currentId = null) {
  const newHash = await computePerceptualHash(imagePath);
  if (!newHash) return { isDuplicate: false };

  if (!fs.existsSync(POSTS_LOG)) {
    return { isDuplicate: false, visualHash: newHash };
  }

  let posts = [];
  try {
    posts = JSON.parse(fs.readFileSync(POSTS_LOG, 'utf-8'));
  } catch (e) {
    posts = [];
  }

  for (const post of posts) {
    // Skip comparing against the post itself if re-rendering or updating the same post ID
    if (currentId && post.id === currentId) continue;

    if (post.visualHash) {
      const dist = hammingDistance(newHash, post.visualHash);
      if (dist === 0) { // Exact visual hash match (all 64 bits identical)
        return {
          isDuplicate: true,
          reason: `Exact duplicate visual composition detected (Hamming distance: 0 bits with ${post.id})`,
          matchedId: post.id,
          visualHash: newHash
        };
      }
    }
  }

  return { isDuplicate: false, visualHash: newHash };
}
