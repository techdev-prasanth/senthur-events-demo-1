import type { GalleryCategory } from './business';

/**
 * Central media registry for Senthur Events.
 * Replace any path below with actual Senthur Events photographs and MP4 reels
 * whenever ready, and update `isActualProject` to `true` for real client photos.
 */
export const MEDIA_ASSETS = {

  heroBackground:'https://ik.imagekit.io/vpurusibct/heropage-picture.png',    
  heroEntrance: 'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_07.jpg',
  mandapStage: 'https://ik.imagekit.io/vpurusibct/senthur_events_asstes_1/WhatsApp%20Image%202026-12-20%20at%206.23.11%20PM%20(1).jpeg?updatedAt=1798103846163',  
  thaamboolam: 'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_04.jpg',
  shopOpening: 'https://ik.imagekit.io/vpurusibct/spp_silks_events.png',  
  // shopOpening: 'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_03.jpg',
  entrancePathway: 'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_05.jpg',
  receptionGarden: 'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_06.jpg',
  
  galleryLeafPandhal: 'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_01.jpg',
  galleryMandapStage: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_07.jpg',
  galleryJasmineWalkway: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_04.jpg',
  galleryThaamboolam: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_05.jpg',
  galleryStorefront: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_01.jpg',
  galleryCourtyard: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_03.jpg',
  serviceCompleteWedding: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_06.jpg',
  serviceStageMandap: 'https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_02.jpg',
  serviceEngagement: 'https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_07.jpg',
  serviceReception: 'https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_06.jpg',
  serviceEntrance: 'https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_01.jpg',
  serviceFloral: 'https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_02.jpg',
  serviceTraditionalSetup: 'https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_04.jpg',
  serviceVenueStyling: 'https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_03.jpg',
} as const;

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  categories: Exclude<GalleryCategory, 'All Events'>[];
  aspect: 'wide' | 'tall' | 'standard';
  isIllustrative: boolean;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'woven-pandhal-entrance',
    title: 'Woven Leaf Entrance Pandhal',
    subtitle: 'Traditional banana trees, mango-leaf thoranam, and jasmine garlands',
    image: MEDIA_ASSETS.galleryLeafPandhal,
    categories: ['Wedding', 'Wedding Entrance', 'Traditional Functions'],
    aspect: 'wide',
    isIllustrative: true,
    alt: 'Traditional Tamil Nadu wedding entrance pandhal woven from green coconut and banana leaves with twin banana trees and brass lamps',
  },
  {
    id: 'heritage-mandapam-stage',
    title: 'Heritage Teakwood Mandapam',
    subtitle: 'Carved pillars wrapped in jasmine, fresh foliage, and brass lamps',
    image: MEDIA_ASSETS.galleryMandapStage,
    categories: [
      'Wedding',
      'Wedding Stage / Mandapam',
      'Traditional Functions',
      'Floral Decoration',
    ],
    aspect: 'wide',
    isIllustrative: true,
    alt: 'Traditional South Indian wedding mandapam stage with teakwood pillars, hanging jasmine garlands, banana leaves, and kuthu vilakku lamps',
  },
  {
    id: 'jasmine-entrance-corridor',
    title: 'Jasmine & Kolam Ceremony Walkway',
    subtitle: 'Cascading flower curtains beneath a woven green canopy',
    image: MEDIA_ASSETS.galleryJasmineWalkway,
    categories: [
      'Wedding',
      'Wedding Entrance',
      'Floral Decoration',
      'Engagement',
      'Outdoor Events',
    ],
    aspect: 'tall',
    isIllustrative: true,
    alt: 'Vertical view down a traditional Tamil wedding walkway framed with banana trees, hanging white jasmine curtains, brass lamps, and kolam patterns',
  },
  {
    id: 'thaamboolam-arrangement',
    title: 'Thaamboolam & Muhurtham Styling',
    subtitle: 'Brass trays, betel leaves, turmeric, coconut, and rose-jasmine maalai',
    image: MEDIA_ASSETS.galleryThaamboolam,
    categories: ['Wedding', 'Traditional Functions', 'Engagement', 'Other Event Decoration'],
    aspect: 'standard',
    isIllustrative: true,
    alt: 'Traditional Tamil thaamboolam brass tray with betel leaves, turmeric, coconut, jasmine maalai garlands, and lit brass lamp on a banana leaf',
  },
  {
    id: 'storefront-grand-launch',
    title: 'Storefront Inauguration Arch',
    subtitle: 'Mango-leaf thoranam, woven greens, brass lamp, and launch setup',
    image: MEDIA_ASSETS.galleryStorefront,
    categories: ['Shop Opening', 'Grand Launches', 'Floral Decoration'],
    aspect: 'standard',
    isIllustrative: true,
    alt: 'South Indian shop opening entrance framed with woven green leaf arch, white jasmine garlands, mango-leaf thoranam, and brass kuthu vilakku lamp',
  },
  {
    id: 'evening-courtyard-reception',
    title: 'Botanical Courtyard Reception',
    subtitle: 'Fresh green backdrop, draped ivory fabric, and warm evening lights',
    image: MEDIA_ASSETS.galleryCourtyard,
    categories: [
      'Reception',
      'Wedding Stage / Mandapam',
      'Floral Decoration',
      'Other Event Decoration',
      'Outdoor Events',
    ],
    aspect: 'standard',
    isIllustrative: true,
    alt: 'Evening South Indian wedding reception courtyard with lush banana-leaf backdrop, warm ivory drapes, jasmine strings, and tungsten lighting',
  },
];

