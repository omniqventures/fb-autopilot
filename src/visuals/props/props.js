/**
 * Clean Generic Food & Beverage Props Drawn in Code (Brand-Inspired Colors Only)
 * No logo files, no trademark badges, no fake quotes.
 */

export function renderSodaCan(colorA = '#dc2626', colorB = '#991b1b', label = 'COLA') {
  return `
    <g class="prop-soda-can">
      <!-- Metallic Can Top -->
      <ellipse cx="0" cy="-140" rx="65" ry="16" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2" />
      <ellipse cx="0" cy="-140" rx="50" ry="10" fill="#64748b" />
      <rect x="-10" y="-146" width="20" height="8" rx="2" fill="#e2e8f0" />
      <!-- Can Body Cylinder -->
      <rect x="-65" y="-140" width="130" height="260" rx="14" fill="${colorA}" stroke="#334155" stroke-width="2" />
      <!-- Metallic Sheen Highlight -->
      <rect x="-50" y="-140" width="16" height="260" fill="#ffffff" opacity="0.25" />
      <!-- Diagonal Accent Stripe -->
      <path d="M-65,0 L65,-40 L65,10 L-65,50 Z" fill="${colorB}" opacity="0.8" />
      <!-- Label Typography (Clean Sans) -->
      <text x="0" y="5" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="20" fill="#ffffff" text-anchor="middle" letter-spacing="3">${label.toUpperCase()}</text>
      <!-- Base Rim -->
      <ellipse cx="0" cy="120" rx="65" ry="14" fill="#94a3b8" opacity="0.6" />
    </g>
  `;
}

export function renderBurger() {
  return `
    <g class="prop-burger">
      <!-- Bottom Bun -->
      <path d="M-85,50 Q0,40 85,50 C80,85 -80,85 -85,50 Z" fill="#d97706" stroke="#b45309" stroke-width="2" />
      <!-- Beef Patty -->
      <rect x="-90" y="25" width="180" height="26" rx="8" fill="#451a03" stroke="#291102" stroke-width="2" />
      <!-- Melted Cheddar Corners -->
      <polygon points="-75,25 -50,45 -25,25" fill="#facc15" />
      <polygon points="10,25 35,48 60,25" fill="#facc15" />
      <!-- Lettuce Crinkle -->
      <path d="M-92,20 Q-60,10 -30,22 Q0,12 30,22 Q60,10 92,20 L92,26 L-92,26 Z" fill="#22c55e" stroke="#16a34a" stroke-width="1.5" />
      <!-- Top Sesame Bun Dome -->
      <path d="M-90,16 C-90,-65 90,-65 90,16 Z" fill="#f59e0b" stroke="#b45309" stroke-width="3" />
      <!-- Sesame Seeds -->
      <ellipse cx="-40" cy="-25" rx="4" ry="2" fill="#fef3c7" transform="rotate(-15 -40 -25)" />
      <ellipse cx="-10" cy="-40" rx="4" ry="2" fill="#fef3c7" transform="rotate(10 -10 -40)" />
      <ellipse cx="30" cy="-30" rx="4" ry="2" fill="#fef3c7" transform="rotate(-25 30 -30)" />
      <ellipse cx="55" cy="-10" rx="4" ry="2" fill="#fef3c7" transform="rotate(20 55 -10)" />
      <ellipse cx="5" cy="-15" rx="4" ry="2" fill="#fef3c7" />
    </g>
  `;
}

export function renderFries(boxColor = '#dc2626') {
  return `
    <g class="prop-fries">
      <!-- Golden Fries Sticking Out -->
      <g stroke="#b45309" stroke-width="1.5" fill="#fbbf24">
        <rect x="-45" y="-120" width="14" height="110" rx="2" transform="rotate(-12 -45 -65)" />
        <rect x="-25" y="-135" width="14" height="125" rx="2" transform="rotate(-4 -25 -70)" />
        <rect x="-5" y="-145" width="15" height="135" rx="2" transform="rotate(3 -5 -75)" />
        <rect x="15" y="-130" width="14" height="120" rx="2" transform="rotate(8 15 -70)" />
        <rect x="35" y="-115" width="14" height="105" rx="2" transform="rotate(15 35 -60)" />
      </g>
      <!-- Paper Fry Carton Box -->
      <path d="M-55,-20 L-40,80 L40,80 L55,-20 Q0,5 -55,-20 Z" fill="${boxColor}" stroke="#991b1b" stroke-width="2" />
      <!-- Highlight Arch -->
      <path d="M-30,0 Q0,25 30,0" stroke="#fef08a" stroke-width="4" fill="none" opacity="0.6" />
    </g>
  `;
}

