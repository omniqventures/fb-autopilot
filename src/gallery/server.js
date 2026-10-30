import express from 'express';
import fs from 'fs';
import path from 'path';
import archiver from 'archiver';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IMAGES_DIR = path.resolve(__dirname, '../../output/images');
const CAPTIONS_DIR = path.resolve(__dirname, '../../output/captions');
const VIDEOS_DIR = path.resolve(__dirname, '../../output/videos');
const ZIPS_DIR = path.resolve(__dirname, '../../output/zips');

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/images', express.static(IMAGES_DIR));
app.use('/videos', express.static(VIDEOS_DIR));

// 1. API: List Posts (Images)
app.get('/api/posts', (req, res) => {
  if (!fs.existsSync(IMAGES_DIR)) {
    return res.json([]);
  }

  const files = fs.readdirSync(IMAGES_DIR);
  const jsonFiles = files.filter(f => f.endsWith('.json'));

  const posts = jsonFiles.map(jFile => {
    const id = path.basename(jFile, '.json');
    let sidecar = {};
    try {
      sidecar = JSON.parse(fs.readFileSync(path.join(IMAGES_DIR, jFile), 'utf-8'));
    } catch (e) {
      sidecar = { id, style: 'quote' };
    }

    let captionText = "";
    let hashtags = "";
    const capFile = path.join(CAPTIONS_DIR, `${id}.txt`);
    if (fs.existsSync(capFile)) {
      captionText = fs.readFileSync(capFile, 'utf-8');
      const hashMatch = captionText.match(/Hashtags:\s*(.*)/i);
      if (hashMatch) {
        hashtags = hashMatch[1].trim();
      }
    }

    return {
      id,
      style: sidecar.style || 'quote',
      pair: sidecar.pair,
      source: sidecar.source,
      visualHash: sidecar.visualHash,
      renderedAt: sidecar.renderedAt,
      imageFile: `${id}.png`,
      imageUrl: `/images/${id}.png`,
      captionText,
      hashtags
    };
  }).reverse();

  res.json(posts);
});

// Helper to recursively find video files
function findVideosRecursively(dir, baseDir = dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  for (const file of list) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      results = results.concat(findVideosRecursively(fullPath, baseDir));
    } else if (file.endsWith('.mp4')) {
      const relPath = path.relative(baseDir, fullPath).replace(/\\/g, '/');
      results.push({ fullPath, relPath, stat });
    }
  }
  return results;
}

// 2. API: List Videos (Newest First)
app.get('/api/videos', (req, res) => {
  if (!fs.existsSync(VIDEOS_DIR)) {
    return res.json([]);
  }

  const videos = findVideosRecursively(VIDEOS_DIR);
  const videoList = videos.map(item => {
    const id = path.basename(item.fullPath, '.mp4');
    const dir = path.dirname(item.fullPath);
    let captionText = "";
    let hashtags = "";

    // Sibling .txt or caption file
    const siblingTxt = path.join(dir, `${id}.txt`);
    const capTxt = path.join(CAPTIONS_DIR, `${id}.txt`);
    const targetTxt = fs.existsSync(siblingTxt) ? siblingTxt : (fs.existsSync(capTxt) ? capTxt : null);

    if (targetTxt) {
      captionText = fs.readFileSync(targetTxt, 'utf-8');
      const hashMatch = captionText.match(/Hashtags:\s*(.*)/i);
      if (hashMatch) {
        hashtags = hashMatch[1].trim();
      }
    }

    const isZombie = item.relPath.includes('zombie');
    const isPolish = id.startsWith('polished');
    const category = isZombie ? 'Zombie Survival' : (isPolish ? 'Polished Clip' : 'Video');

    return {
      id,
      fileName: path.basename(item.fullPath),
      relativeUrl: `/videos/${item.relPath}`,
      downloadUrl: `/download-video?rel=${encodeURIComponent(item.relPath)}`,
      category,
      sizeMb: (item.stat.size / 1024 / 1024).toFixed(2),
      mtime: item.stat.mtimeMs,
      captionText,
      hashtags
    };
  }).sort((a, b) => b.mtime - a.mtime);

  res.json(videoList);
});

