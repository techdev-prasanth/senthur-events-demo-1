  import type { GalleryCategory } from './business';
  import type { EventType } from '../types';

  export type ReelVideoQuality = '720p' | '1080p';

  const VIDEO_WIDTH_BY_QUALITY: Record<ReelVideoQuality, number> = {
    '720p': 720,
    '1080p': 1080,
  };

  function ikImage(url: string, width = 1200, quality = 75): string {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}tr=f-auto,q-${quality},w-${width},c-at_max`;
  }

  function ikImageSrcSet(url: string, widths: number[], quality = 75): string {
    return widths
      .map((width) => `${ikImage(url, width, quality)} ${width}w`)
      .join(', ');
  }

  const HERO_BACKGROUND_URL = 'https://ik.imagekit.io/vpurusibct/mandapam_decoration?updatedAt=1798299500093';

  /**
   * Builds an ImageKit video URL capped to 720p (default, fastest) or 1080p width.
   * Pair with a raw MP4 <source> fallback in ReelCard in case a new transform isn't cached yet.
   */
  export function getImageKitVideoUrl(
    rawUrl: string,
    quality: ReelVideoQuality = '720p'
  ): string {
    const width = VIDEO_WIDTH_BY_QUALITY[quality];
    const sep = rawUrl.includes('?') ? '&' : '?';
    return `${rawUrl}${sep}tr=w-${width}`;
  }

  /**
   * Central media registry for Senthur Events.
   * Replace any path below with actual Senthur Events photographs and MP4 reels
   * whenever ready, and update `isActualProject` to `true` for real client photos.
   */
  export const MEDIA_ASSETS = {
    heroBackground: ikImage(HERO_BACKGROUND_URL, 960, 70),
    heroBackgroundSrcSet: ikImageSrcSet(HERO_BACKGROUND_URL, [640, 960, 1200], 70),
    founderPortrait: ikImage('https://ik.imagekit.io/vpurusibct/senthur_image.jpeg', 960),
    heroEntrance: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_07.jpg', 1080),
    mandapStage: ikImage('https://ik.imagekit.io/vpurusibct/senthur_events_asstes_1/WhatsApp%20Image%202026-12-20%20at%206.23.11%20PM%20(1).jpeg?updatedAt=1798103846163', 1080),
    thaamboolam: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_04.jpg', 1080),
    shopOpening: ikImage('https://ik.imagekit.io/vpurusibct/spp_silks_events.png', 1080),
    entrancePathway: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_05.jpg', 1080),
    receptionGarden: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_06.jpg', 1080),

    galleryHouseWarming1: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/WhatsApp%20Image%202026-12-20%20at%206.22.24%20PM%20(1).jpeg?updatedAt=1798104193181', 1200),
    galleryHouseWarming2: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/house_warming_decoration_2?updatedAt=1798299585160', 1200),
    gallerySareeCeremony: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/saree_ceremony_decoration_1?updatedAt=1798299611671', 1200),
    galleryWeddingMandapam3: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_mandapam_decoration_3?updatedAt=1798299632797', 1200),
    galleryWeddingHall5: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_hall_decoration_5?updatedAt=1798299703863', 1200),
    galleryWeddingMandapam4: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_mandapam_decoration_4?updatedAt=1798299649070', 1200),
    galleryWeddingMandapam5: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/WhatsApp%20Image%202026-12-20%20at%206.21.44%20PM.jpeg?updatedAt=1798103880784', 1200),
    galleryConcert1: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/concert_event_1?updatedAt=1798299723426', 1200),
    galleryWeddingHall6: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_hall_decoration_6?updatedAt=1798299749970', 1200),
    galleryWeddingHallFront: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_hall_decorarion_frontier_1?updatedAt=1798299768680', 1200),
    galleryWeddingHallEntrance: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_hall_enterance?updatedAt=1798299789379', 1200),
    galleryWeddingHallEntranceImage:ikImage('https://ik.imagekit.io/vpurusibct/senthur_events_asstes_1/WhatsApp%20Image%202026-12-20%20at%206.22.28%20PM.jpeg?updatedAt=1798103852603',1200),
    galleryConcertDecoration2: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/concert_event_decoration_2?updatedAt=1798299806676', 1200),
    galleryConcertDecoration4: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/concert_event_decoration_4?updatedAt=1798299826229', 1200),
    galleryCorporate1: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/corprate_event_1?updatedAt=1798299852569', 1200),
    galleryWeddingHall8: ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/wedding_hall_decoration_8?updatedAt=1798299882695', 1200),
    serviceCompleteWedding: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_06.jpg', 800),
    serviceStageMandap: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_02.jpg', 800),
    serviceEngagement: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_07.jpg', 800),
    serviceReception: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_06.jpg', 800),
    serviceEntrance: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_01.jpg', 800),
    serviceFloral: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_02.jpg', 800),
    serviceTraditionalSetup: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_04.jpg', 800),
    serviceVenueStyling: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_03.jpg', 800),
    galleryShopOpening : ikImage('https://ik.imagekit.io/vpurusibct/store_opening_decoration?updatedAt=1798299470262', 1200),
    galleryWeddingDecorationSetup : ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_03.jpg?updatedAt=1797679919452',1200),
    galleryConcert2 : ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/senthur_conecrt/WhatsApp%20Image%202026-12-27%20at%2012.20.47%20PM%20(3).jpeg?updatedAt=1798354396726', 1200),
    galleryConcert3 : ikImage('https://ik.imagekit.io/vpurusibct/senthur_event_asst_3/senthur_conecrt/WhatsApp%20Image%202026-12-27%20at%2012.20.47%20PM%20(2).jpeg?updatedAt=1798354396730', 1200),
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
      id: 'house-warming-function',
      title: 'House Warming Ceremony',
      subtitle: 'A warm, traditional setting to welcome the family into their new home.',
      image: MEDIA_ASSETS.galleryHouseWarming1,
      categories: ['Other Celebrations'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'House warming ceremony arranged by Senthur Events',
    },
    {
      id: 'house-warming-decoration',
      title: 'House Warming Decoration',
      subtitle: 'Festive decor thoughtfully prepared for a memorable grihapravesam.',
      image: MEDIA_ASSETS.galleryHouseWarming2,
      categories: ['Other Celebrations'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'House warming decorations arranged by Senthur Events',
    },
    {
      id: 'saree-ceremony-decoration',
      title: 'Saree Ceremony Decoration',
      subtitle: 'A graceful traditional setup for a special family celebration.',
      image: MEDIA_ASSETS.gallerySareeCeremony,
      categories: ['Other Celebrations'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Saree ceremony decorations arranged by Senthur Events',
    },
     {
      id: 'wedding-decoration-setup',
      title: 'Wedding Decoration Setup',
      subtitle: 'A graceful traditional setup for a special family celebration.',
      image: MEDIA_ASSETS.galleryWeddingDecorationSetup,
      categories: ['Other Celebrations'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Saree ceremony decorations arranged by Senthur Events',
    },
    {
      id: 'wedding-mandapam-decoration-3',
      title: 'Wedding Mandapam Decoration',
      subtitle: 'A beautifully styled mandapam to frame the wedding rituals.',
      image: MEDIA_ASSETS.galleryWeddingMandapam3,
      categories: ['Wedding', 'Wedding Stage / Mandapam'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding mandapam decoration by Senthur Events',
    },
    {
      id: 'wedding-hall-decoration-5',
      title: 'Wedding Hall Decoration',
      subtitle: 'Coordinated wedding hall styling for a beautiful celebration.',
      image: MEDIA_ASSETS.galleryWeddingHall5,
      categories: ['Wedding', 'Wedding Stage / Mandapam'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding hall decoration by Senthur Events',
    },
    {
      id: 'wedding-mandapam-decoration-4',
      title: 'Wedding Mandapam Styling',
      subtitle: 'Traditional mandapam decor at the heart of the wedding day.',
      image: MEDIA_ASSETS.galleryWeddingMandapam4,
      categories: ['Wedding', 'Wedding Stage / Mandapam'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding mandapam styling by Senthur Events',
    },
    {
      id: 'wedding-mandapam-decoration-5',
      title: 'Wedding Mandapam Styling',
      subtitle: 'Traditional mandapam decor at the heart of the wedding day.',
      image: MEDIA_ASSETS.galleryWeddingMandapam5,
      categories: ['Wedding', 'Wedding Stage / Mandapam'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding mandapam styling by Senthur Events',
    },
    {
      id: 'concert-event-1',
      title: 'Concert Event Setup',
      subtitle: 'A lively event setting prepared for a memorable live performance.',
      image: MEDIA_ASSETS.galleryConcert1,
      categories: ['Outdoor Events', 'Other Event Decoration'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Concert event setup arranged by Senthur Events',
    },
    {
      id: 'concert-event-2',
      title: 'Concert Event Setup',
      subtitle: 'A lively event setting prepared for a memorable live performance.',
      image: MEDIA_ASSETS.galleryConcert2,
      categories: ['Outdoor Events', 'Other Event Decoration'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Concert event setup arranged by Senthur Events',
    },
    {
      id: 'concert-event-3',
      title: 'Concert Event Setup',
      subtitle: 'A lively event setting prepared for a memorable live performance.',
      image: MEDIA_ASSETS.galleryConcert3,
      categories: ['Outdoor Events', 'Other Event Decoration'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Concert event setup arranged by Senthur Events',
    },
    {
      id: 'wedding-hall-decoration-6',
      title: 'Wedding Hall Celebration',
      subtitle: 'A festive hall arrangement ready to welcome family and guests.',
      image: MEDIA_ASSETS.galleryWeddingHall6,
      categories: ['Wedding', 'Wedding Stage / Mandapam'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding hall celebration decoration by Senthur Events',
    },
    {
      id: 'wedding-hall-front-decoration',
      title: 'Wedding Hall Front Decoration',
      subtitle: 'A welcoming front-facing display for the wedding venue.',
      image: MEDIA_ASSETS.galleryWeddingHallFront,
      categories: ['Wedding', 'Wedding Entrance'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Front decoration of a wedding hall by Senthur Events',
    },
    {
      id: 'wedding-hall-entrance',
      title: 'Wedding Hall Entrance',
      subtitle: 'An inviting entrance to welcome guests into the celebration.',
      image: MEDIA_ASSETS.galleryWeddingHallEntrance,
      categories: ['Wedding', 'Wedding Entrance'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding hall entrance decorated by Senthur Events',
    },
    {
      id: 'wedding-hall-entrance-image',
      title: 'Wedding Hall Entrance',
      subtitle: 'An inviting entrance to welcome guests into the celebration.',
      image: MEDIA_ASSETS.galleryWeddingHallEntranceImage,
      categories: ['Wedding', 'Wedding Entrance'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding hall entrance decorated by Senthur Events',
    },
    
    {
      id: 'concert-event-decoration-2',
      title: 'Concert Stage Decoration',
      subtitle: 'Stage and venue styling designed for an energetic live event.',
      image: MEDIA_ASSETS.galleryConcertDecoration2,
      categories: ['Outdoor Events', 'Other Event Decoration'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Concert stage decoration by Senthur Events',
    },
    {
      id: 'concert-event-decoration-4',
      title: 'Live Event Decoration',
      subtitle: 'Decor details that bring the concert space together.',
      image: MEDIA_ASSETS.galleryConcertDecoration4,
      categories: ['Outdoor Events', 'Other Event Decoration'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Live event decoration by Senthur Events',
    },
    {
      id: 'corporate-event-1',
      title: 'Corporate Event Setup',
      subtitle: 'A polished event setting prepared for a professional gathering.',
      image: MEDIA_ASSETS.galleryCorporate1,
      categories: ['Corporate Events', 'Other Event Decoration'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Corporate event setup arranged by Senthur Events',
    },
    {
      id: 'wedding-hall-decoration-8',
      title: 'Wedding Hall Celebration Styling',
      subtitle: 'A warm, festive wedding hall arrangement for a joyful occasion.',
      image: MEDIA_ASSETS.galleryWeddingHall8,
      categories: ['Wedding', 'Wedding Stage / Mandapam'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Wedding hall celebration styling by Senthur Events',
    },
     {
      id: 'shop-opening-decoration',
      title: 'Shop Opening Decoration',
      subtitle: 'A vibrant and welcoming display to celebrate the grand opening of your business.',
      image: MEDIA_ASSETS.galleryShopOpening,
      categories: ['Shop Opening'],
      aspect: 'standard',
      isIllustrative: false,
      alt: 'Shop opening decoration by Senthur Events',
    },
  ];

  export interface EventServiceItem {
    id: string;
    title: string;
    description: string;
    eventType: EventType;
    image: string;
    alt: string;
  }

  export const EVENT_SERVICES: EventServiceItem[] = [
    {
      id: 'engagement',
      title: 'Engagement',
      description: 'Personalized decoration for engagement ceremonies and family gatherings.',
      eventType: 'Engagement',
      image: MEDIA_ASSETS.gallerySareeCeremony,
      alt: 'Engagement event decorations',
    },
    {
      id: 'reception',
      title: 'Reception',
      description: 'Thoughtfully styled reception spaces for a joyful celebration with family and friends.',
      eventType: 'Reception',
      image: MEDIA_ASSETS.galleryWeddingHall5,
      alt: 'Reception venue styling',
    },
    {
      id: 'manavarai-decoration',
      title: 'Manavarai Decoration',
      description: 'Traditional manavarai and wedding-stage styling for meaningful ceremony moments.',
      eventType: 'Wedding',
      image: MEDIA_ASSETS.serviceStageMandap,
      alt: 'Traditional manavarai and wedding-stage decoration',
    },
    {
      id: 'destination-wedding',
      title: 'Destination Wedding',
      description: 'Coordinated decoration and event details for celebrations away from home.',
      eventType: 'Wedding',
      image: MEDIA_ASSETS.galleryWeddingHall8,
      alt: 'Destination wedding decoration',
    },
    {
      id: 'birthday-party',
      title: 'Birthday Party',
      description: 'Custom-themed birthday decor to make every milestone feel special.',
      eventType: 'Birthday',
      image: MEDIA_ASSETS.serviceFloral,
      alt: 'Custom event decorations for a birthday celebration',
    },
    {
      id: 'school-college-events',
      title: 'School & College Events',
      description: 'Creative arrangements for school and college functions, cultural programs, and campus events.',
      eventType: 'Other Event',
      image: MEDIA_ASSETS.galleryConcert1,
      alt: 'School and college event setup',
    },
    {
      id: 'corporate-events',
      title: 'Corporate Events',
      description: 'Professional event styling for corporate gatherings and company occasions.',
      eventType: 'Other Event',
      image: MEDIA_ASSETS.galleryCorporate1,
      alt: 'Corporate event setup',
    },
    {
      id: 'other-events',
      title: 'Others',
      description: 'Custom-themed setups for other celebrations, shaped around your event and ideas.',
      eventType: 'Other Event',
      image: MEDIA_ASSETS.galleryHouseWarming1,
      alt: 'Custom event styling',
    },
  ];

  export interface ReelShowcaseItem {
    id: string;
    title: string;
    category: string;
    poster: string;
    /** Original direct MP4 URL (used directly or as fallback if transform isn't ready) */
    videoUrl: string;
    /** Cap ImageKit reel output to 720p (fastest) or 1080p */
    videoQuality?: ReelVideoQuality;
    instagramUrl: string;
    caption: string;
    isIllustrative: boolean;
  }

  export const REEL_SHOWCASE: ReelShowcaseItem[] = [
    {
      id: 'senthur-intro',
      title: 'A Senthur Events Introduction',
      category: 'Senthur Events',
      poster: ikImage(
        'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_05.jpg',
        360,
        50
      ),
      videoUrl:
        'https://ik.imagekit.io/vpurusibct/senthur-events-intro.mp4?updatedAt=1797673272074',
      videoQuality: '720p',
      instagramUrl: 'https://www.instagram.com/p/DgVHs2OE_cG/',
      caption: '',
      isIllustrative: false,
    },
    {
      id: 'senthur-events-works-4',
      title: 'Wedding Celebration Highlights',
      category: 'Wedding Celebration',
      poster: ikImage(
        'https://ik.imagekit.io/vpurusibct/senthur_events_asstes_1/WhatsApp%20Image%202026-12-20%20at%206.23.11%20PM%20(1).jpeg?updatedAt=1798103846163',
        360,
        50
      ),
      videoUrl:
        'https://ik.imagekit.io/vpurusibct/senthur-events-works-4.mp4?updatedAt=1797673271307',
      videoQuality: '720p',
      instagramUrl: 'https://www.instagram.com/senthurevents/',
      caption: 'A look back at a beautiful celebration by Senthur Events.',
      isIllustrative: false,
    },
    {
      id: 'senthur-events-works',
      title: 'Celebrations by Senthur Events',
      category: 'Event Highlights',
      poster: ikImage(
        'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_04.jpg',
        360,
        50
      ),
      videoUrl:
        'https://ik.imagekit.io/vpurusibct/senthur-events-works.mp4?updatedAt=1797673270157',
      videoQuality: '720p',
      instagramUrl: 'https://www.instagram.com/senthurevents/',
      caption: 'Event moments and details from our recent work.',
      isIllustrative: false,
    },
    {
      id: 'senthur-wedding-highlights',
      title: 'Wedding Moments',
      category: 'Wedding Celebration',
      poster: ikImage(
        'https://ik.imagekit.io/vpurusibct/spp_silks_events.png',
        360,
        50
      ),
      videoUrl:
        'https://ik.imagekit.io/vpurusibct/snapgram.io_uf3gc5d6802g.mp4?updatedAt=1797673269186',
      videoQuality: '720p',
      instagramUrl: 'https://www.instagram.com/senthurevents/',
      caption: 'A joyful celebration captured by Senthur Events.',
      isIllustrative: false,
    },
    {
      id: 'senthur-christian-wedding',
      title: 'Christian Wedding Celebration',
      category: 'Christian Wedding',
      poster: ikImage(
        'https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_06.jpg',
        360,
        50
      ),
      videoUrl:
        'https://ik.imagekit.io/vpurusibct/senthur-events-christian-wedding-shoot.mp4?updatedAt=1797673257587',
      videoQuality: '720p',
      instagramUrl: 'https://www.instagram.com/senthurevents/',
      caption: 'Wedding day highlights from a beautiful Christian celebration.',
      isIllustrative: false,
    },
  ];
