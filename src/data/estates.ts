export type LocationFilter = 'All' | 'Alibaug' | 'Goa' | 'Mumbai';
export type PropertyTypeFilter =
  | 'All'
  | 'Beachfront Villa'
  | 'Hilltop Estate'
  | 'Sky Residence';

export interface Estate {
  id: string;
  name: string;
  location: Exclude<LocationFilter, 'All'>;
  microMarket: string;
  type: Exclude<PropertyTypeFilter, 'All'>;
  configuration: string;
  plotAreaSqFt: number;
  carpetAreaSqFt: number;
  priceCr: number;
  priceLabel: string;
  status: string;
  image: string;
  architect: string;
  reraId: string;
  tagline: string;
  description: string;
  amenities: string[];
  highlights: { label: string; value: string }[];
}

export interface FloorPlanSpec {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  carpetArea: string;
  outdoorDeck: string;
  plotSize: string;
  ceilingHeight: string;
  bedrooms: string;
  parking: string;
  poolLength: string;
  startingPrice: string;
  startingPriceCr: number;
  orientation: string;
  summary: string;
  zones: { name: string; dimensions: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  estate: string;
  year: string;
}

export const WHATSAPP_NUMBER_RAW = '919876543210';
export const WHATSAPP_NUMBER_DISPLAY = '+91 98765 43210';
export const HERO_IMAGE = '/src/assets/images/hero_coastal_villa_1797172833593.jpg';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactINR(amount: number): string {
  if (amount >= 1e7) {
    return `₹${(amount / 1e7).toFixed(2)} Cr`;
  }
  if (amount >= 1e5) {
    return `₹${(amount / 1e5).toFixed(2)} L`;
  }
  return formatINR(amount);
}

export const ESTATES: Estate[] = [
  {
    id: 'villa-samudra',
    name: 'Villa Samudra',
    location: 'Alibaug',
    microMarket: 'Awas Beachfront',
    type: 'Beachfront Villa',
    configuration: '4 BHK Infinity Villa',
    plotAreaSqFt: 18500,
    carpetAreaSqFt: 6400,
    priceCr: 11.5,
    priceLabel: '₹11.50 Cr',
    status: 'Ready to Move',
    image: '/src/assets/images/villa_alibaug_beach_1797172834009.jpg',
    architect: 'Studio Kora, Mumbai',
    reraId: 'P52000048192',
    tagline: 'Travertine beachfront pavilion framed by coconut palms and a mirror reflecting pool.',
    description:
      'Set 140 metres from the shoreline at Awas, Villa Samudra pairs honed Roman travertine walls with floor-to-ceiling bronze sliders that disappear completely into the facade. Designed for effortless coastal entertaining across indoor salons and shaded timber verandahs.',
    amenities: [
      'Private 18m salt-water reflecting pool',
      'Direct private footpath to Awas Beach',
      'Double-height sea-facing living pavilion',
      'Separate staff quarters and service kitchen',
      'Rainwater harvesting & solar micro-grid',
      'Bespoke Burma teak outdoor lounge deck',
      'Covered parking for 4 vehicles with EV bay',
      '24/7 gated perimeter & discreet concierge',
    ],
    highlights: [
      { label: 'Plot Area', value: '18,500 sq. ft.' },
      { label: 'Carpet Area', value: '6,400 sq. ft.' },
      { label: 'Possession', value: 'Ready to Move' },
      { label: 'Orientation', value: 'West Sea-Facing' },
    ],
  },
  {
    id: 'casa-solana',
    name: 'Casa Solana',
    location: 'Goa',
    microMarket: 'Assagao Ridge',
    type: 'Hilltop Estate',
    configuration: '4 BHK Courtyard Estate',
    plotAreaSqFt: 14200,
    carpetAreaSqFt: 5850,
    priceCr: 9.8,
    priceLabel: '₹9.80 Cr',
    status: 'Ready to Move',
    image: '/src/assets/images/villa_goa_hilltop_1797172834920.jpg',
    architect: 'Atelier Verandah, Panjim',
    reraId: 'PRGO03241982',
    tagline: 'Elevated lime-plaster and laterite sanctuary floating above Assagao’s forest canopy.',
    description:
      'Commanding uninterrupted sunset views toward the Arabian Sea, Casa Solana reinterprets Goan courtyard architecture in calm lime plaster, Mangalore terracotta, and board-formed concrete. A central frangipani court cools every suite naturally year-round.',
    amenities: [
      'Cantilevered 16m ridge-edge infinity pool',
      'Central planted terracotta courtyard',
      'Temperature-controlled wine tasting room',
      'Private yoga & wellness garden deck',
      'Locally quarried laterite compound walls',
      'Smart climate & automated shading system',
      'Dedicated guest casita with separate entry',
      '3-car shaded portico with EV charger',
    ],
    highlights: [
      { label: 'Plot Area', value: '14,200 sq. ft.' },
      { label: 'Carpet Area', value: '5,850 sq. ft.' },
      { label: 'Possession', value: 'Ready to Move' },
      { label: 'Orientation', value: 'West Sunset View' },
    ],
  },
  {
    id: 'worli-horizon',
    name: 'The Worli Horizon',
    location: 'Mumbai',
    microMarket: 'Worli Sea Face',
    type: 'Sky Residence',
    configuration: '5 BHK Duplex Penthouse',
    plotAreaSqFt: 9800,
    carpetAreaSqFt: 7600,
    priceCr: 22.5,
    priceLabel: '₹22.50 Cr',
    status: 'Private Preview',
    image: '/src/assets/images/villa_mumbai_sky_1797172835033.jpg',
    architect: 'Hafeez & Partners Collective',
    reraId: 'P51900051408',
    tagline: 'Double-height sea-facing sky duplex with 270-degree Arabian Sea terrace wrap.',
    description:
      'Occupying two full floors above Worli Sea Face, this ultra-private residence offers villa-scale volumes suspended over Mumbai’s coastline. Featuring 22-foot glazing, private elevator foyers, and a travertine sky deck crafted for sunset gatherings.',
    amenities: [
      '270-degree wrap-around oceanfront sky deck',
      '22-foot double-height formal living salon',
      'Two dedicated high-speed biometric lifts',
      'Private library, study & acoustic screening room',
      'Italian Boffi show kitchen & wet kitchen',
      'Full home automation by Lutron & Bang & Olufsen',
      'Concierge lounge & residents-only spa level',
      '5 reserved basement parking bays',
    ],
    highlights: [
      { label: 'Total Usable', value: '9,800 sq. ft.' },
      { label: 'Carpet Area', value: '7,600 sq. ft.' },
      { label: 'Floor Level', value: '48th & 49th' },
      { label: 'Orientation', value: 'West Sea Face' },
    ],
  },
  {
    id: 'dune-pavilion',
    name: 'Dune Pavilion',
    location: 'Alibaug',
    microMarket: 'Kihim Dunes',
    type: 'Beachfront Villa',
    configuration: '3 BHK Garden Villa',
    plotAreaSqFt: 16400,
    carpetAreaSqFt: 5200,
    priceCr: 14.2,
    priceLabel: '₹14.20 Cr',
    status: 'Under Completion',
    image: '/src/assets/images/villa_alibaug_dune_1797172833329.jpg',
    architect: 'Studio Kora, Mumbai',
    reraId: 'P52000050814',
    tagline: 'Sun-bleached coastal limestone retreat with teak pergola dining overlooking the sand.',
    description:
      'Carved quietly behind natural coastal dunes at Kihim, Dune Pavilion celebrates barefoot minimalism. Pale ivory limestone floors run seamlessly from the living gallery straight to the turquoise lap pool edge, bathed in unobstructed morning and evening light.',
    amenities: [
      '22m heated turquoise beachfront lap pool',
      'Hand-built Burma teak alfresco dining pergola',
      'Private boardwalk crossing to Kihim beach',
      'Outdoor rain showers in every ground suite',
      'Acoustically isolated home office pavilion',
      'Organic herb & coastal botanical garden',
      'Full backup power & desalination filtration',
      '3-car covered arrival court',
    ],
    highlights: [
      { label: 'Plot Area', value: '16,400 sq. ft.' },
      { label: 'Carpet Area', value: '5,200 sq. ft.' },
      { label: 'Possession', value: 'Q3 2027' },
      { label: 'Orientation', value: 'Unobstructed West' },
    ],
  },
  {
    id: 'villa-miramar',
    name: 'Villa Miramar',
    location: 'Goa',
    microMarket: 'Cabo de Rama, South Goa',
    type: 'Hilltop Estate',
    configuration: '5 BHK Cliffside Sanctuary',
    plotAreaSqFt: 24000,
    carpetAreaSqFt: 7100,
    priceCr: 16.8,
    priceLabel: '₹16.80 Cr',
    status: 'Limited Edition',
    image: '/src/assets/images/villa_goa_cove_1797172835528.jpg',
    architect: 'Casa de Pedra Studio, Goa',
    reraId: 'PRGO06251104',
    tagline: 'Colonnaded cliffside estate framed by basalt infinity water and sea-horizon arches.',
    description:
      'Perched quietly above a secluded South Goan cove, Villa Miramar blends classical limestone colonnades with serene dark-basalt water reflections. Frangipani groves surround the private driveway, offering complete seclusion thirty minutes from Dabolim.',
    amenities: [
      'Colonnaded limestone loggia & sunset veranda',
      'Dark basalt infinity lap pool over the cliff',
      'Five sea-view suites with private balconies',
      'Private footpath to a sheltered sandy cove',
      'Outdoor lantern-lit entertaining courtyard',
      'Dedicated chauffeur & live-in caretaker suite',
      'Helipad access within 12 minutes',
      'Automated garden irrigation & solar storage',
    ],
    highlights: [
      { label: 'Plot Area', value: '24,000 sq. ft.' },
      { label: 'Carpet Area', value: '7,100 sq. ft.' },
      { label: 'Possession', value: 'Ready to Move' },
      { label: 'Orientation', value: 'Panoramic Cove View' },
    ],
  },
  {
    id: 'villa-aurelia',
    name: 'Villa Aurelia',
    location: 'Mumbai',
    microMarket: 'Madh Island Peninsula',
    type: 'Beachfront Villa',
    configuration: '5 BHK Oceanfront Estate',
    plotAreaSqFt: 21500,
    carpetAreaSqFt: 8200,
    priceCr: 19.4,
    priceLabel: '₹19.40 Cr',
    status: 'Flagship Estate',
    image: HERO_IMAGE,
    architect: 'Valora Design Atelier',
    reraId: 'P51800053920',
    tagline: 'Cantilevered oceanfront flagship with sunken fire-lounge and horizon infinity pool.',
    description:
      'Our defining architectural commission on the Mumbai coast. Villa Aurelia suspends a sweeping teak-lined canopy above a sunken poolside salon and uninterrupted 20-metre infinity edge, creating a private resort experience just minutes from the city.',
    amenities: [
      'Sunken poolside conversation pit with sea view',
      'Cantilevered 20m heated infinity pool',
      'Sweeping Burma teak architectural soffits',
      'Private spa suite, steam room & cold plunge',
      'Executive gallery & double-height dining room',
      'Outdoor teppanyaki bar & sunset terrace',
      'Separate security gatehouse & staff wing',
      'Parking pavilion for 6 luxury vehicles',
    ],
    highlights: [
      { label: 'Plot Area', value: '21,500 sq. ft.' },
      { label: 'Carpet Area', value: '8,200 sq. ft.' },
      { label: 'Possession', value: 'Q1 2027' },
      { label: 'Orientation', value: 'Direct Oceanfront' },
    ],
  },
];

export const FLOOR_PLANS: FloorPlanSpec[] = [
  {
    id: '3bhk-garden',
    tabLabel: '3 BHK Garden Villa',
    title: '3 BHK Garden Villa',
    subtitle: 'Single-level coastal pavilion designed around a shaded central palm courtyard.',
    carpetArea: '4,200 sq. ft.',
    outdoorDeck: '1,450 sq. ft.',
    plotSize: '12,000 sq. ft.',
    ceilingHeight: '13.5 ft',
    bedrooms: '3 En-Suite Bedrooms',
    parking: '2 Covered Bays',
    poolLength: '14 m Private Pool',
    startingPrice: '₹6.80 Cr',
    startingPriceCr: 6.8,
    orientation: 'West / South-West',
    summary:
      'An intimate lock-and-leave sanctuary combining effortless indoor-outdoor circulation with natural cross-ventilation and generous lawn setbacks on all four sides.',
    zones: [
      { name: 'Living & Dining Salon', dimensions: '34 × 20 ft' },
      { name: 'Primary Garden Suite', dimensions: '22 × 18 ft' },
      { name: 'Guest Suites (×2)', dimensions: '16 × 15 ft' },
      { name: 'Show & Wet Kitchen', dimensions: '18 × 14 ft' },
      { name: 'Pool & Timber Deck', dimensions: '48 × 24 ft' },
      { name: 'Central Courtyard', dimensions: '20 × 18 ft' },
    ],
  },
  {
    id: '4bhk-infinity',
    tabLabel: '4 BHK Infinity Pool Villa',
    title: '4 BHK Infinity Pool Villa',
    subtitle: 'Two-level architectural residence balancing elevated sea views with private garden wings.',
    carpetArea: '6,400 sq. ft.',
    outdoorDeck: '2,200 sq. ft.',
    plotSize: '18,500 sq. ft.',
    ceilingHeight: '16.0 ft',
    bedrooms: '4 En-Suite Bedrooms',
    parking: '4 Covered Bays',
    poolLength: '18 m Infinity Pool',
    startingPrice: '₹11.50 Cr',
    startingPriceCr: 11.5,
    orientation: 'Direct West Sea-Facing',
    summary:
      'Our most requested family layout pairs a double-height entertaining salon on the ground level with an elevated sunset master wing overlooking the infinity pool and coastline.',
    zones: [
      { name: 'Double-Height Salon', dimensions: '42 × 24 ft' },
      { name: 'Master Sunset Wing', dimensions: '26 × 20 ft' },
      { name: 'Family Suites (×3)', dimensions: '18 × 16 ft' },
      { name: 'Gourmet Chef Kitchen', dimensions: '22 × 15 ft' },
      { name: 'Infinity Pool & Deck', dimensions: '60 × 28 ft' },
      { name: 'Sunken Garden Lounge', dimensions: '20 × 16 ft' },
    ],
  },
  {
    id: '5bhk-oceanfront',
    tabLabel: '5 BHK Oceanfront Estate',
    title: '5 BHK Oceanfront Estate',
    subtitle: 'Flagship multi-pavilion compound with sunken lounge, wellness spa, and guest casita.',
    carpetArea: '8,200 sq. ft.',
    outdoorDeck: '3,400 sq. ft.',
    plotSize: '21,500–24,000 sq. ft.',
    ceilingHeight: '18.0 ft',
    bedrooms: '5 En-Suite + Staff Wing',
    parking: '6 Covered Bays',
    poolLength: '22 m Heated Infinity Pool',
    startingPrice: '₹19.40 Cr',
    startingPriceCr: 19.4,
    orientation: 'Unobstructed 180° Horizon',
    summary:
      'Engineered for multi-generational coastal living, the flagship estate separates formal entertaining, private family quarters, and a detached wellness spa across three linked travertine pavilions.',
    zones: [
      { name: 'Grand Ocean Pavilion', dimensions: '50 × 28 ft' },
      { name: 'Primary Horizon Suite', dimensions: '30 × 22 ft' },
      { name: 'Guest Casita & Suites', dimensions: '20 × 16 ft' },
      { name: 'Private Spa & Cinema', dimensions: '28 × 18 ft' },
      { name: 'Sunken Fire-Lounge Deck', dimensions: '26 × 22 ft' },
      { name: 'Infinity Lap Pool', dimensions: '72 × 22 ft' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Valora handled everything from title diligence in Alibaug to architectural handover with rare transparency. Spending monsoons inside Villa Samudra has completely changed how our family rests.',
    author: 'Rohan Kulkarni',
    role: 'Managing Partner, Malabar Capital',
    estate: 'Villa Samudra, Alibaug',
    year: '2025',
  },
  {
    id: 't2',
    quote:
      'Most coastal brokers show glossy brochures that collapse on site visits. Every limestone detail, setback, and sea line we toured in Assagao matched the floor plans to the inch.',
    author: 'Meera & Siddharth Nair',
    role: 'Founders, Kora Textiles',
    estate: 'Casa Solana, Goa',
    year: '2026',
  },
  {
    id: 't3',
    quote:
      'Their private banking desk structured our dual-phase disbursement seamlessly, and our VIP viewing pass took us straight from the ferry jetty into the residence with zero friction.',
    author: 'Vikramaditya Mehta',
    role: 'Director, Horizon Maritime',
    estate: 'The Worli Horizon, Mumbai',
    year: '2026',
  },
];
