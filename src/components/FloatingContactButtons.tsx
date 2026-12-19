import { CalendarCheck, Instagram, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import type { PageRoute } from '../types';
import { useLanguage } from '../i18n';

interface FloatingContactButtonsProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

/** Optional Facebook button renders strictly when BUSINESS.facebookUrl is provided. */
function OptionalFacebookLink() {
  const { t } = useLanguage();
  if (!BUSINESS.facebookUrl) return null;
  return (
    <a
      href={BUSINESS.facebookUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('Senthur Events on Facebook')}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[#244C3A]/15 bg-[#FFFDF5] text-[#244C3A] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#EDF5EE]"
    >
      <span className="text-sm font-semibold">f</span>
    </a>
  );
}

export function FloatingContactButtons({
  currentRoute,
  onNavigate,
}: FloatingContactButtonsProps) {
  const { t } = useLanguage();

  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6"
      aria-label={t('Quick contact shortcuts')}
    >
      <OptionalFacebookLink />

      {currentRoute !== 'booking' && currentRoute !== 'admin' ? (
        <button
          type="button"
          onClick={() => onNavigate('booking')}
          aria-label={t('Check Availability')}
          title={t('Check Availability')}
          className="hidden h-11 items-center gap-2 rounded-full border border-[#C5A46D]/50 bg-[#244C3A] px-4 text-xs font-medium text-[#FFFDF5] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1A382A] sm:inline-flex"
        >
          <CalendarCheck className="h-4 w-4 shrink-0 text-[#C8E6C9]" />
          <span className="whitespace-nowrap">{t('Check Dates')}</span>
        </button>
      ) : null}

      <a
        href={BUSINESS.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Follow Senthur Events on Instagram')}
        title={t('Instagram')}
        className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#244C3A]/15 bg-[#FFFDF5] text-[#244C3A] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#EDF5EE] sm:flex"
      >
        <Instagram className="h-4 w-4" />
      </a>

      <a
        href={BUSINESS.telHref}
        aria-label={t('Call Senthur Events')}
        title={`${t('Call Senthur Events')} ${BUSINESS.phoneDisplay}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#244C3A]/15 bg-[#FFFDF5] text-[#244C3A] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#EDF5EE]"
      >
        <Phone className="h-4 w-4" />
      </a>

      <a
        href={buildWhatsAppLink(
          t('Vanakkam Senthur Events! I would like to check availability for an event.')
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Enquire on WhatsApp')}
        title={t('WhatsApp Enquiry')}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#244C3A] text-[#FFFDF5] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1A382A]"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
    </div>
  );
}
