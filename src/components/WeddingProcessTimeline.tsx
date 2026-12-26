import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { ThaaliDivider } from './TamilMotifs';
import { useLanguage } from '../i18n';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';

interface WeddingProcessTimelineProps {
  onStartPlanning: () => void;
}

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Share Your Requirements',
    description:
      'Tell us your wedding date, venue, ceremony preferences, and the arrangements you would like to discuss.',
    note: 'Customer enquiry',
  },
  {
    step: '02',
    title: 'Discuss Your Plan',
    description:
      'Walk through traditional decoration themes, floral styling, event needs, and your preferred budget together.',
    note: 'Consultation',
  },
  {
    step: '03',
    title: 'Confirm Your Booking',
    description:
      'Check date and slot availability, review the agreed arrangements in detail, and confirm your booking.',
    note: 'Agreed scope',
  },
  {
    step: '04',
    title: 'Prepare Your Celebration',
    description:
      'Coordinate the confirmed decoration materials, entrance pandhal, garlands, and venue preparation.',
    note: 'Preparation',
  },
  {
    step: '05',
    title: 'Celebrate Your Day',
    description:
      'Spend your special day with family while our team handles the agreed event responsibilities.',
    note: 'Event execution',
  },
];

// Deterministic floating petals, gold sparkles & subtle halo rings
const FLOATING_ELEMENTS = [
  { id: 'p1', left: '6%', top: '14%', size: 14, color: '#D94E67', delay: 0, dur: 11, driftX: 26, rotate: 140, shape: 'petal' },
  { id: 'p2', left: '18%', top: '68%', size: 10, color: '#E5A93C', delay: 1.4, dur: 13, driftX: -22, rotate: -120, shape: 'petal' },
  { id: 'r1', left: '11%', top: '42%', size: 22, color: '#E5B85C', delay: 0.4, dur: 15, driftX: 16, rotate: 60, shape: 'ring' },
  { id: 's1', left: '29%', top: '22%', size: 6, color: '#F3D28A', delay: 0.6, dur: 7.5, driftX: 14, rotate: 90, shape: 'sparkle' },
  { id: 'p3', left: '46%', top: '10%', size: 12, color: '#F5EFE6', delay: 2.1, dur: 12.5, driftX: -28, rotate: 180, shape: 'petal' },
  { id: 's4', left: '53%', top: '86%', size: 5, color: '#FFE3A3', delay: 0.2, dur: 9, driftX: -12, rotate: 45, shape: 'sparkle' },
  { id: 's2', left: '61%', top: '76%', size: 7, color: '#E5A93C', delay: 1.1, dur: 8.5, driftX: 18, rotate: -90, shape: 'sparkle' },
  { id: 'r2', left: '72%', top: '62%', size: 18, color: '#F2CE7D', delay: 1.8, dur: 16, driftX: -20, rotate: -80, shape: 'ring' },
  { id: 'p4', left: '77%', top: '18%', size: 15, color: '#C83E5B', delay: 0.8, dur: 14, driftX: -30, rotate: -160, shape: 'petal' },
  { id: 'p5', left: '88%', top: '58%', size: 11, color: '#F3D28A', delay: 2.6, dur: 11.5, driftX: -18, rotate: 130, shape: 'petal' },
  { id: 's3', left: '93%', top: '28%', size: 6, color: '#FFF3D1', delay: 1.9, dur: 8, driftX: -12, rotate: 180, shape: 'sparkle' },
] as const;

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;
const ZOOM_INTRO_EASE = [0.22, 1, 0.36, 1] as const;

