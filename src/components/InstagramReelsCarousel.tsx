import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ExternalLink, Instagram, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { REEL_SHOWCASE, type ReelShowcaseItem } from '../data/media';
import { ResilientImage } from './ResilientImage';
import { SectionHeading } from './SectionHeading';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';
import { useLanguage } from '../i18n';

function ReelCard({ item, index }: { item: ReelShowcaseItem; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.25 });
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playbackError, setPlaybackError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  // 3D Tilt & Cursor Spotlight physics
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const spotlightBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(212,175,55,0.28) 0%, rgba(255,255,255,0.06) 28%, transparent 65%)`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!isInView || prefersReducedMotion) {
      video.pause();
      return;
    }

    video.muted = true;
    void video.play().catch(() => setPlaybackError(true));
  }, [isInView, prefersReducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => setPlaybackError(true));
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 18, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: index * 0.11,
        duration: 0.85,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1200 }}
      className={`w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[23.5%] ${
        index % 2 === 1 ? 'lg:mt-10' : 'lg:mt-0'
      }`}
    >
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="group relative aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] border border-[#D4AF37]/25 bg-[#0E1311] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)] transition-[border-color,box-shadow] duration-500 hover:border-[#D4AF37]/75 hover:shadow-[0_35px_90px_-12px_rgba(212,175,55,0.28),0_0_30px_rgba(212,175,55,0.14)]"
      >
        {/* Media Layer */}
        {item.videoUrl ? (
          <video
            ref={videoRef}
            src={item.videoUrl}
            poster={item.poster}
            muted={muted}
            playsInline
            loop
            autoPlay={isInView && !prefersReducedMotion}
            preload={isInView ? 'metadata' : 'none'}
            onClick={togglePlay}
            onPlay={() => {
              setPlaying(true);
              setPlaybackError(false);
            }}
            onPause={() => setPlaying(false)}
            onError={() => setPlaybackError(true)}
            className="h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <ResilientImage
            src={item.poster}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        )}

        {/* Cinematic vignette scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050706] via-[#050706]/25 to-[#050706]/30"
          aria-hidden="true"
        />

        {/* Dynamic 3D Cursor Spotlight Sheen */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
          />
        )}

        {/* Top-left floating index & live equalizer */}
        <div
          style={{ transform: 'translateZ(28px)' }}
          className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 backdrop-blur-md"
        >
          <span className="font-mono text-[10px] font-semibold tracking-widest text-[#F3D77E]">
            0{index + 1}
          </span>
          {playing && !prefersReducedMotion && (
            <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
              {[0.4, 0.9, 0.6].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ scaleY: [h, 1, 0.35, h] }}
                  transition={{
                    duration: 0.75 + i * 0.15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-full w-[2px] origin-bottom rounded-full bg-[#F3D77E]"
                />
              ))}
            </span>
          )}
        </div>

        {/* Top right glassmorphic controls */}
        {item.videoUrl ? (
          <div
            style={{ transform: 'translateZ(36px)' }}
            className="absolute top-4 right-4 flex items-center gap-2"
          >
            <motion.button
              whileTap={{ scale: 0.88 }}
              type="button"
              onClick={togglePlay}
              aria-label={t(playing ? 'Pause reel' : 'Play reel')}
              title={t(playing ? 'Pause video' : 'Play video')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-[#FFFDF5] backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080A09]"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.88 }}
              type="button"
              onClick={toggleMute}
              aria-label={t(muted ? 'Unmute reel' : 'Mute reel')}
              title={t(muted ? 'Unmute video' : 'Mute video')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-[#FFFDF5] backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080A09]"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </motion.button>
          </div>
        ) : (
          <motion.a
            whileTap={{ scale: 0.88 }}
            style={{ transform: 'translateZ(36px)' }}
            href={item.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('View')} ${t(item.title)} ${t('on Instagram')}`}
            className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-[#FFFDF5] backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#080A09]"
          >
            <ExternalLink className="h-4 w-4" />
          </motion.a>
        )}

        {playbackError ? (
          <p
            role="status"
            style={{ transform: 'translateZ(40px)' }}
            className="absolute top-16 right-4 rounded-lg border border-red-400/30 bg-black/85 px-3 py-2 text-xs text-[#FFFDF5] backdrop-blur-md"
          >
            {t('Video unavailable. Please try again later.')}
          </p>
        ) : null}

        {/* Floating 3D Caption Panel */}
        {/* <div
          style={{ transform: 'translateZ(42px)' }}
          className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/45 p-4 text-[#FFFDF5] backdrop-blur-md transition-colors duration-300 group-hover:border-[#D4AF37]/40 group-hover:bg-black/60"
        >
          <p className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F3D77E]">
            <Sparkles className="h-3 w-3 shrink-0" />
            <span>
              {t(item.category)}
              {item.isIllustrative ? ' · Preview' : ''}
            </span>
          </p>
          <h3 className="font-display mt-1.5 text-lg font-semibold leading-snug tracking-tight text-white">
            {t(item.title)}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-white/75">
            {t(item.caption)}
          </p>
        </div> */}

        {/* Bottom shimmer hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </motion.article>
    </motion.div>
  );
}

export function InstagramReelsCarousel() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#080A09] py-24 text-[#FFFDF5] lg:py-32">
      {/* Subtle dark-mode tinted scene overlay */}
      <div className="pointer-events-none opacity-15 mix-blend-screen" aria-hidden="true">
        <WeddingSceneOverlay scene="floral" />
      </div>

      {/* Animated ambient aurora lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 60, -20, 0],
                  y: [0, -40, 30, 0],
                  scale: [1, 1.15, 0.95, 1],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 h-[34rem] w-[34rem] rounded-full bg-[#D4AF37]/15 blur-[130px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -50, 30, 0],
                  y: [0, 50, -30, 0],
                  scale: [1, 0.92, 1.12, 1],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-40 -bottom-40 h-[36rem] w-[36rem] rounded-full bg-[#1E523B]/35 blur-[140px]"
        />
        {/* Perspective grid floor */}
        <div
          className="absolute inset-x-0 bottom-0 h-64 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(212,175,55,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.22) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            transform: 'perspective(500px) rotateX(68deg)',
            transformOrigin: 'bottom',
            maskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          {/* Invert SectionHeading colors for obsidian backdrop */}
          <div className="[&_h2]:text-[#FFFDF5] [&_p]:text-[#E8DDC8]/75 [&_span]:text-[#F3D77E]">
            <SectionHeading
              eyebrow="Follow Our Journey"
              title="Real Setups. Beautiful Celebrations."
              // description="Watch highlights from Senthur Events and explore recent celebrations."
            />
          </div>

          <motion.a
            whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex min-h-12 shrink-0 items-center gap-2.5 overflow-hidden rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 px-6 py-3 text-sm font-medium text-[#F3D77E] backdrop-blur-md transition-colors hover:bg-[#D4AF37] hover:text-[#080A09] hover:shadow-[0_0_28px_rgba(212,175,55,0.45)]"
          >
            <Instagram className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
            {t('Follow')} {BUSINESS.instagramHandle}
          </motion.a>
        </div>

        <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-8 pt-4 lg:overflow-visible">
          {REEL_SHOWCASE.map((item, index) => (
            <ReelCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}