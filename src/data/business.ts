import type { EventType, TimeSlotDefinition } from '../types';

export const BUSINESS = {
  name: 'Senthur Events',
  category: 'Wedding Services & Event Management',
  tagline: 'Function Ungalodathu, Tension Engalodathu!',
  tamilTagline: 'Function உங்களோடது, Tension எங்களோடது!',
  tamilSubtitle: 'உங்கள் திருமணத்தையும் கொண்டாட்டத்தையும் அழகாகத் திட்டமிடுவோம்.',
  phoneDisplay: '+91 95785 47696',
  phoneRaw: '+919578547696',
  telHref: 'tel:+919578547696',
  whatsappHref: 'https://wa.me/919578547696',
  email: 'senthureventofficial@gamil.com',
  mailtoHref: 'mailto:senthureventofficial@gamil.com',
  address:
    '14, Kalyanasuntharam Nagar, Water Office Road, Vairapalayam, Erode – 638003, Tamil Nadu, India.',
  cityShort: 'Erode, Tamil Nadu',
  instagramUrl: 'https://www.instagram.com/senthurevents/',
  instagramHandle: '@senthurevents',
  instagramReferencePost: 'https://www.instagram.com/p/DgVHs2OE_cG/',
  googleMapsUrl:
    'https://www.google.com/maps/place/Senthur+Events/@11.3603137,77.721249,1027m/data=!3m1!1e3!4m6!3m5!1s0x3a52e7bb1baceed7:0x10909858be45c220!8m2!3d11.3603137!4d77.7238239',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=11.3603137,77.7238239&z=16&output=embed',
  // Leave empty until a real Facebook URL is supplied by the business.
  facebookUrl: '',
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${BUSINESS.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const EVENT_TYPES: EventType[] = [
  'Wedding',
  'Engagement',
  'Reception',
  'Traditional Function',
  'Shop Opening',
  'Grand Launch',
  'Birthday',
  'Other Event',
];

export const TIME_SLOTS: TimeSlotDefinition[] = [
  {
    id: 'morning',
    label: 'Morning Muhurtham',
    shortLabel: 'Morning',
    timeRange: '5:00 AM – 11:30 AM',
  },
  {
    id: 'afternoon',
    label: 'Midday / Lunch Function',
    shortLabel: 'Midday',
    timeRange: '12:00 PM – 4:00 PM',
  },
  {
    id: 'evening',
    label: 'Evening / Reception',
    shortLabel: 'Evening',
    timeRange: '5:00 PM – 10:30 PM',
  },
  {
    id: 'full_day',
    label: 'Full Day Exclusive',
    shortLabel: 'Full Day',
    timeRange: 'Complete Event Day',
  },
];

export const GALLERY_CATEGORIES = [
  'All Events',
  'Engagement',
  'Wedding',
  'Wedding Stage / Mandapam',
  'Wedding Entrance',
  'Reception',
  'Outdoor Events',
  'School Events',
  'College Events',
  'Shop Opening',
  'Corporate Events',
  'Traditional Functions',
  'Floral Decoration',
  'Grand Launches',
  'Other Event Decoration',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];
