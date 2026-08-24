import { ServiceItem, Testimonial } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-scale-production',
    title: 'Full-Scale Wedding & Event Production',
    tagline: 'Architects of Spatial Splendor & Unrivalled Logistics',
    overview: 'From initial architectural blueprints and structural engineering on blank private estates to full-run technical choreography, our London atelier commands every facet of multi-million pound celebrations.',
    deliverables: [
      'Site engineering, clear-span architectural glasshouses, and structural ground leveling',
      'Advanced 3D CAD spatial rendering, guest sightline studies, and acoustic calculations',
      'Custom technical power generation, silent HVAC, and redundant emergency systems',
      'Full-spectrum lighting design, projection mapping, and emotional ambiance control',
      'Comprehensive on-site technical direction with a dedicated multi-disciplinary crew'
    ],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
    bespokeCallout: 'Every structure is custom-commissioned for the event, ensuring no two celebrations share the same physical imprint.'
  },
  {
    id: 'creative-direction',
    title: 'Haute Creative Direction & Floral Artistry',
    tagline: 'Sensory Storytelling & Bespoke Material Design',
    overview: 'We believe exceptional design is an emotional narrative. We curate every touchpoint: from bespoke stationery hand-calligraphed on handmade Italian cotton paper to immersive floral installations that fill historic palaces with natural fragrance.',
    deliverables: [
      'Comprehensive aesthetic moodboards, custom Pantone palettes, and material sourcing',
      'Couture floral installations with internationally acclaimed master florists',
      'Bespoke tablescape curation: antique silverware, custom porcelain, and hand-embroidered linens',
      'Custom scent architecture: bespoke ambient room and garden fragrances formulated in Grasse',
      'Artisanal cake architecture, couture invitation suites, and branded guest keepsakes'
    ],
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop',
    bespokeCallout: 'Collaborating with royal warrant holders and Paris haute couture ateliers to craft one-of-a-kind tactile experiences.'
  },
  {
    id: 'destination-concierge',
    title: 'Multi-Day Destination & Guest Hospitality',
    tagline: 'Flawless International Logistics for Global Guests',
    overview: 'Designing multi-day guest itineraries across the Mediterranean, the French Alps, the Scottish Highlands, and private Caribbean islands. We deliver seamless 5-star hospitality from wheels down to departure.',
    deliverables: [
      'Private aviation charters, helipad clearance, and luxury ground transport fleets',
      'Exclusive 5-star hotel and private villa buyouts with dedicated VIP guest hospitality desks',
      'Multi-day curated programming: welcome regattas, private vineyard tours, and recovery brunches',
      'Dedicated guest concierge app & discreet personal assistance for high-profile attendees',
      'International customs clearance, cultural etiquette guidance, and cross-border transport'
    ],
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop',
    bespokeCallout: 'Invisible logistics that allow you and your guests to feel entirely pampered, unhurried, and present.'
  },
  {
    id: 'gastronomy-entertainment',
    title: 'Michelin Gastronomy & Global Entertainment',
    tagline: 'Culinary Masterpieces & World-Renowned Headliners',
    overview: 'Food and sound form the emotional pulse of the celebration. We partner with world-renowned chefs and top international talent agents to orchestrate unforgettable banquets and electrifying after-parties.',
    deliverables: [
      'Curated partnerships with Michelin-starred chefs and bespoke private culinary teams',
      'Master sommelier wine pairing, vintage Champagne sourcing, and bespoke mixology bars',
      'A-list global artist and headline band procurement, rider management, and production',
      '40+ piece philharmonic symphony orchestras, state trumpeters, and classical harpists',
      'Custom pyrotechnic and drone light shows choreographed to live orchestral scores'
    ],
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1600&auto=format&fit=crop',
    bespokeCallout: 'Direct access to global talent and culinary icons with complete confidentiality and backstage precision.'
  },
  {
    id: 'discretion-family-office',
    title: 'Private Family Office & Sovereign Protocol',
    tagline: 'Uncompromising Discretion & Security Management',
    overview: 'Trusted by royalty, sovereign families, and captains of industry worldwide. We work seamlessly alongside family offices, private wealth advisors, and close-protection security teams.',
    deliverables: [
      'Ironclad non-disclosure agreements (NDAs) enforced across all vendors and personnel',
      'Discreet liaison with close-protection security details and local law enforcement',
      'Airspace restriction filing and anti-drone perimeter security management',
      'Confidential budget auditing, transparent cost reconciliation, and currency hedging',
      'Sovereign diplomatic protocol management and high-level dignitary seating arrangements'
    ],
    image: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?q=80&w=1600&auto=format&fit=crop',
    bespokeCallout: 'Discretion is not merely a policy—it is the foundational pillar of our London atelier.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Sarah Haywood is in a league of her own. Her attention to detail is obsessive in the best possible way. The sheer artistry of our wedding at Blenheim Palace was beyond anything we dared imagine.',
    author: 'Lady Charlotte & Marcus G.',
    roleOrEvent: 'Three-Day Palace Celebration',
    location: 'Oxfordshire, UK',
    year: '2024'
  },
  {
    id: 't2',
    quote: 'Handling 250 international guests across four days on Lake Como requires genius-level logistics. Sarah and her team made it feel effortless, joyous, and utterly unforgettable.',
    author: 'Julian & Sofia R.',
    roleOrEvent: 'Destination Wedding at Villa Balbiano',
    location: 'Lake Como, Italy',
    year: '2023'
  },
  {
    id: 't3',
    quote: 'Working with Sarah Haywood Atelier was an absolute pleasure for our Family Office. Their transparency, discretion, and flawless execution gave our principals complete peace of mind.',
    author: 'Director of Family Office',
    roleOrEvent: 'Private Estate Gala',
    location: 'Geneva & London',
    year: '2024'
  },
  {
    id: 't4',
    quote: 'Sarah brought magic to the French Riviera. The floating glass dancefloor over the sea, the fireworks, the scent of fresh tuberose—it was pure poetry.',
    author: 'Henri & Camille D.',
    roleOrEvent: 'Riviera Midsummer Celebration',
    location: 'Cap d\'Antibes, France',
    year: '2023'
  }
];
