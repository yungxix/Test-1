export type EventCategory = 
  | 'all'
  | 'palaces-estates'
  | 'destination-coastal'
  | 'historic-stately'
  | 'winter-galas'
  | 'intimate-royal';

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'palaces-estates' | 'destination-coastal' | 'historic-stately' | 'winter-galas' | 'intimate-royal';
  categoryLabel: string;
  location: string;
  venue: string;
  guestCount: number | string;
  duration: string;
  year: string;
  coverImage: string;
  galleryImages: string[];
  excerpt: string;
  story: string;
  architecturalHighlights: string[];
  designPalette: {
    name: string;
    hex: string;
    accent?: boolean;
  }[];
  gastronomyNotes?: string;
  clientQuote?: {
    quote: string;
    author: string;
  };
  featuredPress?: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  deliverables: string[];
  image: string;
  bespokeCallout: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  roleOrEvent: string;
  location: string;
  year: string;
}

export interface InquiryFormData {
  clientType: 'couple' | 'family_office' | 'pa_representative' | 'corporate_host';
  fullName: string;
  email: string;
  phone: string;
  countryCode: string;
  companyOrFamilyOffice?: string;
  eventType: 'wedding' | 'multi_day_wedding' | 'milestone_gala' | 'private_estate_party' | 'destination_celebration';
  targetDate: string;
  dateFlexibility: 'exact' | 'flexible_month' | 'flexible_season';
  estimatedGuestCount: string;
  targetDestination: string;
  estimatedBudget: string;
  requireNDA: boolean;
  visionNotes: string;
  servicesNeeded: string[];
  referralSource: string;
}

export interface AiVisionResult {
  conceptTitle: string;
  atmosphereSynopsis: string;
  aestheticPalette: {
    colorName: string;
    hex: string;
    description: string;
  }[];
  spatialArchitecture: string;
  floralAndSensory: string;
  gastronomicDirection: string;
  suggestedThreeDayFlow: {
    day: string;
    title: string;
    experience: string;
  }[];
  curatorNote: string;
}