export interface WeddingServiceItem {
  id: string;
  title: string;
  description: string;
  eventType: string;
  image: string;
  alt: string;
}

export const WEDDING_SERVICES: WeddingServiceItem[] = [
  {
    id: 'complete-wedding-management',
    title: 'Complete Wedding Management',
    description:
      'Discuss planning, venue coordination, decoration setup, and on-day event responsibilities tailored to your family schedule.',
    eventType: 'Wedding',
    image: MEDIA_ASSETS.serviceCompleteWedding,
    alt: 'Traditional Tamil wedding pandhal entrance with banana leaves and jasmine garlands',
  },
  {
    id: 'stage-mandap-decoration',
    title: 'Wedding Stage & Mandap Decoration',
    description:
      'Enquire about carved mandapam styling, woven leaf structures, floral backdrops, brass lamps, and ceremonial seating.',
    eventType: 'Wedding',
    image: MEDIA_ASSETS.serviceStageMandap,
    alt: 'Traditional South Indian wedding mandapam decorated with fresh jasmine and teak pillars',
  },
  {
    id: 'engagement-decoration',
    title: 'Engagement Decoration',
    description:
      'Natural foliage backdrops, fresh floral accents, and calm ivory styling suited to nichayathartham and family gatherings.',
    eventType: 'Engagement',
    image: MEDIA_ASSETS.serviceEngagement,
    alt: 'Traditional thaamboolam platter with betel leaves, turmeric, coconut, and garlands',
  },
  {
    id: 'reception-decoration',
    title: 'Reception Decoration',
    description:
      'Evening stage styling, botanical greenery walls, draped fabric, warm lighting, and welcoming seating layouts.',
    eventType: 'Reception',
    image: MEDIA_ASSETS.serviceReception,
    alt: 'Botanical evening reception stage with ivory drapes and warm courtyard lighting',
  },
  {
    id: 'wedding-entrance-decoration',
    title: 'Wedding Entrance Decoration',
    description:
      'Handcrafted pandhal entrances with vaazhai maram, mango-leaf thoranam, jasmine curtains, and brass kuthu vilakku lamps.',
    eventType: 'Wedding',
    image: MEDIA_ASSETS.serviceEntrance,
    alt: 'Traditional Tamil wedding walkway lined with banana trees, jasmine, and kolam',
  },
  {
    id: 'floral-decoration',
    title: 'Floral Decoration',
    description:
      'Fresh jasmine, rose, tuberose, and traditional maalai garland arrangements for ceremonies, arches, and venue accents.',
    eventType: 'Traditional Function',
    image: MEDIA_ASSETS.serviceFloral,
    alt: 'Fresh jasmine and pale rose garlands arranged with brass lamp on a banana leaf',
  },
  {
    id: 'traditional-tamil-setup',
    title: 'Traditional Tamil Wedding Setup',
    description:
      'Culturally rooted arrangements featuring kolam pathways, thaamboolam display trays, brass lamps, and natural greenery.',
    eventType: 'Traditional Function',
    image: MEDIA_ASSETS.serviceTraditionalSetup,
    alt: 'Authentic Tamil Nadu wedding entrance with kolam and banana trees',
  },
  {
    id: 'venue-styling',
    title: 'Wedding Venue Styling',
    description:
      'Coordinated visual styling across entranceways, dining areas, ceremonial halls, and launch storefronts.',
    eventType: 'Grand Launch',
    image: MEDIA_ASSETS.serviceVenueStyling,
    alt: 'Venue doorway framed in woven greens, floral garlands, and brass lamp',
  },
];

