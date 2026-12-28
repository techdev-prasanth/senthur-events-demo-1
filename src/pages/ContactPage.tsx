import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Star,
} from 'lucide-react';
import { BUSINESS, EVENT_TYPES, buildWhatsAppLink } from '../data/business';
import {
  fetchGoogleReviews,
  submitContactInquiry,
  type GoogleReviewsResponse,
} from '../services/api';
import { TamilEndCard } from '../components/TamilEndCard';
import { WeddingSceneOverlay } from '../components/WeddingSceneOverlay';
import { useLanguage } from '../i18n';

interface ContactPageProps {
  onCheckAvailability: () => void;
}

const GOOGLE_MAPS_REVIEWS_URL =
  'https://www.google.com/maps/place/Senthur+Events/@11.3603189,77.721249,1023m/data=!3m1!1e3!4m16!1m9!3m8!1s0x3a52e7bb1baceed7:0x10909858be45c220!2sSenthur+Events!8m2!3d11.3603137!4d77.7238239!9m1!1b1!16s%2Fg%2F11mypn9s4g!3m5!1s0x3a52e7bb1baceed7:0x10909858be45c220!8m2!3d11.3603137!4d77.7238239!16s%2Fg%2F11mypn9s4g?hl=en-US';

export function ContactPage({ onCheckAvailability }: ContactPageProps) {
  const { language, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState<string>('Wedding');
  const [eventDate, setEventDate] = useState('');
  const [venue, setVenue] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successRef, setSuccessRef] = useState('');
  const [whatsappShareUrl, setWhatsappShareUrl] = useState('');

  const [reviewsData, setReviewsData] = useState<GoogleReviewsResponse | null>(null);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchGoogleReviews()
      .then((data) => {
        if (active) setReviewsData(data);
      })
      .catch(() => {
        // Fail silently and keep the direct Google Maps link visible
      })
      .finally(() => {
        if (active) setReviewsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const buildEnquiryWhatsAppText = (payload: {
    referenceCode?: string;
    fullName: string;
    phone: string;
    email: string;
    eventType: string;
    eventDate: string;
    venue: string;
    message: string;
  }) => {
    const lines = [
      language === 'ta'
        ? 'வணக்கம் செந்தூர் ஈவென்ட்ஸ், புதிய விசாரணை:'
        : 'Vanakkam Senthur Events, new event enquiry:',
      `Name: ${payload.fullName}`,
      `Phone: ${payload.phone}`,
      `Email: ${payload.email}`,
      `Event Type: ${payload.eventType}`,
      payload.eventDate ? `Date: ${payload.eventDate}` : '',
      payload.venue ? `Venue: ${payload.venue}` : '',
      `Message: ${payload.message}`,
    ].filter(Boolean);

    return lines.join('\n');
  };

  
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setError('');
  setSuccessRef('');
  setWhatsappShareUrl('');

  if (fullName.trim().length < 2) {
    setError('Please enter your full name.');
    return;
  }

  const phoneDigits = phone.replace(/\D/g, '');

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    setError('Please enter a valid phone number.');
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    setError('Please enter a valid email address.');
    return;
  }

  if (message.trim().length < 5) {
    setError('Please share a brief message about your event.');
    return;
  }

  const trimmedPayload = {
    fullName: fullName.trim(),
    phone: phone.trim(),
    email: email.trim(),
    eventType,
    eventDate,
    venue: venue.trim(),
    message: message.trim(),
    website,
  };

  // Open the tab immediately during the user's click.
  // This avoids popup blockers after the API request.
  const whatsappWindow = window.open('about:blank', '_blank');

  if (whatsappWindow) {
    whatsappWindow.opener = null;
  }

  setSubmitting(true);

  try {
    const res = await submitContactInquiry(trimmedPayload);

    const waText = buildEnquiryWhatsAppText({
      referenceCode: res.referenceCode,
      ...trimmedPayload,
    });

    const waUrl = buildWhatsAppLink(waText);

    setSuccessRef(res.referenceCode);
    setWhatsappShareUrl(waUrl);

    if (whatsappWindow && !whatsappWindow.closed) {
      whatsappWindow.location.href = waUrl;
    } else {
      // Fallback if the browser blocks the new tab.
      window.location.href = waUrl;
    }

    setFullName('');
    setPhone('');
    setEmail('');
    setEventDate('');
    setVenue('');
    setMessage('');
  } catch (err) {
    if (whatsappWindow && !whatsappWindow.closed) {
      whatsappWindow.close();
    }

    setError(
      err instanceof Error
        ? err.message
        : 'Unable to send enquiry. Please try again.'
    );
  } finally {
    setSubmitting(false);
  }
};

  return (
    <main className="pt-20">
      {/* Header */}
      <section className="relative isolate bg-woven-leaf py-20 lg:py-24">
        <WeddingSceneOverlay scene="contact" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#6F9674]">
            {t('Let’s Plan Your Celebration')}
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.5rem,5vw,4.3rem)] font-semibold leading-[1.06] text-[#244C3A]">
            {t('Tell Us What You’re Planning.')}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-[1.7] text-[#49382C]/85">
            {t('Let’s discuss the date, venue, and arrangements you need. Reach us directly or send your enquiry through the form below.')}
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-[#FFFDF5] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          {/* Verified Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#244C3A]">
                {t('Direct Contact')}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#49382C]/85">
                {t('Speak with Senthur Events for wedding management, shop openings, and event decoration in Erode and nearby areas.')}
              </p>
            </div>

            <div className="divide-y divide-[#244C3A]/10 border-y border-[#244C3A]/10">
              <a
                href={BUSINESS.telHref}
                className="flex items-start gap-4 py-5 transition-colors hover:text-[#1A382A]"
              >
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#6F9674]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6F9674]">
                    {t('Phone')}
                  </p>
                  <p className="mt-1 text-base font-medium text-[#244C3A] tabular-nums">
                    {BUSINESS.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={buildWhatsAppLink(
                  language === 'ta'
                    ? 'வணக்கம் செந்தூர் ஈவென்ட்ஸ், ஒரு நிகழ்ச்சி குறித்து பேச விரும்புகிறேன்.'
                    : 'Vanakkam Senthur Events, I would like to discuss an event.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 py-5 transition-colors hover:text-[#1A382A]"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#6F9674]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6F9674]">
                    {t('WhatsApp')}
                  </p>
                  <p className="mt-1 text-base font-medium text-[#244C3A] tabular-nums">
                    {BUSINESS.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS.mailtoHref}
                className="flex items-start gap-4 py-5 transition-colors hover:text-[#1A382A]"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#6F9674]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6F9674]">
                    {t('Email')}
                  </p>
                  <p className="mt-1 break-all text-base font-medium text-[#244C3A]">
                    {BUSINESS.email}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 py-5 transition-colors hover:text-[#1A382A]"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#6F9674]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6F9674]">
                    {t('Address')}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#244C3A]">
                    {BUSINESS.address}
                  </p>
                </div>
              </a>

              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 py-5 transition-colors hover:text-[#1A382A]"
              >
                <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#6F9674]" />
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#6F9674]">
                    {t('Instagram')}
                  </p>
                  <p className="mt-1 text-base font-medium text-[#244C3A]">
                    {BUSINESS.instagramHandle}
                  </p>
                </div>
              </a>
            </div>

            <button
              type="button"
              onClick={onCheckAvailability}
              className="w-full rounded-md bg-[#EDF5EE] px-6 py-3.5 text-sm font-semibold text-[#244C3A] transition-colors hover:bg-[#C8E6C9]"
            >
              {t('Looking for a specific date? Check Live Calendar')}
            </button>
          </div>

          {/* Functional Backend Inquiry Form */}
          <div className="rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/45 p-6 sm:p-10 lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#244C3A]">
              {t('Send an Enquiry')}
            </h2>
            <p className="mt-2 text-sm text-[#49382C]/80">
              {t('Fields marked with * are required. Your message is stored directly with our team.')}
            </p>

            {successRef ? (
              <div className="mt-6 rounded-md border border-[#6F9674]/40 bg-[#FFFDF5] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#244C3A]" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#244C3A]">
                      {t('Enquiry Received')}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#49382C]">
                      {t('Thank you for contacting Senthur Events. Your enquiry reference is')}{' '}
                      <strong className="font-semibold text-[#244C3A] tabular-nums">
                        {successRef}
                      </strong>
                      . {t('Our team will reach out to discuss your celebration.')}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      {whatsappShareUrl ? (
                        <a
                          href={whatsappShareUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md bg-[#244C3A] px-4 py-2 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {t('Share on WhatsApp')}
                        </a>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => {
                          setSuccessRef('');
                          setWhatsappShareUrl('');
                        }}
                        className="text-sm font-medium text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4"
                      >
                        {t('Send another enquiry')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Full Name *')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('Your full name')}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Phone Number *')}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Email Address *')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('you@example.com')}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Event Type')}
                    </label>
                    <select
                      id="contact-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {t(type)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Event Date (optional)')}
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-venue"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Venue / Event Location')}
                    </label>
                    <input
                      id="contact-venue"
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder={t('Mandapam / area / city')}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                  >
                    {t('Message *')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('Share your requirements, preferred themes, or questions...')}
                    className="w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] p-3.5 text-sm text-[#244C3A]"
                  />
                </div>

                {error ? (
                  <p role="alert" className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800">
                    {t(error)}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#244C3A] px-6 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A] disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  {t(submitting ? 'Sending Enquiry...' : 'Send Enquiry')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Live Google Reviews */}
      <section className="bg-[#FFFDF5] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                {t('Google Reviews')}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#244C3A]">
                {t('What Families Say About Us')}
              </h2>
              {reviewsData && reviewsData.rating > 0 ? (
                <div className="mt-3 flex items-center gap-2 text-sm text-[#49382C]">
                  <span className="font-semibold text-[#244C3A] tabular-nums">
                    {reviewsData.rating.toFixed(1)}
                  </span>
                  <div className="flex items-center gap-0.5 text-[#C5A46D]" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.round(reviewsData.rating) ? 'fill-[#C5A46D]' : ''
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[#49382C]/75">
                    ({reviewsData.userRatingCount} {t('reviews on Google')})
                  </span>
                </div>
              ) : null}
            </div>

            <a
              href={GOOGLE_MAPS_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4"
            >
              {t('See all reviews on Google')}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {reviewsLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-44 animate-pulse rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/45 p-6"
                />
              ))}
            </div>
          ) : reviewsData && reviewsData.reviews.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviewsData.reviews.slice(0, 6).map((review, index) => (
                <article
                  key={`${review.authorName}-${index}`}
                  className="flex flex-col justify-between rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/45 p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#C5A46D]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating ? 'fill-[#C5A46D]' : 'text-[#244C3A]/20'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#49382C]/65">
                        {review.relativeTime}
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-[#49382C]/90">
                      {review.text}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3 border-t border-[#244C3A]/10 pt-4">
                    {review.authorPhotoUrl ? (
                      <img
                        src={review.authorPhotoUrl}
                        alt={review.authorName}
                        className="h-8 w-8 rounded-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#244C3A] text-xs font-semibold text-[#FFFDF5]">
                        {review.authorName.charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#244C3A]">
                        {review.authorName}
                      </p>
                      <p className="text-xs text-[#6F9674]">{t('Google Review')}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-[#244C3A]/10 bg-[#EDF5EE]/45 p-6 text-sm text-[#49382C]/85">
              {t('Live reviews are temporarily unavailable. You can view our latest ratings directly on Google Maps.')}
            </div>
          )}
        </div>
      </section>

      {/* Embedded Responsive Google Map */}
      <section className="bg-[#EDF5EE]/70 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6F9674]">
                {t('Location')}
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#244C3A]">
                {t('Find Senthur Events in Erode')}
              </h2>
            </div>
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#244C3A] underline decoration-[#C5A46D] underline-offset-4"
            >
              {t('Open in Google Maps')}
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="overflow-hidden rounded-lg border border-[#244C3A]/15 bg-[#FFFDF5]">
            <iframe
              title={t('Senthur Events Location Map — Erode, Tamil Nadu')}
              src={BUSINESS.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <TamilEndCard onCheckAvailability={onCheckAvailability} />
    </main>
  );
}