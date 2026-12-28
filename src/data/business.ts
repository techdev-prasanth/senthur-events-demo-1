import type { EventType, TimeSlotDefinition } from '../types';

export const BUSINESS = {
  name: 'Senthur Events',
  category: 'Wedding Services & Event Management',
  tagline: 'Function Ungaluthu, Tension Engalathu!',
  tamilTagline: 'Function உங்களோடது, Tension எங்களோடது!',
  tamilSubtitle: 'உங்கள் திருமணத்தையும் கொண்டாட்டத்தையும் அழகாகத் திட்டமிடுவோம்.',
  phoneDisplay: '+91 95785 47696',
  phoneRaw: '+919578547696',
  telHref: 'tel:+919578547696',
  whatsappHref: 'https://wa.me/918610660809',
  email: 'senthureventofficial@gamil.com',
  mailtoHref: 'mailto:senthureventofficial@gamil.com',
  address:
    '14, Kalyanasuntharam Nagar, Water Office Road, Vairapalayam, Erode – 638003, Tamil Nadu, India.',
  cityShort: 'Erode, Tamil Nadu',
  instagramUrl: 'https://www.instagram.com/senthurevents/',
  instagramHandle: '@senthurevents',
  instagramReferencePost: 'https://www.instagram.com/p/DgVHs2OE_cG/',
  googleMapsUrl:
    'https://maps.app.goo.gl/8g1gXvLSxeruWP7H8',
  googleMapsEmbedUrl:'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4456.631486477542!2d77.72124897555337!3d11.360318948151228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52e7bb1baceed7%3A0x10909858be45c220!2sSenthur%20Events!5e1!3m2!1sen!2sus!4v1798436979883!5m2!1sen!2sus',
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
