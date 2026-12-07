export const BUSINESS = {
  name: 'Chennai SVS Service',
  shortName: 'SVS Chennai',
  tagline: 'Expert Washing Machine Service',
  phoneDisplay: '97909-80284',
  phoneHref: 'tel:+919790980284',
  whatsappNumber: '919790980284',
  whatsappBase: 'https://wa.me/919790980284',
  instagramUrl: 'https://www.instagram.com/chennai_svs_service/',
  instagramHandle: '@chennai_svs_service',
  facebookName: 'svs speed valuable service chennai',
  location: 'Chennai, Tamil Nadu',
  experience: '8+ Years Experience',
  followers: '7,089+ Followers',
};

export function getWhatsAppUrl(customMessage) {
  const defaultMsg =
    'Hello Chennai SVS Service, I would like to book a washing machine service in Chennai.';
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(customMessage || defaultMsg)}`;
}

export const HOME_SERVICE_HIGHLIGHTS = [
  {
    id: 'repair',
    title: 'Washing Machine Repair & Service',
    icon: 'wrench',
  },
  {
    id: 'brands',
    title: 'All Brand Service',
    icon: 'star',
  },
  {
    id: 'maintenance',
    title: 'Regular Maintenance',
    icon: 'gear',
  },
  {
    id: 'doorstep',
    title: 'Quick Service at Your Doorstep',
    icon: 'home',
  },
];

export const WHY_CHOOSE_US = [
  '8+ Years Experience',
  'Same-Day Service',
  'Skilled Technicians',
  'Affordable Pricing',
  '100% Customer Satisfaction',
];

export const SERVICES_LIST = [
  {
    id: 'washing-machine-repair',
    title: 'Washing Machine Repair',
    shortDesc:
      'Complete doorstep diagnosis and repair for front-load, top-load, and semi-automatic washing machines across all major brands.',
    highlights: ['Front-Load & Top-Load', 'Genuine Spare Parts', 'Same-Day Doorstep Visit'],
    icon: 'wrench',
  },
  {
    id: 'general-servicing',
    title: 'General Servicing',
    shortDesc:
      'Thorough routine inspection, filter cleaning, inlet valve check, and performance tuning to keep your machine running smoothly.',
    highlights: ['Inlet & Filter Check', 'Performance Calibration', 'Noise & Leak Inspection'],
    icon: 'tools',
  },
  {
    id: 'drum-cleaning',
    title: 'Drum Cleaning & Descaling',
    shortDesc:
      'Deep tub and stainless-steel drum cleaning to remove hard-water scale, detergent residue, lint buildup, and foul odors.',
    highlights: ['Hard-Water Scale Removal', 'Odor & Mold Elimination', 'Hygienic Wash Tub'],
    icon: 'sparkles',
  },
  {
    id: 'motor-repairs',
    title: 'Motor-Related Repairs',
    shortDesc:
      'Expert troubleshooting and repair for wash motors, spin motors, drive belts, pulleys, and bearing assemblies.',
    highlights: ['Motor Winding & Carbon Brush', 'Bearing & Shaft Check', 'Belt Replacement'],
    icon: 'cog',
  },
  {
    id: 'drainage-water-flow',
    title: 'Drainage & Water-Flow Issues',
    shortDesc:
      'Fast resolution for water not draining, slow water inlet, blocked drain pumps, and hose or solenoid valve faults.',
    highlights: ['Drain Pump Service', 'Inlet Solenoid Valve', 'Pipe & Trap Clearing'],
    icon: 'water',
  },
  {
    id: 'spin-vibration',
    title: 'Spin & Vibration Issues',
    shortDesc:
      'Fixing machines that refuse to spin, shake excessively, or make loud banging noises during high-speed spin cycles.',
    highlights: ['Shock Absorber & Damper', 'Drum Balancing', 'Clutch & Gearbox Check'],
    icon: 'sync',
  },
  {
    id: 'electrical-control-panel',
    title: 'Electrical & Control-Panel Issues',
    shortDesc:
      'Accurate repair for PCB control boards, error codes, touch/button panels, power-on failures, and rat-bite wiring damage.',
    highlights: ['PCB & Error Code Fix', 'Rat-Bite Wiring Repair', 'Door Lock & Sensor Fix'],
    icon: 'bolt',
  },
  {
    id: 'preventive-maintenance',
    title: 'Preventive Maintenance',
    shortDesc:
      'Scheduled checkups to catch wear and tear early, prevent sudden breakdowns, and extend your washing machine lifespan.',
    highlights: ['Annual Health Check', 'Water Pressure Optimization', 'Cost-Saving Upkeep'],
    icon: 'shield',
  },
];

export const PRIMARY_BRANDS = [
  {
    id: 'samsung',
    name: 'Samsung',
    specialty: 'EcoBubble, Digital Inverter & Top-Load Specialists',
    types: ['Front Load', 'Top Load', 'Semi-Automatic'],
  },
  {
    id: 'whirlpool',
    name: 'Whirlpool',
    specialty: '8+ Years Specialized Whirlpool Experience (Bloomwash, 360° & 6th Sense)',
    types: ['Front Load', 'Top Load', 'Semi-Automatic'],
    featured: true,
  },
  {
    id: 'lg',
    name: 'LG',
    specialty: 'Direct Drive, AI DD & Smart Inverter Washing Machines',
    types: ['Front Load', 'Top Load', 'Twin Wash'],
  },
  {
    id: 'ifb',
    name: 'IFB',
    specialty: 'Senator, Executive & Aqua Energie Front-Load & Top-Load Service',
    types: ['Front Load', 'Top Load'],
  },
  {
    id: 'bosch',
    name: 'Bosch',
    specialty: 'Serie 4, Serie 6 & German-Engineered Front-Load Care',
    types: ['Front Load', 'Washer Dryer'],
  },
];

export const OTHER_BRANDS = [
  'Haier',
  'Godrej',
  'Panasonic',
  'Voltas Beko',
  'Siemens',
  'Onida',
  'Videocon',
  'Lloyd',
];

export const GALLERY_ITEMS = [
  {
    id: 'drum-descaling',
    title: 'Inner Drum Scale Inspection & Full Service',
    category: 'Drum Cleaning',
    image: '/images/gallery/drum-descaling-before.webp',
    width: 480,
    height: 529,
    alt: 'Washing machine stainless steel drum with hard-water scale buildup before deep cleaning by Chennai SVS Service',
    description:
      'Heavy hard-water calcium and detergent buildup found inside a customer washing machine drum prior to complete descaling and full service.',
  },
  {
    id: 'motor-tub-repair',
    title: 'Motor & Tub Assembly Repair',
    category: 'Motor & Tub Repair',
    image: '/images/gallery/motor-tub-repair.webp',
    width: 480,
    height: 532,
    alt: 'Chennai SVS Service technician repairing a washing machine motor and drum tub assembly',
    description:
      'On-site technician servicing the drive motor, pulley, and outer tub assembly for smooth spin performance.',
  },
  {
    id: 'topload-panel-service',
    title: 'Top-Load Control Panel Testing',
    category: 'Control Panel',
    image: '/images/gallery/topload-panel-service.webp',
    width: 480,
    height: 433,
    alt: 'Technician testing a white and silver top-load washing machine digital control panel',
    description:
      'Post-repair cycle calibration and control-panel button response verification on a top-load automatic washer.',
  },
  {
    id: 'topload-pcb-check',
    title: 'Whirlpool Top-Load PCB Diagnostics',
    category: 'Control Panel',
    image: '/images/gallery/topload-pcb-check.webp',
    width: 480,
    height: 450,
    alt: 'Technician diagnosing digital display and PCB settings on a dark grey Whirlpool top-load washing machine',
    description:
      'Diagnosing wash program cycles and digital PCB error indicators on a Whirlpool top-load washing machine.',
  },
  {
    id: 'samsung-topload',
    title: 'Samsung Top-Load Doorstep Service',
    category: 'Top-Load Service',
    image: '/images/gallery/samsung-topload-service.webp',
    width: 480,
    height: 660,
    alt: 'Black Samsung top-load washing machine serviced at customer home in Chennai',
    description:
      'Complete doorstep inspection, inlet cleaning, and spin balance testing for a black Samsung Digital Inverter top-load machine.',
  },
];

export const CHENNAI_AREAS = [
  'Anna Nagar',
  'T. Nagar',
  'Adyar',
  'Velachery',
  'Tambaram',
  'Porur',
  'OMR & Sholinganallur',
  'Ambattur',
  'Mylapore',
  'Vadapalani',
  'Chromepet',
  'Guindy',
];
