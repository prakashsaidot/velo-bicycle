/**
 * VELO COMMUTER - STOREFRONT & BUILDER DATA
 * Structured catalog of commuter gear and custom bicycle builder components.
 */

const BIKE_BUILDER_DATA = {
  frames: {
    urban: {
      id: 'urban',
      name: 'Aero Urban Diamond',
      subtitle: 'Classic responsive geometry for agile city commuting',
      basePrice: 790,
      baseWeight: 9.6,
      posture: 'Neutral',
      terrain: 'Pavement & City Streets',
      desc: 'Double-butted 4130 chromoly steel frame with internal top tube cable routing, hidden fender eyelets, and vibration-dampening carbon fork.'
    },
    stepthrough: {
      id: 'stepthrough',
      name: 'Café City Step-Through',
      subtitle: 'Effortless mount & dismount with relaxed upright posture',
      basePrice: 750,
      baseWeight: 10.1,
      posture: 'Upright',
      terrain: 'Urban & Commuter Paths',
      desc: 'Low-slung swooping frame geometry allowing seamless mounting in formal work attire or heavy winter coats. Ultra-stable 6061 alloy.'
    },
    gravel: {
      id: 'gravel',
      name: 'All-Road Gravel Explorer',
      subtitle: 'Rugged geometry ready for potholed streets & canal towpaths',
      basePrice: 890,
      baseWeight: 9.3,
      posture: 'Neutral / Sport',
      terrain: 'City, Gravel & Mixed Trail',
      desc: 'Hydroformed lightweight aluminum with carbon thru-axle fork, clearance for 45mm tires, and triple bottle/cargo cage mounts.'
    },
    fixie: {
      id: 'fixie',
      name: 'Heritage Track Fixie',
      subtitle: 'Ultra-minimalist, lightweight, and purely mechanical',
      basePrice: 650,
      baseWeight: 8.8,
      posture: 'Aggressive',
      terrain: 'Speed & Pure City',
      desc: 'Tight wheelbase track geometry, 4130 double-butted tubes, horizontal rear dropouts with integrated chain tensioners. Pure simplicity.'
    }
  },

  colors: [
    {
      id: 'emerald',
      name: 'British Racing Green',
      hex: '#1f4031',
      secondaryHex: '#142a20',
      accentHex: '#d4af37',
      finish: 'Deep Gloss Lacquer'
    },
    {
      id: 'stealth',
      name: 'Matte Stealth Black',
      hex: '#23272d',
      secondaryHex: '#17191d',
      accentHex: '#ff4d4f',
      finish: 'Velvet Satin Matte'
    },
    {
      id: 'sand',
      name: 'Mojave Desert Sand',
      hex: '#c8b699',
      secondaryHex: '#a8977c',
      accentHex: '#222222',
      finish: 'Matte Earth Coat'
    },
    {
      id: 'cyan',
      name: 'Nordic Glacial Cyan',
      hex: '#2e7488',
      secondaryHex: '#1d4b58',
      accentHex: '#f0f6f8',
      finish: 'Metallic Sparkle'
    },
    {
      id: 'terracotta',
      name: 'Tuscan Terracotta',
      hex: '#b3563c',
      secondaryHex: '#883a24',
      accentHex: '#fad284',
      finish: 'Semi-Gloss Clay'
    },
    {
      id: 'chrome',
      name: 'Polished Mirror Nickel',
      hex: '#9aa5b5',
      secondaryHex: '#727e90',
      accentHex: '#111111',
      finish: 'Liquid Chrome Mirror'
    }
  ],

  handlebars: {
    commuter: {
      id: 'commuter',
      name: 'Ergonomic Swept Riser Bar',
      price: 0,
      weight: 0.32,
      postureShift: 'Upright (+15°)',
      desc: 'Natural wrist angle for full peripheral awareness in busy downtown traffic.'
    },
    bullhorn: {
      id: 'bullhorn',
      name: 'Pursuit Urban Bullhorn',
      price: 35,
      weight: 0.28,
      postureShift: 'Aggressive (+10° forward)',
      desc: 'Forward extended horn grips for sprinting past intersections and bucking strong headwinds.'
    },
    drop: {
      id: 'drop',
      name: 'Compact All-Road Drop Bar',
      price: 50,
      weight: 0.34,
      postureShift: 'Aero / Multi-Position',
      desc: 'Anatomical shallow drop curve providing 3 distinct hand positions for longer cross-city commutes.'
    },
    flat: {
      id: 'flat',
      name: 'Wide Trail Flat Bar (680mm)',
      price: 20,
      weight: 0.30,
      postureShift: 'Neutral (+5°)',
      desc: 'Confidence-inspiring leverage and instant brake lever access between car mirrors.'
    }
  },

  wheels: {
    gumwall: {
      id: 'gumwall',
      name: 'Classic Tan-Wall City Slick 700x28c',
      price: 0,
      weight: 1.85,
      rimColor: '#2b2b2b',
      tireColor: '#d6a366',
      desc: 'Sublime aesthetics with Kevlar flat-protection belt and smooth-rolling 120 TPI casing.'
    },
    aero: {
      id: 'aero',
      name: 'Deep-Dish Aero 40mm Stealth Black',
      price: 85,
      weight: 1.95,
      rimColor: '#191b1f',
      tireColor: '#1c1c1c',
      desc: 'Rigid aerodynamic double-wall rims with sealed Japanese cartridge bearings.'
    },
    gravel: {
      id: 'gravel',
      name: 'Cushion All-Terrain Amber 700x38c',
      price: 65,
      weight: 2.10,
      rimColor: '#252525',
      tireColor: '#8a623a',
      desc: 'Micro-diamond tread with supple sidewalls that glide effortlessly over streetcar rails & gravel.'
    }
  },

  saddles: {
    leather: {
      id: 'leather',
      name: 'Brooks-Style Riveted Honey Leather',
      price: 75,
      weight: 0.52,
      hex: '#8d4e28',
      desc: 'Full-grain vegetable-tanned leather that molds to your anatomy over time with matching lock-on grips.'
    },
    sport: {
      id: 'sport',
      name: 'Ergonomic 3D Mesh Gel Saddle',
      price: 0,
      weight: 0.38,
      hex: '#222222',
      desc: 'Central anatomical pressure relief channel with dual-density high-rebound vibration foam.'
    },
    canvas: {
      id: 'canvas',
      name: 'All-Weather Vulcanized Canvas Saddle',
      price: 45,
      weight: 0.44,
      hex: '#474c52',
      desc: 'Waterproof organic cotton canvas bonded to flexible vulcanized rubber. Zero break-in required.'
    }
  },

  drivetrains: {
    belt: {
      id: 'belt',
      name: 'Gates Carbon Drive CDX Belt (Single)',
      price: 130,
      weight: 0.70,
      type: 'Grease-Free / Silent',
      desc: 'Never oil a chain again. Silent, rustproof carbon-reinforced polyurethane belt lasting 25,000+ km.'
    },
    hub8: {
      id: 'hub8',
      name: 'Shimano Nexus 8-Speed Internal Gear Hub',
      price: 220,
      weight: 1.65,
      type: 'Internal / Shift While Stopped',
      desc: 'Enclosed planetary gears protected from rain and road grit. Shift gears even while stopped at red lights.'
    },
    grx11: {
      id: 'grx11',
      name: 'Shimano Cues 1x10 Wide-Range Derailleur',
      price: 165,
      weight: 1.20,
      type: '11-42T Wide Range',
      desc: 'Clutch rear derailleur that prevents chain slap over potholes with effortless hill-climbing range.'
    },
    single: {
      id: 'single',
      name: 'Pure Urban Freewheel Single-Speed (46/16T)',
      price: 0,
      weight: 0.85,
      type: 'Pure Mechanical Simplicity',
      desc: 'Bombproof 1/8\" KMC nickel chain on CNC-machined alloy chainring. Minimum maintenance, maximum joy.'
    }
  },

  addons: [
    {
      id: 'rack_front',
      name: 'Front Porteur Bamboo Deck Rack',
      price: 65,
      weight: 0.65,
      icon: 'ri-inbox-line',
      desc: 'Carries up to 15 kg of pizza boxes, groceries, or backpacks with integrated bungee tie-downs.'
    },
    {
      id: 'fenders',
      name: 'Full Anodized Alloy Fenders Set',
      price: 52,
      weight: 0.48,
      icon: 'ri-umbrella-line',
      desc: 'Rattle-free 360° spray protection keeping your trousers and shoes immaculate in wet conditions.'
    },
    {
      id: 'dynamo',
      name: 'Shutter Precision Dynamo & LED Light',
      price: 115,
      weight: 0.40,
      icon: 'ri-flashlight-line',
      desc: 'Self-powered front headlight drawing clean kinetic energy directly as you pedal. No charging ever.'
    },
    {
      id: 'rack_rear',
      name: 'Heavy-Duty Rear Pannier Touring Rack',
      price: 58,
      weight: 0.75,
      icon: 'ri-archive-line',
      desc: 'Certified 25 kg load capacity with lower mounting rails to keep pannier bags low and balanced.'
    },
    {
      id: 'bell',
      name: 'Harmonic Resonance Brass Bell',
      price: 26,
      weight: 0.08,
      icon: 'ri-notification-3-line',
      desc: 'Precision CNC brass chime delivering a sustained, courteous, and highly audible tone in traffic.'
    }
  ],

  presets: [
    {
      id: 'metro-commuter',
      name: 'The Metro Commuter',
      subtitle: 'The ultimate daily workhorse with clean belt drive and weatherproofing',
      frame: 'urban',
      color: 'emerald',
      handlebar: 'commuter',
      wheels: 'gumwall',
      saddle: 'leather',
      drivetrain: 'belt',
      addons: ['fenders', 'bell', 'rack_front']
    },
    {
      id: 'brooklyn-fixie',
      name: 'The Brooklyn Fixie',
      subtitle: 'Stripped-down, fast, aggressive, and razor-sharp aesthetics',
      frame: 'fixie',
      color: 'stealth',
      handlebar: 'bullhorn',
      wheels: 'aero',
      saddle: 'sport',
      drivetrain: 'single',
      addons: ['bell']
    },
    {
      id: 'rainy-city-cruiser',
      name: 'Seattle Rain Cruiser',
      subtitle: 'Effortless step-through geometry with internal hub and dynamo lighting',
      frame: 'stepthrough',
      color: 'sand',
      handlebar: 'commuter',
      wheels: 'gumwall',
      saddle: 'canvas',
      drivetrain: 'hub8',
      addons: ['fenders', 'dynamo', 'rack_rear', 'bell']
    },
    {
      id: 'all-road-nomad',
      name: 'All-Road Nomad',
      subtitle: 'Rugged drop bar explorer for weekday commutes and weekend gravel',
      frame: 'gravel',
      color: 'terracotta',
      handlebar: 'drop',
      wheels: 'gravel',
      saddle: 'leather',
      drivetrain: 'grx11',
      addons: ['rack_front', 'rack_rear', 'bell']
    }
  ]
};

