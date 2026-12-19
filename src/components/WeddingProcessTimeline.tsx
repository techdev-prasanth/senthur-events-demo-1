import { motion } from 'framer-motion';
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

export function WeddingProcessTimeline({
  onStartPlanning,
}: WeddingProcessTimelineProps) {
  const { t } = useLanguage();

  return (
    <section className="relative isolate bg-[#FFFDF5] py-20 lg:py-28">
      <WeddingSceneOverlay scene="journey" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="From First Discussion to the Big Day"
          title="Your Wedding Journey, Made Simpler."
          description="Every arrangement is discussed clearly upfront so you know exactly what is offered and what is confirmed for your celebration."
          align="center"
        />

        <ThaaliDivider className="mt-8" />

        {/* Connected horizontal timeline on desktop, vertical line on mobile */}
        <div className="relative mt-14">
          <div
            className="absolute top-6 right-10 left-10 hidden h-px bg-[#C5A46D]/60 lg:block"
            aria-hidden="true"
          />
          <div
            className="absolute top-4 bottom-4 left-6 w-px bg-[#C5A46D]/60 lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STAGES.map((stage, i) => (
              <motion.li
                key={stage.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-16 lg:pl-0 lg:text-center"
              >
                <div className="absolute top-0 left-0 flex h-12 w-12 items-center justify-center rounded-full border border-[#C5A46D] bg-[#EDF5EE] font-display text-lg font-semibold text-[#244C3A] tabular-nums lg:static lg:mx-auto">
                  {stage.step}
                </div>
                <p className="mt-1 text-xs font-medium tracking-[0.14em] uppercase text-[#6F9674] lg:mt-5">
                  {t(stage.note)}
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-semibold leading-snug text-[#244C3A]">
                  {t(stage.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#49382C]/85">
                  {t(stage.description)}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={onStartPlanning}
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#244C3A] px-7 py-3 text-sm font-medium text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
          >
            {t('Start Planning Your Wedding')}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
