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
          eyebrow="Our Services"
          title="Celebrations for Every Occasion."
        />

        {/* Asymmetric editorial grid for the main service categories */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Weddings and family celebrations */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="group relative flex flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE] lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto lg:min-h-[380px] lg:flex-1">
              <ResilientImage
                src={MEDIA_ASSETS.galleryWeddingMandapam3}
                alt="Wedding mandapam decoration by Senthur Events"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-between gap-4 p-7 sm:p-8">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6F9674]">
                  {t('01 · Weddings & Family Celebrations')}
                </p>
                <h3 className="font-display mt-2 text-3xl font-semibold text-[#244C3A] sm:text-4xl">
                  {t('Weddings & Family Celebrations')}
                </h3>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.7] text-[#49382C]/85">
                  {t('Engagement, reception, manavarai decoration, destination weddings, and birthday parties—each planned around your celebration.')}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService('Wedding')}
                  className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#244C3A] px-5 py-2.5 text-sm font-medium text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
                >
                  {t('Enquire About Wedding Events')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.article>

          {/* Secondary Stack */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* School, college, and birthday celebrations */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/70"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.galleryConcert1}
                  alt="School and college event setup"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6F9674]">
                    {t('02 · School & College Events')}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#244C3A]">
                    {t('Birthday Parties & Campus Events')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#49382C]/85">
                    {t('Creative arrangements for birthday parties, school and college functions, cultural programs, and campus events.')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService('Other Event')}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#1A382A]"
                >
                  {t('Enquire About Events')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>

            {/* Corporate and custom-themed events */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/70"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={MEDIA_ASSETS.galleryCorporate1}
                  alt="Corporate event setup"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6F9674]">
                    {t('03 · Corporate & Custom Events')}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#244C3A]">
                    {t('Corporate & Custom Events')}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#49382C]/85">
                    {t('Corporate events and other custom-themed celebrations, planned around your audience, venue, and ideas.')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onExploreDecoration}
                  className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#1A382A]"
                >
                  {t('View Event Gallery')}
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
