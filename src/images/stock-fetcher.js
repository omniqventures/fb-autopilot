import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { getOrCreateGeneratedImage } from './generator-library.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STOCK_DIR = path.resolve(__dirname, '../../assets/stock');
const LOGS_DIR = path.resolve(__dirname, '../../logs');
const DOWNLOADS_LOG = path.join(LOGS_DIR, 'downloads.json');

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        file.close();
        fs.unlinkSync(dest);
        return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        return reject(new Error(`Failed with status code: ${response.statusCode}`));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      reject(err);
    });
  });
}

function logMediaDownload(entry) {
  if (!fs.existsSync(LOGS_DIR)) {
    fs.mkdirSync(LOGS_DIR, { recursive: true });
  }
  let log = [];
  if (fs.existsSync(DOWNLOADS_LOG)) {
    try {
      log = JSON.parse(fs.readFileSync(DOWNLOADS_LOG, 'utf-8'));
    } catch (e) {
      log = [];
    }
  }
  log.push({
    timestamp: new Date().toISOString(),
    ...entry
  });
  fs.writeFileSync(DOWNLOADS_LOG, JSON.stringify(log, null, 2));
}

export async function fetchStockImage(query, style = 'quote', config = {}) {
  // PRIORITY 0: Code-Only Visual Mode (Strict Zero-Cost, No APIs, No Stock Photos)
  if (config.visualMode === 'code') {
    return {
      filePath: null,
      source: "code:vector",
      photographer: "Code Visual Engine"
    };
  }

  if (!fs.existsSync(STOCK_DIR)) {
    fs.mkdirSync(STOCK_DIR, { recursive: true });
  }

  const pexelsKey = process.env.PEXELS_API_KEY;
  const pixabayKey = process.env.PIXABAY_API_KEY;

  // PRIORITY 1: Pexels API
  if (pexelsKey && pexelsKey.trim().length > 0) {
    try {
      console.log(`[ImageSource] Priority 1: Querying Pexels API for: "${query}"...`);
      const searchUrl = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=5&orientation=portrait`;
      const res = await fetch(searchUrl, {
        headers: { Authorization: pexelsKey }
      });
      if (res.ok) {
        const data = await res.json();
        if (data.photos && data.photos.length > 0) {
          const photo = data.photos[0];
          const localName = `pexels_${photo.id}.jpg`;
          const localPath = path.join(STOCK_DIR, localName);
          if (!fs.existsSync(localPath)) {
            await downloadFile(photo.src.large2x || photo.src.large, localPath);
          }
          logMediaDownload({
            source: 'pexels',
            id: photo.id,
            photographer: photo.photographer,
            photographerUrl: photo.photographer_url,
            url: photo.url,
            license: "Pexels Free Commercial License (pexels.com/license)"
          });
          return {
            filePath: localPath,
            source: `pexels:${photo.id}`,
            photographer: photo.photographer
          };
        }
      }
    } catch (err) {
      console.warn(`[ImageSource] Pexels API error: ${err.message}`);
    }
  }

  // PRIORITY 1B: Pixabay API
  if (pixabayKey && pixabayKey.trim().length > 0) {
    try {
      console.log(`[ImageSource] Priority 1B: Querying Pixabay API for: "${query}"...`);
      const pixUrl = `https://pixabay.com/api/?key=${pixabayKey}&q=${encodeURIComponent(query)}&image_type=photo&orientation=vertical&per_page=5`;
      const res = await fetch(pixUrl);
      if (res.ok) {
        const data = await res.json();
        if (data.hits && data.hits.length > 0) {
          const photo = data.hits[0];
          const localName = `pixabay_${photo.id}.jpg`;
          const localPath = path.join(STOCK_DIR, localName);
          if (!fs.existsSync(localPath)) {
            await downloadFile(photo.largeImageURL, localPath);
          }
          logMediaDownload({
            source: 'pixabay',
            id: photo.id,
            photographer: photo.user,
            url: photo.pageURL,
            license: "Pixabay Content License (pixabay.com/service/license-summary/)"
          });
          return {
            filePath: localPath,
            source: `pixabay:${photo.id}`,
            photographer: photo.user
          };
        }
      }
    } catch (err) {
      console.warn(`[ImageSource] Pixabay API error: ${err.message}`);
    }
  }

  // PRIORITY 2: Local procedural image
  const generated = await getOrCreateGeneratedImage(style, query);
  return generated;
}
