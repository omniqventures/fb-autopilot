import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { writeCaption } from './caption-writer.js';
import { verifyFact } from './factcheck.js';
import { isDuplicate, recordPost, getNextBrandPair } from './dedupe.js';
import { fetchStockImage } from '../images/stock-fetcher.js';
import { renderPostImage } from '../render/render-engine.js';
import { matchFactToIllustration } from '../visuals/scenes/fact-subjects.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONFIG_FILE = path.resolve(__dirname, '../../config/config.json');
const BANK_FILE = path.resolve(__dirname, '../../config/content-bank.json');
const BRAND_PAIRS_FILE = path.resolve(__dirname, '../../config/brand-pairs.json');

// Parse CLI flags: --count 12 --style quote|fact|brand|meme
function parseArgs() {
  const args = process.argv.slice(2);
  let count = null;
  let style = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--count' && args[i + 1]) {
      count = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--style' && args[i + 1]) {
      style = args[i + 1].toLowerCase();
      i++;
    }
  }
  return { count, style };
}

export async function generateContent() {
  const { count: cliCount, style: targetStyle } = parseArgs();
  const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));
  const bank = JSON.parse(fs.readFileSync(BANK_FILE, 'utf-8'));
  const brandData = JSON.parse(fs.readFileSync(BRAND_PAIRS_FILE, 'utf-8'));

  const count = cliCount || config.defaultCount || 12;
  console.log(`\n======================================================`);
  console.log(`  fb-autopilot Generator: Creating ${count} Posts`);
  if (targetStyle) console.log(`  Target Style: ${targetStyle}`);
  console.log(`======================================================\n`);

  const styles = targetStyle ? [targetStyle] : ['quote', 'fact', 'brand', 'meme'];
  const generatedPosts = [];
  const usedInSession = new Set();

  let styleIdx = 0;
  for (let i = 0; i < count; i++) {
    const currentStyle = styles[styleIdx % styles.length];
    styleIdx++;

    console.log(`\n[Post ${i + 1}/${count}] Preparing ${currentStyle.toUpperCase()} post...`);

    let candidate = null;

    if (currentStyle === 'quote') {
      const freshQuotes = (bank.quotes || []).filter(q => !usedInSession.has(q.text) && !isDuplicate(q).duplicate);
      const pool = freshQuotes.length > 0 ? freshQuotes : (bank.quotes || []).filter(q => !usedInSession.has(q.text));
      const chosen = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : (bank.quotes || [])[0];
      candidate = { ...chosen };
    } else if (currentStyle === 'fact') {
      // Pick verified fact with matching illustration, not used in this session and not a recent duplicate
      const freshFacts = (bank.facts || []).filter(f => 
        !usedInSession.has(f.text) && 
        !isDuplicate(f).duplicate && 
        verifyFact(f).passed && 
        matchFactToIllustration(f)
      );
      const pool = freshFacts.length > 0 ? freshFacts : (bank.facts || []).filter(f => 
        !usedInSession.has(f.text) && 
        verifyFact(f).passed && 
        matchFactToIllustration(f)
      );
      const chosen = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : (bank.facts || [])[0];
      candidate = { ...chosen };
    } else if (currentStyle === 'brand') {
      // Pick next brand pair via rotation
      const nextPair = getNextBrandPair(brandData.brandPairs);
      const available = (bank.brandJokes || []).filter(b => 
        b.pairId === nextPair.id && 
        !usedInSession.has(b.text) && 
        !isDuplicate(b).duplicate
      );
      const pool = available.length > 0 ? available : (bank.brandJokes || []).filter(b => b.pairId === nextPair.id);
      const chosen = pool.length > 0 ? pool[0] : (bank.brandJokes || [])[0];
      candidate = { 
        ...chosen,
        brandA: nextPair.brandA,
        brandB: nextPair.brandB,
        category: nextPair.category,
        pairId: nextPair.id
      };
    } else if (currentStyle === 'meme') {
      const freshMemes = (bank.memes || []).filter(m => 
        !usedInSession.has(m.topText || m.text) && 
        !isDuplicate(m).duplicate
      );
      const pool = freshMemes.length > 0 ? freshMemes : (bank.memes || []).filter(m => !usedInSession.has(m.topText || m.text));
      const chosen = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : (bank.memes || [])[0];
      candidate = { ...chosen };
    }

    if (!candidate) {
      console.warn(`[Warning] No candidates available for style: ${currentStyle}`);
      continue;
    }

    usedInSession.add(candidate.text || candidate.topText);

    const postId = `${new Date().toISOString().slice(0, 10)}-${currentStyle}-${String(i + 1).padStart(3, '0')}`;
    candidate.id = postId;
    candidate.handle = config.handle;

    // 1. Fetch or generate image according to Priority cascade
    const stockQuery = candidate.stockQuery || candidate.subject || currentStyle;
    const media = await fetchStockImage(stockQuery, currentStyle, config);
    candidate.imageSrc = media.filePath;
    candidate.source = media.source;
    candidate.photographer = media.photographer;

    // 2. Write Caption
    const caption = writeCaption(candidate);
    console.log(`[Caption] Written to: ${caption.filePath}`);

    // 3. Render Post Image through QA Gate
    const renderRes = await renderPostImage(candidate);
    if (renderRes.passed) {
      recordPost({
        id: postId,
        style: currentStyle,
        text: candidate.text || candidate.topText,
        pairId: candidate.pairId,
        topic: candidate.category || candidate.subject || candidate.mood,
        visualHash: renderRes.sidecar?.visualHash
      });
      generatedPosts.push(renderRes);
    }
  }

  console.log(`\n======================================================`);
  console.log(`  Generation Complete: ${generatedPosts.length}/${count} posts passed QA & saved!`);
  console.log(`  Output Images: output/images/`);
  console.log(`  Output Captions: output/captions/`);
  console.log(`======================================================\n`);

  return generatedPosts;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  generateContent().catch(err => {
    console.error("Generator error:", err);
    process.exit(1);
  });
}