export function renderCoffeeCup(cupColor = '#065f46', lidColor = '#ffffff', label = 'COFFEE') {
  return `
    <g class="prop-coffee-cup">
      <!-- Plastic Sip Lid -->
      <rect x="-55" y="-130" width="110" height="18" rx="4" fill="${lidColor}" stroke="#94a3b8" stroke-width="1.5" />
      <rect x="-40" y="-140" width="80" height="12" rx="3" fill="${lidColor}" />
      <!-- Tapered Cup Body -->
      <polygon points="-50,-112 50,-112 38,100 -38,100" fill="${cupColor}" stroke="#0f172a" stroke-width="2" />
      <!-- Cardboard Heat Sleeve -->
      <polygon points="-46,-45 46,-45 42,25 -42,25" fill="#d97706" stroke="#b45309" stroke-width="1.5" />
      <!-- Label on Sleeve -->
      <circle cx="0" cy="-10" r="22" fill="#ffffff" />
      <text x="0" y="-5" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="10" fill="#0f172a" text-anchor="middle">${label}</text>
    </g>
  `;
}

export function renderPizzaSlice() {
  return `
    <g class="prop-pizza">
      <!-- Golden Crust Arc -->
      <path d="M-80,-70 Q0,-100 80,-70 L0,80 Z" fill="#f59e0b" stroke="#b45309" stroke-width="3" />
      <!-- Melted Mozzarella Core -->
      <path d="M-70,-65 Q0,-88 70,-65 L0,65 Z" fill="#fde047" />
      <!-- Pepperoni Slices -->
      <circle cx="-25" cy="-40" r="14" fill="#dc2626" stroke="#991b1b" stroke-width="1.5" />
      <circle cx="20" cy="-30" r="15" fill="#dc2626" stroke="#991b1b" stroke-width="1.5" />
      <circle cx="-5" cy="10" r="12" fill="#dc2626" stroke="#991b1b" stroke-width="1.5" />
      <!-- Basil Flakes -->
      <circle cx="-35" cy="-10" r="3" fill="#15803d" />
      <circle cx="35" cy="-10" r="3" fill="#15803d" />
      <circle cx="10" cy="-5" r="3.5" fill="#15803d" />
    </g>
  `;
}

export function renderEnergyCan(bodyColor = '#0f172a', accentColor = '#22c55e', label = 'ENERGY') {
  return `
    <g class="prop-energy-can">
      <!-- Tall Slim Aluminum Can -->
      <ellipse cx="0" cy="-155" rx="50" ry="12" fill="#94a3b8" />
      <rect x="-50" y="-155" width="100" height="290" rx="12" fill="${bodyColor}" stroke="#334155" stroke-width="2" />
      <!-- Neon Claw / Bolt Accent -->
      <path d="M-20,-80 L15,-10 L-10,10 L25,80" stroke="${accentColor}" stroke-width="10" stroke-linecap="round" fill="none" filter="url(#softGlow)" />
      <!-- Brand-neutral text -->
      <text x="0" y="115" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="14" fill="#ffffff" text-anchor="middle" letter-spacing="2">${label}</text>
    </g>
  `;
}

export function renderFriedChicken(boxColor = '#dc2626') {
  return `
    <g class="prop-fried-chicken">
      <!-- Crispy Golden Drumstick -->
      <path d="M-50,20 C-60,-40 -20,-70 20,-50 C60,-30 60,30 20,50 C-10,65 -40,60 -50,20 Z" fill="#b45309" stroke="#78350f" stroke-width="3" />
      <circle cx="-10" cy="-10" r="14" fill="#d97706" opacity="0.6" />
      <circle cx="15" cy="15" r="18" fill="#d97706" opacity="0.6" />
      <!-- Bone handle -->
      <path d="M-45,35 L-85,75" stroke="#f8fafc" stroke-width="14" stroke-linecap="round" />
      <circle cx="-85" cy="75" r="10" fill="#f8fafc" />
      <circle cx="-75" cy="85" r="10" fill="#f8fafc" />
    </g>
  `;
}

