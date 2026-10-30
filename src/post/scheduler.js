import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CONFIG_FILE = path.resolve(__dirname, '../../config/config.json');
const IMAGES_DIR = path.resolve(__dirname, '../../output/images');
const CAPTIONS_DIR = path.resolve(__dirname, '../../output/captions');

export async function runScheduler() {
  const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf-8'));

  console.log(`\n======================================================`);
  console.log(`  Facebook Graph API Post Scheduler`);
  console.log(`  postingEnabled master switch: ${config.postingEnabled}`);
  console.log(`======================================================\n`);

  if (!config.postingEnabled) {
    console.log(`[Safety Guard ACTIVE] config.postingEnabled is FALSE.`);
    console.log(`[Safety Guard ACTIVE] Running in DRY-RUN mode. Nothing will be posted.\n`);
  }

  const pageId = process.env.FB_PAGE_ID;
  const pageToken = process.env.FB_PAGE_TOKEN;

  if (config.postingEnabled && (!pageId || !pageToken)) {
    console.error(`[Configuration Error] postingEnabled is true but FB_PAGE_ID or FB_PAGE_TOKEN is missing in .env.`);
    process.exit(1);
  }

  // Find posts to schedule
  if (!fs.existsSync(IMAGES_DIR)) {
    console.log(`No images found in output/images/. Run "npm run gen" first.`);
    return;
  }

  const files = fs.readdirSync(IMAGES_DIR).filter(f => f.endsWith('.png'));
  if (files.length === 0) {
    console.log(`No images found to schedule.`);
    return;
  }

  console.log(`Found ${files.length} candidate posts in output/images/:\n`);

  for (const imgFile of files) {
    const id = path.basename(imgFile, '.png');
    const capFile = path.join(CAPTIONS_DIR, `${id}.txt`);
    let caption = "Check out our latest update!";
    if (fs.existsSync(capFile)) {
      caption = fs.readFileSync(capFile, 'utf-8');
    }

    // Schedule 2 hours in the future
    const scheduledTime = Math.floor(Date.now() / 1000) + 7200;

    console.log(`------------------------------------------------------`);
    console.log(`Post ID: ${id}`);
    console.log(`File: output/images/${imgFile}`);
    console.log(`Scheduled Time: ${new Date(scheduledTime * 1000).toISOString()}`);
    console.log(`Caption Preview:\n${caption.split('\n').slice(0, 3).join('\n')}...`);

    if (!config.postingEnabled) {
      console.log(`[DRY-RUN SIMULATION] Would execute:`);
      console.log(`  POST https://graph.facebook.com/v21.0/${pageId || '<PAGE_ID>'}/photos`);
      console.log(`  Parameters: { published: false, scheduled_publish_time: ${scheduledTime}, caption: "..." }`);
      console.log(`[DRY-RUN RESULT] Simulated scheduled publish: SUCCESS (Dry-Run mode)\n`);
    } else {
      console.log(`[LIVE POSTING] Posting to Facebook Graph API...`);
      // When live is explicitly enabled by user
      const formData = new FormData();
      formData.append('published', 'false');
      formData.append('scheduled_publish_time', scheduledTime.toString());
      formData.append('caption', caption);
      formData.append('access_token', pageToken);
      
      const fileBuffer = fs.readFileSync(path.join(IMAGES_DIR, imgFile));
      formData.append('source', new Blob([fileBuffer]), imgFile);

      const response = await fetch(`https://graph.facebook.com/v21.0/${pageId}/photos`, {
        method: 'POST',
        body: formData
      });
      const result = await response.json();
      console.log(`[Graph API Response]`, result);
    }
  }

  console.log(`======================================================`);
  console.log(`  Scheduler run completed.`);
  console.log(`======================================================\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runScheduler().catch(err => {
    console.error("Scheduler error:", err);
  });
}

