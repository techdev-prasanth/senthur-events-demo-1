import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BUSINESS } from '../data/business';
import { ThaaliEmblem, VaazhaiMaramArt } from './TamilMotifs';
import { WelcomeHands } from './TraditionalWeddingAnimations';
import { useLanguage } from '../i18n';

interface TaglineRevealProps {
  onComplete: () => void;
}

/**
 * Brief, cinematic opening sequence inspired by a traditional Tamil wedding
 * entrance assembly culminating in a controlled boom reveal of the brand tagline.
 */
export function TaglineReveal({ onComplete }: TaglineRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const { language, t } = useLanguage();

  useEffect(() => {
    const duration = prefersReducedMotion ? 1200 : 3300;
    const timer = window.setTimeout(onComplete, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#1A382A] text-[#FFFDF5]"
      role="dialog"
      aria-label={t('Senthur Events traditional welcome')}
    >
      <WelcomeHands />

      {/* Subtle botanical framing drawn from left & right */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 0.29, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -bottom-6 -left-6 hidden text-[#C8E6C9] sm:block"
      >
        <VaazhaiMaramArt className="h-72 w-40 lg:h-96 lg:w-52" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 0.29, x: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -right-6 -bottom-6 hidden text-[#C8E6C9] sm:block"
      >
        <VaazhaiMaramArt className="h-72 w-40 lg:h-96 lg:w-52" flip />
      </motion.div>

      {/* Brief controlled woven-green & antique-gold impact ring behind tagline */}
      {!prefersReducedMotion ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.55 }}
          animate={{ opacity: [0, 0.5, 0], scale: [0.55, 1.35, 1.6] }}
          transition={{ delay: 0.85, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute h-72 w-72 rounded-full border border-[#C5A46D] sm:h-96 sm:w-96"
          aria-hidden="true"
        />
      ) : null}

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Connected Thaali entrance */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex flex-col items-center justify-center"
        >
          <ThaaliEmblem className="h-10 w-16" stroke="#C5A46D" accent="#FFFDF5" />
          <p className="mt-2.5 text-xs font-medium tracking-[0.28em] uppercase text-[#C8E6C9]">
            {BUSINESS.name}
          </p>
        </motion.div>

        {/* Drawing ornamental line */}
        <div className="mx-auto mb-7 flex items-center justify-center">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-44 bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent sm:w-64"
          />
        </div>

        {/* A brief Vanakkam welcome dissolves into the existing homepage. */}
        <motion.h1
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.24, y: 6 }
          }
          animate={
            prefersReducedMotion
              ? { opacity: 1 }
              : {
                  opacity: 1,
                  scale: [1.24, 0.97, 1.01, 1],
                  x: [0, -3, 3, -1, 0],
                  y: [6, 0, 0, 0, 0],
                }
          }
          transition={{
            delay: prefersReducedMotion ? 0.1 : 0.82,
            duration: prefersReducedMotion ? 0.45 : 0.58,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="font-display text-[clamp(2.2rem,5.2vw,4.5rem)] font-semibold leading-[1.08] tracking-tight text-[#FFFDF5]"
        >
          {language === 'ta' ? t('Vanakkam') : t('Welcome')}
        </motion.h1>



<motion.p
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: prefersReducedMotion ? 0.2 : 1.25,
    duration: 0.55,
  }}
  className={`mt-4 w-full max-w-full text-balance leading-tight text-[#E8DDC8] ${
    language === 'ta'
      ? 'font-tamil text-[clamp(1.5rem,4.5vw,5rem)] font-bold tracking-normal sm:whitespace-nowrap sm:text-[clamp(1.5rem,3.5vw,4.5rem)]'
      : 'font-serif text-[clamp(1.85rem,5.2vw,5.5rem)] font-semibold italic tracking-[-0.02em] sm:whitespace-nowrap sm:text-[clamp(1.5rem,3.2vw,4rem)]'
  }`}
>
  {language === 'ta' ? BUSINESS.tamilTagline : BUSINESS.tagline}
</motion.p>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: prefersReducedMotion ? 0.25 : 1.5, duration: 0.6 }}
          className="font-tamil mt-5 text-base font-medium text-[#C8E6C9] sm:text-lg"
        >
          {language === 'ta'
            ? BUSINESS.tamilSubtitle
            : t('Your celebration, our responsibility.')}
        </motion.p>
      </div>

      {/* Zero-latency skip control */}
      <button
        type="button"
        onClick={onComplete}
        className="absolute right-6 bottom-6 rounded-md border border-[#E8DDC8]/30 px-4 py-2 text-xs font-medium text-[#FFFDF5]/90 transition-colors hover:border-[#FFFDF5] hover:bg-[#244C3A]"
      >
        {t('Skip Welcome')}
      </button>
    </motion.div>
  );
}
