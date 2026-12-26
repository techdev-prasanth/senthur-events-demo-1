import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import {
  ExternalLink,
  Instagram,
  Pause,
  PictureInPicture2,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import {
  getImageKitVideoUrl,
  REEL_SHOWCASE,
  type ReelShowcaseItem,
} from '../data/media';
import { ResilientImage } from './ResilientImage';
import { SectionHeading } from './SectionHeading';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';
import { useLanguage } from '../i18n';

// Deterministic floating confetti particles (rendered only on desktop)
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

type PipVideoElement = HTMLVideoElement & {
  requestPictureInPicture?: () => Promise<PictureInPictureWindow>;
  webkitSupportsPresentationMode?: (mode: 'picture-in-picture' | 'inline') => boolean;
  webkitSetPresentationMode?: (mode: 'picture-in-picture' | 'inline') => void;
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px), (pointer: coarse)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isMobile;
}

function preloadReelPosters(items: ReelShowcaseItem[]) {
  if (typeof window === 'undefined') return;
  items.forEach((item, idx) => {
    if (!item.poster) return;
    const img = new Image();
    img.decoding = 'async';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority =
        idx === 0 ? 'high' : 'low';
    }
    img.src = item.poster;
  });
}

interface ReelCardProps {
  item: ReelShowcaseItem;
  index: number;
  isMuted: boolean;
  isMobile: boolean;
  onToggleMute: (id: string, video: HTMLVideoElement | null) => void;
}