export function WeddingProcessTimeline({
  onStartPlanning,
}: WeddingProcessTimelineProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked parallax across the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgGlowY = useTransform(scrollYProgress, [0, 1], [-80, 90]);
  const petalLayerY = useTransform(scrollYProgress, [0, 1], [65, -95]);
  const headerParallaxY = useTransform(scrollYProgress, [0, 0.5], [24, -18]);
  const lineScaleX = useTransform(scrollYProgress, [0.15, 0.72], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#2B0B16] via-[#3D1020] to-[#230912] py-24 text-[#FFF7EC] lg:py-32"
    >
      {/* Sudden Zoom Intro Backdrop + Parallax Royal Ambient Orbs */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgGlowY }}
        initial={
          prefersReducedMotion
            ? false
            : { scale: 1.24, opacity: 0.4 }
        }
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: ZOOM_INTRO_EASE }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[#C83E5B]/25 blur-[130px]" />
        <div className="absolute bottom-0 left-[12%] h-[300px] w-[300px] rounded-full bg-[#D8A24A]/20 blur-[110px]" />
        <div className="absolute top-1/3 right-[8%] h-[280px] w-[280px] rounded-full bg-[#9E2443]/25 blur-[110px]" />
      </motion.div>

      {/* Subtle gold lattice / dot weave */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { scale: 1.15, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.07 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: ZOOM_INTRO_EASE }}
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'radial-gradient(#E8C170 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <WeddingSceneOverlay scene="journey" />

      {/* Flying Petals, Gold Sparkles & Subtle Halo Rings (Parallax + Drift) */}
      {!prefersReducedMotion && (
        <motion.div
          style={{ y: petalLayerY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          {FLOATING_ELEMENTS.map((el) => (
            <motion.span
              key={el.id}
              style={{
                left: el.left,
                top: el.top,
                width: el.size,
                height: el.shape === 'petal' ? el.size * 0.72 : el.size,
                backgroundColor: el.shape === 'ring' ? 'transparent' : el.color,
                border:
                  el.shape === 'ring' ? `1px solid ${el.color}55` : undefined,
                boxShadow:
                  el.shape === 'sparkle'
                    ? `0 0 12px ${el.color}`
                    : el.shape === 'ring'
                      ? `0 0 10px ${el.color}22`
                      : '0 2px 10px rgba(0,0,0,0.25)',
                borderRadius:
                  el.shape === 'petal' ? '999px 0 999px 999px' : '999px',
              }}
              className="absolute"
              animate={{
                y: el.shape === 'ring' ? [-10, 14, -10] : [-16, 22, -16],
                x: [0, el.driftX, 0],
                rotate: [0, el.rotate, 0],
                scale: el.shape === 'sparkle' ? [0.85, 1.35, 0.85] : [0.95, 1.06, 0.95],
                opacity:
                  el.shape === 'ring'
                    ? [0.18, 0.48, 0.18]
                    : [0.22, 0.78, 0.22],
              }}
              transition={{
                duration: el.dur,
                delay: el.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>
      )}

      {/* Content Wrapper with Sudden Zoom Intro */}
      <motion.div
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, scale: 0.9, filter: 'blur(6px)' }
        }
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: ZOOM_INTRO_EASE }}
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8"
      >
        {/* Animated Section Header with Parallax */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: headerParallaxY }}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.08, y: 18 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="[&_*]:!text-[#FFF7EC]"
        >
          <SectionHeading
            eyebrow={t('From First Discussion to the Big Day')}
            title={t('Your Wedding Journey, Made Simpler.')}
            description={t(
              'Every arrangement is discussed clearly upfront so you know exactly what is offered and what is confirmed for your celebration.'
            )}
            align="center"
          />
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.4 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="text-[#E5B85C]"
        >
          <ThaaliDivider className="mt-8" />
        </motion.div>

        {/* Connected horizontal timeline on desktop, vertical line on mobile */}
        <div className="relative mt-16">
          {/* Base gold track */}
          <div
            className="absolute top-7 right-10 left-10 hidden h-px bg-[#E5B85C]/25 lg:block"
            aria-hidden="true"
          />
          {/* Scroll-driven glowing gold progress line */}
          <motion.div
            style={
              prefersReducedMotion
                ? { scaleX: 1, transformOrigin: 'left center' }
                : { scaleX: lineScaleX, transformOrigin: 'left center' }
            }
            className="absolute top-7 right-10 left-10 hidden h-[2px] bg-gradient-to-r from-[#E5B85C] via-[#FFE3A3] to-[#E5B85C] shadow-[0_0_14px_rgba(229,184,92,0.65)] lg:block"
            aria-hidden="true"
          />

          {/* Mobile vertical line */}
          <div
            className="absolute top-5 bottom-5 left-7 w-px bg-gradient-to-b from-[#E5B85C]/70 via-[#E5B85C]/35 to-[#E5B85C]/70 lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-5">
            {PROCESS_STAGES.map((stage, i) => (
              <motion.li
                key={stage.step}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28, scale: 0.88 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.55,
                  ease: ZOOM_INTRO_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
                className="group relative rounded-2xl border border-[#E5B85C]/20 bg-[#481326]/65 p-5 pl-16 backdrop-blur-md transition-colors duration-300 hover:border-[#F2CE7D]/60 hover:bg-[#57172E]/80 lg:p-5 lg:pt-6 lg:text-center"
              >
                {/* Step Medallion */}
                <div className="absolute top-5 left-2 flex h-12 w-12 items-center justify-center rounded-full border border-[#E5B85C] bg-gradient-to-br from-[#7A1C3A] to-[#3B0C1C] font-display text-lg font-semibold text-[#FFE5A8] tabular-nums shadow-[0_0_24px_rgba(229,184,92,0.28)] transition-transform duration-300 group-hover:scale-110 lg:static lg:mx-auto lg:h-14 lg:w-14">
                  {stage.step}
                </div>

                {/* Animated Text Reveal per Card */}
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08 + 0.12, duration: 0.45 }}
                  className="mt-1 text-[11px] font-semibold tracking-[0.18em] text-[#E8BD63] uppercase lg:mt-5"
                >
                  {t(stage.note)}
                </motion.p>

                <motion.h3
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08 + 0.18, duration: 0.5 }}
                  className="font-display mt-1.5 bg-gradient-to-r from-[#FFF7EC] via-[#FFE6B0] to-[#FFF7EC] bg-clip-text text-2xl font-semibold leading-snug text-transparent"
                >
                  {t(stage.title)}
                </motion.h3>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.08 + 0.24, duration: 0.5 }}
                  className="mt-2.5 text-sm leading-relaxed text-[#F5DFD6]/85"
                >
                  {t(stage.description)}
                </motion.p>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Royal Gold CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="mt-16 text-center"
        >
          <motion.button
            type="button"
            onClick={onStartPlanning}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="group relative inline-flex min-h-12 items-center gap-2.5 overflow-hidden rounded-full border border-[#F5D285]/70 bg-gradient-to-r from-[#C9963B] via-[#E8BE64] to-[#C9963B] px-8 py-3.5 text-sm font-semibold text-[#2A0914] shadow-[0_10px_35px_rgba(229,184,92,0.35)] transition-shadow hover:shadow-[0_14px_45px_rgba(229,184,92,0.55)]"
          >
            <span>{t('Start Planning Your Wedding')}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
}