// Download single image
app.get('/download/:id', (req, res) => {
  const filePath = path.join(IMAGES_DIR, `${req.params.id}.png`);
  if (fs.existsSync(filePath)) {
    res.download(filePath);
  } else {
    res.status(404).send('File not found');
  }
});

// Download single video
app.get('/download-video', (req, res) => {
  const rel = req.query.rel;
  if (!rel) return res.status(400).send('Missing video path');
  const fullPath = path.resolve(VIDEOS_DIR, rel);
  if (fs.existsSync(fullPath)) {
    res.download(fullPath);
  } else {
    res.status(404).send('Video file not found');
  }
});

// Download all images as ZIP
app.get('/download-all-zip', (req, res) => {
  if (!fs.existsSync(ZIPS_DIR)) fs.mkdirSync(ZIPS_DIR, { recursive: true });
  const zipFileName = `fb-autopilot-images-${Date.now()}.zip`;
  const zipPath = path.join(ZIPS_DIR, zipFileName);

  const output = fs.createWriteStream(zipPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    res.download(zipPath);
  });
  archive.on('error', (err) => res.status(500).send({ error: err.message }));
  archive.pipe(output);

  if (fs.existsSync(IMAGES_DIR)) archive.directory(IMAGES_DIR, 'images');
  if (fs.existsSync(CAPTIONS_DIR)) archive.directory(CAPTIONS_DIR, 'captions');
  archive.finalize();
});

// Download all videos as ZIP
app.get('/download-all-videos-zip', (req, res) => {
  if (!fs.existsSync(ZIPS_DIR)) fs.mkdirSync(ZIPS_DIR, { recursive: true });
  const zipFileName = `fb-autopilot-videos-${Date.now()}.zip`;
  const zipPath = path.join(ZIPS_DIR, zipFileName);

  const output = fs.createWriteStream(zipPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    res.download(zipPath);
  });
  archive.on('error', (err) => res.status(500).send({ error: err.message }));
  archive.pipe(output);

  if (fs.existsSync(VIDEOS_DIR)) archive.directory(VIDEOS_DIR, 'videos');
  archive.finalize();
});

