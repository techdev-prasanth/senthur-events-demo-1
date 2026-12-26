import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageCircle, Play } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import { MEDIA_ASSETS } from '../data/media';
import { ResilientImage } from './ResilientImage';
import { AnimatedThaaliConnection, ThaamboolamPlate } from './TraditionalWeddingAnimations';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';
import { useLanguage } from '../i18n';

interface HeroSectionProps {
  onCheckAvailability: () => void;
  onExploreWork: () => void;
  onReplayIntro: () => void;
}

export function HeroSection({
  onCheckAvailability,
  onExploreWork,
  onReplayIntro,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { language, t } = useLanguage();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '12%']);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [1, prefersReducedMotion ? 1 : 1.045, prefersReducedMotion ? 1 : 1.02]
  );
  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [1, 1, prefersReducedMotion ? 1 : 0.65]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    ['0px', prefersReducedMotion ? '0px' : '-12px', prefersReducedMotion ? '0px' : '-56px']
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    [1, 1, prefersReducedMotion ? 1 : 0.24]
  );
  const thaamboolamY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0px', prefersReducedMotion ? '0px' : '-42px']
  );
  const thaamboolamScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 0.94]
  );
  const thaamboolamOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 0.4]
  );
  const thaaliY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0px', prefersReducedMotion ? '0px' : '-18px']
  );
  const thaaliRotate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, prefersReducedMotion ? 0 : 7]
  );

  return (
    <section
      ref={heroRef}
      className="relative isolate flex min-h-[92vh] items-end overflow-hidden bg-[#1A382A] pt-24 pb-14 sm:min-h-screen sm:pb-20"
    >
      {/* Background photograph: traditional Tamil wedding entrance pandhal */}
      <motion.div
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <ResilientImage
          src={MEDIA_ASSETS.heroBackground}
          srcSet={MEDIA_ASSETS.heroBackgroundSrcSet}
          sizes="100vw"
          alt="Traditional Tamil wedding mandap decorated with colorful flower garlands and brass lamps in a lush garden"
          loading="eager"
          fetchPriority="high"
          width={1200}
          height={871}
          titleFallback="Senthur Events — Traditional Tamil Wedding Entrance"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrim so ivory serif typography achieves crisp WCAG AA contrast */}
      {/* <div
        className="absolute inset-0 bg-gradient-to-t from-[#12261C]/92 via-[#1A382A]/52 to-[#12261C]/35"
        aria-hidden="true"
      /> */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#12261C]/70 via-[#12261C]/20 to-transparent"
        aria-hidden="true"
      />
      <WeddingSceneOverlay scene="entrance" />

      <motion.div
        style={{ y: thaamboolamY, scale: thaamboolamScale, opacity: thaamboolamOpacity }}
        className="absolute right-8 bottom-10 z-10 hidden w-[min(26vw,320px)] xl:block"
      >
        <ThaamboolamPlate className="w-full" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8"
      >
        <div className="max-w-3xl">
          {/* <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.22em] uppercase text-[#C8E6C9]"
          >
            <span>{t('Weddings')}</span>
            <span aria-hidden="true" className="text-[#C5A46D]">·</span>
            <span>{t('Celebrations')}</span>
            <span aria-hidden="true" className="text-[#C5A46D]">·</span>
            <span>{t('Grand Events')}</span>
          </motion.div> */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-display mt-5 text-[clamp(2.6rem,5.4vw,4.9rem)] font-semibold leading-[1.03] tracking-[-0.02em] text-[#FFFDF5]"
          >
            {t('Your Dream Wedding, Beautifully Managed.')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 max-w-xl text-base leading-[1.7] text-[#E8DDC8] sm:text-[17px]"
          >
            {t('Senthur Events specializes in wedding planning, traditional decorations, venue styling, and seamless event coordination in Erode.')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onCheckAvailability}
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#FFFDF5] px-6 py-3 text-sm font-semibold text-[#244C3A] transition-colors duration-200 hover:bg-[#C8E6C9]"
            >
              {t('Check Wedding Availability')}
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex min-h-12 items-center rounded-md border border-[#FFFDF5]/50 px-6 py-3 text-sm font-medium text-[#FFFDF5] transition-colors duration-200 hover:border-[#FFFDF5] hover:bg-[#FFFDF5]/10"
            >
              {t('Explore Our Work')}
            </button>

            <a
              href={buildWhatsAppLink(
                language === 'ta'
                  ? 'வணக்கம் செந்தூர் ஈவென்ட்ஸ், திருமண மேலாண்மை மற்றும் தேதி கிடைப்பது குறித்து விசாரிக்க விரும்புகிறேன்.'
                  : 'Vanakkam Senthur Events, I would like to enquire about wedding management and date availability.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 px-2 py-2 text-sm font-medium text-[#C8E6C9] underline decoration-[#C5A46D]/70 underline-offset-4 transition-colors hover:text-[#FFFDF5]"
            >
              <MessageCircle className="h-4 w-4" />
              {t('Enquire on WhatsApp')}
            </a>
          </motion.div>

          {/* Subtle Tamil wedding tagline anchor */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#FFFDF5]/20 pt-5 text-sm text-[#E8DDC8]"
          >
            <span className="flex items-center gap-2.5">
              <motion.span style={{ y: thaaliY, rotate: thaaliRotate }} className="inline-flex">
                <AnimatedThaaliConnection className="h-6 w-9" />
              </motion.span>
              <span className="font-serif-support italic">
                {language === 'ta' ? BUSINESS.tamilTagline : BUSINESS.tagline}
              </span>
            </span>
            <span aria-hidden="true" className="hidden text-[#C5A46D] sm:inline">·</span>
            <span className="text-xs tracking-wide text-[#C8E6C9]">{BUSINESS.cityShort}</span>
            <button
              type="button"
              onClick={onReplayIntro}
              className="ml-auto inline-flex items-center gap-1.5 text-xs text-[#E8DDC8]/80 transition-colors hover:text-[#FFFDF5]"
            >
              <Play className="h-3 w-3" />
              {t('Replay Intro')}
            </button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
