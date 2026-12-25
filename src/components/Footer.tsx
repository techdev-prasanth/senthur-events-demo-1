import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { PageRoute } from '../types';
import { BUSINESS, buildWhatsAppLink } from '../data/business';
import { KolamBorderPattern, ThaaliEmblem } from './TamilMotifs';
import { useLanguage } from '../i18n';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();
  const { language, t } = useLanguage();

  return (
    <footer className="bg-[#1A382A] text-[#FFFDF5]">
      <KolamBorderPattern className="h-6 w-full text-[#C5A46D]/60" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left"
            >
              <ThaaliEmblem className="h-6 w-10" stroke="#C5A46D" accent="#FFFDF5" />
              <span className="font-display text-3xl font-semibold tracking-tight text-[#FFFDF5]">
                {BUSINESS.name}
              </span>
            </button>
            <p className="font-serif-support mt-4 text-sm italic text-[#C8E6C9]">
              “{language === 'ta' ? BUSINESS.tamilTagline : BUSINESS.tagline}”
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E8DDC8]/80">
              {t('Traditional Tamil wedding planning, grand shop openings, and authentic event decoration in Erode, Tamil Nadu.')}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('Follow Senthur Events on Instagram')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E8DDC8]/20 text-[#FFFDF5] transition-colors hover:border-[#C5A46D] hover:bg-[#244C3A]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppLink(
                  language === 'ta'
                    ? 'வணக்கம் செந்தூர் ஈவென்ட்ஸ், ஒரு நிகழ்ச்சி குறித்து பேச விரும்புகிறேன்.'
                    : 'Vanakkam Senthur Events, I would like to discuss an event.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('Enquire on WhatsApp')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E8DDC8]/20 text-[#FFFDF5] transition-colors hover:border-[#C5A46D] hover:bg-[#244C3A]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.telHref}
                aria-label={t('Call Senthur Events')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E8DDC8]/20 text-[#FFFDF5] transition-colors hover:border-[#C5A46D] hover:bg-[#244C3A]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#C5A46D]">
              {t('Explore')}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E8DDC8]/85">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-[#FFFDF5]">
                  {t('Home')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('gallery')} className="hover:text-[#FFFDF5]">
                  {t('Our Gallery')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-[#FFFDF5]">
                  {t('About Us')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-[#FFFDF5]">
                  {t('Contact')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('booking')} className="hover:text-[#FFFDF5]">
                  {t('Check Availability')}
                </button>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#C5A46D]">
              {t('Services')}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E8DDC8]/85">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-[#FFFDF5]"
                >
                  {t('Wedding Management')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-[#FFFDF5]"
                >
                  {t('Shop Opening & Grand Launches')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="hover:text-[#FFFDF5]"
                >
                  {t('Wedding Stage & Mandap Decoration')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'services')}
                  className="hover:text-[#FFFDF5]"
                >
                  {t('Floral Decoration')}
                </button>
              </li>
            </ul>
          </div>

          {/* Verified Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#C5A46D]">
              {t('Reach Us')}
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#E8DDC8]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C8E6C9]" />
                <a href={BUSINESS.telHref} className="tabular-nums hover:text-[#FFFDF5]">
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C8E6C9]" />
                <a href={BUSINESS.mailtoHref} className="break-all hover:text-[#FFFDF5]">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C8E6C9]" />
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed hover:text-[#FFFDF5]"
                >
                  {BUSINESS.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#E8DDC8]/15 pt-8 text-xs text-[#E8DDC8]/65 sm:flex-row sm:items-center">
          <p>© {year} {BUSINESS.name}. {t('All rights reserved.')}</p>
          <div className="flex items-center gap-6">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FFFDF5]"
            >
              Google Maps
            </a>
            {/* <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="hover:text-[#FFFDF5]"
            >
              {t('Staff Login')}
            </button> */}
          </div>
        </div>
      </div>
    </footer>
  );
}
