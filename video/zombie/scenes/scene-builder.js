import sharp from 'sharp';
import path from 'path';

/**
 * 100% Code-Only Vector Scene Plates for Zombie Survival Videos (1080x1920)
 * Non-gory, high-tension cinematic suspense styling.
 */

export async function buildZombieScenePlates(scenario, outputDir) {
  const width = 1080;
  const height = 1920;

  // Scene 1: Hook (0-2s) - Barricaded Door with Scratches and Emergency Alert
  const scene1Door = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="doorLight" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stop-color="#450a0a" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#050508" stop-opacity="1"/>
        </radialGradient>
        <filter id="alertGlow">
          <feGaussianBlur stdDeviation="16" result="b1"/>
          <feMerge><feMergeNode in="b1"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#doorLight)"/>

      <!-- Top Emergency Hook Banner (Appears in first 0.5s) -->
      <rect x="80" y="180" width="920" height="130" rx="20" fill="#dc2626" fill-opacity="0.25" stroke="#ef4444" stroke-width="4" filter="url(#alertGlow)"/>
      <text x="540" y="262" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="48" fill="#ffffff" text-anchor="middle" letter-spacing="4">&#9888; SURVIVAL SCENARIO</text>

      <!-- Heavy Barricaded Steel Door -->
      <rect x="180" y="380" width="720" height="1200" rx="16" fill="#18181b" stroke="#3f3f46" stroke-width="6"/>
      <line x1="540" y1="380" x2="540" y2="1580" stroke="#27272a" stroke-width="4"/>

      <!-- Diagonal Barricade Wooden Planks -->
      <polygon points="120,620 960,820 940,890 100,690" fill="#78350f" stroke="#451a03" stroke-width="4"/>
      <polygon points="120,1120 960,920 980,990 140,1190" fill="#78350f" stroke="#451a03" stroke-width="4"/>

      <!-- Scratch Marks on the wood -->
      <g stroke="#ffffff" stroke-width="3" opacity="0.8">
        <line x1="440" y1="720" x2="480" y2="790" />
        <line x1="460" y1="715" x2="500" y2="785" />
        <line x1="480" y1="710" x2="520" y2="780" />
        <line x1="500" y1="705" x2="540" y2="775" />
      </g>

      <!-- Center Title -->
      <text x="540" y="1420" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="52" fill="#ef4444" text-anchor="middle" letter-spacing="2">THE DOOR IS SCRATCHING</text>
      <text x="540" y="1490" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="34" fill="#fca5a5" text-anchor="middle">PHONE AT 4% BATTERY</text>
    </svg>
  `;

  // Scene 2: Dark Hallway with Swinging Flashlight Beam
  const scene2Hallway = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="flashCone" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9" />
          <stop offset="40%" stop-color="#fef08a" stop-opacity="0.35" />
          <stop offset="100%" stop-color="#020617" stop-opacity="0" />
        </linearGradient>
      </defs>

      <rect width="${width}" height="${height}" fill="#030712"/>

      <!-- Deep Hallway Perspective -->
      <polygon points="140,0 360,540 360,1380 140,1920" fill="#090d16" stroke="#1e293b" stroke-width="2"/>
      <polygon points="940,0 720,540 720,1380 940,1920" fill="#090d16" stroke="#1e293b" stroke-width="2"/>
      <rect x="360" y="540" width="360" height="840" fill="#060910" stroke="#1e293b" stroke-width="3"/>

      <!-- Door frame at end of hall -->
      <rect x="420" y="680" width="240" height="700" fill="#020617" stroke="#334155" stroke-width="2"/>

      <!-- Flashlight Cone cutting across the dark -->
      <polygon points="540,1920 200,600 880,600" fill="url(#flashCone)" opacity="0.65"/>

      <!-- Suspense Banner -->
      <rect x="180" y="240" width="720" height="90" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="540" y="298" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="36" fill="#38bdf8" text-anchor="middle" letter-spacing="2">FOOTSTEPS CIRCLING OUTSIDE</text>
    </svg>
  `;

  // Scene 3: Broken Window with Lightning Flash & Stylized Shadow Silhouettes
  const scene3Window = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#050811"/>

      <!-- Window Frame -->
      <rect x="120" y="320" width="840" height="1100" rx="12" fill="#0a0f1d" stroke="#334155" stroke-width="8"/>
      <line x1="540" y1="320" x2="540" y2="1420" stroke="#334155" stroke-width="8"/>
      <line x1="120" y1="870" x2="960" y2="870" stroke="#334155" stroke-width="8"/>

      <!-- Diagonal crack in glass -->
      <path d="M240,420 L400,600 L360,750 L520,870 L480,1100" stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.6"/>

      <!-- Stylized Shadow Silhouettes in the fog outside -->
      <g fill="#020617" opacity="0.95">
        <!-- Figure 1 -->
        <circle cx="340" cy="740" r="45" />
        <path d="M280,820 C280,780 400,780 400,820 L420,1050 L260,1050 Z" />
        <!-- Glowing eye dots -->
        <circle cx="330" cy="735" r="4" fill="#facc15" />
        <circle cx="355" cy="735" r="4" fill="#facc15" />

        <!-- Figure 2 -->
        <circle cx="700" cy="720" r="50" />
        <path d="M630,810 C630,760 770,760 770,810 L790,1050 L610,1050 Z" />
        <circle cx="685" cy="715" r="4" fill="#facc15" />
        <circle cx="715" cy="715" r="4" fill="#facc15" />
      </g>

      <!-- Warning HUD -->
      <rect x="180" y="180" width="720" height="90" rx="16" fill="#7f1d1d" stroke="#ef4444" stroke-width="2"/>
      <text x="540" y="238" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="36" fill="#ffffff" text-anchor="middle" letter-spacing="2">&#9888; PERIMETER BREACH</text>
    </svg>
  `;

  // Scene 4: Choice Terminal (Choice A, B, C)
  const scene4Choices = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#030712"/>

      <!-- Terminal Header -->
      <rect x="80" y="160" width="920" height="110" rx="20" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="3"/>
      <text x="540" y="232" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="44" fill="#fbbf24" text-anchor="middle" letter-spacing="3">SELECT YOUR SURVIVAL ACTION</text>

      <!-- Choice A Card -->
      <rect x="80" y="340" width="920" height="210" rx="20" fill="#111827" stroke="#ef4444" stroke-width="3"/>
      <circle cx="170" cy="445" r="48" fill="#ef4444"/>
      <text x="170" y="462" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="48" fill="#ffffff" text-anchor="middle">A</text>
      <text x="250" y="430" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="36" fill="#ffffff">BARRICADE FRONT DOOR</text>
      <text x="250" y="475" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="24" fill="#9ca3af">Use heavy cast iron stove against door</text>

      <!-- Choice B Card -->
      <rect x="80" y="600" width="920" height="210" rx="20" fill="#111827" stroke="#3b82f6" stroke-width="3"/>
      <circle cx="170" cy="705" r="48" fill="#3b82f6"/>
      <text x="170" y="722" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="48" fill="#ffffff" text-anchor="middle">B</text>
      <text x="250" y="690" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="36" fill="#ffffff">CLIMB TO ATTIC CRAWLSPACE</text>
      <text x="250" y="735" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="24" fill="#9ca3af">Move quietly up through the dark rafters</text>

      <!-- Choice C Card -->
      <rect x="80" y="860" width="920" height="210" rx="20" fill="#111827" stroke="#10b981" stroke-width="3"/>
      <circle cx="170" cy="965" r="48" fill="#10b981"/>
      <text x="170" y="982" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="48" fill="#ffffff" text-anchor="middle">C</text>
      <text x="250" y="950" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="36" fill="#ffffff">SEND 1 SOS TEXT &amp; POWER OFF</text>
      <text x="250" y="995" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="24" fill="#9ca3af">Preserve 4% battery until morning light</text>

      <!-- Bottom timer hint -->
      <rect x="240" y="1140" width="600" height="60" rx="30" fill="#1e293b"/>
      <text x="540" y="1180" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="26" fill="#fde047" text-anchor="middle">&#9201; TIME EXPIRES IN SECONDS</text>
    </svg>
  `;

  // Scene 5: Countdown Ring (3... 2... 1...)
  const scene5Countdown = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ringBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#7f1d1d" stop-opacity="0.4"/>
          <stop offset="100%" stop-color="#020617" stop-opacity="1"/>
        </radialGradient>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#ringBg)"/>

      <text x="540" y="320" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="56" fill="#ffffff" text-anchor="middle" letter-spacing="4">DECIDE NOW</text>

      <!-- Giant Countdown Circle -->
      <circle cx="540" cy="720" r="220" fill="#090d16" stroke="#ef4444" stroke-width="16"/>
      <circle cx="540" cy="720" r="200" fill="none" stroke="#fca5a5" stroke-width="3" stroke-dasharray="16 8"/>

      <text x="540" y="785" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="190" fill="#ffffff" text-anchor="middle">3</text>

      <text x="540" y="1080" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="36" fill="#ef4444" text-anchor="middle" letter-spacing="2">LOCK IN YOUR VOTE</text>
    </svg>
  `;

  // Scene 6: Consequence Reveal
  const scene6Reveal = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#030712"/>

      <!-- Header -->
      <rect x="80" y="160" width="920" height="95" rx="16" fill="#10b981" fill-opacity="0.2" stroke="#10b981" stroke-width="3"/>
      <text x="540" y="222" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="42" fill="#34d399" text-anchor="middle" letter-spacing="2">THE CONSEQUENCES</text>

      <!-- Outcome A -->
      <rect x="80" y="300" width="920" height="175" rx="18" fill="#18181b" stroke="#ef4444" stroke-width="2.5"/>
      <text x="120" y="355" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="32" fill="#ef4444">CHOICE A: BARRICADE DOOR</text>
      <text x="120" y="410" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="26" fill="#f4f4f5">Holds 10 minutes, but permanently blocks ground exit.</text>

      <!-- Outcome B -->
      <rect x="80" y="520" width="920" height="175" rx="18" fill="#18181b" stroke="#3b82f6" stroke-width="2.5"/>
      <text x="120" y="575" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="32" fill="#60a5fa">CHOICE B: ATTIC CRAWLSPACE</text>
      <text x="120" y="630" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="26" fill="#f4f4f5">Attic connects to a secret roof hatch leading to high ground.</text>

      <!-- Outcome C -->
      <rect x="80" y="740" width="920" height="175" rx="18" fill="#18181b" stroke="#10b981" stroke-width="2.5"/>
      <text x="120" y="795" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="32" fill="#34d399">CHOICE C: 1 SOS &amp; POWER OFF</text>
      <text x="120" y="850" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="26" fill="#f4f4f5">Saves battery life to guide search chopper at dawn.</text>
    </svg>
  `;

  // Scene 7: Final CTA
  const scene7CTA = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${width}" height="${height}" fill="#020617"/>

      <rect x="80" y="340" width="920" height="520" rx="28" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
      <text x="540" y="460" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="56" fill="#ffffff" text-anchor="middle">WHICH ONE DO YOU PICK?</text>
      <text x="540" y="560" font-family="'Segoe UI', Arial, sans-serif" font-weight="800" font-size="44" fill="#38bdf8" text-anchor="middle">&#128071; COMMENT A, B, OR C</text>

      <rect x="240" y="640" width="600" height="70" rx="35" fill="#38bdf8"/>
      <text x="540" y="688" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="30" fill="#020617" text-anchor="middle" letter-spacing="3">SURVIVAL CHALLENGE</text>
    </svg>
  `;

  const plates = [
    { name: 'z1_door.png', svg: scene1Door },
    { name: 'z2_hallway.png', svg: scene2Hallway },
    { name: 'z3_window.png', svg: scene3Window },
    { name: 'z4_choices.png', svg: scene4Choices },
    { name: 'z5_countdown.png', svg: scene5Countdown },
    { name: 'z6_reveal.png', svg: scene6Reveal },
    { name: 'z7_cta.png', svg: scene7CTA }
  ];

  const paths = [];
  for (const p of plates) {
    const file = path.join(outputDir, p.name);
    await sharp(Buffer.from(p.svg)).png().toFile(file);
    paths.push(file);
  }
  return paths;
}

