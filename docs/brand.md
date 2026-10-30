# Brand Kit & Visual Design System

`fb-autopilot` strictly enforces this design specification across all template renderers and automated QA checks.

---

## 1. Canvas & Format Specifications
- **Dimensions**: `1080 x 1350 px` (4:5 aspect ratio, optimal for Facebook & Instagram mobile feeds)
- **Output Format**: Lossless PNG (`1080x1350`)
- **Safe Margins**: Minimum **80px** on all four edges. No critical text, badges, or zoom circles may violate this boundary.
- **Maximum Text Length**: **3 lines maximum** per text block to prevent visual clutter and guarantee high readability at feed scroll speeds.
- **Contrast Requirement**: Strict **4.5:1 minimum contrast ratio** (WCAG AA compliance) checked programmatically against background pixels.
- **Handle Position**: Placed consistently at `bottom: 80px`, centered or right-aligned, rendered in clean sans-serif at `24px` with `60%-75%` opacity.

---

## 2. Typography System (Free Google Fonts, Bundled Locally)
Only 2 fonts are permitted across the entire suite:

1. **Display Bold**: `Montserrat` (Weights: 700 Bold, 900 Black)
   - Used for: Fact headers, meme setups, brand rivalry tags, impact keywords.
   - Characteristics: Geometric, punchy, crisp glyph geometry.
2. **Clean Sans**: `Inter` (Weights: 400 Regular, 600 SemiBold)
   - Used for: Motivational quotes, captions, body lines, source attributions, page handle.
   - Characteristics: Exceptionally tall x-height, engineered specifically for high screen legibility.

---

## 3. Style Color Palettes (5 Colors Per Style)

### A. Quote Style (Cinematic, Moody, Architectural)
1. **Background Deep**: `#0D0F12` (Midnight Charcoal)
2. **Gradient Slate**: `#1A1D24` (Deep Slate)
3. **Primary Text**: `#FFFFFF` (Pure Crisp White)
4. **Muted Handle / Accent**: `#94A3B8` (Cool Slate)
5. **Vignette Gradient**: `rgba(0, 0, 0, 0.72)`

### B. Fact Style (Educational, High Attention, Visual Zoom)
1. **Dark Frame Base**: `#090C10` (Abyssal Navy)
2. **Main Fact Text**: `#F8FAFC` (Off White)
3. **Keyword Highlight**: `#FFDE59` (Electric Canary Yellow)
4. **Inset Circle Border**: `#38BDF8` (Precision Cyan Accent)
5. **Attribution / Handle**: `#94A3B8` (Slate Neutral)

### C. Brand Rivalry Style (Relatable, Head-to-Head Food & Drink)
1. **Neutral Base Canvas**: `#121214` (Near Black Zinc)
2. **Rivalry Split Surface**: `#1E1E22` (Card Dark Zinc)
3. **Primary Text**: `#FFFFFF` (Bright White)
4. **Dialogue / Quote Accent**: `#E2E8F0` (Soft Cream White)
5. **Versus / Divider Accent**: `#F59E0B` (Amber Gold Accent)

### D. Meme Style (Modern Social Card Layout)
1. **Top Header Card**: `#FFFFFF` (Pristine White Box)
2. **Primary Meme Text**: `#111827` (Rich Carbon Black)
3. **Muted Punchline Text**: `#4B5563` (Neutral Charcoal)
4. **Card Border / Divider**: `#E5E7EB` (Clean Border Gray)
5. **Reaction Canvas Base**: `#0F172A` (Rounded Image Frame Dark)

