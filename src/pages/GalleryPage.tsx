import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { GALLERY_CATEGORIES, type GalleryCategory } from '../data/business';
import { GALLERY_ITEMS } from '../data/media';
import type { EventType } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { Lightbox } from '../components/Lightbox';
import { TamilEndCard } from '../components/TamilEndCard';
import { WeddingSceneOverlay } from '../components/WeddingSceneOverlay';
import { useLanguage } from '../i18n';

interface GalleryPageProps {
  onPlanEvent: (eventType?: EventType) => void;
}

export function GalleryPage({ onPlanEvent }: GalleryPageProps) {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All Events');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All Events') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.categories.includes(selectedCategory));
  }, [selectedCategory]);

  return (
    <main className="pt-20">
      {/* Page Hero */}
      <section className="bg-woven-leaf py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#6F9674]">
            {t('Our Creations')}
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.5rem,5vw,4.4rem)] font-semibold leading-[1.06] text-[#244C3A]">
            {t('Every Celebration Tells a Story.')}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#49382C]/85">
            {t('Explore wedding decorations, traditional celebrations, and event setups by Senthur Events. Click any image to view it full screen.')}
          </p>

          <div className="mt-6 inline-flex items-start gap-2.5 rounded-md border border-[#244C3A]/15 bg-[#FFFDF5]/85 px-4 py-3 text-xs leading-relaxed text-[#49382C]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6F9674]" />
            <span>
              {t('Images currently displayed are')}{' '}
              <strong>{t('illustrative visual references')}</strong>{' '}
              {t('of traditional Tamil wedding and launch aesthetics. Verified Senthur Events project photographs can replace them directly in the media catalogue.')}
            </span>
          </div>
        </div>
      </section>

      {/* Filter bar + Masonry Grid */}
      <section className="relative isolate bg-[#FFFDF5] py-16 lg:py-24">
        <WeddingSceneOverlay scene="gallery" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div
            className="flex flex-wrap items-center gap-2 border-b border-[#244C3A]/10 pb-6"
            role="tablist"
            aria-label={t('Gallery category filters')}
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-md px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#244C3A] text-[#FFFDF5]'
                      : 'border border-[#244C3A]/12 bg-[#EDF5EE]/50 text-[#49382C] hover:bg-[#C8E6C9]/65'
                  }`}
                >
                  {t(category)}
                </button>
              );
            })}
          </div>

          {visibleItems.length === 0 ? (
            <div className="py-20 text-center">
              <p className="font-display text-2xl font-semibold text-[#244C3A]">
                {t('No photos in this category yet')}
              </p>
              <p className="mt-2 text-sm text-[#49382C]/80">
                {t('Browse another category or contact us on WhatsApp to discuss custom setups.')}
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All Events')}
                className="mt-6 rounded-md bg-[#244C3A] px-5 py-2.5 text-sm font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
              >
                {t('Show All Events')}
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/45 text-left"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#1A382A] ${
                      item.aspect === 'tall' ? 'aspect-[4/5]' : 'aspect-[4/3]'
                    }`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#6F9674]">
                      {item.categories.slice(0, 2).map((category) => t(category)).join(' · ')}
                      {item.isIllustrative
                        ? ` · ${t('Illustrative Visual')}`
                        : ` · ${t('Project Photo')}`}
                    </p>
                    <h2 className="font-display mt-1.5 text-2xl font-semibold leading-snug text-[#244C3A]">
                      {t(item.title)}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#49382C]/85">
                      {t(item.subtitle)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}

          {/* Direct CTA */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#244C3A]">
                {t('Planning a Wedding or Grand Opening?')}
              </h2>
              <p className="mt-2 text-sm text-[#49382C]/85">
                {t('Check open dates on our live calendar or share your preferred decor references.')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onPlanEvent()}
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-md bg-[#244C3A] px-6 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
            >
              {t('Plan Your Event')}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <TamilEndCard onCheckAvailability={() => onPlanEvent()} />

      <Lightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
}
