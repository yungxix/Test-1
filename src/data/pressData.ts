import { JournalArticle } from '../types';

export interface PressQuote {
  publication: string;
  badge: string;
  quote: string;
  year: string;
}

export const PRESS_QUOTES: PressQuote[] = [
  {
    publication: 'Vogue Global',
    badge: 'Top Luxury Wedding Planner',
    quote: 'Sarah Haywood is universally acknowledged as the reigning queen of ultra-luxury wedding planning, transforming historic palaces into otherworldly wonderlands.',
    year: '2024'
  },
  {
    publication: 'Harper\'s Bazaar',
    badge: 'World\'s Best Event Designers',
    quote: 'With a client list spanning royal families and global tycoons, Sarah Haywood creates celebrations that set the benchmark for international high-society design.',
    year: '2024'
  },
  {
    publication: 'Tatler',
    badge: 'The Party Architect',
    quote: 'Nobody understands the nuances of British stately heritage and multi-day international galas like Sarah Haywood. Her productions are nothing short of monumental.',
    year: '2023'
  },
  {
    publication: 'Financial Times',
    badge: 'How To Spend It',
    quote: 'The discreet force behind the world\'s most extravagant private gatherings. When discretion and flawless grandeur are non-negotiable, Sarah Haywood is the only call.',
    year: '2024'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-of-multi-day-destination',
    title: 'The Art of the Multi-Day Destination Celebration',
    category: 'Editorial Essay',
    date: 'Autumn 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1200&auto=format&fit=crop',
    excerpt: 'Why the world\'s most sophisticated hosts are trading single-evening receptions for immersive 72-hour international journeys, and how to balance energy, hospitality, and drama.',
    content: [
      'In the realm of ultra-high-net-worth entertaining, the single-night wedding has evolved into an immersive multi-day cultural journey. Today’s global guests are well-travelled, discerning, and have experienced the finest hotels and galas on earth.',
      'To truly captivate them requires a deliberate narrative arc: a relaxed, atmospheric welcome event that sets the tone without exhausting the senses; a crescendo main gala with unprecedented architectural surprise; and an unhurried, restorative recovery soiree.',
      'The secret lies in the rhythm: varying the pace, the sensory textures, and the culinary philosophy across each distinct day so that every morning presents an entirely fresh discovery.'
    ]
  },
  {
    id: 'lighting-as-emotional-architecture',
    title: 'Lighting as Emotional Architecture in Historic Spaces',
    category: 'Design Philosophy',
    date: 'Summer 2024',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    excerpt: 'How our lighting designers manipulate colour temperature, shadow, and kinetic flame to evoke intimacy within vast 30-foot palace ceilings.',
    content: [
      'When working within Grade-I listed stately homes or centuries-old Venetian palazzos, lighting cannot simply illuminate a room—it must sculpt emotion.',
      'We treat light as physical architecture. By layering wireless warm pin-spots on every tablescape, soft amber uplighting along limestone cornices, and thousands of real beeswax taper candles at eye level, we create a sense of cocoon-like intimacy even inside cathedral-scale ballrooms.',
      'As night turns to dancing, the color temperature seamlessly transitions from warm candlelight (2200K) to dramatic saturated jewel tones that ignite the celebration.'
    ]
  },
  {
    id: 'curating-blank-canvas-estates',
    title: 'Building Palaces on Green Fields: The Engineering of Private Estates',
    category: 'Logistical Mastery',
    date: 'Spring 2024',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?q=80&w=1200&auto=format&fit=crop',
    excerpt: 'Behind the scenes of constructing temporary 1,500m² glass conservatories on private country lawns with zero impact on centuries-old turf.',
    content: [
      'Hosting a celebration on a private family estate offers unmatched exclusivity, but demands the rigor of a civil engineering project. Over two weeks, a blank lawn is transformed into a luxury hotel standard ballroom.',
      'From sub-surface steel leveling systems that protect historic tree root networks to whisper-quiet hospital-grade power generators situated half a mile away through subterranean cables, every detail is engineered for invisible perfection.',
      'When the last guest departs, the structure vanishes without leaving a single trace on the ancestral grounds.'
    ]
  }
];
