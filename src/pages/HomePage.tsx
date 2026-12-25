import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Flower2,
  HeartHandshake,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import { GALLERY_ITEMS, MEDIA_ASSETS } from '../data/media';
import type { EventType, PageRoute } from '../types';
import { HeroSection } from '../components/HeroSection';
import { CoreServices } from '../components/CoreServices';
import { ServiceCarousel } from '../components/ServiceCarousel';
import { WeddingProcessTimeline } from '../components/WeddingProcessTimeline';
import { SectionHeading } from '../components/SectionHeading';
import { ResilientImage } from '../components/ResilientImage';
import { Lightbox } from '../components/Lightbox';
import { InstagramReelsCarousel } from '../components/InstagramReelsCarousel';
import { TamilEndCard } from '../components/TamilEndCard';
import { ThaaliDivider } from '../components/TamilMotifs';
import {
  WeddingCelebrationOverlay,
  WeddingSceneOverlay,
} from '../components/WeddingSceneOverlay';
import { useLanguage } from '../i18n';

export interface BookingPrefill {
  eventType?: EventType;
  eventDate?: string;
  venue?: string;
  phone?: string;
}

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onStartBooking: (prefill?: BookingPrefill) => void;
  onReplayIntro: () => void;
}

const FEATURED_FILTERS = [
  'All',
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
] as const;

const WHY_HIGHLIGHTS = [
  {
    icon: HeartHandshake,
    title: 'Wedding-Focused Planning',
    description:
      'Every discussion centres on your muhurtham timings, family rituals, and venue flow so preparations stay calm and organised.',
  },
  {
    icon: Flower2,
    title: 'Traditional Decoration',
    description:
      'Authentic Tamil aesthetics featuring woven banana and coconut leaves, mango-leaf thoranam, fresh jasmine garlands, and brass lamps.',
  },
  {
    icon: Users,
    title: 'Thoughtful Coordination',
    description:
      'Clear communication from the initial requirement discussion through the agreed decoration and event day responsibilities.',
  },
  {
    icon: Sparkles,
    title: 'Personalised Arrangements',
    description:
      'Each wedding, reception, engagement, and shop opening is planned around your chosen venue, preferences, and budget.',
  },
];

