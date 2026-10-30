import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOGS_DIR = path.resolve(__dirname, '../../logs');
const DISCARDS_FILE = path.join(LOGS_DIR, 'discards.json');

export function verifyFact(fact) {
  if (!fs.existsSync(LOGS_DIR)) {
    fs.mkdirSync(LOGS_DIR, { recursive: true });
  }

  const reasons = [];

  if (!fact.text || fact.text.trim().length < 10) {
    reasons.push("Text is too short or missing");
  }
  if (!fact.source || fact.source.trim().length === 0) {
    reasons.push("Missing credible source attribution");
  }
  if (!fact.sourceUrl || !fact.sourceUrl.startsWith("http")) {
    reasons.push("Missing or invalid source URL");
  }
  if (fact.confidence !== "high" && fact.confidence !== "verified") {
    reasons.push(`Insufficient confidence rating: ${fact.confidence}`);
  }

  // Disputed check: known debunked internet myths
  const lower = (fact.text || '').toLowerCase();
  const debunkedPhrases = [
    "we only use 10% of our brain",
    "lightning never strikes twice",
    "sugar causes hyperactivity",
    "cracking knuckles causes arthritis",
    "chameleons change color only for camouflage"
  ];

  for (const myth of debunkedPhrases) {
    if (lower.includes(myth)) {
      reasons.push(`Disputed claim / known myth: ${myth}`);
    }
  }

  if (reasons.length > 0) {
    const discardEntry = {
      timestamp: new Date().toISOString(),
      fact,
      reasons
    };

    let discards = [];
    if (fs.existsSync(DISCARDS_FILE)) {
      try {
        discards = JSON.parse(fs.readFileSync(DISCARDS_FILE, 'utf-8'));
      } catch (e) {
        discards = [];
      }
    }
    discards.push(discardEntry);
    fs.writeFileSync(DISCARDS_FILE, JSON.stringify(discards, null, 2));

    return {
      passed: false,
      reasons
    };
  }

  return {
    passed: true,
    source: fact.source,
    sourceUrl: fact.sourceUrl,
    confidence: fact.confidence
  };
}