export function renderChipBag(bagColor = '#eab308', accentColor = '#ca8a04', label = 'CHIPS') {
  return `
    <g class="prop-chip-bag">
      <!-- Crinkled foil chip bag -->
      <polygon points="-70,-130 70,-130 60,130 -60,130" fill="${bagColor}" stroke="${accentColor}" stroke-width="3" />
      <!-- Top crimp seal -->
      <line x1="-72" y1="-125" x2="72" y2="-125" stroke="#ffffff" stroke-width="4" stroke-dasharray="6 3" />
      <line x1="-62" y1="125" x2="62" y2="125" stroke="#ffffff" stroke-width="4" stroke-dasharray="6 3" />
      <!-- Center foil banner -->
      <ellipse cx="0" cy="0" rx="45" ry="32" fill="#ffffff" opacity="0.9" />
      <text x="0" y="7" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="16" fill="#0f172a" text-anchor="middle" letter-spacing="1">${label}</text>
    </g>
  `;
}

export function renderChocolateBar(wrapperColor = '#78350f', foilColor = '#cbd5e1') {
  return `
    <g class="prop-chocolate-bar">
      <!-- Exposed chocolate blocks -->
      <rect x="-55" y="-120" width="110" height="90" rx="4" fill="#3f1d0b" stroke="#261005" stroke-width="2" />
      <line x1="0" y1="-120" x2="0" y2="-30" stroke="#261005" stroke-width="3" />
      <line x1="-55" y1="-75" x2="55" y2="-75" stroke="#261005" stroke-width="3" />
      <!-- Silver torn foil -->
      <polygon points="-58,-30 58,-30 54,0 -54,0" fill="${foilColor}" stroke="#94a3b8" stroke-width="1.5" />
      <!-- Outer wrapper -->
      <rect x="-60" y="-5" width="120" height="130" rx="6" fill="${wrapperColor}" stroke="#451a03" stroke-width="2" />
      <rect x="-50" y="25" width="100" height="30" fill="#ffffff" opacity="0.85" rx="3" />
      <text x="0" y="46" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="14" fill="#451a03" text-anchor="middle" letter-spacing="2">CHOCO</text>
    </g>
  `;
}

/**
 * Dispatches the appropriate prop vector pair for brand comparisons
 */
export function getBrandProps(brandA, brandB, category = 'food') {
  const cat = (category || '').toLowerCase();
  if (cat.includes('cola') || cat.includes('soda')) {
    return {
      propA: renderSodaCan('#dc2626', '#991b1b', 'COLA A'),
      propB: renderSodaCan('#2563eb', '#1d4ed8', 'COLA B')
    };
  } else if (cat.includes('burger')) {
    return {
      propA: renderBurger(),
      propB: renderFries('#dc2626')
    };
  } else if (cat.includes('chicken')) {
    return {
      propA: renderFriedChicken('#dc2626'),
      propB: renderFries('#ea580c')
    };
  } else if (cat.includes('chip') || cat.includes('snack') || cat.includes('tortilla')) {
    return {
      propA: renderChipBag('#dc2626', '#991b1b', 'CRUNCH A'),
      propB: renderChipBag('#2563eb', '#1d4ed8', 'CRUNCH B')
    };
  } else if (cat.includes('chocolate') || cat.includes('cookie') || cat.includes('spread') || cat.includes('ice cream')) {
    return {
      propA: renderChocolateBar('#78350f'),
      propB: renderChocolateBar('#1e1b4b')
    };
  } else if (cat.includes('coffee')) {
    return {
      propA: renderCoffeeCup('#065f46', '#ffffff', 'ROAST A'),
      propB: renderCoffeeCup('#ea580c', '#ffffff', 'ROAST B')
    };
  } else if (cat.includes('pizza')) {
    return {
      propA: renderPizzaSlice(),
      propB: renderPizzaSlice()
    };
  } else if (cat.includes('energy') || cat.includes('sport')) {
    return {
      propA: renderEnergyCan('#0284c7', '#38bdf8', 'WINGS'),
      propB: renderEnergyCan('#09090b', '#22c55e', 'BEAST')
    };
  } else {
    // Default dual can or cup
    return {
      propA: renderSodaCan('#d97706', '#b45309', 'ITEM A'),
      propB: renderSodaCan('#7c3aed', '#6d28d9', 'ITEM B')
    };
  }
}
