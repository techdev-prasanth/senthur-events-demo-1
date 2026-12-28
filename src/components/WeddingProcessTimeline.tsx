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

const BACKGROUND_IMAGE_URL =
  'https://ik.imagekit.io/vpurusibct/weddingtimelineimage.png';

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

type ProcessStage = (typeof PROCESS_STAGES)[number];

type FloatingItem = {
  id: string;
  left: string;
  top: string;
  size: number;
  color: string;
  shape:
    | 'petal'
    | 'sparkle'
    | 'jasmine'
    | 'mangoLeaf'
    | 'lamp'
    | 'groom'
    | 'bride'
    | 'thaali';
  rotate?: number;
};

const FLOATING_ELEMENTS: readonly FloatingItem[] = [
  { id: 'p1', left: '5%', top: '12%', size: 12, color: '#d22e79', shape: 'petal' },
  { id: 'p2', left: '16%', top: '58%', size: 10, color: '#D4B97E', shape: 'petal' },
  { id: 's1', left: '28%', top: '24%', size: 6, color: '#C5A467', shape: 'sparkle' },
  { id: 'p3', left: '72%', top: '14%', size: 11, color: '#A3C4B3', shape: 'petal' },
  { id: 'p4', left: '84%', top: '42%', size: 13, color: '#d22e79', shape: 'petal' },
  { id: 'p5', left: '92%', top: '76%', size: 10, color: '#C9DDCF', shape: 'petal' },
  { id: 's2', left: '10%', top: '84%', size: 6, color: '#d22e79', shape: 'sparkle' },
  { id: 's3', left: '88%', top: '22%', size: 5, color: '#C5A467', shape: 'sparkle' },
  { id: 'j1', left: '8%', top: '34%', size: 22, color: '#FFFDF7', shape: 'jasmine', rotate: -12 },
  { id: 'm1', left: '12%', top: '72%', size: 30, color: '#2F6B4F', shape: 'mangoLeaf', rotate: 18 },
  { id: 'l1', left: '4%', top: '52%', size: 28, color: '#B8934E', shape: 'lamp', rotate: 0 },
  { id: 'j2', left: '90%', top: '56%', size: 20, color: '#FFFDF7', shape: 'jasmine', rotate: 15 },
  { id: 'm2', left: '86%', top: '16%', size: 28, color: '#2F6B4F', shape: 'mangoLeaf', rotate: -24 },
  { id: 'l2', left: '93%', top: '36%', size: 26, color: '#B8934E', shape: 'lamp', rotate: 0 },
  { id: 'm3', left: '78%', top: '86%', size: 26, color: '#3B7A5B', shape: 'mangoLeaf', rotate: 10 },
  { id: 'g1', left: '6%', top: '23%', size: 42, color: '#1C4532', shape: 'groom', rotate: -6 },
  { id: 'b1', left: '91%', top: '65%', size: 42, color: '#d22e79', shape: 'bride', rotate: 6 },
  { id: 't1', left: '83%', top: '82%', size: 44, color: '#B8934E', shape: 'thaali', rotate: -8 },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function ThaaliBondEmblem({
  prefersReducedMotion,
  t,
}: {
  prefersReducedMotion: boolean | null;
  t: (key: string) => string;
}) {
  return (
    <div className="mx-auto mt-8 flex flex-col items-center justify-center">
      <div className="relative flex items-center gap-3 rounded-full border border-[#B8934E]/45 bg-[#FFFDF9]/90 px-5 py-2.5 shadow-[0_10px_28px_-12px_rgba(210,46,121,0.22)] backdrop-blur-sm">
        <svg viewBox="0 0 36 44" className="h-9 w-8 shrink-0" fill="none" aria-hidden="true">
          <path d="M9 12C9 6.5 27 6.5 27 12C23 10.5 13 10.5 9 12Z" fill="#FFFDF7" stroke="#B8934E" strokeWidth="1.2" />
          <circle cx="18" cy="15.5" r="5.2" fill="#E8B99A" />
          <path d="M13.5 14.5C14.5 12.2 21.5 12.2 22.5 14.5" fill="#1F2924" />
          <path d="M9 40C9 29 12.5 23 18 23C23.5 23 27 29 27 40H9Z" fill="#1C4532" />
          <path d="M10 30L26 36" stroke="#B8934E" strokeWidth="2.4" strokeLinecap="round" />
        </svg>

        <svg viewBox="0 0 92 40" className="h-9 w-20 shrink-0 overflow-visible" fill="none" aria-hidden="true">
          <path d="M2 16C24 31 68 31 90 16" stroke="#d22e79" strokeWidth="2.2" strokeDasharray="3 2" />
          <path d="M12 20C32 33 60 33 80 20" stroke="#B8934E" strokeWidth="1.8" />
          <g
            style={
              !prefersReducedMotion
                ? { animation: 'thaaliSway 4.2s ease-in-out infinite', transformOrigin: '46px 26px' }
                : undefined
            }
          >
            <circle cx="46" cy="27" r="4.2" fill="#D4AF37" stroke="#8F6B24" strokeWidth="0.9" />
            <path d="M41.5 31L46 38.5L50.5 31H41.5Z" fill="#B8934E" stroke="#8F6B24" strokeWidth="0.8" />
            <circle cx="46" cy="33.5" r="1.4" fill="#d22e79" />
          </g>
        </svg>

        <svg viewBox="0 0 36 44" className="h-9 w-8 shrink-0" fill="none" aria-hidden="true">
          <circle cx="18" cy="6.2" r="2.2" fill="#B8934E" />
          <path d="M18 8.4V12.5" stroke="#B8934E" strokeWidth="1.2" />
          <circle cx="18" cy="15.8" r="5" fill="#E8B99A" />
          <path d="M11 16C11 10.8 25 10.8 25 16C26 21 24 25 22 26H14C12 25 10 21 11 16Z" fill="#1F2924" />
          <circle cx="18" cy="15.4" r="1.1" fill="#d22e79" />
          <path d="M8 41C10 29 13.5 24 18 24C22.5 24 26 29 28 41H8Z" fill="#d22e79" />
          <path d="M9.5 38.5H26.5" stroke="#D4AF37" strokeWidth="2.2" />
        </svg>
      </div>
      <span className="mt-2 text-[10px] font-semibold tracking-[0.22em] text-[#9A235A] uppercase">
        {t('Mangalya Bandham • Sacred Union')}
      </span>
    </div>
  );
}

function FloatingMotif({ item, idx }: { item: FloatingItem; idx: number }) {
  const duration = 10 + idx * 1.4;
  const delay = idx * 0.45;

  if (item.shape === 'groom') {
    return (
      <div
        aria-hidden="true"
        style={{
          left: item.left,
          top: item.top,
          width: item.size,
          height: item.size * 1.15,
          transform: `rotate(${item.rotate ?? 0}deg)`,
          animation: `driftMotif ${duration + 2}s ease-in-out ${delay}s infinite`,
        }}
        className="pointer-events-none absolute opacity-35 will-change-transform"
      >
        <svg viewBox="0 0 40 46" className="h-full w-full" fill="none">
          <path d="M10 12C10 6.5 30 6.5 30 12H10Z" fill="#FFFDF7" stroke="#B8934E" strokeWidth="1.2" />
          <circle cx="20" cy="16" r="5.5" fill="#E8B99A" />
          <path d="M10 42C10 30 14 24 20 24C26 24 30 30 30 42H10Z" fill={item.color} />
          <path d="M11 32L29 39" stroke="#B8934E" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (item.shape === 'bride') {
    return (
      <div
        aria-hidden="true"
        style={{
          left: item.left,
          top: item.top,
          width: item.size,
          height: item.size * 1.15,
          transform: `rotate(${item.rotate ?? 0}deg)`,
          animation: `driftMotif ${duration + 2}s ease-in-out ${delay}s infinite`,
        }}
        className="pointer-events-none absolute opacity-35 will-change-transform"
      >
        <svg viewBox="0 0 40 46" className="h-full w-full" fill="none">
          <circle cx="20" cy="6.5" r="2.2" fill="#B8934E" />
          <circle cx="20" cy="16" r="5.2" fill="#E8B99A" />
          <path d="M12 16C12 10.5 28 10.5 28 16C29 22 26 26 24 27H16C14 26 11 22 12 16Z" fill="#1F2924" />
          <path d="M8 42C10.5 30 14.5 25 20 25C25.5 25 29.5 30 32 42H8Z" fill={item.color} />
          <path d="M9.5 39.5H30.5" stroke="#D4AF37" strokeWidth="2.4" />
        </svg>
      </div>
    );
  }

  if (item.shape === 'thaali') {
    return (
      <div
        aria-hidden="true"
        style={{
          left: item.left,
          top: item.top,
          width: item.size,
          height: item.size * 0.9,
          transform: `rotate(${item.rotate ?? 0}deg)`,
          animation: `thaaliSway ${5.5 + (idx % 3)}s ease-in-out ${delay}s infinite`,
        }}
        className="pointer-events-none absolute opacity-55 will-change-transform"
      >
        <svg viewBox="0 0 64 56" className="h-full w-full" fill="none">
          <path d="M4 16C18 32 46 32 60 16" stroke="#d22e79" strokeWidth="2.4" strokeDasharray="3 2" />
          <path d="M10 21C22 35 42 35 54 21" stroke={item.color} strokeWidth="2" />
          <circle cx="32" cy="31" r="6" fill="#D4AF37" stroke="#8F6B24" strokeWidth="1.2" />
          <path d="M25 37L32 50L39 37H25Z" fill={item.color} stroke="#8F6B24" strokeWidth="1.1" />
          <circle cx="32" cy="41.5" r="2" fill="#d22e79" />
        </svg>
      </div>
    );
  }

  if (item.shape === 'jasmine') {
    return (
      <div
        aria-hidden="true"
        style={{
          left: item.left,
          top: item.top,
          width: item.size,
          height: item.size,
          transform: `rotate(${item.rotate ?? 0}deg)`,
          animation: `driftMotif ${duration}s ease-in-out ${delay}s infinite`,
        }}
        className="pointer-events-none absolute opacity-75 drop-shadow-[0_2px_4px_rgba(28,69,50,0.12)] will-change-transform"
      >
        <svg viewBox="0 0 24 24" className="h-full w-full" fill="none">
          <circle cx="12" cy="6" r="3.2" fill={item.color} stroke="#E4D7BA" strokeWidth="0.6" />
          <circle cx="17.5" cy="10" r="3.2" fill={item.color} stroke="#E4D7BA" strokeWidth="0.6" />
          <circle cx="15.5" cy="16.5" r="3.2" fill={item.color} stroke="#E4D7BA" strokeWidth="0.6" />
          <circle cx="8.5" cy="16.5" r="3.2" fill={item.color} stroke="#E4D7BA" strokeWidth="0.6" />
          <circle cx="6.5" cy="10" r="3.2" fill={item.color} stroke="#E4D7BA" strokeWidth="0.6" />
          <circle cx="12" cy="12" r="2.2" fill="#D4AF37" />
        </svg>
      </div>
    );
  }

  if (item.shape === 'mangoLeaf') {
    return (
      <div
        aria-hidden="true"
        style={{
          left: item.left,
          top: item.top,
          width: item.size,
          height: item.size * 1.4,
          transform: `rotate(${item.rotate ?? 0}deg)`,
          animation: `driftMotif ${duration + 2}s ease-in-out ${delay}s infinite`,
        }}
        className="pointer-events-none absolute opacity-35 will-change-transform"
      >
        <svg viewBox="0 0 24 36" className="h-full w-full" fill="none">
          <path d="M12 2C6 10 3 20 12 34C21 20 18 10 12 2Z" fill={item.color} stroke="#1C4532" strokeWidth="0.8" />
          <path d="M12 5V32" stroke="#DCE6DF" strokeWidth="0.7" opacity="0.7" />
          <path d="M12 12L7.5 16M12 16L16.5 20M12 20L7.5 24" stroke="#DCE6DF" strokeWidth="0.5" opacity="0.5" />
        </svg>
      </div>
    );
  }

  if (item.shape === 'lamp') {
    return (
      <div
        aria-hidden="true"
        style={{
          left: item.left,
          top: item.top,
          width: item.size,
          height: item.size * 1.5,
          animation: `gentleFloat ${6 + (idx % 3)}s ease-in-out ${delay}s infinite`,
        }}
        className="pointer-events-none absolute opacity-45 will-change-transform"
      >
        <svg viewBox="0 0 28 42" className="h-full w-full" fill="none">
          <path d="M14 2C12 5.5 11.5 8 14 10C16.5 8 16 5.5 14 2Z" fill="#F4A236" className="origin-[14px_10px] animate-pulse" />
          <path d="M14 5C13.2 6.8 13 8 14 9C15 8 14.8 6.8 14 5Z" fill="#FFF3C4" />
          <path d="M6 12C6 15.5 9.5 18 14 18C18.5 18 22 15.5 22 12H6Z" fill={item.color} />
          <rect x="12.6" y="18" width="2.8" height="15" rx="1" fill={item.color} />
          <ellipse cx="14" cy="24" rx="4" ry="1.6" fill="#9E7B3B" />
          <path d="M7 38C7 34.5 10 33 14 33C18 33 21 34.5 21 38H7Z" fill={item.color} />
          <rect x="5" y="38" width="18" height="2" rx="1" fill="#9E7B3B" />
        </svg>
      </div>
    );
  }

  return (
    <span
      style={{
        left: item.left,
        top: item.top,
        width: item.size,
        height: item.shape === 'petal' ? item.size * 0.7 : item.size,
        backgroundColor: item.color,
        borderRadius: item.shape === 'petal' ? '999px 0 999px 999px' : '999px',
        animation: `driftPetal ${duration}s ease-in-out ${delay}s infinite`,
      }}
      className="absolute opacity-45 will-change-transform"
    />
  );
}

function ProcessStageCard({
  stage,
  index,
  prefersReducedMotion,
  t,
}: {
  stage: ProcessStage;
  index: number;
  prefersReducedMotion: boolean | null;
  t: (key: string) => string;
}) {
  const isEven = index % 2 === 0;
  const cardRef = useRef<HTMLLIElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <motion.li
      ref={cardRef}
      initial={
        prefersReducedMotion
          ? false
          : {
              opacity: 0,
              x: isEven ? -44 : 44,
              y: 28,
              scale: 0.94,
              rotate: isEven ? -1.5 : 1.5,
              filter: 'blur(6px)',
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        rotate: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.45 }}
      transition={{
        duration: 0.65,
        ease: EASE_OUT,
      }}
      className={`relative flex items-start md:items-center ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
        className="font-display absolute left-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#B8934E] bg-[#FFFDF9] text-sm font-semibold text-[#1C4532] shadow-[0_0_0_4px_rgba(210,46,121,0.12)] tabular-nums md:left-1/2"
      >
        {stage.step}
      </motion.div>

      <div className="hidden md:block md:w-1/2" />

      <motion.div
        style={prefersReducedMotion ? undefined : { y: cardParallaxY }}
        className={`w-full pl-16 md:w-1/2 md:pl-0 ${
          isEven ? 'md:pr-12' : 'md:pl-12'
        }`}
      >
        <div
          style={
            !prefersReducedMotion
              ? {
                  animation: `gentleFloat ${6.5 + (index % 3)}s ease-in-out ${index * 0.45}s infinite`,
                }
              : undefined
          }
          className={`group relative overflow-hidden rounded-2xl border border-[#E6D4DE] bg-[#FFFDFB]/92 p-6 shadow-[0_12px_32px_-14px_rgba(210,46,121,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#d22e79]/60 hover:bg-white hover:shadow-[0_20px_42px_-14px_rgba(210,46,121,0.22)] ${
            isEven ? 'md:text-right' : 'md:text-left'
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#d22e79]/0 via-[#d22e79]/80 to-[#B8934E]/0 opacity-85"
          />
          <div
            aria-hidden="true"
            className={`absolute bottom-0 h-[2px] w-16 bg-gradient-to-r from-transparent via-[#B8934E] to-transparent opacity-60 transition-all duration-500 group-hover:w-32 ${
              isEven ? 'right-6' : 'left-6'
            }`}
          />

          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B8934E] uppercase">
            {t(stage.note)}
          </p>

          <h3 className="font-display mt-1.5 text-2xl leading-snug font-semibold text-[#1C4532]">
            {t(stage.title)}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[#4D6358]">
            {t(stage.description)}
          </p>
        </div>
      </motion.div>
    </motion.li>
  );
}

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

  const lineScaleY = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ['-4%', '6%']);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#F7EEF3] py-20 text-[#1C4532] sm:py-24 lg:py-32"
    >
      {/* Layer 0: Low-opacity animated wedding background image (separate scroll Y from CSS Ken Burns scale) */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden will-change-transform"
      >
        <img
          src={BACKGROUND_IMAGE_URL}
          alt=""
          decoding="async"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
          style={
            !prefersReducedMotion
              ? { animation: 'bgKenBurns 24s ease-in-out infinite alternate' }
              : undefined
          }
          className="h-full w-full object-cover object-center opacity-35 saturate-110"
        />
      </motion.div>

      {/* Layer 1: Soft #d22e79 + ivory tint so text stays readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#FFFDFB]/72 via-[#F7EEF3]/62 to-[#d22e79]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_85%_55%_at_50%_14%,rgba(255,253,251,0.85),rgba(210,46,121,0.12)_55%,transparent_85%)]"
      />

      {/* Layer 2: Scene overlay */}
      <div className="pointer-events-none relative z-[2]">
        <WeddingSceneOverlay scene="journey" />
      </div>

      {/* Kanjeevaram temple-border top trim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-1.5 bg-[repeating-linear-gradient(90deg,#1C4532_0px,#1C4532_18px,#B8934E_18px,#B8934E_24px,#d22e79_24px,#d22e79_30px,#B8934E_30px,#B8934E_36px)] opacity-85"
      />

      {/* Layer 4: Floating ambient petals, sparkles, jasmine flowers, mango leaves, brass lamps & couple motifs */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[4] hidden overflow-hidden md:block"
        >
          {FLOATING_ELEMENTS.map((el, idx) => (
            <FloatingMotif key={el.id} item={el} idx={idx} />
          ))}
        </div>
      )}

      {/* Layer 10: Foreground content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="relative mx-auto max-w-3xl rounded-3xl border border-[#d22e79]/25 bg-[#FFFDFB]/82 px-6 py-8 shadow-[0_18px_48px_-20px_rgba(210,46,121,0.28)] backdrop-blur-md sm:px-10"
        >
          <div
            aria-hidden="true"
            style={
              !prefersReducedMotion
                ? { animation: 'messagePulse 5s ease-in-out infinite' }
                : undefined
            }
            className="pointer-events-none absolute -inset-px -z-10 rounded-3xl bg-gradient-to-r from-[#d22e79]/20 via-[#B8934E]/25 to-[#d22e79]/20 blur-md"
          />

          <div className="[&_h2]:!text-[#1C4532] [&_h2]:drop-shadow-[0_1px_12px_rgba(210,46,121,0.18)] [&_p]:!text-[#3B4F45] [&_span]:!text-[#9A235A]">
            <SectionHeading
              eyebrow={t('From First Discussion to the Big Day')}
              title={t('Your Wedding Journey, Made Simpler.')}
              description={t(
                'Every arrangement is discussed clearly upfront so you know exactly what is offered and what is confirmed for your celebration.'
              )}
              align="center"
            />
          </div>
        </motion.div>

        <div className="text-[#B8934E]">
          <ThaaliDivider className="mt-6 sm:mt-8" />
        </div>

        <ThaaliBondEmblem prefersReducedMotion={prefersReducedMotion} t={t} />

        <div className="relative mt-14 sm:mt-20">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-6 w-px bg-[#DFC5D2] md:left-1/2 md:-translate-x-1/2"
          />

          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? { scaleY: 1, transformOrigin: 'top center' }
                : { scaleY: lineScaleY, transformOrigin: 'top center' }
            }
            className="absolute top-0 bottom-0 left-6 w-[2px] bg-gradient-to-b from-[#1C4532] via-[#B8934E] to-[#d22e79] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-8 md:space-y-12">
            {PROCESS_STAGES.map((stage, i) => (
              <ProcessStageCard
                key={stage.step}
                stage={stage}
                index={i}
                prefersReducedMotion={prefersReducedMotion}
                t={t}
              />
            ))}
          </ol>
        </div>

        <div className="mt-16 text-center sm:mt-20">
          <button
            type="button"
            onClick={onStartPlanning}
            className="group inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-full border border-[#B8934E]/60 bg-[#1C4532] px-8 py-3.5 text-sm font-medium text-[#FFFDF9] shadow-[0_10px_25px_-8px_rgba(210,46,121,0.28)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#163829] active:scale-[0.98] sm:w-auto sm:max-w-none"
          >
            <span>{t('Start Planning Your Wedding')}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Kanjeevaram temple-border bottom trim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-1.5 bg-[repeating-linear-gradient(90deg,#1C4532_0px,#1C4532_18px,#B8934E_18px,#B8934E_24px,#d22e79_24px,#d22e79_30px,#B8934E_30px,#B8934E_36px)] opacity-85"
      />

      <style>{`
        @keyframes bgKenBurns {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
          }
          100% {
            transform: scale(1.08) translate3d(-1.5%, -1%, 0);
          }
        }
        @keyframes messagePulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.012);
          }
        }
        @keyframes driftPetal {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(16px, -22px, 0) rotate(28deg);
          }
        }
        @keyframes driftMotif {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(10px, -16px, 0) rotate(12deg);
          }
        }
        @keyframes thaaliSway {
          0%, 100% {
            transform: rotate(-4deg);
          }
          50% {
            transform: rotate(4deg);
          }
        }
        @keyframes gentleFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -5px, 0);
          }
        }
      `}</style>
    </section>
  );
}