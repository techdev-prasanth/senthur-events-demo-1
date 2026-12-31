
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MessageCircle,
  Search,
  Send,
} from 'lucide-react';
import { BUSINESS, EVENT_TYPES, buildWhatsAppLink } from '../data/business';
import {
  fetchDateAvailability,
  fetchMonthAvailability,
  lookupBookingStatus,
  submitBookingRequest,
  submitLeadRequest,
} from '../services/api';
import type {
  DayAvailabilityDetail,
  DayAvailabilitySummary,
  EventType,
  PublicBookingStatusLookup,
  TimeSlotId,
} from '../types';
import { AvailabilityCalendar } from '../components/AvailabilityCalendar';
import { TamilEndCard } from '../components/TamilEndCard';
import type { BookingPrefill } from './HomePage';
import { useLanguage } from '../i18n';

interface BookingPageProps {
  prefill?: BookingPrefill | null;
  onClearPrefill: () => void;
}

const REQUIREMENT_OPTIONS = [
  'Reception Backdrop',
  'Manavarai Decoration',
  'Stage Lighting',
  'DJ',
  'Light Music',
] as const;

const AREA_OPTIONS = [
  'Erode',
  'Gobichettipalayam',
  'Bhavani',
  'Perundurai',
  'Sathyamangalam',
  'Other Erode Surrounding Areas',
  'Other',
];

