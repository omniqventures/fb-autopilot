import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOGS_FILE = path.resolve(__dirname, '../../logs/posts.json');

const SIXTY_DAYS_MS = 60 * 24 * 60 * 60 * 1000;

export function getPostsLog() {
  if (!fs.existsSync(LOGS_FILE)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(LOGS_FILE, 'utf-8'));
  } catch (err) {
    return [];
  }
}

export function savePostsLog(posts) {
  const dir = path.dirname(LOGS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOGS_FILE, JSON.stringify(posts, null, 2), 'utf-8');
}

export function computeHash(str) {
  return crypto.createHash('sha256').update(str.trim().toLowerCase()).digest('hex').substring(0, 16);
}

export function isDuplicate(item) {
  const posts = getPostsLog();
  const now = Date.now();
  const textHash = computeHash(item.text || item.topText || '');

  for (const post of posts) {
    const postTime = new Date(post.createdAt).getTime();
    if (now - postTime < SIXTY_DAYS_MS) {
      if (post.textHash === textHash) {
        return { duplicate: true, reason: "Text hash match within 60 days", previousPost: post };
      }
      if (item.topic && post.topic && item.topic.toLowerCase() === post.topic.toLowerCase()) {
        return { duplicate: true, reason: `Topic '${item.topic}' repeated within 60 days`, previousPost: post };
      }
    }
  }

  return { duplicate: false };
}

export function recordPost(postRecord) {
  const posts = getPostsLog();
  posts.push({
    ...postRecord,
    textHash: computeHash(postRecord.text || postRecord.topText || ''),
    createdAt: new Date().toISOString()
  });
  savePostsLog(posts);
}

export function getNextBrandPair(brandPairs) {
  const posts = getPostsLog();
  const counts = {};
  for (const pair of brandPairs) {
    counts[pair.id] = 0;
  }
  for (const p of posts) {
    if (p.style === 'brand' && p.pairId && counts[p.pairId] !== undefined) {
      counts[p.pairId]++;
    }
  }

  // Pick pair with lowest usage count
  let minCount = Infinity;
  let bestPair = brandPairs[0];
  for (const pair of brandPairs) {
    if (counts[pair.id] < minCount) {
      minCount = counts[pair.id];
      bestPair = pair;
    }
  }
  return bestPair;
}

