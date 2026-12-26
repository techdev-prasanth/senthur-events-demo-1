  import type { GalleryCategory } from './business';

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

  const HERO_BACKGROUND_URL = 'https://ik.imagekit.io/vpurusibct/heropage-picture.png';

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
    heroEntrance: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_07.jpg', 1080),
    mandapStage: ikImage('https://ik.imagekit.io/vpurusibct/senthur_events_asstes_1/WhatsApp%20Image%202026-12-20%20at%206.23.11%20PM%20(1).jpeg?updatedAt=1798103846163', 1080),
    thaamboolam: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_04.jpg', 1080),
    shopOpening: ikImage('https://ik.imagekit.io/vpurusibct/spp_silks_events.png', 1080),
    entrancePathway: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_05.jpg', 1080),
    receptionGarden: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_06.jpg', 1080),

    galleryLeafPandhal: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-28_14-44-30_DgSf6bqExoT/instabulkdownloader.com_2026-11-28_14-44-30_DgSf6bqExoT_01.jpg', 1200),
    galleryMandapStage: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_07.jpg', 1200),
    galleryJasmineWalkway: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_04.jpg', 900),
    galleryThaamboolam: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_05.jpg', 1000),
    galleryStorefront: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_01.jpg', 1000),
    galleryCourtyard: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_03.jpg', 1000),
    serviceCompleteWedding: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_06.jpg', 800),
    serviceStageMandap: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-29_15-10-39_DgVHs2OE_cG/instabulkdownloader.com_2026-11-29_15-10-39_DgVHs2OE_cG_02.jpg', 800),
    serviceEngagement: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_07.jpg', 800),
    serviceReception: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_06.jpg', 800),
    serviceEntrance: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-30_15-19-36_DgXthUMk8w-/instabulkdownloader.com_2026-11-30_15-19-36_DgXthUMk8w-_01.jpg', 800),
    serviceFloral: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_02.jpg', 800),
    serviceTraditionalSetup: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_04.jpg', 800),
    serviceVenueStyling: ikImage('https://ik.imagekit.io/vpurusibct/2026-11-26_13-53-48_DgNQhUOE4u0/instabulkdownloader.com_2026-11-26_13-53-48_DgNQhUOE4u0_03.jpg', 800),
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
    eventType: string;
    image: string;
    alt: string;
  }

  export const WEDDING_SERVICES: WeddingServiceItem[] = [
    {
      id: 'complete-wedding-management',
      title: 'Complete Wedding Management',
      eventType: 'Wedding',
      image: MEDIA_ASSETS.serviceCompleteWedding,
      alt: 'Traditional Tamil wedding pandhal entrance with banana leaves and jasmine garlands',
    },
    {
      id: 'stage-mandap-decoration',
      title: 'Wedding Stage & Mandap Decoration',
      eventType: 'Wedding',
      image: MEDIA_ASSETS.serviceStageMandap,
      alt: 'Traditional South Indian wedding mandapam decorated with fresh jasmine and teak pillars',
    },
    {
      id: 'engagement-decoration',
      title: 'Engagement Decoration',
      eventType: 'Engagement',
      image: MEDIA_ASSETS.serviceEngagement,
      alt: 'Traditional thaamboolam platter with betel leaves, turmeric, coconut, and garlands',
    },
    {
      id: 'reception-decoration',
      title: 'Reception Decoration',
      eventType: 'Reception',
      image: MEDIA_ASSETS.serviceReception,
      alt: 'Botanical evening reception stage with ivory drapes and warm courtyard lighting',
    },
    {
      id: 'wedding-entrance-decoration',
      title: 'Wedding Entrance Decoration',
      eventType: 'Wedding',
      image: MEDIA_ASSETS.serviceEntrance,
      alt: 'Traditional Tamil wedding walkway lined with banana trees, jasmine, and kolam',
    },
    {
      id: 'floral-decoration',
      title: 'Floral Decoration',
      eventType: 'Traditional Function',
      image: MEDIA_ASSETS.serviceFloral,
      alt: 'Fresh jasmine and pale rose garlands arranged with brass lamp on a banana leaf',
    },
    {
      id: 'traditional-tamil-setup',
      title: 'Traditional Tamil Wedding Setup',
      eventType: 'Traditional Function',
      image: MEDIA_ASSETS.serviceTraditionalSetup,
      alt: 'Authentic Tamil Nadu wedding entrance with kolam and banana trees',
    },
    {
      id: 'venue-styling',
      title: 'Wedding Venue Styling',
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
