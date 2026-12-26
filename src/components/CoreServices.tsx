import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';
import type { EventType } from '../types';
import { ResilientImage } from './ResilientImage';
import { SectionHeading } from './SectionHeading';
import { useLanguage } from '../i18n';
import { WeddingSceneOverlay } from './WeddingSceneOverlay';

interface CoreServicesProps {
  onSelectService: (eventType: EventType) => void;
  onExploreDecoration: () => void;
}

export function CoreServices({
  onSelectService,
  onExploreDecoration,
}: CoreServicesProps) {
  const { t } = useLanguage();

  return (
    <section className="relative isolate bg-[#FFFDF5] py-20 lg:py-28">
      <WeddingSceneOverlay scene="services" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="From Wedding Plans to Grand Celebrations."
          // description="Three core offerings crafted with authentic Tamil tradition, fresh natural greenery, and dependable coordination."
        />

        {/* Asymmetric editorial grid giving Wedding Management strongest visual priority */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Primary Focus: 1. Wedding Management */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE] lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[380px] lg:flex-1">
              <ResilientImage
                src={MEDIA_ASSETS.mandapStage}
                alt="Grand traditional Tamil wedding mandapam stage decorated with carved teak pillars, jasmine garlands, banana leaves, and glowing brass lamps"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 p-7 sm:p-8">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6F9674]">
                  01 · Primary Specialisation
                </p>
                <h3 className="font-display mt-2 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                  {t('Wedding Management')}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-[#49382C]/85">
                  {t('Wedding management with reception arrangements, wedding decoration, wedding stage and mandap decoration, wedding entrance decoration, venue preparation, and calm on-day coordination.')}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('Wedding')}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#244C3A] px-5 py-2.5 text-sm font-medium text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
                >
                  {t('Plan Your Wedding')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Secondary Stack */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* 2. Shop Opening & Grand Launches */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/70"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.shopOpening}
                  alt="Shop opening and showroom launch entrance decorated with mango-leaf thoranam, woven greens, jasmine garlands, and brass lamp"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6F9674]">
                    {t('02 · Commercial Launches')}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#244C3A]">
                    {t('Shop Opening & Grand Launches')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#49382C]/85">
                    {t('Professional store opening decoration, showroom launches, inauguration arrangements, ribbon-cutting setups, and grand opening experiences.')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService('Shop Opening')}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#1A382A]"
                >
                  {t('Plan Your Launch')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>

            {/* 3. Event Decoration */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/70"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.receptionGarden}
                  alt="Evening courtyard wedding reception decoration with lush banana-leaf backdrop, ivory drapes, jasmine strings, and warm lighting"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6F9674]">
                    {t('03 · Venue Styling')}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#244C3A]">
                    {t('Event Decoration')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#49382C]/85">
                    {t('School and college events, Pongal celebrations, shop grand openings, corporate events, and outdoor functions, alongside wedding and reception styling.')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExploreDecoration}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#1A382A]"
                >
                  {t('Explore Decoration')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  );
}
