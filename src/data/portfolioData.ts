import { PortfolioItem } from '../types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'palazzo-venetian-three-day',
    title: 'A Grand Venetian Revelry',
    subtitle: 'Three-Day Renaissance Gala on the Grand Canal',
    category: 'destination-coastal',
    categoryLabel: 'Destination & Coastal',
    location: 'Venice, Italy',
    venue: 'Palazzo Pisani Moretta & San Giorgio Maggiore',
    guestCount: 220,
    duration: '3 Days',
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1600&auto=format&fit=crop',
    ],
    excerpt: 'An opulent three-day celebration taking over iconic Venetian palazzos with 10,000 hand-poured beeswax candles, private gondola flotillas, and a bespoke masked ball.',
    story: 'Beginning with an intimate sunset regatta down the Grand Canal, guests arrived via private water taxis to a Renaissance palazzo draped in bespoke Venetian silks and cascading antique garden roses. Our structural team constructed a floating glass arrival bridge and soundproofed historical fresco halls. The main gala concluded with a synchronized baroque firework overture reflected across the Venetian lagoon.',
    architecturalHighlights: [
      'Engineered floating pontoon arrival over the Grand Canal',
      'Full conservation-compliant historical palace illumination',
      'Custom acoustic damping for 40-piece live philharmonic orchestra',
      'Private water taxi logistics dispatch managing 45 chartered vessels'
    ],
    designPalette: [
      { name: 'Venetian Ochre', hex: '#C5A880', accent: true },
      { name: 'Lagoon Emerald', hex: '#1B3B36' },
      { name: 'Antique Alabaster', hex: '#F7F5F0' },
      { name: 'Burnished Gold', hex: '#D4AF37', accent: true }
    ],
    gastronomyNotes: '6-course seasonal Adriatic degustation curated by a triple-Michelin starred Venetian master, paired with vintage Sassicaia and rare Bollinger R.D.',
    clientQuote: {
      quote: 'Sarah and her atelier achieved the impossible in Venice. The logistics were invisible, the aesthetics were museum-worthy, and our guests are still speaking of it a year later.',
      author: 'Lord & Lady S., London & Milan'
    },
    featuredPress: 'Featured in Vogue International & Brides Luxury Edition',
    stats: [
      { label: 'Guests Attended', value: '220 International' },
      { label: 'Floral Stems', value: '38,000+' },
      { label: 'Beeswax Candles', value: '8,500' },
      { label: 'Private Vessels', value: '45 Water Limousines' }
    ]
  },
  {
    id: 'cotswolds-glasshouse-marquee',
    title: 'The Botanical Glass Pavilion',
    subtitle: 'Architectural Marquee on a Private Oxfordshire Estate',
    category: 'palaces-estates',
    categoryLabel: 'Private Estates & Palaces',
    location: 'Cotswolds, United Kingdom',
    venue: 'Private 800-Acre Stately Estate',
    guestCount: 340,
    duration: '2 Days',
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'A bespoke 1,200 sq. metre clear-span glass conservatory built over an ancient sunken lawn, housing living British woodland trees and suspended floral chandeliers.',
    story: 'Conceived from a blank lawn on a Grade-I listed private estate, this celebration required 14 days of site engineering. We leveled the terrace using steel sub-flooring, built climate-controlled glass pavilions, and imported 12 mature hornbeam trees to create an indoor enchanted English garden.',
    architecturalHighlights: [
      'Bespoke curved-glass conservatory structure with sunken dance floor',
      'Concealed power generation plant with silent hospital-grade acoustic baffling',
      'Suspended floral armature holding 4.5 tons of English garden flora',
      'Custom scent dispersion system with bespoke Earl Grey & Fig fragrance'
    ],
    designPalette: [
      { name: 'Sage & Olive', hex: '#606C5D' },
      { name: 'Chalk White', hex: '#F9F8F6' },
      { name: 'English Rose', hex: '#D8B4A6' },
      { name: 'Muted Bronze', hex: '#8C7A6B', accent: true }
    ],
    gastronomyNotes: 'Farm-to-table estate banquet featuring salt-marsh lamb and heritage heirloom vegetables, with bespoke cocktail pairings designed by London top mixologists.',
    clientQuote: {
      quote: 'Walking into the glasshouse took our breath away. Sarah did not just build a tent; she created an architectural masterpiece in our family home.',
      author: 'The Family Office of H.E. Ambassador K.'
    },
    featuredPress: 'Front Cover Feature, Tatler Weddings Special',
    stats: [
      { label: 'Structure Size', value: '1,200 m² Glasshouse' },
      { label: 'Build Duration', value: '14 Days' },
      { label: 'Living Trees', value: '12 Full Canopies' },
      { label: 'Champagne Magnums', value: '480 Cristal' }
    ]
  },
  {
    id: 'lake-como-villa-pizzo',
    title: 'Lakeside Serenade at Villa Balbiano',
    subtitle: 'Haute Italian Glamour Across Lake Como',
    category: 'destination-coastal',
    categoryLabel: 'Destination & Coastal',
    location: 'Lake Como, Italy',
    venue: 'Villa Balbiano & Villa d\'Este',
    guestCount: 160,
    duration: '4 Days',
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1544077960-604201fe74bc?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'Four days of idyllic Lake Como revelry featuring wooden Riva speedboats, lakeside banqueting beneath wisteria canopies, and a private villa buyout.',
    story: 'From the welcome aperitivo aboard a vintage steamship to the cliffside vows framed by towering cypress trees, every sensory element was curated with effortless luxury. Dinner was served at a continuous 50-metre mirrored banquet table reflecting the illuminated alpine peaks.',
    architecturalHighlights: [
      'Continuous 50m custom mirrored banquet table with integrated floral troughs',
      'Direct lakefront floating stage for acoustic string quartet',
      'Helicopter and Riva boat transfer coordination across 6 luxury hotels',
      'Synchronized fountain and light installation over the villa gardens'
    ],
    designPalette: [
      { name: 'Como Azure', hex: '#2A475E' },
      { name: 'Warm Terracotta', hex: '#C27D60' },
      { name: 'Linen Crema', hex: '#FAF6EE' },
      { name: 'Florentine Gold', hex: '#D1B46A', accent: true }
    ],
    gastronomyNotes: 'Handmade black truffle tagliolini, Mediterranean sea bass carpaccio, and a live millefeuille construction showpiece with wild alpine berries.',
    clientQuote: {
      quote: 'Sarah Haywood’s team handled 160 high-profile guests across four days with military precision and royal grace.',
      author: 'Marcus & Elena V., New York & Geneva'
    },
    featuredPress: 'Harper\'s Bazaar Best Destination Weddings of the Year',
    stats: [
      { label: 'Guests', value: '160 VIP Guests' },
      { label: 'Riva Boats', value: '18 Vintage Craft' },
      { label: 'Banquet Table', value: '50m Mirrored Glass' },
      { label: 'Hotel Takeovers', value: '3 5-Star Properties' }
    ]
  },
  {
    id: 'chateau-vaux-midnight-ball',
    title: 'Le Grand Bal Baroque',
    subtitle: 'Château Vaux-le-Vicomte Midnight Gala',
    category: 'palaces-estates',
    categoryLabel: 'Private Estates & Palaces',
    location: 'Maincy, France',
    venue: 'Château de Vaux-le-Vicomte',
    guestCount: 280,
    duration: '2 Days',
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1549144511-f099e773c147?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'An imperial gala in the French royal cradle of luxury, lit by 12,000 candles with private aerial pyrotechnics over Le Nôtre’s historic parterres.',
    story: 'Exclusive private closure of the grandest 17th-century estate in France. Guests arrived by vintage vintage Rolls-Royce fleet to a welcome fanfaronade by French heraldic trumpeters in the courtyard of honor, followed by a formal white-tie dinner in the grand rotunda under celestial crystal chandeliers.',
    architecturalHighlights: [
      'Historic monument lighting projection mapped to baroque classical facades',
      '12,000 candle wax-run management on delicate stone balustrades',
      'Bespoke dance pavilion constructed over the reflecting water canal',
      'Custom 7-tier architectural wedding cake inspired by the dome of Vaux'
    ],
    designPalette: [
      { name: 'Royal French Navy', hex: '#17223B' },
      { name: 'Gilded Versailles', hex: '#E5C287', accent: true },
      { name: 'Porcelain Ivory', hex: '#FAF8F5' },
      { name: 'Crimson Velvet', hex: '#6B1124' }
    ],
    gastronomyNotes: 'Classical French haute cuisine by Paris’ foremost culinary atelier, featuring caviar Oscietre, Périgord truffles, and rare Dom Pérignon P2.',
    clientQuote: {
      quote: 'Sarah Haywood produced what can only be described as the party of the century. The elegance was unmatched.',
      author: 'Private Family, Paris & Monaco'
    },
    featuredPress: 'Town & Country Magazine Worldwide Feature',
    stats: [
      { label: 'Candles Hand-Lit', value: '12,000' },
      { label: 'Pyrotechnic Displays', value: '12-Minute Finale' },
      { label: 'Security Detail', value: 'Full Sovereign Protocol' },
      { label: 'Crystal Goblets', value: '2,400 Baccarat' }
    ]
  },
  {
    id: 'st-moritz-winter-gala',
    title: 'The Alpine Starlight Symphony',
    subtitle: 'Winter Wonderland Gala at Kulm St. Moritz',
    category: 'winter-galas',
    categoryLabel: 'Winter Galas & Alpine',
    location: 'St. Moritz, Switzerland',
    venue: 'Kulm Hotel & Frozen Lake Pavilion',
    guestCount: 190,
    duration: '3 Days',
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'An ethereal celebration atop the Swiss Alps featuring heated glass pavilions, ice sculpting ateliers, and world-class live headline performances.',
    story: 'Creating a warm, luxurious oasis in sub-zero alpine conditions required exceptional engineering. We designed a triple-insulated glass palace overlooking the Engadin valley, with custom fur throws, radiant floor heating, and crystal chandeliers suspended from reinforced timber trusses.',
    architecturalHighlights: [
      'Sub-zero climate engineering with silent multi-zone radiant heating',
      'Hand-carved ice champagne bar and caviar station',
      'Bespoke illuminated horse-drawn sleigh logistics for all 190 guests',
      'Surround sound audio engineered specifically for high-altitude mountain acoustics'
    ],
    designPalette: [
      { name: 'Alpine Frost', hex: '#DCE5E7' },
      { name: 'Champagne Silk', hex: '#EDE3D2', accent: true },
      { name: 'Deep Pine', hex: '#1C2E24' },
      { name: 'Warm Platinum', hex: '#9E9D9B' }
    ],
    gastronomyNotes: 'Swiss-alpine gourmet dining featuring fondue truffée, venison with juniper jus, and grand cru hot chocolate bars with vintage cognac.',
    clientQuote: {
      quote: 'To turn the snow-covered Engadin valley into a warm, candlelit paradise is something only Sarah Haywood could pull off.',
      author: 'Alexander & Chantal B., Zurich & London'
    },
    featuredPress: 'Financial Times How To Spend It',
    stats: [
      { label: 'Temperature Maintained', value: '+22°C (vs -14°C Outdoor)' },
      { label: 'Sleigh Convoys', value: '24 Vintage Sleighs' },
      { label: 'Cashmere Blankets', value: '300 Custom Monogrammed' },
      { label: 'Headliner', value: 'Grammy-Winning Artist' }
    ]
  },
  {
    id: 'london-stately-royal-hospital',
    title: 'Mayfair & Chelsea Grandeur',
    subtitle: 'Classic British Royal Hospital Chelsea Celebration',
    category: 'historic-stately',
    categoryLabel: 'Historic Stately Homes',
    location: 'London, United Kingdom',
    venue: 'Royal Hospital Chelsea & The Wren Great Hall',
    guestCount: 300,
    duration: '1 Day',
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1545232979-fbf68fe9b1af?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'Quintessential British stately splendor in Sir Christopher Wren’s architectural crown jewel with military brass fanfares and towering floral installations.',
    story: 'A celebration rooted in deep heritage and aristocratic tradition. The Great Hall was transformed with towering, 6-metre tall Delphinium and white garden rose trees, flanked by mahogany long tables dressed in bespoke damask linens and family crested silver tableware.',
    architecturalHighlights: [
      'Sir Christopher Wren architectural conservation management',
      '6-metre freestanding floral structures with internal irrigation',
      'State-of-the-art wireless pin-spot lighting on every floral centerpiece',
      'Full protocol coordination with royal and historical custodians'
    ],
    designPalette: [
      { name: 'Heritage Navy', hex: '#122338' },
      { name: 'Mayfair Cream', hex: '#FDFBF7' },
      { name: 'Antique Silver', hex: '#B0B5B3' },
      { name: 'Regal Gold', hex: '#CBA135', accent: true }
    ],
    gastronomyNotes: 'Traditional British fine dining by royal warrant holders: Native Scottish lobster, dry-aged beef Wellington, and summer berry pavlova towers.',
    clientQuote: {
      quote: 'Sarah Haywood’s knowledge of London’s most prestigious heritage venues and protocol is second to none in the world.',
      author: 'Sir Edward & Lady R., London'
    },
    featuredPress: 'The Telegraph Luxury Living & Vogue UK',
    stats: [
      { label: 'Floral Height', value: '6-Metre Arbors' },
      { label: 'Crested Silverware', value: '1,800 Hand-Polished Pieces' },
      { label: 'Heralds', value: 'State Trumpeters of the Household' },
      { label: 'Service Staff', value: '1:2 Guest to Butler Ratio' }
    ]
  },
  {
    id: 'cap-d-antibes-riviera-soiree',
    title: 'Riviera Sunburst at Hotel du Cap',
    subtitle: 'Haute Mediterranean Glamour on the Côte d\'Azur',
    category: 'destination-coastal',
    categoryLabel: 'Destination & Coastal',
    location: 'Cap d\'Antibes, France',
    venue: 'Hotel du Cap-Eden-Roc',
    guestCount: 210,
    duration: '3 Days',
    year: '2023',
    coverImage: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544077960-604201fe74bc?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'An ultra-exclusive coastal weekend featuring cliffside cocktail receptions, private mega-yacht tenders, and a midnight seaside soiree under the stars.',
    story: 'Beginning at the legendary seaside pavilion of Eden-Roc, guests celebrated three sun-drenched days overlooking the Mediterranean. A bespoke floating acrylic dancefloor over the heated seawater pool allowed guests to dance suspended above the illuminated azure water.',
    architecturalHighlights: [
      'Floating reinforced acrylic dance floor installed over the iconic pool',
      'Helicopter shuttle dispatch from Nice Côte d\'Azur Airport to private helipads',
      'Custom seaside canopy engineered to withstand coastal breeze variations',
      'Live international DJs with custom surround sound delay systems'
    ],
    designPalette: [
      { name: 'Riviera Navy', hex: '#0B2046' },
      { name: 'Sun-Drenched Sand', hex: '#EADBCE' },
      { name: 'Coral Rose', hex: '#E07A5F' },
      { name: 'Yacht Teak', hex: '#8D5B4C', accent: true }
    ],
    gastronomyNotes: 'Freshly caught Mediterranean sea bass baked in salt crust, fresh local oysters, and magnums of Whispering Angel & Domaines Ott.',
    clientQuote: {
      quote: 'Flawless in every dimension. Sarah and her team took over Eden-Roc and produced an unforgettable weekend for our family and friends.',
      author: 'Julian & Sophie T., London & Dubai'
    },
    featuredPress: 'Vogue France & Harper\'s Bazaar Bride',
    stats: [
      { label: 'Yacht Transfers', value: '8 Private Charters' },
      { label: 'Dancefloor', value: 'Floating Acrylic over Pool' },
      { label: 'Magnums of Rosé', value: '620 Bottles' },
      { label: 'Guests', value: '210 VIPs' }
    ]
  },
  {
    id: 'scottish-highlands-castle',
    title: 'Highland Realm & Tartan Twilight',
    subtitle: 'Private Scottish Castle Takeover with Torchlit Banquet',
    category: 'intimate-royal',
    categoryLabel: 'Intimate Royal Celebrations',
    location: 'Highlands, Scotland',
    venue: 'Exclusive 15th-Century Private Castle Estate',
    guestCount: 95,
    duration: '3 Days',
    year: '2024',
    coverImage: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1600&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1600&auto=format&fit=crop'
    ],
    excerpt: 'An intimate aristocratic gathering featuring private bagpipe fanfare, 50-year aged single malt whisky tastings, and an ancient stone hall banquet.',
    story: 'Designed for a discreet family celebration, this three-day Highland immersion featured falconry on the loch, clay pigeon shoots, and an emotional ceremony in an open-air ruined abbey lined with thousands of white heather blooms and flickering hurricane lanterns.',
    architecturalHighlights: [
      'Ruined abbey stabilization and temporary heated timber platform',
      '500 outdoor iron torches lining the 2-mile castle driveway',
      'Private charter rail express for guests from Edinburgh to the Highlands',
      'Bespoke clan tartan woven exclusively for the celebration linens'
    ],
    designPalette: [
      { name: 'Heather Moss', hex: '#4A5B4C' },
      { name: 'Tartan Charcoal', hex: '#26292B' },
      { name: 'Highland Amber', hex: '#D48C46', accent: true },
      { name: 'Loch Mist', hex: '#E3E7E8' }
    ],
    gastronomyNotes: 'Highland venison, hand-dived Scallops from the Isle of Mull, and rare single cask Scotch whisky pairings from private family cellars.',
    clientQuote: {
      quote: 'An intimate, soul-stirring celebration. Sarah captured the spirit of Scotland with an elegance that felt timeless and deeply personal.',
      author: 'The Duke & Duchess of M., Scotland'
    },
    featuredPress: 'Vanity Fair Royal Issue',
    stats: [
      { label: 'Estate Size', value: '12,000 Private Acres' },
      { label: 'Torchlit Drive', value: '2 Miles of Flares' },
      { label: 'Piper Fanfare', value: 'Highland Regiment' },
      { label: 'Single Malt Vintage', value: '1974 Private Cask' }
    ]
  }
];