const ACCESSORIES_DATA = [
  {
    id: 'bag-pannier-20l',
    name: 'AeroShield 20L Rolltop Commuter Pannier',
    category: 'bags',
    price: 89.00,
    rating: 4.9,
    reviewsCount: 142,
    tag: 'Best Seller',
    badge: '100% Waterproof',
    image: 'images/acc-pannier.jpg',
    shortDesc: 'Welded waterproof TPU rolltop pannier with padded 15" laptop sleeve and quick-lock rack mount.',
    desc: 'The gold standard for everyday bike commuters. Engineered with 840D military-grade TPU nylon with heat-welded seams. Includes a removable padded compartment fitting up to 15-inch laptops, an exterior quick-access water-resistant zipper pocket, and reflective side panels. Mounts in 2 seconds to any standard 8-16mm rack rail.',
    specs: {
      'Capacity': '20 Liters',
      'Weight': '980 grams',
      'Material': '840D TPU-coated Ripstop Nylon',
      'Mount System': 'Quick-Click Auto-Locking Clips',
      'Waterproof Rating': 'IPX6 Submersible Spray'
    },
    inStock: true
  },
  {
    id: 'bag-backpack-commuter',
    name: 'VeloCourier 28L Weatherproof Daypack',
    category: 'bags',
    price: 115.00,
    rating: 4.8,
    reviewsCount: 98,
    tag: 'Staff Pick',
    badge: 'Ergonomic Airflow',
    image: 'images/acc-backpack.jpg',
    shortDesc: 'Streamlined cyclist daypack with suspended back airflow channel, U-lock holster, and helmet harness.',
    desc: 'Crafted specifically for riders who prefer carrying gear on their backs. The ventilated suspended mesh back panel keeps your shirt dry during hard pedaling. Features waterproof YKK Aquaguard zippers, dedicated high-tensile U-lock holster, integrated stowable rain cover, and expandable helmet carry netting.',
    specs: {
      'Capacity': '28 Liters',
      'Weight': '1.15 kg',
      'Dimensions': '52 x 30 x 18 cm',
      'Laptop Fit': 'Up to 16" MacBook Pro',
      'Visibility': '3M Scotchlite 360° Trim'
    },
    inStock: true
  },
  {
    id: 'light-front-1000',
    name: 'LumenBeam 1000 Smart Headlight',
    category: 'lighting',
    price: 64.00,
    rating: 4.9,
    reviewsCount: 210,
    tag: 'Top Rated',
    badge: 'Anti-Glare StVZO',
    image: 'images/acc-light-front.jpg',
    shortDesc: 'Precision 1000-lumen front beam with cut-off anti-glare lens, ambient light auto-sensor, and USB-C.',
    desc: 'Never blind pedestrians or oncoming drivers again. Features a precision German StVZO compliant beam pattern that channels intense light down onto the tarmac. Equipped with an ambient sensor that auto-adjusts brightness based on streetlighting, and USB-C fast charging that doubles as an emergency phone power bank.',
    specs: {
      'Max Output': '1,000 Lumens',
      'Battery': '4500mAh LG Li-ion',
      'Runtime': 'Up to 18 hrs (Eco / Pulse)',
      'Charging': 'USB-C Fast Charging (2.5 hrs)',
      'Waterproof': 'IPX7 Submersion Safe'
    },
    inStock: true
  },
  {
    id: 'light-rear-radar',
    name: 'PulseGlow Brake-Sensing Radar Taillight',
    category: 'lighting',
    price: 42.00,
    rating: 4.8,
    reviewsCount: 165,
    tag: 'Safety First',
    badge: 'Smart Deceleration Sensor',
    image: 'images/acc-light-rear.jpg',
    shortDesc: '3-axis accelerometer flares super bright under braking. Group-ride optical diffuser and auto sleep/wake.',
    desc: 'Safety you can feel. As soon as you squeeze your brake levers, the built-in accelerometer detects deceleration and instantly ramps output to ultra-bright 80 lumens for 3 seconds. Automatically goes to sleep when bike is stationary for 2 minutes and awakens upon the slightest wheel movement.',
    specs: {
      'Sensor': '3-Axis Digital Accelerometer',
      'Visibility Range': 'Up to 1.2 kilometers',
      'Battery Life': '30+ hrs flashing',
      'Mount': 'Aero & Round Seatpost Clamps',
      'Weight': '38 grams'
    },
    inStock: true
  },
  {
    id: 'lock-folding-gold',
    name: 'TitanFold 100cm Hardened Segment Link Lock',
    category: 'locks',
    price: 78.00,
    rating: 4.9,
    reviewsCount: 305,
    tag: 'Sold Secure Gold',
    badge: 'Hardened Alloy Steel',
    image: 'images/acc-lock-fold.jpg',
    shortDesc: '5.5mm hardened Swedish steel links resistant to bolt-cutters, drill picks, and leverage torsion.',
    desc: 'Uncompromising security that folds down to the size of a water bottle. Constructed from 5.5mm thick special steel rivets and hardened plates engineered to withstand 12-ton hydraulic cutters. Comes with a rattle-free silicone frame cage that bolts directly to bottle cage mounts.',
    specs: {
      'Security Rating': 'Sold Secure Gold Level',
      'Link Thickness': '5.5 mm case-hardened alloy',
      'Circumference': '100 cm (locks frame + front wheel)',
      'Keys': '3 laser-cut coded keys + Key Replacement Code',
      'Weight': '1.38 kg'
    },
    inStock: true
  },
  {
    id: 'lock-u-combo',
    name: 'ArmorLock Pro D-Lock + 1.2m Security Cable',
    category: 'locks',
    price: 58.00,
    rating: 4.7,
    reviewsCount: 188,
    tag: 'Value Pick',
    badge: 'Dual Deadbolt Mechanism',
    image: 'images/acc-lock-u.jpg',
    shortDesc: '14mm hardened MAX-Performance steel shackle with anti-rotation double deadbolt and vinyl coating.',
    desc: 'The classic dual-defense deterrent for high-risk city racks. The 14mm thick shackle locks on both sides—requiring an attacker to cut twice before releasing. The included 1.2-meter steel looped flex cable secures both wheels while the D-lock locks your frame to the bike post.',
    specs: {
      'Shackle Diameter': '14 mm Hardened Alloy Steel',
      'Internal Dimensions': '102 x 229 mm',
      'Cable Specs': '10mm braided steel, 1.2m length',
      'Cylinder': 'Anti-drill disc cylinder with dust shutter',
      'Weight': '1.6 kg total'
    },
    inStock: true
  },
  {
    id: 'apparel-helmet-lumos',
    name: 'Apex Aero Commuter Helmet with Magnetic Visor',
    category: 'apparel',
    price: 96.00,
    rating: 4.9,
    reviewsCount: 230,
    tag: "Editor's Choice",
    badge: 'MIPS & Integrated LED',
    image: 'images/acc-helmet.jpg',
    shortDesc: 'Modern urban commuter helmet with flip magnetic visor, rear USB LED beacon, and MIPS protection.',
    desc: 'Designed for daily city transit in all weather conditions. The detachable UV400 magnetic visor shields eyes from blinding sun, wind, rain droplets, and kicked-up street dirt. Features an integrated rear rechargeable LED flasher for eye-level visibility to SUV drivers.',
    specs: {
      'Safety Standards': 'CE EN1078 & CPSC Certified',
      'Vents': '12 optimized thermal channels',
      'Rear Beacon': 'USB-C rechargeable 40-lumen red LED',
      'Fit System': '360° micro-dial dial harness',
      'Weight': '340 grams'
    },
    inStock: true
  },
  {
    id: 'apparel-jacket-reflect',
    name: 'StormBuster Reflective Commuter Shell',
    category: 'apparel',
    price: 135.00,
    rating: 4.8,
    reviewsCount: 76,
    tag: 'New Arrival',
    badge: '15K Waterproof / Breathable',
    image: 'images/acc-jacket.jpg',
    shortDesc: 'Understated matte charcoal shell by day that illuminates brightly when hit by vehicular headlights.',
    desc: 'The ultimate urban jacket that looks sharp in meetings and saves lives on night roads. Formulated with a 15,000mm waterproof/breathable membrane, taped seams, drop-tail hem to prevent rear wheel splash, underarm ventilation zips, and micro-glass-bead retroreflective panels.',
    specs: {
      'Waterproof Rating': '15,000 mm Hydrostatic Head',
      'Breathability': '15,000 g/m²/24hr',
      'Reflective Tech': 'Omni-directional micro prismatic sheen',
      'Fit': 'Commuter cut with articulated cycling sleeves',
      'Pockets': '2 hand warmers + 1 rear cycling stash pocket'
    },
    inStock: true
  },
  {
    id: 'apparel-gloves-tech',
    name: 'All-Weather Windblock Cycling Gloves',
    category: 'apparel',
    price: 34.00,
    rating: 4.6,
    reviewsCount: 112,
    tag: 'Essential',
    badge: 'Touchscreen Ready',
    image: 'images/acc-gloves.jpg',
    shortDesc: 'Windproof thermal softshell with gel palm vibration dampening and silicone brake lever grips.',
    desc: 'Keep fingers nimble and warm in temperatures down to 0°C (32°F). Features conductive thread woven into thumb and index fingertips for navigating maps without removing gloves. Silicone hexagonal print on palms ensures slip-free brake control in torrential downpours.',
    specs: {
      'Temperature Range': '-2°C to 12°C (28°F to 54°F)',
      'Palm Material': 'Synthetic Amara leather with gel pads',
      'Cuff': 'Extended neoprene wrist closure with pull tab',
      'Touchscreen': 'Thumb & Index full sensor capability'
    },
    inStock: true
  },
  {
    id: 'tool-multitool-16',
    name: 'PrecisionCraft 16-Function CNC Multi-Tool',
    category: 'tools',
    price: 32.00,
    rating: 4.9,
    reviewsCount: 154,
    tag: 'Lifetime Warranty',
    badge: 'Forged Chrome Vanadium',
    image: 'images/acc-tool.jpg',
    shortDesc: 'Ultra-compact machined multi-tool with integrated chain breaker, spoke keys, and tubeless plugger.',
    desc: 'Everything you need to fix a roadside mishap in a sleek pocket tool. Machined from forged chrome-vanadium steel with anti-corrosion coating. Includes 2, 2.5, 3, 4, 5, 6, 8mm hex keys, T10 & T25 Torx, flat/Phillips drivers, 7-12 speed chain tool, and valve core remover.',
    specs: {
      'Functions': '16 dedicated cycling roadside tools',
      'Chassis': 'CNC anodized aircraft aluminum sides',
      'Chain Tool': 'Compatible with 7 to 12-speed chains',
      'Dimensions': '71 x 43 x 15 mm',
      'Weight': '118 grams'
    },
    inStock: true
  },
  {
    id: 'tool-mini-pump',
    name: 'HighPressure Pocket Floor Pump with Gauge',
    category: 'tools',
    price: 38.00,
    rating: 4.8,
    reviewsCount: 89,
    tag: 'Compact Power',
    badge: 'Up to 130 PSI',
    image: 'images/acc-pump.jpg',
    shortDesc: 'Fold-out foot peg and flexible rubber hose with integrated inline pressure gauge. Dual Presta/Schrader.',
    desc: 'Tired of struggling with tiny hand pumps? This ingenious mini pump unfolds into a miniature floor pump with a sturdy steel foot peg, allowing you to use your body weight to inflate tires to 100+ PSI with zero hand strain. Flexible hose eliminates valve stem stress.',
    specs: {
      'Max Pressure': '130 PSI / 9 BAR',
      'Valve Compatibility': 'SmartHead Presta and Schrader auto-switch',
      'Hose Length': '28 cm braided rubber hose',
      'Mount': 'Includes water bottle cage frame bracket',
      'Weight': '165 grams'
    },
    inStock: true
  },
  {
    id: 'acc-bell-brass',
    name: 'Harmonic Resonance Brass Vintage Bell',
    category: 'tools',
    price: 26.00,
    rating: 5.0,
    reviewsCount: 320,
    tag: 'Crowd Favorite',
    badge: '102dB Pure Chime',
    image: 'images/acc-bell.jpg',
    shortDesc: 'Hand-tuned solid brass dome delivering a polite yet powerful chime that echoes down city blocks.',
    desc: 'The benchmark in bicycle audible safety. Cast from solid resonant brass alloy and mounted on a slim stainless steel clamp that fits 22.2mm to 31.8mm handlebars. Striking the hammer produces a crystal-clear, harmonic dual-tone ring with up to 15 seconds of acoustic sustain.',
    specs: {
      'Dome Material': 'Solid Bell Brass Alloy with anti-tarnish coat',
      'Clamp Fits': '22.2 mm to 31.8 mm handlebars',
      'Acoustic Volume': '102 decibels at 1 meter',
      'Sustain Time': 'Up to 15 seconds ring decay',
      'Weight': '45 grams'
    },
    inStock: true
  }
];

const PROMO_CODES = {
  'COMMUTE10': { discountPercent: 10, minSpend: 0, description: '10% off your entire order' },
  'VELO25': { discountAmount: 25, minSpend: 150, description: '$25 off orders over $150' },
  'FIRSTCOMMUTE': { discountPercent: 15, minSpend: 50, description: '15% welcome discount for new commuters' }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { BIKE_BUILDER_DATA, ACCESSORIES_DATA, PROMO_CODES };
}
