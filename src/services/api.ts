import type {
  AdminDashboardData,
  BookingConfig,
  BookingRecord,
  BookingStatus,
  DateOverride,
  DayAvailabilityDetail,
  DayAvailabilitySummary,
  EventSlotSetting,
  EventType,
  PublicBookingStatusLookup,
  TimeSlotId,
} from '../types';

async function parseJson<T>(res: Response): Promise<T> {
  let data: unknown;
  try {
    data = await res.json();
  } catch {
    throw new Error(
      res.ok
        ? 'The server returned an invalid JSON response.'
        : `Request failed (${res.status})`
    );
  }

  if (!res.ok) {
    const message =
      typeof data === 'object' &&
      data !== null &&
      'error' in data &&
      typeof data.error === 'string'
        ? data.error
        : `Request failed (${res.status})`;
    throw new Error(message);
  }

  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    throw new Error('The server returned an invalid JSON response.');
  }

  return data as T;
}

export async function fetchMonthAvailability(month: string): Promise<{
  month: string;
  config: BookingConfig;
  days: DayAvailabilitySummary[];
}> {
  const res = await fetch(`/api/availability?month=${encodeURIComponent(month)}`);
  return parseJson(res);
}

export async function fetchDateAvailability(date: string): Promise<DayAvailabilityDetail> {
  const res = await fetch(`/api/availability/date?date=${encodeURIComponent(date)}`);
  return parseJson(res);
}

export interface CreateBookingPayload {
  fullName: string;
  phone: string;
  email: string;
  eventType: EventType;
  eventDate: string;
  timeSlot: TimeSlotId;
  alternativeDate: string;
  venue: string;
  guestCount: number;
  decorationRequirements: string;
  message: string;
  website?: string;
}

export interface CreateLeadPayload {
  customerId: null;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  formType: 'booking_request';
  decisionStatus: 'pending';
  title: string;
  eventType: string;
  selectedServices: string[];
  source: 'Website';
  status: 'new';
  score: number;
  expectedValue: number;
  eventDate: string;
  guestCount: number;
  venuePreference: string;
  siteVisitDate: '';
  nextFollowUpDate: '';
  assignedTo: '';
  requirements: string;
  qualificationNotes: string;
  alternativeDate: string;
  area: string;
  mandapamName: string;
  mandapamLocation: string;
  dimensionHeight: string;
  dimensionWidth: string;
  dimensionNotes: string;
  decorationRequirements: string;
  message: string;
}

const LEADS_API_URL =
  import.meta.env.VITE_LEADS_API_URL?.trim() || '/api/leads';

export async function submitLeadRequest(
  payload: CreateLeadPayload
): Promise<unknown> {
  if (!LEADS_API_URL) {
    throw new Error('Lead API URL is not configured.');
  }

  const res = await fetch(LEADS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  return parseJson(res);
}

export async function submitBookingRequest(payload: CreateBookingPayload): Promise<{
  message: string;
  booking: {
    referenceCode: string;
    eventType: EventType;
    eventDate: string;
    timeSlotLabel: string;
    status: BookingStatus;
    createdAt: string;
  };
}> {
  const res = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

export async function lookupBookingStatus(
  ref: string,
  phone: string
): Promise<PublicBookingStatusLookup> {
  const params = new URLSearchParams({ ref, phone });
  const res = await fetch(`/api/bookings/status?${params.toString()}`);
  return parseJson(res);
}

export interface CreateInquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venue: string;
  message: string;
  website?: string;
}

export async function submitContactInquiry(payload: CreateInquiryPayload): Promise<{
  message: string;
  referenceCode: string;
}> {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJson(res);
}

// --- Admin API (token held strictly in React memory) ---
function authHeaders(token: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function fetchAdminAuthState(token: string | null): Promise<{
  configured: boolean;
  envOverride: boolean;
  authenticated: boolean;
}> {
  const res = await fetch('/api/admin/auth-state', {
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  });
  return parseJson(res);
}

export async function setupAdminPassword(password: string): Promise<{ token: string }> {
  const res = await fetch('/api/admin/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJson(res);
}

export async function loginAdmin(password: string): Promise<{ token: string }> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  });
  return parseJson(res);
}

export async function logoutAdmin(token: string): Promise<void> {
  await fetch('/api/admin/logout', {
    method: 'POST',
    headers: authHeaders(token),
  });
}

export async function fetchAdminDashboard(token: string): Promise<AdminDashboardData> {
  const res = await fetch('/api/admin/dashboard', {
    headers: authHeaders(token),
  });
  return parseJson(res);
}

export async function updateAdminBooking(
  token: string,
  id: string,
  patch: { status?: BookingStatus; adminNote?: string }
): Promise<{ booking: BookingRecord }> {
  const res = await fetch(`/api/admin/bookings/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify(patch),
  });
  return parseJson(res);
}

export async function saveAdminDateOverride(
  token: string,
  override: DateOverride
): Promise<{ override: DateOverride }> {
  const res = await fetch('/api/admin/availability/date', {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(override),
  });
  return parseJson(res);
}

export async function deleteAdminDateOverride(
  token: string,
  date: string
): Promise<void> {
  const res = await fetch(`/api/admin/availability/date/${encodeURIComponent(date)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  await parseJson(res);
}

export async function updateAdminConfig(
  token: string,
  config: BookingConfig
): Promise<{ config: BookingConfig }> {
  const res = await fetch('/api/admin/config', {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(config),
  });
  return parseJson(res);
}

export async function updateAdminSlots(
  token: string,
  slots: EventSlotSetting[]
): Promise<{ slots: EventSlotSetting[] }> {
  const res = await fetch('/api/admin/slots', {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify({ slots }),
  });
  return parseJson(res);
}

export async function updateAdminInquiryStatus(
  token: string,
  id: string,
  status: 'new' | 'contacted' | 'resolved'
): Promise<void> {
  const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify({ status }),
  });
  await parseJson(res);
}



export interface GoogleReview {
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  text: string;
  relativeTime: string;
}

export interface GoogleReviewsResponse {
  rating: number;
  userRatingCount: number;
  reviews: GoogleReview[];
}

// Example inside src/services/api.ts
export async function fetchGoogleReviews(): Promise<GoogleReviewsResponse> {
  return {
    rating: 5.0,
    userRatingCount: 14,
    reviews: [
      {
        authorName: 'kalish vignesh',
        rating: 5,
        text: 'I have booked my company events with Senthur events.They have completed the event with absolute perfection and timely handover.I strongly recommend Mr.Boopathy senthur events for all your events.Thanks for your wonderful support.',
        relativeTime: 'a months ago',
      },
        {
        authorName: 'Pavithra Prasath',
        rating: 5,
        text: 'Incredible Work! They did a phenomenal job with the wedding decor and birthday setup! Super professional, creative, and pay great attention to detail. Thank you for making our celebrations so memorable!.',
        relativeTime: 'a months ago',
      },
        {
        authorName: 'S Sriman Narayanan',
        rating: 5,
        text: 'We had a wonderful experience with Senthur Events! They did an excellent job organizing the marriage event in a very professional and well-organized manner. Everything was handled perfectly, making the occasion memorable and special for everyone.Keep up the great work! Wishing Senthur Events many more successful events ahead! 🎉💐',
        relativeTime: 'a months ago',
      },
    ],
  };
}


