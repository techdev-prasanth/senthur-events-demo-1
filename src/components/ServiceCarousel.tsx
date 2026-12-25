import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_SERVICES } from '../data/media';
import type { EventType } from '../types';
import { ResilientImage } from './ResilientImage';
import { SectionHeading } from './SectionHeading';
import { useLanguage } from '../i18n';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';

interface ServiceCarouselProps {
  onEnquire: (eventType: EventType) => void;
}

export function ServiceCarousel({ onEnquire }: ServiceCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const scrollByAmount = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(300, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id="services" className="relative isolate bg-woven-leaf py-20 lg:py-28">
      <WeddingSceneOverlay scene="offerings" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Your Wedding, Our Responsibility"
            title="Every Detail. One Beautiful Celebration."
            // description="Browse the arrangements you can enquire about for weddings, engagements, receptions, and traditional Tamil functions."
          />

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('prev')}
              aria-label={t('Previous services')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] text-[#244C3A] transition-colors hover:bg-[#244C3A] hover:text-[#FFFDF5]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('next')}
              aria-label={t('Next services')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] text-[#244C3A] transition-colors hover:bg-[#244C3A] hover:text-[#FFFDF5]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Swipeable horizontal track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4"
        >
          {WEDDING_SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -7 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                opacity: { delay: idx * 0.07, duration: 0.55 },
                y: { delay: idx * 0.07, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              }}
              className="group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#FFFDF5] sm:w-[46%] lg:w-[31%]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DDC8]/40">
                <ResilientImage
                  src={service.image}
                  alt={service.alt}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-[#6F9674] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold leading-snug text-[#244C3A]">
                    {t(service.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#49382C]/85">
                    {t(service.description)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onEnquire(service.eventType as EventType)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#1A382A]"
                >
                  {t('Enquire About This')}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
