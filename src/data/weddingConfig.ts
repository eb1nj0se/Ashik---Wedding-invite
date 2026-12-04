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
  imagePositionClass?: string;
  mapUrl: string;
  mapQuery: string;
}

export const WEDDING_CONFIG = {
  couple: {
    partnerOne: 'Ashik',
    partnerTwo: 'Teresa',
    monogram: 'A & T',
    tagline: 'We look forward to celebrating with you!',
  },
  date: {
    // Tuesday, December 29, 2026 at 3:00 PM local time
    isoTarget: '2026-12-29T15:00:00',
    year: 2026,
    monthIndex: 11, // 0-indexed (11 = December)
    day: 29,
    weekday: 'Tuesday',
    monthName: 'December',
    formattedDots: '29 · 12 · 2026',
    formattedFull: 'Tuesday, December 29, 2026',
    ceremonyStart: '3:00 PM',
    receptionStart: '6:30 PM',
  },
  music: {
    title: "Canon in D — Jacob's Piano",
    trackUrl:
      '/assets/aistudio/Johann_Pachelbel_-_Canon_in_D_Jacob_s_Piano__mp3cut.net__d2e60eab.mp3',
  },
  images: {
    heroPortrait: '/assets/aistudio/Ph1_1134f2b6.JPG',
    ringsBouquet: '/assets/aistudio/Ph2_250e8c53.JPG',
    churchVenue: '/assets/aistudio/Pudukkad_church_b9c82e62.webp',
    receptionVenue: '/assets/aistudio/CG_a5fb27a8.webp',
    botanicalCorner: '/src/assets/images/botanical_floral_corner_1795600331305.jpg',
  },
  welcome: {
    heading: 'Dear Family & Friends',
    body: 'With full hearts and joyful anticipation, we warmly invite you to share in our happiness as we exchange our wedding vows at St. Antony’s Church, Pudukkad and celebrate together at our evening reception at The Theatre by CG. Your presence, love, and blessings mean the world to us.',
  },
  venues: [
    {
      id: 'church',
      category: 'Church Venue · Ceremony',
      name: 'St. Antony’s Church, Pudukkad',
      timeRange: '3:00 PM · Wedding Ceremony',
      address: 'NH 544, Pudukkad',
      cityRegion: 'Thrissur, Kerala 680301',
      note: 'Join us in the serene sanctuary of St. Antony’s Forane Church in Pudukkad as we exchange our sacred vows and receive God’s blessings.',
      parkingDetail:
        'Situated along NH 544 near Pudukkad town with spacious church courtyard parking for arriving family and guests.',
      imageUrl: '/assets/aistudio/Pudukkad_church_b9c82e62.webp',
      imageAlt: 'St. Antony’s Church, Pudukkad white gothic spires and front facade',
      imagePositionClass: 'object-[50%_20%]',
      mapUrl: 'https://maps.app.goo.gl/ZwcgdGo8wod4BUBK8?g_st=ac',
      mapQuery: "St. Antony's Church, Pudukkad, Thrissur, Kerala 680301",
    },
    {
      id: 'reception',
      category: 'Reception Venue · Evening Celebration',
      name: 'The Theatre by CG',
      timeRange: '6:30 PM · Wedding Reception',
      address: 'Near & Directly Opposite St. Antony’s Church, NH 544',
      cityRegion: 'Pudukkad, Thrissur, Kerala 680301',
      note: 'Continue the celebration with us at The Theatre by CG, conveniently located near and directly opposite St. Antony’s Church, for an evening of warm hospitality, music, laughter, and dinner.',
      parkingDetail:
        'Located right near and directly opposite the church along NH 544 in Pudukkad, with ample guest parking on-site.',
      imageUrl: '/assets/aistudio/CG_a5fb27a8.webp',
      imageAlt: 'The Theatre by CG wedding reception venue illuminated at dusk',
      imagePositionClass: 'object-center',
      mapUrl: 'https://maps.app.goo.gl/bGKksFxTmZ3xmh1o7?g_st=ac',
      mapQuery: 'The Theatre by CG, Pudukkad, Thrissur, Kerala 680301',
    },
  ] as VenueInfo[],
  closingNote: 'Thank you for sharing this unforgettable day with us.',
};
