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
] as const;

// Keep decorative particles desktop/tablet-only so mobile GPUs stay fast
const FLOATING_ELEMENTS = [
  { id: 'p1', left: '6%', top: '14%', size: 13, color: '#D94E67', shape: 'petal' },
  { id: 'p2', left: '18%', top: '68%', size: 10, color: '#E5A93C', shape: 'petal' },
  { id: 's1', left: '29%', top: '22%', size: 6, color: '#F3D28A', shape: 'sparkle' },
  { id: 'p3', left: '46%', top: '10%', size: 12, color: '#F5EFE6', shape: 'petal' },
  { id: 'p4', left: '77%', top: '18%', size: 14, color: '#C83E5B', shape: 'petal' },
  { id: 's3', left: '93%', top: '28%', size: 6, color: '#FFF3D1', shape: 'sparkle' },
] as const;

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function WeddingProcessTimeline({
  onStartPlanning,
}: WeddingProcessTimelineProps) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Only drive the desktop progress bar; avoid heavy full-section parallax on mobile
  const lineScaleX = useTransform(scrollYProgress, [0.15, 0.72], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#2B0B16] via-[#3D1020] to-[#230912] py-16 text-[#FFF7EC] sm:py-20 lg:py-28"
    >
      {/* Lightweight ambient glow (no huge offscreen blur layers on small screens) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="mx-auto h-64 w-full max-w-3xl -translate-y-12 rounded-full bg-[#C83E5B]/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: 'radial-gradient(#E8C170 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <WeddingSceneOverlay scene="journey" />

      {/* Desktop/tablet-only ambient petals (zero JS frame cost) */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block"
        >
          {FLOATING_ELEMENTS.map((el, idx) => (
            <span
              key={el.id}
              style={{
                left: el.left,
                top: el.top,
                width: el.size,
                height: el.shape === 'petal' ? el.size * 0.72 : el.size,
                backgroundColor: el.color,
                borderRadius: el.shape === 'petal' ? '999px 0 999px 999px' : '999px',
                animation: `floatPetal ${9 + idx * 1.5}s ease-in-out ${idx * 0.7}s infinite`,
              }}
              className="absolute opacity-45 will-change-transform"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="[&_*]:!text-[#FFF7EC]">
          <SectionHeading
            eyebrow={t('From First Discussion to the Big Day')}
            title={t('Your Wedding Journey, Made Simpler.')}
            description={t(
              'Every arrangement is discussed clearly upfront so you know exactly what is offered and what is confirmed for your celebration.'
            )}
            align="center"
          />
        </div>

        <div className="text-[#E5B85C]">
          <ThaaliDivider className="mt-6 sm:mt-8" />
        </div>

        <div className="relative mt-10 sm:mt-14">
          {/* Desktop horizontal track & scroll progress */}
          <div
            className="absolute top-7 right-10 left-10 hidden h-px bg-[#E5B85C]/25 lg:block"
            aria-hidden="true"
          />
          <motion.div
            style={
              prefersReducedMotion
                ? { scaleX: 1, transformOrigin: 'left center' }
                : { scaleX: lineScaleX, transformOrigin: 'left center' }
            }
            className="absolute top-7 right-10 left-10 hidden h-[2px] bg-gradient-to-r from-[#E5B85C] via-[#FFE3A3] to-[#E5B85C] lg:block"
            aria-hidden="true"
          />

          {/* Mobile vertical connector aligned with step badge */}
          <div
            className="absolute top-6 bottom-6 left-[1.625rem] w-px bg-[#E5B85C]/35 sm:hidden"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5 lg:gap-4">
            {PROCESS_STAGES.map((stage, i) => (
              <motion.li
                key={stage.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  delay: Math.min(i * 0.06, 0.24),
                  duration: 0.4,
                  ease: EASE_OUT,
                }}
                className="group relative rounded-2xl border border-[#E5B85C]/20 bg-[#481326]/75 p-4 pl-16 transition-colors duration-200 hover:border-[#F2CE7D]/60 hover:bg-[#57172E]/90 sm:p-5 sm:pl-5 lg:pt-6 lg:text-center lg:backdrop-blur-sm"
              >
                <div className="font-display absolute top-4 left-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5B85C] bg-gradient-to-br from-[#7A1C3A] to-[#3B0C1C] text-base font-semibold text-[#FFE5A8] tabular-nums sm:static sm:mb-4 sm:h-12 sm:w-12 lg:mx-auto lg:h-14 lg:w-14 lg:text-lg">
                  {stage.step}
                </div>

                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8BD63] uppercase">
                  {t(stage.note)}
                </p>

                <h3 className="font-display mt-1 text-xl leading-snug font-semibold text-[#FFE6B0] sm:text-2xl">
                  {t(stage.title)}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#F5DFD6]/85">
                  {t(stage.description)}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-12 text-center sm:mt-16">
          <button
            type="button"
            onClick={onStartPlanning}
            className="group inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-full border border-[#F5D285]/70 bg-gradient-to-r from-[#C9963B] via-[#E8BE64] to-[#C9963B] px-7 py-3.5 text-sm font-semibold text-[#2A0914] shadow-lg transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] sm:w-auto sm:max-w-none sm:px-8"
          >
            <span>{t('Start Planning Your Wedding')}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes floatPetal {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(14px, -18px, 0) rotate(24deg); }
        }
      `}</style>
    </section>
  );
}