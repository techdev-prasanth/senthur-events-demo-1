import { useEffect, useState, type ReactNode } from 'react';
import {
  CalendarCheck,
  Instagram,
  MessageCircle,
  MessageSquareMore,
  Phone,
  X,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import type { PageRoute } from '../types';
import { useLanguage } from '../i18n';

interface FloatingContactButtonsProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

interface ActionItem {
  id: string;
  content: ReactNode;
}

export function FloatingContactButtons({
  currentRoute,
  onNavigate,
}: FloatingContactButtonsProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const showBooking = currentRoute !== 'booking' && currentRoute !== 'admin';
  const showFacebook = Boolean(BUSINESS.facebookUrl);

  const glassActionClass =
    'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/60 bg-[#FFFDF5]/80 text-[#244C3A] shadow-[0_8px_24px_rgba(18,38,28,0.14),inset_0_1px_0_rgba(255,255,255,0.85)] ring-1 ring-[#244C3A]/10 backdrop-blur-md transition-colors duration-200 hover:bg-[#FFFDF5]/95 active:scale-95';

  // Collect visible actions in order
  const actions: ActionItem[] = [];

  if (showFacebook) {
    actions.push({
      id: 'facebook',
      content: (
        <a
          href={BUSINESS.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          aria-label={t('Senthur Events on Facebook')}
          title={t('Facebook')}
          className={glassActionClass}
        >
          <span className="text-sm font-semibold">f</span>
        </a>
      ),
    });
  }

  if (showBooking) {
    actions.push({
      id: 'booking',
      content: (
        <button
          type="button"
          tabIndex={open ? 0 : -1}
          onClick={() => {
            setOpen(false);
            onNavigate('booking');
          }}
          aria-label={t('Check Availability')}
          title={t('Check Availability')}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C5A46D]/60 bg-[#244C3A]/85 text-[#FFFDF5] shadow-[0_8px_24px_rgba(18,38,28,0.22),inset_0_1px_0_rgba(255,255,255,0.28)] ring-1 ring-white/15 backdrop-blur-md transition-colors duration-200 hover:bg-[#244C3A]/95 active:scale-95"
        >
          <CalendarCheck className="h-5 w-5 text-[#C8E6C9]" />
        </button>
      ),
    });
  }

  actions.push(
    {
      id: 'instagram',
      content: (
        <a
          href={BUSINESS.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          aria-label={t('Follow Senthur Events on Instagram')}
          title={t('Instagram')}
          className={glassActionClass}
        >
          <Instagram className="h-5 w-5" />
        </a>
      ),
    },
    {
      id: 'phone',
      content: (
        <a
          href={BUSINESS.telHref}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          aria-label={t('Call Senthur Events')}
          title={`${t('Call Senthur Events')} ${BUSINESS.phoneDisplay}`}
          className={glassActionClass}
        >
          <Phone className="h-5 w-5" />
        </a>
      ),
    },
    {
      id: 'whatsapp',
      content: (
        <a
          href={buildWhatsAppLink(
            t('Vanakkam Senthur Events! I would like to check availability for an event.')
          )}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
          aria-label={t('Enquire on WhatsApp')}
          title={t('WhatsApp Enquiry')}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 bg-[#25D366]/85 text-white shadow-[0_8px_24px_rgba(37,211,102,0.28),inset_0_1px_0_rgba(255,255,255,0.45)] backdrop-blur-md transition-colors duration-200 hover:bg-[#25D366]/95 active:scale-95"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
      ),
    }
  );

  // Spread evenly along a 90° arc (top -> left) around the bottom-right button
  const radius = actions.length >= 5 ? 116 : 96;

  return (
    <div
      className="fixed right-4 bottom-4 z-40 h-14 w-14 sm:right-6 sm:bottom-6"
      aria-label={t('Quick contact shortcuts')}
    >
      {/* Radial spread action buttons */}
      {actions.map((action, index) => {
        const step = actions.length > 1 ? 90 / (actions.length - 1) : 0;
        // 90° = straight up, 180° = straight left
        const angleRad = ((90 + index * step) * Math.PI) / 180;
        const x = Math.round(Math.cos(angleRad) * radius);
        const y = Math.round(-Math.sin(angleRad) * radius);

        return (
          <div
            key={action.id}
            style={{
              transform: open
                ? `translate(${x}px, ${y}px) scale(1)`
                : 'translate(0px, 0px) scale(0.5)',
              transitionDelay: open ? `${index * 35}ms` : '0ms',
            }}
            aria-hidden={!open}
            className={`absolute top-1 left-1 transition-all duration-300 ease-out ${
              open
                ? 'pointer-events-auto opacity-100'
                : 'pointer-events-none opacity-0'
            }`}
          >
            {action.content}
          </div>
        );
      })}

      {/* Main glass round toggle button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? t('Close contact options') : t('Open contact options')}
        title={open ? t('Close') : t('Contact')}
        className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/55 bg-[#244C3A]/80 text-[#FFFDF5] shadow-[0_10px_28px_rgba(18,38,28,0.28),inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-[#C5A46D]/40 backdrop-blur-xl transition-all duration-200 hover:scale-105 hover:bg-[#244C3A]/90 active:scale-95"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageSquareMore className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}