function getTodayIST(): string {
  const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

function formatReadableDate(
  dateStr: string,
  language: 'en' | 'ta'
): string {
  if (!dateStr) return '';

  const [y, m, d] = dateStr.split('-').map(Number);

  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(
    language === 'ta' ? 'ta-IN' : 'en-IN',
    {
      weekday: 'short',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }
  );
}

function slotStatusLabel(
  status: 'available' | 'pending' | 'booked' | 'unavailable'
) {
  switch (status) {
    case 'available':
      return {
        text: 'Available',
        className: 'text-[#244C3A]',
      };
    case 'pending':
      return {
        text: 'Pending Request',
        className: 'text-[#7A5D2B]',
      };
    case 'booked':
      return {
        text: 'Booked',
        className: 'text-[#FFFDF5]',
      };
    case 'unavailable':
      return {
        text: 'Unavailable',
        className: 'text-[#49382C]/55',
      };
  }
}

const UNAVAILABLE_MESSAGE =
  'Date is Unavailable. Please contact us at +91 9578547696 or send us a message on WhatsApp.';

export function BookingPage({
  prefill,
  onClearPrefill,
}: BookingPageProps) {
  const { language, t } = useLanguage();

  const today = getTodayIST();

  const initialDate =
    prefill?.eventDate && prefill.eventDate >= today
      ? prefill.eventDate
      : today;

  const [monthKey, setMonthKey] = useState(initialDate.slice(0, 7));
  const [monthDays, setMonthDays] = useState<DayAvailabilitySummary[]>([]);
  const [monthLoading, setMonthLoading] = useState(true);
  const [monthError, setMonthError] = useState('');

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [dateDetail, setDateDetail] =
    useState<DayAvailabilityDetail | null>(null);
  const [dateLoading, setDateLoading] = useState(false);
  const [dateError, setDateError] = useState('');

  // Customer and booking details

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState(prefill?.phone || '');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState<EventType>(
    prefill?.eventType || 'Wedding'
  );
  const [timeSlot, setTimeSlot] = useState<TimeSlotId | ''>('');
  const [alternativeDate, setAlternativeDate] = useState('');
  const [venue, setVenue] = useState(prefill?.venue || '');
  const [guestCount, setGuestCount] = useState('250');
  const [decorationRequirements, setDecorationRequirements] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  // Mandapam details

  const [area, setArea] = useState('Erode');
  const [mandapamName, setMandapamName] = useState('');
  const [mandapamLocation, setMandapamLocation] = useState('');
  const [mandapamHeight, setMandapamHeight] = useState('');
  const [mandapamWidth, setMandapamWidth] = useState('');
  const [mandapamSize, setMandapamSize] = useState('');

  // Multiple decoration requirements

  const [requirements, setRequirements] = useState<string[]>([]);

  // Booking submission

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    eventType: EventType;
    eventDate: string;
    timeSlotLabel: string;
    message: string;
  } | null>(null);

  // Booking status lookup

  const [lookupRef, setLookupRef] = useState('');
  const [lookupPhone, setLookupPhone] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] =
    useState<PublicBookingStatusLookup | null>(null);

  // Handle prefilled booking information

  useEffect(() => {
    if (prefill) {
      if (prefill.eventType) {
        setEventType(prefill.eventType);
      }

      if (prefill.venue) {
        setVenue(prefill.venue);
      }

      if (prefill.phone) {
        setPhone(prefill.phone);
      }

      if (prefill.eventDate && prefill.eventDate >= today) {
        setSelectedDate(prefill.eventDate);
        setMonthKey(prefill.eventDate.slice(0, 7));
      }

      onClearPrefill();
    }
  }, [prefill, onClearPrefill, today]);

  // Load calendar month availability

  const loadMonth = useCallback(async (targetMonth: string) => {
    setMonthLoading(true);
    setMonthError('');

    try {
      const res = await fetchMonthAvailability(targetMonth);
      setMonthDays(res.days);
    } catch (err) {
      setMonthError(
        err instanceof Error
          ? err.message
          : 'Unable to load live availability from the booking server.'
      );
    } finally {
      setMonthLoading(false);
    }
  }, []);

  // Load availability for the selected date

  const loadDateDetail = useCallback(async (targetDate: string) => {
    setDateLoading(true);
    setDateError('');

    try {
      const detail = await fetchDateAvailability(targetDate);

      setDateDetail(detail);

      setTimeSlot((prev) => {
        if (
          prev &&
          detail.slots.some(
            (slot) =>
              slot.slotId === prev && slot.status === 'available'
          )
        ) {
          return prev;
        }

        const firstOpen = detail.slots.find(
          (slot) => slot.status === 'available'
        );

        return firstOpen ? firstOpen.slotId : '';
      });
    } catch (err) {
      setDateDetail(null);
      setTimeSlot('');

      setDateError(
        err instanceof Error
          ? err.message
          : 'Unable to load slot availability right now.'
      );
    } finally {
      setDateLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMonth(monthKey);
  }, [monthKey, loadMonth]);

  useEffect(() => {
    if (selectedDate) {
      void loadDateDetail(selectedDate);
    }
  }, [selectedDate, loadDateDetail]);

  // Toggle multiple decoration requirements

  const toggleRequirement = (requirement: string) => {
    setRequirements((prev) =>
      prev.includes(requirement)
        ? prev.filter((item) => item !== requirement)
        : [...prev, requirement]
    );
  };

  // Send all filled details to WhatsApp without displaying prices

  const handleSendBookingWhatsApp = () => {
    setSubmitError('');

    if (fullName.trim().length < 2) {
      setSubmitError('Please enter your full name before continuing.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setSubmitError('Please enter a valid phone number.');
      return;
    }

    if (!selectedDate || selectedDate < today) {
      setSubmitError('Please select today or a future event date.');
      return;
    }

    if (email.trim()) {
      if (
        email.trim().length > 120 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ) {
        setSubmitError('Please enter a valid email address or leave it blank.');
        return;
      }
    }

    if (alternativeDate && alternativeDate < today) {
      setSubmitError('Please select a valid alternative date.');
      return;
    }

    if (!mandapamName.trim()) {
      setSubmitError('Please enter the mandapam name.');
      return;
    }

    if (!mandapamLocation.trim()) {
      setSubmitError('Please enter the mandapam location.');
      return;
    }

    if (requirements.length === 0) {
      setSubmitError('Please select at least one required service.');
      return;
    }

    const selectedSlot = dateDetail?.slots.find(
      (slot) => slot.slotId === timeSlot
    );

    const selectedSlotIsAvailable =
      selectedSlot?.status === 'available';

    const whatsappMessage = [
      `Vanakkam ${BUSINESS.name},`,
      '',
      'I would like to enquire about event decoration and booking.',
      '',
      'CUSTOMER DETAILS',
      `Name: ${fullName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim() || 'Not provided'}`,
      '',
      'EVENT DETAILS',
      `Event Type: ${eventType}`,
      `Preferred Date: ${selectedDate}`,
      `Time Slot: ${
        selectedSlotIsAvailable
          ? selectedSlot.label
          : 'To be confirmed'
      }`,
      `Alternative Date: ${alternativeDate || 'Not provided'}`,
      `Expected Guests: ${guestCount || 'Not provided'}`,
      '',
      'MANDAPAM DETAILS',
      `Area: ${area}`,
      `Mandapam Name: ${mandapamName.trim()}`,
      `Mandapam Location: ${mandapamLocation.trim()}`,
      `Mandapam Height: ${
        mandapamHeight ? `${mandapamHeight} feet` : 'Not provided'
      }`,
      `Mandapam Width: ${
        mandapamWidth ? `${mandapamWidth} feet` : 'Not provided'
      }`,
      `Overall Size / Measurements: ${
        mandapamSize.trim() || 'Not provided'
      }`,
      '',
      'REQUIRED SERVICES',
      ...requirements.map(
        (requirement, index) => `${index + 1}. ${requirement}`
      ),
      '',
      `Additional Decoration Requirements: ${
        decorationRequirements.trim() || 'None'
      }`,
      `Additional Message: ${message.trim() || 'None'}`,
      '',
      'Please check the availability and share a quotation for the selected services.',
      'Thank you.',
    ].join('\n');

    const whatsappUrl = buildWhatsAppLink(whatsappMessage);

    window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer'
    );
  };

  // Submit booking request to the backend

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!selectedDate) {
      setSubmitError(
        'Please select a preferred event date from the calendar.'
      );
      return;
    }

    if (
      selectedDate < today ||
      (alternativeDate && alternativeDate < today)
    ) {
      setSubmitError('Please select today or a future event date.');
      return;
    }

    if (
      !timeSlot ||
      dateDetail?.slots.find(
        (slot) => slot.slotId === timeSlot
      )?.status !== 'available'
    ) {
      setSubmitError(UNAVAILABLE_MESSAGE);
      return;
    }

    if (fullName.trim().length < 2) {
      setSubmitError('Please enter your full name.');
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '').length;

    if (phoneDigits < 10 || phoneDigits > 15) {
      setSubmitError('Please enter a valid phone number.');
      return;
    }

    if (
      email.trim() &&
      (
        email.trim().length > 120 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      )
    ) {
      setSubmitError(
        'Please enter a valid email address or leave it blank.'
      );
      return;
    }

    const venueDetails = [
      mandapamName.trim(),
      mandapamLocation.trim(),
      area.trim(),
    ].filter(Boolean).join(', ');

    if (
      mandapamName.trim().length < 2 ||
      mandapamLocation.trim().length < 2 ||
      venueDetails.length > 500
    ) {
      setSubmitError('Please enter the venue or event location.');
      return;
    }

    const guestsNum = Number(guestCount);

    if (
      !Number.isInteger(guestsNum) ||
      guestsNum < 10 ||
      guestsNum > 10000
    ) {
      setSubmitError(
        'Please enter a valid expected guest count between 10 and 10,000.'
      );
      return;
    }

    if (
      decorationRequirements.length > 500 ||
      message.length > 1000
    ) {
      setSubmitError(
        'Please shorten your decoration requirements or additional message.'
      );
      return;
    }

    setSubmitting(true);

    try {
      const leadRequirements = [
        ...requirements,
        decorationRequirements.trim(),
      ].filter(Boolean).join('\n');

      // Save the booking first, so a rejected slot never creates a CRM enquiry.
      const res = await submitBookingRequest({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        eventType,
        eventDate: selectedDate,
        timeSlot,
        alternativeDate,
        venue: venueDetails,
        guestCount: guestsNum,
        decorationRequirements: decorationRequirements.trim(),
        message: message.trim(),
        website,
      });

      // The booking is already saved, so a CRM problem must not show the customer an error.
      try {
        await submitLeadRequest({
          customerId: null,
          contactName: fullName.trim(),
          contactPhone: phone.trim(),
          contactEmail: email.trim(),
          formType: 'booking_request',
          decisionStatus: 'pending',
          title: `${eventType} Booking Request - ${fullName.trim()}`,
          eventType,
          selectedServices: requirements,
          source: 'Website',
          status: 'new',
          score: 50,
          expectedValue: 0,
          eventDate: selectedDate,
          guestCount: guestsNum,
          venuePreference: venueDetails.slice(0, 200),
          siteVisitDate: '',
          nextFollowUpDate: '',
          assignedTo: '',
          requirements: leadRequirements.slice(0, 1000),
          qualificationNotes: message.trim(),
          alternativeDate,
          area: area.trim(),
          mandapamName: mandapamName.trim(),
          mandapamLocation: mandapamLocation.trim(),
          dimensionHeight: mandapamHeight.trim(),
          dimensionWidth: mandapamWidth.trim(),
          dimensionNotes: mandapamSize.trim(),
          decorationRequirements: decorationRequirements.trim(),
          message: [
            `Reference: ${res.booking.referenceCode}`,
            `Time slot: ${res.booking.timeSlotLabel}`,
            message.trim(),
          ].filter(Boolean).join('\n'),
        });
      } catch (leadError) {
        console.error('Booking saved, but it could not be sent to the CRM:', leadError);
      }

      setConfirmation({
        referenceCode: res.booking.referenceCode,
        eventType: res.booking.eventType,
        eventDate: res.booking.eventDate,
        timeSlotLabel: res.booking.timeSlotLabel,
        message: res.message,
      });

      setLookupRef(res.booking.referenceCode);
      setLookupPhone(phone.trim());
      setDecorationRequirements('');
      setMessage('');

      await Promise.all([
        loadMonth(monthKey),
        loadDateDetail(selectedDate),
      ]);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Unable to submit booking request.';

      setSubmitError(
        /unavailable|already|pending|reserved|booked/i.test(errorMessage)
          ? UNAVAILABLE_MESSAGE
          : errorMessage
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Look up an existing booking

  const handleStatusLookup = async (e: FormEvent) => {
    e.preventDefault();

    setLookupError('');
    setLookupResult(null);
    setLookupLoading(true);

    try {
      const res = await lookupBookingStatus(
        lookupRef.trim(),
        lookupPhone.trim()
      );

      setLookupResult(res);
    } catch (err) {
      setLookupError(
        err instanceof Error
          ? err.message
          : 'Unable to look up booking status.'
      );
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <main className="pt-20">
      {/* Page Hero */}

      <section className="bg-woven-leaf py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#6F9674]">
            {t('Availability & Booking')}
          </p>

          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.4rem,4.8vw,4.2rem)] font-semibold leading-[1.06] text-[#244C3A]">
            {t('Your Date. Your Celebration. Let’s Begin.')}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#49382C]/85">
            {t(
              'Choose your event date, check available time slots directly from our live booking server, and send your request. Slots are marked as booked only after staff review and confirmation.'
            )}
          </p>
        </div>
      </section>

      {/* Main Calendar + Booking Form */}

      <section className="bg-[#FFFDF5] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
          {/* Left: Calendar + Slot Picker */}

          <div className="space-y-6 lg:col-span-6">
            {monthError ? (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-5 text-sm text-red-900"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                <div>
                  <p className="font-semibold">
                    {t('Live availability temporarily unreachable')}
                  </p>

                  <p className="mt-1">{t(monthError)}</p>

                  <a
                    href={buildWhatsAppLink(
                      language === 'ta'
                        ? `வணக்கம் ${BUSINESS.name}, ${selectedDate} தேதிக்கு நேரம் கிடைக்குமா?`
                        : `Vanakkam ${BUSINESS.name}, I would like to check availability for ${selectedDate}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 font-medium underline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t('Enquire directly on WhatsApp')}
                  </a>
                </div>
              </div>
            ) : null}

            <AvailabilityCalendar
              monthKey={monthKey}
              days={monthDays}
              selectedDate={selectedDate}
              loading={monthLoading}
              onChangeMonth={setMonthKey}
              onSelectDate={(date) => {
                setSelectedDate(date);
                setConfirmation(null);
                setSubmitError('');
              }}
            />

            {dateDetail &&
            !dateDetail.slots.some(
              (slot) => slot.status === 'available'
            ) ? (
              <p
                role="alert"
                className="rounded-md border border-[#C5A46D] bg-[#FFFDF5] px-4 py-3 text-sm text-[#49382C]"
              >
                Date is Unavailable. Please contact us at{' '}
                <a
                  className="font-semibold underline"
                  href="tel:+919578547696"
                >
                  +91 9578547696
                </a>{' '}
                or send us a message on{' '}
                <a
                  className="font-semibold underline"
                  href={buildWhatsAppLink(
                    `Vanakkam ${BUSINESS.name}, I would like to enquire about availability for ${selectedDate}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                .
              </p>
            ) : null}

            {/* Selected Date Slot Detail */}
{/* 
            <div className="rounded-lg border border-[#244C3A]/12 bg-[#EDF5EE]/55 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#6F9674]">
                    {t('Selected Date')}
                  </p>

                  <h2 className="font-display mt-1 text-2xl font-semibold text-[#244C3A]">
                    {formatReadableDate(selectedDate, language)}
                  </h2>
                </div>

                {dateDetail ? (
                  <p className="text-xs font-medium text-[#49382C]/80">
                    {dateDetail.mode === 'exclusive'
                      ? t('Exclusive single-booking day')
                      : `${t('Multi-slot mode')} · ${t('Capacity per time slot')}: ${dateDetail.capacity}`}
                  </p>
                ) : null}
              </div>

              {dateDetail?.publicNote ? (
                <p className="mt-3 rounded-md bg-[#FFFDF5] px-3.5 py-2.5 text-xs text-[#49382C]">
                  {dateDetail.publicNote}
                </p>
              ) : null}

              {dateError ? (
                <p
                  role="alert"
                  className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  {t(dateError)}
                </p>
              ) : null}

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {dateLoading ? (
                  <p className="py-4 text-sm text-[#49382C]/70 sm:col-span-2">
                    {t('Checking slots for this date...')}
                  </p>
                ) : dateDetail ? (
                  dateDetail.slots.map((slot) => {
                    const isOpen = slot.status === 'available';
                    const isPicked = timeSlot === slot.slotId && isOpen;
                    const labelMeta = slotStatusLabel(slot.status);

                    return (
                      <button
                        key={slot.slotId}
                        type="button"
                        disabled={!isOpen}
                        onClick={() => setTimeSlot(slot.slotId)}
                        className={`flex flex-col items-start rounded-md border p-4 text-left transition-all ${
                          slot.status === 'booked'
                            ? 'cursor-not-allowed border-[#244C3A] bg-[#244C3A] text-[#FFFDF5]'
                            : slot.status === 'pending'
                              ? 'cursor-not-allowed border-[#C5A46D] bg-[#E8DDC8]/75 text-[#49382C]'
                              : slot.status === 'unavailable'
                                ? 'cursor-not-allowed border-[#49382C]/15 bg-[#49382C]/6 text-[#49382C]/50'
                                : isPicked
                                  ? 'border-[#244C3A] bg-[#C8E6C9]/80 text-[#244C3A] ring-2 ring-[#244C3A]/40'
                                  : 'border-[#244C3A]/20 bg-[#FFFDF5] text-[#244C3A] hover:border-[#244C3A] hover:bg-[#EDF5EE]'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="text-sm font-semibold">
                            {t(slot.label)}
                          </span>
                          <Clock className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        </div>

                        <span className="mt-1 text-xs opacity-80">
                          {t(slot.timeRange)}
                        </span>

                        <span
                          className={`mt-2 text-[11px] font-semibold uppercase tracking-wide ${labelMeta.className}`}
                        >
                          {isPicked ? t('Selected') : t(labelMeta.text)}
                        </span>
                      </button>
                    );
                  })
                ) : (
                  <p className="py-4 text-sm text-[#49382C]/70 sm:col-span-2">
                    {t('Select a date from the calendar to view slot availability.')}
                  </p>
                )}
              </div>
            </div> */}

            {/* Track Existing Booking Status */}

            {/* <div className="rounded-lg border border-[#244C3A]/12 bg-[#FFFDF5] p-5 sm:p-6">
              <h3 className="font-display text-2xl font-semibold text-[#244C3A]">
                {t('Check Existing Request Status')}
              </h3>

              <p className="mt-1 text-xs text-[#49382C]/75">
                {t('Enter your booking reference code and matching 10-digit phone number.')}
              </p>

              <form
                onSubmit={handleStatusLookup}
                className="mt-4 grid gap-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  value={lookupRef}
                  onChange={(e) => setLookupRef(e.target.value)}
                  placeholder="SE-261225-AB12"
                  className="min-h-11 rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm uppercase tabular-nums text-[#244C3A]"
                  required
                />

                <input
                  type="tel"
                  value={lookupPhone}
                  onChange={(e) => setLookupPhone(e.target.value)}
                  placeholder={t('Phone number')}
                  className="min-h-11 rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3 text-sm tabular-nums text-[#244C3A]"
                  required
                />

                <button
                  type="submit"
                  disabled={lookupLoading}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#244C3A]/25 bg-[#EDF5EE] px-4 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#C8E6C9]"
                >
                  <Search className="h-4 w-4" />
                  {t(lookupLoading ? 'Checking...' : 'Check Status')}
                </button>
              </form>

              {lookupError ? (
                <p role="alert" className="mt-3 text-xs text-red-700">
                  {t(lookupError)}
                </p>
              ) : null}

              {lookupResult ? (
                <div className="mt-4 rounded-md border border-[#244C3A]/15 bg-[#EDF5EE]/70 p-4 text-sm text-[#244C3A]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold tabular-nums">
                      {lookupResult.referenceCode}
                    </span>

                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {t('Status:')} {t(lookupResult.status)}
                    </span>
                  </div>

                  <p className="mt-1.5 text-xs text-[#49382C]">
                    {t(lookupResult.eventType)} ·{' '}
                    {formatReadableDate(lookupResult.eventDate, language)} ·{' '}
                    {t(lookupResult.timeSlotLabel)}
                  </p>
                </div>
              ) : null}
            </div> */}
          </div>

          {/* Right: Booking Request Form */}

          <div className="rounded-lg border border-[#244C3A]/12 bg-[#EDF5EE]/45 p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-3xl font-semibold text-[#244C3A]">
              {t('Request a Booking Slot')}
            </h2>

            <p className="mt-1.5 text-sm text-[#49382C]/80">
              {t('Submitting records your request as pending. Our team will verify your requirements with you before confirming the booking.')}
            </p>

            {confirmation ? (
              <div className="mt-6 rounded-md border border-[#6F9674]/50 bg-[#FFFDF5] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#244C3A]" />

                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#244C3A]">
                      {t('Booking Request Pending')}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#49382C]">
                      {t(confirmation.message)}
                    </p>

                    <dl className="mt-4 space-y-1.5 border-y border-[#244C3A]/10 py-3 text-sm text-[#244C3A]">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#49382C]/75">
                          {t('Reference Code')}
                        </dt>
                        <dd className="font-semibold tabular-nums">
                          {confirmation.referenceCode}
                        </dd>
                      </div>

                      <div className="flex justify-between gap-4">
                        <dt className="text-[#49382C]/75">
                          {t('Event')}
                        </dt>
                        <dd>{t(confirmation.eventType)}</dd>
                      </div>

                      <div className="flex justify-between gap-4">
                        <dt className="text-[#49382C]/75">
                          {t('Date')}
                        </dt>
                        <dd>
                          {formatReadableDate(confirmation.eventDate, language)}
                        </dd>
                      </div>

                      <div className="flex justify-between gap-4">
                        <dt className="text-[#49382C]/75">
                          {t('Slot')}
                        </dt>
                        <dd>{t(confirmation.timeSlotLabel)}</dd>
                      </div>

                      <div className="flex justify-between gap-4">
                        <dt className="text-[#49382C]/75">
                          {t('Status')}
                        </dt>
                        <dd className="font-semibold text-[#7A5D2B]">
                          {t('Pending Approval')}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppLink(
                          language === 'ta'
                            ? `வணக்கம் ${BUSINESS.name}, ${confirmation.referenceCode} என்ற முன்பதிவு கோரிக்கையை ${confirmation.eventDate} அன்று ${t(confirmation.eventType)} நிகழ்ச்சிக்காக அனுப்பியுள்ளேன்.`
                            : `Vanakkam ${BUSINESS.name}, I submitted booking request ${confirmation.referenceCode} for ${confirmation.eventType} on ${confirmation.eventDate} (${confirmation.timeSlotLabel}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#244C3A] px-5 py-2.5 text-sm font-medium text-[#FFFDF5] hover:bg-[#1A382A]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t('Share on WhatsApp')}
                      </a>

                      <button
                        type="button"
                        onClick={() => setConfirmation(null)}
                        className="inline-flex min-h-11 items-center rounded-md border border-[#244C3A]/20 px-5 py-2.5 text-sm font-medium text-[#244C3A] hover:bg-[#EDF5EE]"
                      >
                        {t('Submit Another Request')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBookingSubmit}
                className="mt-6 space-y-4"
                noValidate
              >
                {/* Honeypot */}

                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Customer Name and Phone */}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Full Name *')}
                    </label>

                    <input
                      id="book-name"
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('Your full name')}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-phone"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Phone Number *')}
                    </label>

                    <input
                      id="book-phone"
                      type="tel"
                      required
                      maxLength={20}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm tabular-nums text-[#244C3A]"
                    />
                  </div>
                </div>

                {/* Email and Event Type */}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-email"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Email Address')}
                    </label>

                    <input
                      id="book-email"
                      type="email"
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('you@example.com')}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-event-type"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Event Type *')}
                    </label>

                    <select
                      id="book-event-type"
                      value={eventType}
                      onChange={(e) =>
                        setEventType(e.target.value as EventType)
                      }
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    >
                      {EVENT_TYPES.map((eventOption) => (
                        <option key={eventOption} value={eventOption}>
                          {t(eventOption)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dates */}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Preferred Event Date *')}
                    </label>

                    <input
                      id="book-date"
                      type="date"
                      min={today}
                      required
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);

                        if (e.target.value) {
                          setMonthKey(e.target.value.slice(0, 7));
                        }
                      }}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-alt-date"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Alternative Date (optional)')}
                    </label>

                    <input
                      id="book-alt-date"
                      type="date"
                      min={today}
                      value={alternativeDate}
                      onChange={(e) => setAlternativeDate(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>
                </div>

                {/* Existing Venue and Guest Count */}

                {/* <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="book-venue"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Venue / Event Location *')}
                    </label>

                    <input
                      id="book-venue"
                      type="text"
                      required
                      maxLength={200}
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      placeholder={t('Mandapam name & area')}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="book-guests"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      {t('Expected Guest Count *')}
                    </label>

                    <input
                      id="book-guests"
                      type="number"
                      min={10}
                      max={10000}
                      required
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm tabular-nums text-[#244C3A]"
                    />
                  </div>
                </div> */}

                {/* Mandapam and Decoration Details */}

                <div className="space-y-5 rounded-lg border border-[#244C3A]/15 bg-[#FFFDF5] p-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#244C3A]">
                      Mandapam & Decoration Details
                    </h3>

                    <p className="mt-1 text-sm text-[#49382C]/75">
                      Tell us about your venue and select the services you need.
                    </p>
                  </div>

                  {/* Area */}

                  <div>
                    <label
                      htmlFor="mandapam-area"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      Area *
                    </label>

                    <select
                      id="mandapam-area"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-white px-3.5 text-sm text-[#244C3A]"
                    >
                      {AREA_OPTIONS.map((areaOption) => (
                        <option key={areaOption} value={areaOption}>
                          {areaOption}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Mandapam Name */}

                  <div>
                    <label
                      htmlFor="mandapam-name"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      Mandapam Name *
                    </label>

                    <input
                      id="mandapam-name"
                      type="text"
                      required
                      maxLength={200}
                      value={mandapamName}
                      onChange={(e) => setMandapamName(e.target.value)}
                      placeholder="Enter wedding hall or mandapam name"
                      className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-white px-3.5 text-sm text-[#244C3A]"
                    />
                  </div>

                  {/* Mandapam Location */}

                  <div>
                    <label
                      htmlFor="mandapam-location"
                      className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                    >
                      Mandapam Location *
                    </label>

                    <textarea
                      id="mandapam-location"
                      required
                      maxLength={500}
                      rows={3}
                      value={mandapamLocation}
                      onChange={(e) => setMandapamLocation(e.target.value)}
                      placeholder="Enter full address, area or Google Maps location"
                      className="w-full rounded-md border border-[#244C3A]/20 bg-white p-3.5 text-sm text-[#244C3A]"
                    />
                  </div>

                  {/* Height, Width and Size */}

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-[#244C3A]">
                      Mandapam Dimensions
                    </h4>

                    <div>
                      <label
                        htmlFor="mandapam-height"
                        className="mb-1.5 block text-xs text-[#49382C]"
                      >
                        Height (feet)
                      </label>

                      <input
                        id="mandapam-height"
                        type="number"
                        min={0}
                        step="any"
                        value={mandapamHeight}
                        onChange={(e) => setMandapamHeight(e.target.value)}
                        placeholder="e.g. 12"
                        className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-white px-3.5 text-sm text-[#244C3A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="mandapam-width"
                        className="mb-1.5 block text-xs text-[#49382C]"
                      >
                        Width (feet)
                      </label>

                      <input
                        id="mandapam-width"
                        type="number"
                        min={0}
                        step="any"
                        value={mandapamWidth}
                        onChange={(e) => setMandapamWidth(e.target.value)}
                        placeholder="e.g. 30"
                        className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-white px-3.5 text-sm text-[#244C3A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="mandapam-size"
                        className="mb-1.5 block text-xs text-[#49382C]"
                      >
                        Overall Size / Additional Measurements
                      </label>

                      <input
                        id="mandapam-size"
                        type="text"
                        maxLength={100}
                        value={mandapamSize}
                        onChange={(e) => setMandapamSize(e.target.value)}
                        placeholder="e.g. 30 x 20 feet, stage dimensions"
                        className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-white px-3.5 text-sm text-[#244C3A]"
                      />
                    </div>
                  </div>

                  {/* Multi-select Requirements */}

                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-[#244C3A]">
                        Required Services *
                      </h4>

                      <p className="mt-1 text-xs text-[#49382C]/75">
                        Select one or more services. Pricing will be shared separately.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {REQUIREMENT_OPTIONS.map((requirement) => (
                        <label
                          key={requirement}
                          className={`flex cursor-pointer items-center gap-3 rounded-md border p-3.5 text-sm transition-colors ${
                            requirements.includes(requirement)
                              ? 'border-[#244C3A] bg-[#C8E6C9]/45 text-[#244C3A]'
                              : 'border-[#244C3A]/15 bg-white text-[#244C3A] hover:bg-[#EDF5EE]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={requirements.includes(requirement)}
                            onChange={() => toggleRequirement(requirement)}
                            className="h-4 w-4 accent-[#244C3A]"
                          />

                          <span className="font-medium">
                            {requirement}
                          </span>
                        </label>
                      ))}
                    </div>

                    {requirements.length > 0 ? (
                      <p className="text-xs text-[#244C3A]">
                        {requirements.length} service
                        {requirements.length > 1 ? 's' : ''} selected
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Additional Decoration Requirements */}

                <div>
                  <label
                    htmlFor="book-decor"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                  >
                    {t('Decoration Requirements')}
                  </label>

                  <input
                    id="book-decor"
                    type="text"
                    maxLength={500}
                    value={decorationRequirements}
                    onChange={(e) => setDecorationRequirements(e.target.value)}
                    placeholder={t('E.g. Traditional pandhal entrance, jasmine garlands')}
                    className="min-h-11 w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] px-3.5 text-sm text-[#244C3A]"
                  />
                </div>

                {/* Additional Message */}

                <div>
                  <label
                    htmlFor="book-message"
                    className="mb-1.5 block text-xs font-medium tracking-wide text-[#244C3A]"
                  >
                    {t('Additional Message')}
                  </label>

                  <textarea
                    id="book-message"
                    rows={3}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t('Any timings, rituals, or special notes...')}
                    className="w-full rounded-md border border-[#244C3A]/20 bg-[#FFFDF5] p-3.5 text-sm text-[#244C3A]"
                  />
                </div>

                {/* Selected Slot */}

                {/* <div className="rounded-md bg-[#FFFDF5] px-4 py-3 text-xs text-[#49382C]">
                  <strong>{t('Selected slot:')}</strong>{' '}

                  {timeSlot
                    ? `${
                        t(
                          dateDetail?.slots.find(
                            (slot) => slot.slotId === timeSlot
                          )?.label || timeSlot
                        )
                      } · ${formatReadableDate(selectedDate, language)}`
                    : t('Please select an available time slot on the left.')}
                </div> */}

                {/* Validation Error */}

                {submitError ? (
                  <p
                    role="alert"
                    className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-800"
                  >
                    {submitError === UNAVAILABLE_MESSAGE ? (
                      <>
                        Date is Unavailable. Please contact us at{' '}
                        <a
                          className="font-semibold underline"
                          href="tel:+919578547696"
                        >
                          +91 9578547696
                        </a>{' '}
                        or send us a message on{' '}
                        <a
                          className="font-semibold underline"
                          href={buildWhatsAppLink(
                            `Vanakkam ${BUSINESS.name}, I would like to enquire about availability for ${selectedDate}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          WhatsApp
                        </a>
                        .
                      </>
                    ) : (
                      t(submitError)
                    )}
                  </p>
                ) : null}

                {/* Submit Booking and WhatsApp */}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting || !timeSlot}
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#244C3A] px-6 py-3 text-sm font-semibold text-[#FFFDF5] transition-colors hover:bg-[#1A382A] disabled:opacity-55 sm:flex-none"
                  >
                    <Send className="h-4 w-4" />

                    {t(
                      submitting
                        ? 'Submitting Request...'
                        : 'Submit Booking Request'
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSendBookingWhatsApp}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#244C3A]/25 bg-[#FFFDF5] px-5 py-3 text-sm font-medium text-[#244C3A] transition-colors hover:bg-[#C8E6C9]/60"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send Details to WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <TamilEndCard
        onCheckAvailability={() =>
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          })
        }
      />
    </main>
  );
}