// Gallery Web UI
app.get('/', (req, res) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>fb-autopilot Content Gallery</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', sans-serif;
      background-color: #0b0f17;
      color: #e2e8f0;
      padding: 32px 24px;
      min-height: 100vh;
    }
    header {
      max-width: 1400px;
      margin: 0 auto 28px auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
      border-bottom: 1px solid #1e293b;
      padding-bottom: 24px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .brand-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #38bdf8, #6366f1);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 20px;
      color: #0b0f17;
    }
    h1 { font-size: 26px; font-weight: 900; color: #f8fafc; }
    p.sub { font-size: 14px; color: #94a3b8; margin-top: 4px; }
    
    /* Top Main Tabs (Images vs Videos) */
    .main-tabs {
      max-width: 1400px;
      margin: 0 auto 24px auto;
      display: flex;
      gap: 12px;
      border-bottom: 2px solid #1e293b;
      padding-bottom: 12px;
    }
    .main-tab-btn {
      background: none;
      border: none;
      color: #94a3b8;
      font-size: 18px;
      font-weight: 800;
      padding: 10px 24px;
      border-radius: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }
    .main-tab-btn.active {
      background: #1e293b;
      color: #38bdf8;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }

    /* Actions Bar */
    .controls-bar {
      max-width: 1400px;
      margin: 0 auto 24px auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .filter-bar {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .filter-btn {
      background-color: #1e293b;
      color: #94a3b8;
      border: 1px solid #334155;
      padding: 8px 16px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      font-size: 13px;
      transition: all 0.2s;
    }
    .filter-btn.active, .filter-btn:hover {
      background-color: #38bdf8;
      color: #0b0f17;
      border-color: #38bdf8;
    }
    .btn-zip {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #ffffff;
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 14px;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: opacity 0.2s;
    }
    .btn-zip:hover { opacity: 0.9; }

    /* Grids */
    .grid {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 28px;
    }
    .video-grid {
      max-width: 1400px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 28px;
    }

    .card {
      background-color: #131b2a;
      border: 1px solid #1e293b;
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      box-shadow: 0 10px 25px rgba(0,0,0,0.4);
      transition: transform 0.2s, border-color 0.2s;
    }
    .card:hover {
      transform: translateY(-4px);
      border-color: #38bdf8;
    }
    .img-wrap {
      width: 100%;
      aspect-ratio: 4/5;
      background-color: #070a0f;
      overflow: hidden;
      position: relative;
    }
    .img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .video-wrap {
      width: 100%;
      aspect-ratio: 9/16;
      background-color: #020617;
      overflow: hidden;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .video-wrap video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .badge-style {
      position: absolute;
      top: 14px;
      left: 14px;
      background: rgba(11, 15, 23, 0.88);
      border: 1px solid rgba(255,255,255,0.25);
      backdrop-filter: blur(8px);
      color: #38bdf8;
      font-size: 11px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 6px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .card-body {
      padding: 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
      justify-content: space-between;
      gap: 14px;
    }
    .caption-box {
      background-color: #0b0f17;
      border: 1px solid #1e293b;
      border-radius: 8px;
      padding: 12px;
      font-size: 13px;
      color: #cbd5e1;
      max-height: 110px;
      overflow-y: auto;
      white-space: pre-wrap;
      line-height: 1.45;
    }
    .card-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .btn {
      flex: 1;
      min-width: 90px;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
      text-decoration: none;
      border: none;
      transition: all 0.2s;
    }
    .btn-download {
      background-color: #38bdf8;
      color: #0b0f17;
    }
    .btn-download:hover { background-color: #7dd3fc; }
    .btn-copy {
      background-color: #1e293b;
      color: #e2e8f0;
      border: 1px solid #334155;
    }
    .btn-copy:hover {
      background-color: #334155;
    }
    .toast {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background-color: #10b981;
      color: #ffffff;
      padding: 12px 20px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 14px;
      display: none;
      box-shadow: 0 6px 16px rgba(0,0,0,0.4);
      z-index: 1000;
    }
  </style>
</head>
<body>

  <header>
    <div class="brand">
      <div class="brand-icon">FB</div>
      <div>
        <h1>fb-autopilot Content Gallery</h1>
        <p class="sub">100% Code-Drawn Visuals &middot; High-Contrast Facebook Posts &middot; On-Demand Vertical Videos</p>
      </div>
    </div>
  </header>

  <!-- Main Tabs (Images vs Videos) -->
  <div class="main-tabs">
    <button class="main-tab-btn active" id="tab-images-btn" onclick="switchMainTab('images')">📷 Images Gallery</button>
    <button class="main-tab-btn" id="tab-videos-btn" onclick="switchMainTab('videos')">🎬 Videos Gallery</button>
  </div>

  <!-- IMAGES SECTION -->
  <div id="section-images">
    <div class="controls-bar">
      <div class="filter-bar">
        <button class="filter-btn active" onclick="filterPosts('all')">All Styles</button>
        <button class="filter-btn" onclick="filterPosts('quote')">Quotes</button>
        <button class="filter-btn" onclick="filterPosts('fact')">Facts</button>
        <button class="filter-btn" onclick="filterPosts('brand')">Brand Rivalry</button>
        <button class="filter-btn" onclick="filterPosts('meme')">Memes</button>
      </div>
      <a href="/download-all-zip" class="btn-zip">&#x2913; Download Images ZIP</a>
    </div>

    <div class="grid" id="posts-grid">
      <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b;">
        Loading posts...
      </div>
    </div>
  </div>

  <!-- VIDEOS SECTION -->
  <div id="section-videos" style="display: none;">
    <div class="controls-bar">
      <div>
        <span style="font-weight: 700; color: #94a3b8; font-size: 14px;">Vertical 1080x1920 MP4s with Edge-TTS, Word-by-Word Whisper Captions &amp; Code Synth Audio</span>
      </div>
      <a href="/download-all-videos-zip" class="btn-zip">&#x2913; Download All Videos ZIP</a>
    </div>

    <div class="video-grid" id="videos-grid">
      <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b;">
        Loading videos...
      </div>
    </div>
  </div>

  <div id="toast" class="toast">Copied to clipboard!</div>

  <script>
    let allPosts = [];
    let allVideos = [];

    function switchMainTab(tab) {
      document.getElementById('tab-images-btn').classList.toggle('active', tab === 'images');
      document.getElementById('tab-videos-btn').classList.toggle('active', tab === 'videos');
      document.getElementById('section-images').style.display = (tab === 'images') ? 'block' : 'none';
      document.getElementById('section-videos').style.display = (tab === 'videos') ? 'block' : 'none';
      if (tab === 'videos' && allVideos.length === 0) {
        loadVideos();
      }
    }

    async function loadPosts() {
      try {
        const res = await fetch('/api/posts');
        allPosts = await res.json();
        renderImagesGrid(allPosts);
      } catch (err) {
        document.getElementById('posts-grid').innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #ef4444;">Failed to load posts.</div>';
      }
    }

    async function loadVideos() {
      try {
        const res = await fetch('/api/videos');
        allVideos = await res.json();
        renderVideosGrid(allVideos);
      } catch (err) {
        document.getElementById('videos-grid').innerHTML = '<div style="grid-column: 1/-1; text-align: center; color: #ef4444;">Failed to load videos.</div>';
      }
    }

    function renderImagesGrid(posts) {
      const container = document.getElementById('posts-grid');
      if (posts.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b;">No posts found. Run <code>npm run gen</code> to generate!</div>';
        return;
      }

      container.innerHTML = posts.map(post => {
        return \`
          <div class="card" data-style="\${post.style}">
            <div class="img-wrap">
              <span class="badge-style">\${post.style}</span>
              <img src="\${post.imageUrl}" alt="\${post.id}" loading="lazy">
            </div>
            <div class="card-body">
              <div class="caption-box">\${post.captionText || 'No caption file found'}</div>
              <div class="card-actions">
                <a href="/download/\${post.id}" class="btn btn-download">&#x2913; PNG</a>
                <button class="btn btn-copy" onclick="copyText(\\\`\${escapeBacktick(post.captionText)}\\\`, 'Caption copied!')">Copy Caption</button>
                <button class="btn btn-copy" onclick="copyText(\\\`\${escapeBacktick(post.hashtags)}\\\`, 'Hashtags copied!')">Copy Tags</button>
              </div>
            </div>
          </div>
        \`;
      }).join('');
    }

    function renderVideosGrid(videos) {
      const container = document.getElementById('videos-grid');
      if (videos.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b;">No videos found. Run <code>npm run zombie</code> to render a video!</div>';
        return;
      }

      container.innerHTML = videos.map(v => {
        return \`
          <div class="card">
            <div class="video-wrap">
              <span class="badge-style">\${v.category} &middot; \${v.sizeMb} MB</span>
              <video controls playsinline preload="metadata" poster="">
                <source src="\${v.relativeUrl}" type="video/mp4">
                Your browser does not support video playback.
              </video>
            </div>
            <div class="card-body">
              <div style="font-weight: 700; font-size: 14px; color: #f8fafc;">\${v.fileName}</div>
              <div class="caption-box">\${v.captionText || 'No caption file found'}</div>
              <div class="card-actions">
                <a href="\${v.downloadUrl}" class="btn btn-download">&#x2913; MP4</a>
                <button class="btn btn-copy" onclick="copyText(\\\`\${escapeBacktick(v.captionText)}\\\`, 'Caption copied!')">Copy Caption</button>
                <button class="btn btn-copy" onclick="copyText(\\\`\${escapeBacktick(v.hashtags)}\\\`, 'Hashtags copied!')">Copy Tags</button>
              </div>
            </div>
          </div>
        \`;
      }).join('');
    }

    function escapeBacktick(str) {
      if (!str) return '';
      return str.replace(/\\\\/g, '\\\\\\\\').replace(/\\\`/g, '\\\\\\\`').replace(/\\\$/g, '\\\\$');
    }

    function filterPosts(style) {
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      event.target.classList.add('active');
      if (style === 'all') {
        renderImagesGrid(allPosts);
      } else {
        renderImagesGrid(allPosts.filter(p => p.style === style));
      }
    }

    function copyText(text, msg) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(msg);
      });
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.innerText = msg;
      t.style.display = 'block';
      setTimeout(() => { t.style.display = 'none'; }, 2200);
    }

    loadPosts();
  </script>
</body>
</html>
  `;
  res.send(html);
});

export function startGalleryServer(port = PORT) {
  app.listen(port, () => {
    console.log(`\n======================================================`);
    console.log(`  fb-autopilot Local Gallery running at:`);
    console.log(`  http://localhost:${port}`);
    console.log(`======================================================\n`);
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  startGalleryServer();
}
