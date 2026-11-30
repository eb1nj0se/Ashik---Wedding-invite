export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: 'arrival' | 'rings' | 'toast' | 'dinner' | 'music' | 'sparkler';
}

export interface VenueInfo {
  id: 'church' | 'reception';
  category: string;
  name: string;
  timeRange: string;
  address: string;
  cityRegion: string;
  note: string;
  parkingDetail: string;
  imageUrl: string;
  imageAlt: string;
  mapQuery: string;
}

export interface DressCodeSwatch {
  name: string;
  hex: string;
  suggestion: string;
}

export const WEDDING_CONFIG = {
  couple: {
    partnerOne: 'Ashik',
    partnerTwo: 'Teresa',
    monogram: 'A & T',
    tagline: 'We look forward to celebrating with you!',
  },
  date: {
    // Tuesday, December 29, 2026 at 2:30 PM local time
    isoTarget: '2026-12-29T14:30:00',
    year: 2026,
    monthIndex: 11, // 0-indexed (11 = December)
    day: 29,
    weekday: 'Tuesday',
    monthName: 'December',
    formattedDots: '29 · 12 · 2026',
    formattedFull: 'Tuesday, December 29, 2026',
    ceremonyStart: '2:30 PM',
    receptionEnd: '11:00 PM',
  },
  images: {
    heroPortrait: '/src/assets/images/hero_couple_portrait_1795600328924.jpg',
    ringsBouquet: '/src/assets/images/rings_bouquet_detail_1795600329867.jpg',
    churchVenue: '/src/assets/images/church_ceremony_venue_1795600339591.jpg',
    receptionVenue: '/src/assets/images/reception_estate_venue_1795600331394.jpg',
    botanicalCorner: '/src/assets/images/botanical_floral_corner_1795600331305.jpg',
  },
  welcome: {
    heading: 'Dear Family & Friends',
    body: 'With full hearts and joyful anticipation, we warmly invite you to share in our happiness as we exchange vows and begin our life together. Your presence, love, and blessings are the greatest gift we could ask for on this winter afternoon.',
  },
  schedule: [
    {
      id: 'arrival',
      time: '14:00',
      title: 'Guest Arrival at the Church',
      description: 'Chapel doors open with acoustic string prelude',
      icon: 'arrival',
    },
    {
      id: 'ceremony',
      time: '14:30',
      title: 'Church Wedding Ceremony',
      description: 'Sacred vows & blessing at St. Catherine’s Historic Chapel',
      icon: 'rings',
    },
    {
      id: 'cocktail',
      time: '16:15',
      title: 'Welcome Toast & Portraits',
      description: 'Sparkling aperitifs on the lakeside garden terrace',
      icon: 'toast',
    },
    {
      id: 'reception',
      time: '17:30',
      title: 'Grand Reception & Dinner',
      description: 'Candlelit three-course dinner at Villa Aurelia Pavilion',
      icon: 'dinner',
    },
    {
      id: 'music',
      time: '20:30',
      title: 'First Dance & Celebration',
      description: 'Cake cutting, live quartet, and evening dancing',
      icon: 'music',
    },
    {
      id: 'farewell',
      time: '23:00',
      title: 'Sparkler Send-Off',
      description: 'Lakeside farewell under the winter stars',
      icon: 'sparkler',
    },
  ] as ScheduleItem[],
  venues: [
    {
      id: 'church',
      category: 'Church Venue · Ceremony',
      name: 'St. Catherine’s Historic Chapel',
      timeRange: '2:00 PM Arrival · 2:30 PM Ceremony',
      address: '142 Cypress Hill Lane',
      cityRegion: 'Meadowbrook, CA 94558',
      note: 'A sunlit stone sanctuary nestled among winter cypress and olive groves, where we will exchange our wedding vows.',
      parkingDetail: 'Complimentary courtyard parking available along Cypress Hill Lane. Ushers will greet guests starting at 2:00 PM.',
      imageUrl: '/src/assets/images/church_ceremony_venue_1795600339591.jpg',
      imageAlt: 'St. Catherine Historic Chapel exterior adorned with ivory and blush floral garlands',
      mapQuery: 'St. Catherine Historic Chapel, 142 Cypress Hill Lane, Meadowbrook, CA 94558',
    },
    {
      id: 'reception',
      category: 'Reception Venue · Dinner & Celebration',
      name: 'Villa Aurelia Lakeside Pavilion',
      timeRange: '4:15 PM Cocktail Hour · 5:30 PM Dinner',
      address: '88 Willowmere Estate Road',
      cityRegion: 'Meadowbrook, CA 94558',
      note: 'An intimate lakeside manor and glass-walled pavilion framed by weeping willows and warm candlelight.',
      parkingDetail: 'Located 12 minutes from the church. Private guest shuttles depart the chapel courtyard at 3:55 PM; complimentary valet on-site.',
      imageUrl: '/src/assets/images/reception_estate_venue_1795600331394.jpg',
      imageAlt: 'Villa Aurelia Lakeside Pavilion illuminated at twilight reflecting on tranquil water',
      mapQuery: 'Villa Aurelia Lakeside Pavilion, 88 Willowmere Estate Road, Meadowbrook, CA 94558',
    },
  ] as VenueInfo[],
  travelSummary: {
    distance: '12-minute scenic drive between Church & Reception',
    shuttle: 'Complimentary guest shuttle departs St. Catherine’s Chapel at 3:55 PM',
    parking: 'Free courtyard parking at the church & valet service at Villa Aurelia',
  },
  dressCode: {
    attire: 'Formal · Winter Garden Elegance',
    note: 'We would be delighted if you complement the muted romantic palette of our celebration.',
    swatches: [
      { name: 'Warm Champagne', hex: '#E5CCB0', suggestion: 'Silk, satin, or soft cream tailoring' },
      { name: 'Dusty Blush', hex: '#C8A9AC', suggestion: 'Muted rose gowns or subtle accents' },
      { name: 'Mauve Plum', hex: '#8C646B', suggestion: 'Velvet wraps, ties, or evening dresses' },
      { name: 'Sage Olive', hex: '#6A7058', suggestion: 'Botanical green suits or winter shawls' },
      { name: 'Deep Espresso', hex: '#2D2726', suggestion: 'Classic dark tuxedo or charcoal suit' },
    ] as DressCodeSwatch[],
  },
  closingNote: 'Thank you for sharing this unforgettable day with us.',
};
