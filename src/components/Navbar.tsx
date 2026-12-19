import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import type { PageRoute } from '../types';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import { ThaaliEmblem } from './TamilMotifs';
import { useLanguage } from '../i18n';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const NAV_LINKS: Array<{ label: string; route: PageRoute; sectionId?: string }> = [
  { label: 'Home', route: 'home' },
  { label: 'Gallery', route: 'gallery' },
  { label: 'Services', route: 'home', sectionId: 'services' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const isHeroOverlay = currentRoute === 'home' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isHeroOverlay
            ? 'bg-gradient-to-b from-[#1A382A]/75 via-[#1A382A]/35 to-transparent text-[#FFFDF5]'
            : 'border-b border-[#244C3A]/10 bg-[#FFFDF5]/95 text-[#244C3A] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Brand wordmark + connected thaali emblem */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded"
            aria-label={`${BUSINESS.name} ${t('Home')}`}
          >
            <ThaaliEmblem
              className="h-6 w-9 shrink-0"
              stroke={isHeroOverlay ? '#E8DDC8' : '#C5A46D'}
              accent={isHeroOverlay ? '#FFFDF5' : '#244C3A'}
            />
            <span className="font-display text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0">
              {BUSINESS.name}
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label={t('Primary Navigation')}
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.sectionId === undefined && currentRoute === item.route;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.route, item.sectionId)}
                  className={`group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isHeroOverlay
                      ? 'text-[#FFFDF5]/90 hover:text-[#FFFDF5]'
                      : 'text-[#244C3A]/80 hover:text-[#244C3A]'
                  }`}
                >
                  {t(item.label)}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-200 ${
                      isHeroOverlay ? 'bg-[#E8DDC8]' : 'bg-[#244C3A]'
                    } ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary booking CTA + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'ta' : 'en')}
              aria-label={language === 'en' ? 'தமிழுக்கு மாற்றவும்' : 'Switch to English'}
              aria-pressed={language === 'ta'}
              className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                isHeroOverlay
                  ? 'border-[#FFFDF5]/35 text-[#FFFDF5] hover:bg-[#FFFDF5]/10'
                  : 'border-[#244C3A]/20 text-[#244C3A] hover:bg-[#EDF5EE]'
              }`}
            >
              {language === 'en' ? 'தமிழ்' : 'English'}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className={`hidden whitespace-nowrap shrink-0 rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-200 lg:inline-flex ${
                isHeroOverlay
                  ? 'bg-[#FFFDF5] text-[#244C3A] hover:bg-[#C8E6C9]'
                  : 'bg-[#244C3A] text-[#FFFDF5] hover:bg-[#1A382A]'
              }`}
            >
              {t('Check Availability')}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t('Open menu')}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors lg:hidden ${
                isHeroOverlay
                  ? 'text-[#FFFDF5] hover:bg-[#FFFDF5]/15'
                  : 'text-[#244C3A] hover:bg-[#C8E6C9]/45'
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] bg-[#1A382A]/50 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col bg-[#FFFDF5] p-6 text-[#244C3A] shadow-2xl"
              aria-label={t('Mobile Navigation')}
            >
              <div className="flex items-center justify-between border-b border-[#244C3A]/10 pb-5">
                <span className="flex items-center gap-2">
                  <ThaaliEmblem className="h-5 w-8" stroke="#C5A46D" accent="#244C3A" />
                  <span className="font-display text-2xl font-semibold">{BUSINESS.name}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label={t('Close menu')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#244C3A] hover:bg-[#C8E6C9]/50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.sectionId === undefined && currentRoute === item.route;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleLinkClick(item.route, item.sectionId)}
                      className={`flex min-h-12 items-center justify-between rounded-md px-3 text-left text-base font-medium transition-colors ${
                        active
                          ? 'bg-[#EDF5EE] text-[#244C3A]'
                          : 'text-[#49382C] hover:bg-[#EDF5EE]/70'
                      }`}
                    >
                      {t(item.label)}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleLinkClick('admin')}
                  className="mt-2 flex min-h-12 items-center rounded-md px-3 text-left text-sm font-medium text-[#6F9674] hover:bg-[#EDF5EE]/60"
                >
                  {t('Staff Portal')}
                </button>
              </div>

              <div className="mt-auto space-y-3 border-t border-[#244C3A]/10 pt-5">
                <button
                  type="button"
                  onClick={() => handleLinkClick('booking')}
                  className="w-full rounded-md bg-[#244C3A] px-5 py-3.5 text-sm font-medium text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
                >
                  {t('Check Availability')}
                </button>
                <a
                  href={buildWhatsAppLink(
                    language === 'ta'
                      ? 'வணக்கம் செந்தூர் ஈவென்ட்ஸ், வரவிருக்கும் கொண்டாட்டம் குறித்து விசாரிக்க விரும்புகிறேன்.'
                      : 'Vanakkam Senthur Events, I would like to enquire about an upcoming celebration.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-[#244C3A]/20 px-5 py-3 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#EDF5EE]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('WhatsApp Enquiry')}
                </a>
                <p className="pt-1 text-center text-xs text-[#49382C]/70 tabular-nums">
                  {BUSINESS.phoneDisplay}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
