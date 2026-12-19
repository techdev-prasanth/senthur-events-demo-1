import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/media';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../i18n';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const { t } = useLanguage();

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#12261C]/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close viewer')}
            className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFDF5]/25 text-[#FFFDF5] transition-colors hover:bg-[#FFFDF5]/15 sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex - 1 + items.length) % items.length);
                }}
                aria-label={t('Previous image')}
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFDF5]/25 bg-[#12261C]/60 text-[#FFFDF5] transition-colors hover:bg-[#FFFDF5]/20 sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex((activeIndex + 1) % items.length);
                }}
                aria-label={t('Next image')}
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FFFDF5]/25 bg-[#12261C]/60 text-[#FFFDF5] transition-colors hover:bg-[#FFFDF5]/20 sm:right-6"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          ) : null}

          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-5xl flex-col items-center"
          >
            <div className="relative max-h-[72vh] w-full overflow-hidden rounded-lg bg-[#1A382A]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                loading="eager"
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 w-full text-center text-[#FFFDF5]">
              <p className="text-xs tracking-[0.16em] uppercase text-[#C8E6C9]">
                {activeItem.categories.map((category) => t(category)).join(' · ')}
                {activeItem.isIllustrative
                  ? ` · ${t('Illustrative Visual')}`
                  : ` · ${t('Project Photo')}`}
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold">
                {t(activeItem.title)}
              </h3>
              <p className="mt-1 text-sm text-[#E8DDC8]/85">{t(activeItem.subtitle)}</p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