export function HomePage({
  onNavigate,
  onStartBooking,
  onReplayIntro,
}: HomePageProps) {
  const [galleryFilter, setGalleryFilter] = useState<(typeof FEATURED_FILTERS)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [quickDate, setQuickDate] = useState('');
  const [quickVenue, setQuickVenue] = useState('');
  const [quickPhone, setQuickPhone] = useState('');
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const galleryInteractionRef = useRef(false);
  const { language, t } = useLanguage();
  const experienceRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress: experienceProgress } = useScroll({
    target: experienceRef,
    offset: ['start end', 'end start'],
  });
  const experienceImageY = useTransform(
    experienceProgress,
    [0, 1],
    [prefersReducedMotion ? '0%' : '-8%', prefersReducedMotion ? '0%' : '8%']
  );
  const experienceImageScale = useTransform(
    experienceProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.08, 1, 1.08]
  );

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) =>
      item.categories.includes(galleryFilter)
    );
  }, [galleryFilter]);

  useEffect(() => {
    galleryTrackRef.current?.scrollTo({
      left: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [galleryFilter, prefersReducedMotion]);

  useEffect(() => {
    const track = galleryTrackRef.current;
    if (!track || prefersReducedMotion || filteredGallery.length < 2) return;

    const timer = window.setInterval(() => {
      if (
        document.hidden ||
        galleryInteractionRef.current ||
        track.matches(':hover') ||
        track.contains(document.activeElement)
      ) {
        return;
      }

      const firstCard = track.firstElementChild;
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (!firstCard || maxScroll <= 1) return;

      const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      if (track.scrollLeft + step >= maxScroll - 8) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 5000);

    return () => window.clearInterval(timer);
  }, [filteredGallery.length, prefersReducedMotion]);

  const handleQuickBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    onStartBooking({
      eventDate: quickDate || undefined,
      venue: quickVenue.trim() || undefined,
      phone: quickPhone.trim() || undefined,
    });
  };

  return (
    <main>
      <WeddingCelebrationOverlay />

      {/* Section 2: Grand Hero Banner */}
      <HeroSection
        onCheckAvailability={() => onStartBooking()}
        onExploreWork={() => onNavigate('gallery')}
        onReplayIntro={onReplayIntro}
      />

      {/* Section 3: Three Core Services */}
      <CoreServices
        onSelectService={(eventType) => onStartBooking({ eventType })}
        onExploreDecoration={() => onNavigate('gallery')}
      />

      {/* Section 4: Eight Wedding Services Carousel */}
      <ServiceCarousel onEnquire={(eventType) => onStartBooking({ eventType })} />

      {/* Section 5: End-to-End Wedding Process Timeline */}
      <WeddingProcessTimeline onStartPlanning={() => onStartBooking({ eventType: 'Wedding' })} />

      {/* Section 6: Featured Gallery Preview */}
      <section id="gallery" className="relative isolate scroll-mt-20 bg-[#EDF5EE]/75 py-20 lg:py-28">
        <WeddingSceneOverlay scene="gallery" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Creations"
              title="See the Celebrations Come to Life."
            />

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-[#244C3A]/25 bg-[#FFFDF5] px-5 py-2.5 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#244C3A] hover:text-[#FFFDF5]"
            >
              {t('View All Work')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive category filter buttons */}
          <div
            className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label={t('Featured gallery categories')}
          >
            {FEATURED_FILTERS.map((cat) => {
              const active = galleryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGalleryFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`relative shrink-0 overflow-hidden rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#FFFDF5]'
                      : 'bg-[#FFFDF5] text-[#49382C] hover:bg-[#C8E6C9]/60'
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="featured-gallery-filter"
                      className="absolute inset-0 rounded-md bg-[#244C3A]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{t(cat)}</span>
                </button>
              );
            })}
          </div>

          {/* Responsive, swipeable celebration photo slider */}
          <div
            ref={galleryTrackRef}
            className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
            role="region"
            aria-label={t('Featured gallery carousel')}
            aria-live="off"
            onPointerDown={() => {
              galleryInteractionRef.current = true;
            }}
            onPointerUp={() => {
              galleryInteractionRef.current = false;
            }}
            onPointerCancel={() => {
              galleryInteractionRef.current = false;
            }}
          >
            {filteredGallery.map((item, idx) => {
              const aspectClass =
                item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'wide'
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/3]';

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative w-[84%] shrink-0 snap-start overflow-hidden rounded-lg bg-[#1A382A] text-left sm:w-[46%] lg:w-[31%] ${aspectClass}`}
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#12261C]/88 via-[#12261C]/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFDF5] sm:p-6">
                    <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C8E6C9]">
                      {t(item.categories[0])}
                      {item.isIllustrative ? ` · ${t('Illustrative Visual')}` : ''}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold leading-snug">
                      {t(item.title)}
                    </h3>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Featured Grand Wedding Experience Banner */}
      <section
        ref={experienceRef}
        className="relative isolate overflow-hidden bg-[#1A382A] py-28 text-[#FFFDF5] lg:py-36"
      >
        <div className="absolute inset-0">
          <motion.div
            style={{ y: experienceImageY, scale: experienceImageScale }}
            className="absolute -inset-y-[8%] inset-x-0 will-change-transform"
          >
            <ResilientImage
              src={MEDIA_ASSETS.mandapStage}
              alt="Grand traditional Tamil wedding stage with fresh white flowers, natural foliage, and brass lamps"
              className="h-full w-full object-cover opacity-55"
            />
          </motion.div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#12261C]/90 via-[#1A382A]/72 to-[#12261C]/55"
            aria-hidden="true"
          />
        </div>
        <WeddingSceneOverlay scene="reception" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.12em' }}
              whileInView={{ opacity: 1, letterSpacing: '0.22em' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="text-xs font-medium tracking-[0.22em] uppercase text-[#C8E6C9]"
            >
              {t('Made for Your Special Day')}
            </motion.p>
            <h2 className="font-display mt-4 text-[clamp(2.35rem,4.4vw,4rem)] font-semibold leading-[1.06] text-[#FFFDF5]">
              {t('A Grand Celebration, Planned Around You.')}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#E8DDC8]">
              {t('Tell us your vision, your date, and your venue. Let’s discuss the arrangements that will make your celebration feel like yours.')}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onStartBooking({ eventType: 'Wedding' })}
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#FFFDF5] px-6 py-3 text-sm font-semibold text-[#244C3A] transition-colors hover:bg-[#C8E6C9]"
              >
                {t('Check Date Availability')}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 8: Instagram Reels Showcase */}
      <InstagramReelsCarousel />

      {/* Section 9: Why Choose Senthur Events
      <section className="relative isolate bg-[#EDF5EE]/65 py-20 lg:py-28">
        <WeddingSceneOverlay scene="kolam" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Tradition Meets Thoughtful Planning"
            title="Your Vision. Your Traditions. Your Celebration."
            align="center"
          />
          <ThaaliDivider className="mt-7" />

          <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-t border-[#244C3A]/15 pt-6"
                >
                  <Icon className="h-6 w-6 text-[#244C3A]" strokeWidth={1.6} />
                  <h3 className="font-display mt-4 text-2xl font-semibold text-[#244C3A]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#49382C]/85">
                    {t(item.description)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section> */}

        {/* Section 9: Why Choose Senthur Events */}
      <section className="relative isolate overflow-hidden border-y border-[#D8C5A5]/45 bg-gradient-to-b from-[#FAF7F2] via-[#F5EFE6] to-[#FAF7F2] py-24 text-[#2B211B] lg:py-32">
        {/* Subtle warm ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E5C992]/18 blur-[120px]" />
        </div>

        {/* Slow rotating kolam/mandala watermark */}
        <motion.svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 text-[#B8925A]/[0.14]"
        >
          <circle
            cx="200"
            cy="200"
            r="182"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="200"
            cy="200"
            r="146"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <g stroke="currentColor" strokeWidth="0.9" fill="none">
            <polygon points="200,32 248,152 368,200 248,248 200,368 152,248 32,200 152,152" />
            <polygon
              points="200,66 294,106 334,200 294,294 200,334 106,294 66,200 106,106"
              opacity="0.7"
            />
          </g>
        </motion.svg>

        <WeddingSceneOverlay scene="kolam" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              eyebrow={t('Tradition Meets Thoughtful Planning')}
              title={t('Your Vision. Your Traditions. Your Celebration.')}
              align="center"
            />
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.7 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-[#B8925A]"
          >
            <ThaaliDivider className="mt-7" />
          </motion.div>

          {/* Subtle 3D Hover Cards */}
          <div
            className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
            style={{ perspective: 1100 }}
          >
            {WHY_HIGHLIGHTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    delay: i * 0.09,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -8, rotateX: 4, rotateY: -4 }
                  }
                  style={{ transformStyle: 'preserve-3d' }}
                  className="group relative rounded-2xl border border-[#C8A97E]/30 bg-white/75 p-6 shadow-[0_12px_36px_-22px_rgba(43,33,27,0.28)] backdrop-blur-sm transition-all duration-300 hover:border-[#B38849]/65 hover:bg-white/95 hover:shadow-[0_24px_48px_-20px_rgba(122,83,32,0.25)]"
                >
                  {/* Animated gold top rule */}
                  <div className="mb-6 h-px w-full overflow-hidden bg-[#2B211B]/12">
                    <span className="block h-full w-0 bg-gradient-to-r from-[#B38849] via-[#D8B26E] to-[#B38849] transition-all duration-500 ease-out group-hover:w-full" />
                  </div>

                  <div
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { transform: 'translateZ(20px)' }
                    }
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#C8A97E]/45 bg-[#F7F1E5] text-[#7A5320] shadow-sm transition-transform duration-300 group-hover:scale-105"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-semibold leading-snug text-[#2B211B]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5D4C42]">
                    {t(item.description)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 10: Availability & Booking CTA */}
      <section className="relative isolate bg-[#244C3A] py-20 text-[#FFFDF5] lg:py-24">
        <WeddingSceneOverlay scene="contact" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#C8E6C9]">
                {t('Live Slot Availability')}
              </p>
              <h2 className="font-display mt-3 text-[clamp(2.2rem,3.8vw,3.4rem)] font-semibold leading-[1.08]">
                {t('Have a Date in Mind?')}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#E8DDC8]">
                {t('Share your event date, venue, and phone number. Check real-time slot availability and take the first step towards your celebration.')}
              </p>
            </motion.div>

            <motion.form
              onSubmit={handleQuickBookingSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-4 rounded-lg border border-[#E8DDC8]/20 bg-[#1A382A]/75 p-6 sm:grid-cols-3 sm:p-8 lg:col-span-7"
            >
              <div>
                <label
                  htmlFor="quick-date"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[#C8E6C9]"
                >
                  {t('Event Date')}
                </label>
                <input
                  id="quick-date"
                  type="date"
                  value={quickDate}
                  onChange={(e) => setQuickDate(e.target.value)}
                  className="min-h-11 w-full rounded-md border border-[#E8DDC8]/25 bg-[#FFFDF5] px-3 text-sm text-[#244C3A] focus-visible:outline-[#C5A46D]"
                />
              </div>

              <div>
                <label
                  htmlFor="quick-venue"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[#C8E6C9]"
                >
                  {t('Venue / Location')}
                </label>
                <input
                  id="quick-venue"
                  type="text"
                  placeholder={t('E.g. Erode')}
                  value={quickVenue}
                  onChange={(e) => setQuickVenue(e.target.value)}
                  className="min-h-11 w-full rounded-md border border-[#E8DDC8]/25 bg-[#FFFDF5] px-3 text-sm text-[#244C3A] placeholder:text-[#49382C]/45 focus-visible:outline-[#C5A46D]"
                />
              </div>

              <div>
                <label
                  htmlFor="quick-phone"
                  className="mb-1.5 block text-xs font-medium tracking-wide text-[#C8E6C9]"
                >
                  {t('Phone Number')}
                </label>
                <input
                  id="quick-phone"
                  type="tel"
                  placeholder="+91 98..."
                  value={quickPhone}
                  onChange={(e) => setQuickPhone(e.target.value)}
                  className="min-h-11 w-full rounded-md border border-[#E8DDC8]/25 bg-[#FFFDF5] px-3 text-sm text-[#244C3A] placeholder:text-[#49382C]/45 tabular-nums focus-visible:outline-[#C5A46D]"
                />
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-4 sm:col-span-3">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#FFFDF5] px-6 py-3 text-sm font-semibold text-[#244C3A] transition-colors hover:bg-[#C8E6C9]"
                >
                  {t('Check Available Slots')}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={buildWhatsAppLink(
                    language === 'ta'
                      ? `வணக்கம் ${BUSINESS.name}, ${quickDate ? `${quickDate} தேதிக்கு ` : ''}${quickVenue ? `${quickVenue} இடத்தில் ` : ''}கிடைக்கும் நேரங்களைத் தெரிவிக்கவும்.`
                      : `Vanakkam ${BUSINESS.name}, I would like to check availability${
                          quickDate ? ` for ${quickDate}` : ''
                        }${quickVenue ? ` at ${quickVenue}` : ''}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 text-sm font-medium text-[#C8E6C9] underline decoration-[#C5A46D] underline-offset-4 hover:text-[#FFFDF5]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('Enquire on WhatsApp')}
                </a>
              </div>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Section 11: Tamil End Card */}
      <TamilEndCard onCheckAvailability={() => onStartBooking()} />

      <Lightbox
        items={filteredGallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
