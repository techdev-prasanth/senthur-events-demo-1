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
import { ExternalLink, Instagram, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { REEL_SHOWCASE, type ReelShowcaseItem } from '../data/media';
import { ResilientImage } from './ResilientImage';
import { SectionHeading } from './SectionHeading';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';
import { useLanguage } from '../i18n';

// Deterministic floating confetti particles for a subtle carnival atmosphere
const CONFETTI_PARTICLES = [
  { top: '12%', left: '8%', size: 8, color: '#F6B93B', delay: 0, duration: 7, shape: 'rounded-sm rotate-45' },
  { top: '24%', left: '88%', size: 10, color: '#E5507A', delay: 1.2, duration: 8.5, shape: 'rounded-full' },
  { top: '65%', left: '6%', size: 7, color: '#48C9B0', delay: 0.6, duration: 6.5, shape: 'rounded-full' },
  { top: '78%', left: '92%', size: 9, color: '#F6B93B', delay: 2.1, duration: 9, shape: 'rounded-sm rotate-12' },
  { top: '42%', left: '4%', size: 6, color: '#F8A5C2', delay: 1.8, duration: 7.5, shape: 'rounded-sm rotate-45' },
  { top: '18%', left: '48%', size: 6, color: '#48C9B0', delay: 0.3, duration: 8, shape: 'rounded-full' },
  { top: '88%', left: '35%', size: 8, color: '#E5507A', delay: 1.5, duration: 7.2, shape: 'rounded-sm rotate-45' },
  { top: '52%', left: '96%', size: 7, color: '#F6B93B', delay: 2.5, duration: 6.8, shape: 'rounded-full' },
];

const STRING_BULBS = Array.from({ length: 14 }, (_, i) => i);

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

  // Enhanced 3D Tilt & Iridescent Carnival Spotlight physics
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 22, mass: 0.55 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 22, mass: 0.55 });

  const rotateX = useTransform(smoothY, [0, 1], [13, -13]);
  const rotateY = useTransform(smoothX, [0, 1], [-13, 13]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const spotlightBg = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(246,185,59,0.34) 0%, rgba(229,80,122,0.18) 28%, rgba(72,201,176,0.1) 48%, transparent 72%)`;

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

  // Cycle subtle carnival accent colors per card
  const accentShadows = [
    'hover:border-[#F6B93B]/80 hover:shadow-[0_38px_90px_-14px_rgba(246,185,59,0.32),0_0_32px_rgba(229,80,122,0.2)]',
    'hover:border-[#E5507A]/80 hover:shadow-[0_38px_90px_-14px_rgba(229,80,122,0.32),0_0_32px_rgba(246,185,59,0.18)]',
    'hover:border-[#48C9B0]/80 hover:shadow-[0_38px_90px_-14px_rgba(72,201,176,0.3),0_0_32px_rgba(246,185,59,0.18)]',
    'hover:border-[#F8A5C2]/80 hover:shadow-[0_38px_90px_-14px_rgba(248,165,194,0.32),0_0_32px_rgba(72,201,176,0.18)]',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 70, rotateX: 22, rotateY: index % 2 === 0 ? -8 : 8, scale: 0.88 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: index * 0.12,
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1300 }}
      className={`w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[23.5%] ${
        index % 2 === 1 ? 'lg:mt-12' : 'lg:mt-0'
      }`}
    >
      {/* Gentle idle 3D float wrapper */}
      <motion.div
        animate={
          prefersReducedMotion || isHovered
            ? undefined
            : { y: [0, index % 2 === 0 ? -8 : 8, 0] }
        }
        transition={{
          duration: 5 + index * 0.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformStyle: 'preserve-3d' }}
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
          className={`group relative aspect-[9/16] w-full overflow-hidden rounded-[1.85rem] border border-[#F6B93B]/30 bg-[#1B1022] shadow-[0_30px_75px_-16px_rgba(10,4,16,0.88),0_0_0_1px_rgba(255,255,255,0.06)] transition-[border-color,box-shadow] duration-500 ${
            accentShadows[index % accentShadows.length]
          }`}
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

          {/* Subtle warm plum vignette scrim */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C1C]/90 via-transparent to-[#160C1C]/35"
            aria-hidden="true"
          />

          {/* Dynamic 3D Iridescent Carnival Spotlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: spotlightBg }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-0 mix-blend-screen"
            />
          )}

          {/* Top-left floating index & live carnival equalizer */}
          <div
            style={{ transform: 'translateZ(34px)' }}
            className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full border border-[#F6B93B]/35 bg-[#1C0F24]/60 px-3 py-1 backdrop-blur-md"
          >
            <span className="font-mono text-[10px] font-bold tracking-widest text-[#F6B93B]">
              0{index + 1}
            </span>
            {playing && !prefersReducedMotion && (
              <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                {['#F6B93B', '#E5507A', '#48C9B0'].map((barColor, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.35 + i * 0.2, 1, 0.3, 0.7] }}
                    transition={{
                      duration: 0.65 + i * 0.14,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ backgroundColor: barColor }}
                    className="h-full w-[2.5px] origin-bottom rounded-full"
                  />
                ))}
              </span>
            )}
          </div>

          {/* Top right glassmorphic controls */}
          {item.videoUrl ? (
            <div
              style={{ transform: 'translateZ(42px)' }}
              className="absolute top-4 right-4 flex items-center gap-2"
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.86 }}
                type="button"
                onClick={togglePlay}
                aria-label={t(playing ? 'Pause reel' : 'Play reel')}
                title={t(playing ? 'Pause video' : 'Play video')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#1C0F24]/60 text-[#FFFDF5] backdrop-blur-md transition-colors hover:border-[#F6B93B] hover:bg-[#F6B93B] hover:text-[#160C1C]"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.86 }}
                type="button"
                onClick={toggleMute}
                aria-label={t(muted ? 'Unmute reel' : 'Mute reel')}
                title={t(muted ? 'Unmute video' : 'Mute video')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#1C0F24]/60 text-[#FFFDF5] backdrop-blur-md transition-colors hover:border-[#E5507A] hover:bg-[#E5507A] hover:text-white"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </motion.button>
            </div>
          ) : (
            <motion.a
              whileHover={{ scale: 1.1, rotate: 6 }}
              whileTap={{ scale: 0.88 }}
              style={{ transform: 'translateZ(42px)' }}
              href={item.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('View')} ${t(item.title)} ${t('on Instagram')}`}
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#1C0F24]/60 text-[#FFFDF5] backdrop-blur-md transition-colors hover:border-[#F6B93B] hover:bg-[#F6B93B] hover:text-[#160C1C]"
            >
              <ExternalLink className="h-4 w-4" />
            </motion.a>
          )}

          {playbackError ? (
            <p
              role="status"
              style={{ transform: 'translateZ(44px)' }}
              className="absolute top-16 right-4 rounded-lg border border-[#E5507A]/40 bg-[#1C0F24]/90 px-3 py-2 text-xs text-[#FFFDF5] backdrop-blur-md"
            >
              {t('Video unavailable. Please try again later.')}
            </p>
          ) : null}

          {/* Bottom festive shimmer hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#E5507A] via-[#F6B93B] to-[#48C9B0] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          />
        </motion.article>
      </motion.div>
    </motion.div>
  );
}

export function InstagramReelsCarousel() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden py-24 text-[#FFF9F0] lg:py-32"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, #2C1535 0%, #1C0E24 52%, #130A19 100%)',
      }}
    >
      {/* Subtle scene overlay */}
      <div className="pointer-events-none opacity-10 mix-blend-screen" aria-hidden="true">
        <WeddingSceneOverlay scene="floral" />
      </div>

      {/* Top Carnival Festoon String Lights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start justify-around px-2"
      >
        <div className="absolute inset-x-0 top-3 h-[1px] bg-gradient-to-r from-transparent via-[#F6B93B]/35 to-transparent" />
        {STRING_BULBS.map((bulb) => {
          const bulbColors = ['#F6B93B', '#E5507A', '#48C9B0', '#F8A5C2'];
          const color = bulbColors[bulb % bulbColors.length];
          const sag = Math.sin((bulb / (STRING_BULBS.length - 1)) * Math.PI) * 14;
          return (
            <motion.span
              key={bulb}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.35, 1, 0.45], scale: [0.9, 1.15, 0.9] }
              }
              transition={{
                duration: 2.2 + (bulb % 3) * 0.55,
                delay: bulb * 0.15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                marginTop: `${10 + sag}px`,
                backgroundColor: color,
                boxShadow: `0 0 12px ${color}, 0 0 24px ${color}80`,
              }}
              className="h-2 w-2 rounded-full"
            />
          );
        })}
      </div>

      {/* Carnival Ambient Background Elements */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {/* Subtle rotating carnival starburst halo */}
        <motion.div
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 h-[72rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.045]"
          style={{
            background:
              'repeating-conic-gradient(from 0deg, #F6B93B 0deg 6deg, transparent 6deg 18deg)',
            maskImage: 'radial-gradient(circle, black 15%, transparent 65%)',
            WebkitMaskImage: 'radial-gradient(circle, black 15%, transparent 65%)',
          }}
        />

        {/* Soft Marigold Glow */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 55, -25, 0], y: [0, -35, 25, 0], scale: [1, 1.12, 0.94, 1] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -left-32 h-[32rem] w-[32rem] rounded-full bg-[#F6B93B]/14 blur-[130px]"
        />

        {/* Soft Carnival Rose Glow */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, -45, 30, 0], y: [0, 45, -20, 0], scale: [1, 0.9, 1.14, 1] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-36 h-[34rem] w-[34rem] rounded-full bg-[#E5507A]/14 blur-[140px]"
        />

        {/* Subtle Teal Ground Glow */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 30, -30, 0], scale: [0.95, 1.1, 0.95] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-44 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[#48C9B0]/12 blur-[135px]"
        />

        {/* Floating Confetti Particles */}
        {!prefersReducedMotion &&
          CONFETTI_PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              animate={{
                y: [0, -28, 0],
                x: [0, idx % 2 === 0 ? 12 : -12, 0],
                rotate: [0, 180, 360],
                opacity: [0.22, 0.6, 0.22],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}66`,
              }}
              className={`absolute ${p.shape}`}
            />
          ))}

        {/* Perspective warm carnival floor grid */}
        <div
          className="absolute inset-x-0 bottom-0 h-64 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(246,185,59,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,80,122,0.18) 1px, transparent 1px)',
            backgroundSize: '46px 46px',
            transform: 'perspective(520px) rotateX(68deg)',
            transformOrigin: 'bottom',
            maskImage: 'linear-gradient(to top, black 18%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to top, black 18%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          {/* Warm cream & marigold typography */}
          <div className="[&_h2]:text-[#FFF9F0] [&_p]:text-[#EADCE8]/75 [&_span]:text-[#F6B93B]">
            <SectionHeading
              eyebrow="Follow Our Journey"
              title="Real Setups. Beautiful Celebrations."
            />
          </div>

          <motion.a
            whileHover={prefersReducedMotion ? undefined : { scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.95 }}
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex min-h-12 shrink-0 items-center gap-2.5 overflow-hidden rounded-full border border-[#F6B93B]/60 bg-gradient-to-r from-[#F6B93B]/15 via-[#E5507A]/15 to-[#48C9B0]/15 px-6 py-3 text-sm font-medium text-[#FDE39C] backdrop-blur-md transition-all hover:border-[#F6B93B] hover:from-[#F6B93B] hover:via-[#E5507A] hover:to-[#E5507A] hover:text-white hover:shadow-[0_0_32px_rgba(246,185,59,0.45)]"
          >
            <Instagram className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            {t('Follow')} {BUSINESS.instagramHandle}
          </motion.a>
        </div>

        <div className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-10 pt-6 lg:overflow-visible">
          {REEL_SHOWCASE.map((item, index) => (
            <ReelCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}