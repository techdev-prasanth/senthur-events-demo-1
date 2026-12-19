import { motion, useReducedMotion } from 'framer-motion';
import { CalendarCheck, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { KolamBorderPattern, ThaaliEmblem, VaazhaiMaramArt } from './TamilMotifs';
import { useLanguage } from '../i18n';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';

interface TamilEndCardProps {
  onCheckAvailability: () => void;
}

export function TamilEndCard({ onCheckAvailability }: TamilEndCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const { language, t } = useLanguage();

  return (
    <section className="relative isolate overflow-hidden bg-woven-leaf text-[#244C3A]">
      <KolamBorderPattern className="h-7 w-full text-[#C5A46D]" />
      <WeddingSceneOverlay scene="closing" />

      {/* Botanical banana tree framing on sides */}
      <div
        className="pointer-events-none absolute -bottom-8 -left-4 hidden text-[#6F9674]/30 md:block"
        aria-hidden="true"
      >
        <VaazhaiMaramArt className="h-72 w-40 lg:h-96 lg:w-52" />
      </div>
      <div
        className="pointer-events-none absolute -right-4 -bottom-8 hidden text-[#6F9674]/30 md:block"
        aria-hidden="true"
      >
        <VaazhaiMaramArt className="h-72 w-40 lg:h-96 lg:w-52" flip />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        {/* Connected Thaali drawing line */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center justify-center gap-4"
          aria-hidden="true"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-16 origin-right bg-[#C5A46D] sm:w-28"
          />
          <ThaaliEmblem className="h-9 w-14 shrink-0" stroke="#C5A46D" accent="#244C3A" />
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="h-px w-16 origin-left bg-[#C5A46D] sm:w-28"
          />
        </motion.div>

        {/* Subtle boom ring accent */}
        <div className="relative inline-block">
          {!prefersReducedMotion ? (
            <motion.span
              initial={{ opacity: 0, scale: 0.65 }}
              whileInView={{ opacity: [0, 0.45, 0], scale: [0.65, 1.25, 1.45] }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: 0.18, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[#6F9674]"
              aria-hidden="true"
            />
          ) : null}

          <motion.h2
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 1.16, y: 8 }
            }
            whileInView={
              prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: [1.16, 0.98, 1],
                    y: [8, 0, 0],
                  }
            }
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: prefersReducedMotion ? 0.45 : 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="font-tamil text-[clamp(1.75rem,4vw,3.15rem)] font-bold leading-[1.35] text-[#244C3A]"
          >
            {language === 'ta' ? BUSINESS.tamilTagline : t('Your celebration, our responsibility.')}
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="font-tamil mt-5 text-base font-medium text-[#49382C] sm:text-lg"
        >
          {language === 'ta'
            ? BUSINESS.tamilSubtitle
            : t('We will plan your wedding and celebration beautifully.')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: 0.38, duration: 0.6 }}
          className="mt-10"
        >
          <p className="font-display text-3xl font-semibold tracking-[0.06em] uppercase text-[#244C3A]">
            {BUSINESS.name}
          </p>
          <a
            href={BUSINESS.telHref}
            className="mt-2 inline-block text-lg font-medium text-[#49382C] tabular-nums hover:text-[#244C3A]"
          >
            {BUSINESS.phoneDisplay}
          </a>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={BUSINESS.telHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-[#244C3A]/30 bg-[#FFFDF5] px-6 py-3 text-sm font-semibold text-[#244C3A] transition-colors hover:bg-[#C8E6C9]/60"
            >
              <Phone className="h-4 w-4" />
              {t('Call Now')}
            </a>
            <button
              type="button"
              onClick={onCheckAvailability}
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#244C3A] px-7 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
            >
              <CalendarCheck className="h-4 w-4" />
              {t('Check Availability')}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
