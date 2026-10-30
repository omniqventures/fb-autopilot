# Official Documentation Notes & Verification Report

This document records the exact findings verified against official documentation, CLI checks, and live tool verification as required by Step 2 of the fb-autopilot master prompt.

---

## 1. Remotion (`remotion.dev/docs`)
- **CLI Commands**:
  - `npx remotion still <entry-point> <composition-id> <output-location>`: renders a single still frame as PNG/JPEG.
  - Options verified: `--props=<json-string>`, `--image-format=png`, `--scale=1`.
- **Node.js Programmatic API (`@remotion/renderer`)**:
  - `bundle(entryPoint)` generates the webpack bundle.
  - `renderStill({ composition, serveUrl, output, inputProps })` renders the still image deterministically.
- **Composition Structure**:
  - Uses `<Still id="quote" component={QuoteTemplate} width={1080} height={1350} />` or `<Composition>` for templates.
  - Dimensions for Facebook vertical feed images: **1080 x 1350** (4:5 aspect ratio).

---

## 2. HyperFrames (`hyperframes.heygen.com/introduction`)
- **Version**: `0.8.216`
- **CLI Commands**:
  - `hyperframes init <project-name>`: Scaffolds a new HTML/JS composition.
  - `hyperframes render -o <output.mp4>`: Renders web animations (HTML/CSS/GSAP) directly into an MP4 file.
  - `hyperframes inspect`, `hyperframes lint`: Checks visual layout and runtime constraints.
- **Dependency**: Git LFS verified active (`git-lfs/3.7.1`).

---

## 3. FFmpeg (`ffmpeg.org/documentation.html`)
- **Installed Binary**: `ffmpeg version 9.0.2-full_build-www.gyan.dev`
- **Verified Filters**:
  1. `silencedetect`:
     - Parameters: `n` / `noise` (dB threshold, e.g. `-30dB`), `d` / `duration` (minimum duration, e.g. `0.4`).
     - Output: Audio stream with metadata logging start and end times of silence intervals in stderr.
  2. `loudnorm`:
     - Parameters: `I` (integrated loudness target, e.g. `-16` LUFS for social video), `TP` (true peak target, e.g. `-1.5` dBFS), `LRA` (loudness range, e.g. `11`).
     - Standard social delivery target verified.
  3. `subtitles`:
     - Parameters: `filename` (path to `.srt` or `.ass`), `force_style` (custom styling including font, size, alignment, primary/secondary colors).

---

## 4. Whisper (`github.com/openai/whisper`)
- **Installed Package**: `openai-whisper` (version `20250625` with PyTorch `2.15.0` on Python 3.13).
- **Word-Level Timestamps**:
  - Verified flag: `model.transcribe(audio_file, word_timestamps=True)`
  - Produces structured word segments with `word`, `start`, and `end` float timestamps in seconds.
  - Enables word-by-word highlighted captions.

---

## 5. yt-dlp (`github.com/yt-dlp/yt-dlp`)
- **Installed Package**: `yt-dlp 2026.10.26`.
- **Policy Enforcement**:
  - Restricted strictly to user's own clips and verified CC0/CC-BY royalty-free footage.
  - Wrapper enforces `--source-url` and `--license` flags, logging both to `/logs/downloads.json`.

---

## 6. edge-tts (`pip install edge-tts`)
- **Installed Package**: `edge-tts 7.3.1`.
- **Verification**:
  - Verified live voice catalogue (`--list-voices`).
  - Selected default narration voice: `en-US-ChristopherNeural` (deep, immersive, steady pace suitable for high-stakes suspense/zombie scenarios).

---

## 7. Stock Photo APIs (Pexels & Pixabay)
- **Pexels API**:
  - Endpoint: `GET https://api.pexels.com/v1/search?query={q}&per_page={n}&orientation=portrait`
  - Auth header: `Authorization: <PEXELS_API_KEY>`
- **Pixabay API**:
  - Endpoint: `GET https://pixabay.com/api/?key={key}&q={q}&image_type=photo&orientation=vertical`
- **Zero-Cost Resilience**:
  - In absence of API keys or if rate limit is reached, system falls back automatically to local curated stock and code-drawn vector compositions in `/assets/stock` and `/assets/generated`.

---

## 8. Google Gemini API (`ai.google.dev`)
- **Scope**: Optional top-up only.
- **Model**: `gemini-1.5-flash` / `gemini-2.0-flash`.
- **Free Tier Policy**:
  - Zero cost; falls back smoothly to offline content bank if no API key is provided or quota is exceeded.

---

## 9. Facebook Graph API (Pages)
- **Endpoint**: `POST https://graph.facebook.com/v21.0/{page-id}/photos`
- **Parameters**:
  - `caption`: Full text including hook, value line, natural question, and hashtags.
  - `published`: `false` (scheduled draft mode).
  - `scheduled_publish_time`: Unix epoch timestamp. Must be between 10 minutes and 75 days in the future.
- **Safety Policy**:
  - Master switch `config.postingEnabled = false` by default.
  - Always runs dry-run simulation first unless explicitly enabled.