export interface ReelShowcaseItem {
  id: string;
  title: string;
  category: string;
  poster: string;
  /** Optional direct MP4 URL when supplied by Senthur Events */
  videoUrl: string;
  instagramUrl: string;
  caption: string;
  isIllustrative: boolean;
}

export const REEL_SHOWCASE: ReelShowcaseItem[] = [
  {
    id: 'senthur-intro',
    title: 'A Senthur Events Introduction',
    category: 'Senthur Events',
    poster: MEDIA_ASSETS.entrancePathway,
    videoUrl: 'https://ik.imagekit.io/vpurusibct/senthur-events-intro.mp4?updatedAt=1797673272074',
    instagramUrl: 'https://www.instagram.com/p/DgVHs2OE_cG/',
    caption: '',
    isIllustrative: false,
  },
  {
    id: 'senthur-events-works-4',
    title: 'Wedding Celebration Highlights',
    category: 'Wedding Celebration',
    poster: MEDIA_ASSETS.mandapStage,
    videoUrl: 'https://ik.imagekit.io/vpurusibct/senthur-events-works-4.mp4?updatedAt=1797673271307',
    instagramUrl: 'https://www.instagram.com/senthurevents/',
    caption: 'A look back at a beautiful celebration by Senthur Events.',
    isIllustrative: false,
  },
  {
    id: 'senthur-events-works',
    title: 'Celebrations by Senthur Events',
    category: 'Event Highlights',
    poster: MEDIA_ASSETS.thaamboolam,
    videoUrl: 'https://ik.imagekit.io/vpurusibct/senthur-events-works.mp4?updatedAt=1797673270157',
    instagramUrl: 'https://www.instagram.com/senthurevents/',
    caption: 'Event moments and details from our recent work.',
    isIllustrative: false,
  },
  {
    id: 'senthur-wedding-highlights',
    title: 'Wedding Moments',
    category: 'Wedding Celebration',
    poster: MEDIA_ASSETS.shopOpening,
    videoUrl: 'https://ik.imagekit.io/vpurusibct/snapgram.io_uf3gc5d6802g.mp4?updatedAt=1797673269186',
    instagramUrl: 'https://www.instagram.com/senthurevents/',
    caption: 'A joyful celebration captured by Senthur Events.',
    isIllustrative: false,
  },
  {
    id: 'senthur-christian-wedding',
    title: 'Christian Wedding Celebration',
    category: 'Christian Wedding',
    poster: MEDIA_ASSETS.receptionGarden,
    videoUrl: 'https://ik.imagekit.io/vpurusibct/senthur-events-christian-wedding-shoot.mp4?updatedAt=1797673257587',
    instagramUrl: 'https://www.instagram.com/senthurevents/',
    caption: 'Wedding day highlights from a beautiful Christian celebration.',
    isIllustrative: false,
  },
];
