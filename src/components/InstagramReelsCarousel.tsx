import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ExternalLink, Instagram, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { REEL_SHOWCASE, type ReelShowcaseItem } from '../data/media';
import { ResilientImage } from './ResilientImage';
import { SectionHeading } from './SectionHeading';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';
import { useLanguage } from '../i18n';

function ReelCard({ item, index }: { item: ReelShowcaseItem; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.25 });
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playbackError, setPlaybackError] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { t } = useLanguage();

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
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -7 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        opacity: { delay: index * 0.08, duration: 0.55 },
        y: { delay: index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
      }}
      className="group relative aspect-[9/16] w-[76%] shrink-0 snap-start overflow-hidden rounded-xl bg-[#1A382A] sm:w-[42%] lg:w-[23.5%]"
    >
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
          className="h-full w-full object-cover"
        />
      ) : (
        <ResilientImage
          src={item.poster}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {/* Contrast scrim for caption readability */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12261C]/90 via-[#12261C]/15 to-transparent"
        aria-hidden="true"
      />

      {/* Top right controls: actual MP4 playback controls when videoUrl supplied */}
      {item.videoUrl ? (
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={t(playing ? 'Pause reel' : 'Play reel')}
            title={t(playing ? 'Pause video' : 'Play video')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#12261C]/70 text-[#FFFDF5] backdrop-blur-sm transition-colors hover:bg-[#244C3A]"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={t(muted ? 'Unmute reel' : 'Mute reel')}
            title={t(muted ? 'Unmute video' : 'Mute video')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#12261C]/70 text-[#FFFDF5] backdrop-blur-sm transition-colors hover:bg-[#244C3A]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      ) : (
        <a
          href={item.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('View')} ${t(item.title)} ${t('on Instagram')}`}
          className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#12261C]/65 text-[#FFFDF5] backdrop-blur-sm transition-colors hover:bg-[#244C3A]"
        >
          <ExternalLink className="h-4 w-4" />
        </a>
      )}

      {playbackError ? (
        <p
          role="status"
          className="absolute top-14 right-3 rounded bg-[#12261C]/80 px-3 py-2 text-xs text-[#FFFDF5]"
        >
          {t('Video unavailable. Please try again later.')}
        </p>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFDF5]">
        <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C8E6C9]">
          {t(item.category)}
          {item.isIllustrative ? ' · Preview' : ''}
        </p>
        <h3 className="font-display mt-1 text-xl font-semibold leading-snug">
          {t(item.title)}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-[#E8DDC8]/90">
          {t(item.caption)}
        </p>
      </div>
    </motion.article>
  );
}

export function InstagramReelsCarousel() {
  const { t } = useLanguage();

  return (
    <section className="relative isolate bg-[#FFFDF5] py-20 lg:py-28">
      <WeddingSceneOverlay scene="floral" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Follow Our Journey"
            title="Real Setups. Beautiful Celebrations."
            description="Watch highlights from Senthur Events and explore recent celebrations."
          />

          <a
            href={BUSINESS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md border border-[#244C3A]/20 px-5 py-2.5 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#EDF5EE]"
          >
            <Instagram className="h-4 w-4" />
            {t('Follow')} {BUSINESS.instagramHandle}
          </a>
        </div>

        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:overflow-visible">
          {REEL_SHOWCASE.map((item, index) => (
            <ReelCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