function ReelCard({ item, index, isMuted, isMobile, onToggleMute }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.35 });
  const [playing, setPlaying] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [isPip, setIsPip] = useState(false);
  const [pipSupported, setPipSupported] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [useRawFallback, setUseRawFallback] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clickZoomed, setClickZoomed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

  const disableHeavyFX = prefersReducedMotion || isMobile;
  const isZoomed = hovered || clickZoomed;
  const isPriorityCard = index < 2;

  const quality = item.videoQuality ?? '720p';
  const transformedVideoUrl = item.videoUrl
    ? getImageKitVideoUrl(item.videoUrl, quality)
    : '';
  const activeVideoSrc = useRawFallback ? item.videoUrl : transformedVideoUrl;

  useEffect(() => {
    setUseRawFallback(false);
    setVideoReady(false);
    setPlaybackError(false);
  }, [item.videoUrl, quality]);

  // Detect Picture-in-Picture support (including Safari WebKit presentation mode)
  useEffect(() => {
    const video = videoRef.current as PipVideoElement | null;
    if (!video) return;

    const standardPip =
      typeof document !== 'undefined' &&
      Boolean(document.pictureInPictureEnabled) &&
      typeof video.requestPictureInPicture === 'function';
    const webkitPip =
      typeof video.webkitSupportsPresentationMode === 'function' &&
      video.webkitSupportsPresentationMode('picture-in-picture');

    setPipSupported(standardPip || webkitPip);

    const onEnterPip = () => setIsPip(true);
    const onLeavePip = () => setIsPip(false);

    video.addEventListener('enterpictureinpicture', onEnterPip);
    video.addEventListener('leavepictureinpicture', onLeavePip);
    return () => {
      video.removeEventListener('enterpictureinpicture', onEnterPip);
      video.removeEventListener('leavepictureinpicture', onLeavePip);
    };
  }, []);

  // Sync video muted state without overriding user unmute
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  // Play/pause based on visibility (keep playing if currently in PiP)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if ((!isInView && !isPip) || prefersReducedMotion) {
      video.pause();
      return;
    }

    // Autoplay rejection is normal browser policy, not a broken video error
    video.play().catch(() => {
      if (!video.muted) {
        video.muted = true;
        void video.play().catch(() => {});
      }
    });
  }, [isInView, isPip, prefersReducedMotion]);

  const handleMediaClick = (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setClickZoomed((prev) => !prev);

    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {
        if (vid.error) setPlaybackError(true);
      });
    } else {
      vid.pause();
    }
  };

  const togglePlay = (e?: MouseEvent) => {
    e?.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {
        if (vid.error) setPlaybackError(true);
      });
    } else {
      vid.pause();
    }
  };

  const handleMuteClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onToggleMute(item.id, videoRef.current);
  };

  const handleTogglePip = async (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const vid = videoRef.current as PipVideoElement | null;
    if (!vid) return;

    try {
      if (document.pictureInPictureElement === vid) {
        await document.exitPictureInPicture();
        setIsPip(false);
        return;
      }

      if (typeof vid.requestPictureInPicture === 'function') {
        if (vid.paused) {
          await vid.play().catch(() => {});
        }
        await vid.requestPictureInPicture();
        setIsPip(true);
        return;
      }

      if (typeof vid.webkitSetPresentationMode === 'function') {
        const nextMode = isPip ? 'inline' : 'picture-in-picture';
        vid.webkitSetPresentationMode(nextMode);
        setIsPip(!isPip);
      }
    } catch {
      if (vid.error) setPlaybackError(true);
    }
  };

  const accentShadows = [
    'hover:border-[#F6B93B]/80 hover:shadow-[0_28px_65px_-14px_rgba(246,185,59,0.28)]',
    'hover:border-[#E5507A]/80 hover:shadow-[0_28px_65px_-14px_rgba(229,80,122,0.28)]',
    'hover:border-[#48C9B0]/80 hover:shadow-[0_28px_65px_-14px_rgba(72,201,176,0.26)]',
    'hover:border-[#F8A5C2]/80 hover:shadow-[0_28px_65px_-14px_rgba(248,165,194,0.28)]',
  ];

  const zoomClass = prefersReducedMotion
    ? ''
    : isZoomed
      ? 'scale-[1.07]'
      : 'scale-100';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        delay: disableHeavyFX ? 0 : index * 0.08,
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[23.5%] ${
        index % 2 === 1 ? 'lg:mt-12' : 'lg:mt-0'
      }`}
    >
      <article
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => {
          setHovered(false);
          setClickZoomed(false);
        }}
        className={`group relative aspect-[9/16] w-full overflow-hidden rounded-[1.85rem] border bg-[#1B1022] shadow-[0_18px_40px_-12px_rgba(10,4,16,0.75)] transition-[border-color,box-shadow] duration-300 ${
          isZoomed ? 'border-[#F6B93B]/80' : 'border-[#F6B93B]/30'
        } ${accentShadows[index % accentShadows.length]}`}
      >
        {/* Fast poster layer: paints immediately and crossfades out once video plays */}
        {item.poster && (
          <img
            src={item.poster}
            alt={item.title}
            loading={isPriorityCard ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            onClick={handleMediaClick}
            className={`pointer-events-none absolute inset-0 z-[1] h-full w-full object-cover transition-all duration-300 ease-out ${zoomClass} ${
              item.videoUrl && videoReady && playing ? 'opacity-0' : 'opacity-100'
            }`}
          />
        )}

        {/* Media Layer — 720p/1080p transform with raw MP4 fallback */}
        {item.videoUrl ? (
          <video
            key={`${item.id}-${useRawFallback ? 'raw' : quality}`}
            ref={videoRef}
            poster={item.poster}
            muted={isMuted}
            playsInline
            loop
            disablePictureInPicture={false}
            preload={isPriorityCard || isInView ? 'metadata' : 'none'}
            onClick={handleMediaClick}
            onLoadStart={() => setPlaybackError(false)}
            onLoadedData={() => setVideoReady(true)}
            onCanPlay={() => {
              setVideoReady(true);
              setPlaybackError(false);
            }}
            onPlay={() => {
              setPlaying(true);
              setVideoReady(true);
              setPlaybackError(false);
            }}
            onPause={() => setPlaying(false)}
            onError={() => {
              if (!useRawFallback && item.videoUrl) {
                setUseRawFallback(true);
                setPlaybackError(false);
                return;
              }
              if (videoRef.current?.error) {
                setPlaybackError(true);
              }
            }}
            className={`relative h-full w-full cursor-pointer object-cover transition-transform duration-500 ease-out ${zoomClass}`}
          >
            <source src={activeVideoSrc} type="video/mp4" />
            {!useRawFallback && item.videoUrl && (
              <source src={item.videoUrl} type="video/mp4" />
            )}
          </video>
        ) : (
          <div onClick={handleMediaClick} className="h-full w-full cursor-pointer">
            <ResilientImage
              src={item.poster}
              alt={item.title}
              className={`h-full w-full object-cover transition-transform duration-500 ease-out will-change-transform ${zoomClass}`}
            />
          </div>
        )}

        {/* Subtle warm plum vignette scrim */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#160C1C]/90 via-transparent to-[#160C1C]/35"
          aria-hidden="true"
        />

        {/* Top-left floating index & live carnival equalizer */}
        <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-[#F6B93B]/35 bg-[#1C0F24]/80 px-3 py-1 lg:bg-[#1C0F24]/60 lg:backdrop-blur-md">
          <span className="font-mono text-[10px] font-bold tracking-widest text-[#F6B93B]">
            0{index + 1}
          </span>
          {playing && !prefersReducedMotion && !disableHeavyFX && (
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

        {/* Top right controls (Play/Pause, Mute/Unmute, PiP) */}
        {item.videoUrl ? (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={t(playing ? 'Pause reel' : 'Play reel')}
              title={t(playing ? 'Pause video' : 'Play video')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#1C0F24]/80 text-[#FFFDF5] active:scale-90 lg:h-9 lg:w-9 lg:bg-[#1C0F24]/60 lg:backdrop-blur-md lg:transition-colors lg:hover:border-[#F6B93B] lg:hover:bg-[#F6B93B] lg:hover:text-[#160C1C]"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleMuteClick}
              aria-label={t(isMuted ? 'Unmute reel' : 'Mute reel')}
              title={t(isMuted ? 'Unmute video' : 'Mute video')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#1C0F24]/80 text-[#FFFDF5] active:scale-90 lg:h-9 lg:w-9 lg:bg-[#1C0F24]/60 lg:backdrop-blur-md lg:transition-colors lg:hover:border-[#E5507A] lg:hover:bg-[#E5507A] lg:hover:text-white"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            {pipSupported && (
              <button
                type="button"
                onClick={handleTogglePip}
                aria-label={t(isPip ? 'Exit Picture-in-Picture' : 'Picture-in-Picture')}
                title={t(isPip ? 'Exit Picture-in-Picture' : 'Picture-in-Picture')}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border active:scale-90 lg:h-9 lg:w-9 lg:backdrop-blur-md lg:transition-colors ${
                  isPip
                    ? 'border-[#48C9B0] bg-[#48C9B0] text-[#160C1C]'
                    : 'border-white/25 bg-[#1C0F24]/80 text-[#FFFDF5] lg:bg-[#1C0F24]/60 lg:hover:border-[#48C9B0] lg:hover:bg-[#48C9B0] lg:hover:text-[#160C1C]'
                }`}
              >
                <PictureInPicture2 className="h-4 w-4" />
              </button>
            )}
          </div>
        ) : (
          <a
            href={item.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t('View')} ${t(item.title)} ${t('on Instagram')}`}
            className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#1C0F24]/80 text-[#FFFDF5] active:scale-90 lg:h-9 lg:w-9 lg:bg-[#1C0F24]/60 lg:backdrop-blur-md lg:transition-colors lg:hover:border-[#F6B93B] lg:hover:bg-[#F6B93B] lg:hover:text-[#160C1C]"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}

        {playbackError ? (
          <button
            type="button"
            onClick={() => {
              setPlaybackError(false);
              setUseRawFallback(false);
              videoRef.current?.load();
              void videoRef.current?.play().catch(() => {});
            }}
            className="absolute bottom-4 left-4 z-20 rounded-lg border border-[#E5507A]/50 bg-[#1C0F24]/90 px-3 py-1.5 text-xs text-[#FFFDF5]"
          >
            {t('Video unavailable. Tap to retry.')}
          </button>
        ) : null}

        {/* Bottom festive shimmer hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-gradient-to-r from-[#E5507A] via-[#F6B93B] to-[#48C9B0] opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        />
      </article>
    </motion.div>
  );
}

export function InstagramReelsCarousel() {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [unmutedReelId, setUnmutedReelId] = useState<string | null>(null);

  const disableHeavyFX = prefersReducedMotion || isMobile;

  useEffect(() => {
    preloadReelPosters(REEL_SHOWCASE);
  }, []);

  // Single-active unmute: toggling one reel mutes the others synchronously for mobile browsers
  const handleToggleMute = (id: string, video: HTMLVideoElement | null) => {
    const willUnmute = unmutedReelId !== id;

    if (video) {
      video.muted = !willUnmute;
      if (willUnmute && video.paused) {
        void video.play().catch(() => {});
      }
    }

    setUnmutedReelId(willUnmute ? id : null);
  };

  return (
    <section
      className="relative isolate overflow-hidden py-20 text-[#FFF9F0] lg:py-32"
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
          return disableHeavyFX ? (
            <span
              key={bulb}
              style={{
                marginTop: `${10 + sag}px`,
                backgroundColor: color,
                boxShadow: `0 0 8px ${color}99`,
              }}
              className="h-2 w-2 rounded-full opacity-85"
            />
          ) : (
            <motion.span
              key={bulb}
              animate={{ opacity: [0.35, 1, 0.45], scale: [0.9, 1.15, 0.9] }}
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
        {disableHeavyFX ? (
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 10% 10%, rgba(246,185,59,0.12) 0%, transparent 45%), radial-gradient(circle at 90% 40%, rgba(229,80,122,0.12) 0%, transparent 45%), radial-gradient(circle at 40% 95%, rgba(72,201,176,0.1) 0%, transparent 45%)',
            }}
          />
        ) : (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/2 left-1/2 h-[72rem] w-[72rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.045]"
              style={{
                background:
                  'repeating-conic-gradient(from 0deg, #F6B93B 0deg 6deg, transparent 6deg 18deg)',
                maskImage: 'radial-gradient(circle, black 15%, transparent 65%)',
                WebkitMaskImage: 'radial-gradient(circle, black 15%, transparent 65%)',
              }}
            />
            <motion.div
              animate={{ x: [0, 55, -25, 0], y: [0, -35, 25, 0], scale: [1, 1.12, 0.94, 1] }}
              transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-36 -left-32 h-[32rem] w-[32rem] rounded-full bg-[#F6B93B]/14 blur-[130px]"
            />
            <motion.div
              animate={{ x: [0, -45, 30, 0], y: [0, 45, -20, 0], scale: [1, 0.9, 1.14, 1] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/3 -right-36 h-[34rem] w-[34rem] rounded-full bg-[#E5507A]/14 blur-[140px]"
            />
            <motion.div
              animate={{ x: [0, 30, -30, 0], scale: [0.95, 1.1, 0.95] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-44 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[#48C9B0]/12 blur-[135px]"
            />
            {CONFETTI_PARTICLES.map((p, idx) => (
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
          </>
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <div className="[&_h2]:text-[#FFF9F0] [&_p]:text-[#EADCE8]/75 [&_span]:text-[#F6B93B]">
            <SectionHeading
              eyebrow="Follow Our Journey"
              title="Real Setups. Beautiful Celebrations."
            />
          </div>

          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex min-h-12 shrink-0 items-center gap-2.5 overflow-hidden rounded-full border border-[#F6B93B]/60 bg-gradient-to-r from-[#F6B93B]/15 via-[#E5507A]/15 to-[#48C9B0]/15 px-6 py-3 text-sm font-medium text-[#FDE39C] transition-all active:scale-95 lg:backdrop-blur-md lg:hover:border-[#F6B93B] lg:hover:from-[#F6B93B] lg:hover:via-[#E5507A] lg:hover:to-[#E5507A] lg:hover:text-white lg:hover:shadow-[0_0_32px_rgba(246,185,59,0.45)]"
          >
            <Instagram className="h-4 w-4 transition-transform duration-300 lg:group-hover:rotate-12 lg:group-hover:scale-110" />
            {t('Follow')} {BUSINESS.instagramHandle}
          </a>
        </div>

        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-8 pt-4 lg:mt-14 lg:gap-6 lg:overflow-visible lg:pb-10 lg:pt-6">
          {REEL_SHOWCASE.map((item, index) => (
            <ReelCard
              key={item.id}
              item={item}
              index={index}
              isMuted={unmutedReelId !== item.id}
              isMobile={isMobile}
              onToggleMute={handleToggleMute}
            />
          ))}
        </div>
      </div>
    </section>
  );
}