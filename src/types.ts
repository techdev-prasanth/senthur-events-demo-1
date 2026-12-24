export type PageRoute =
  | 'home'
  | 'gallery'
  | 'about'
  | 'contact'
  | 'booking'
  | 'admin';

export type TimeSlotId = 'morning' | 'afternoon' | 'evening' | 'full_day';

export type EventType =
  | 'Wedding'
  | 'Engagement'
  | 'Reception'
  | 'Traditional Function'
  | 'Shop Opening'
  | 'Grand Launch'
  | 'Birthday'
  | 'Other Event';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'unavailable';

export type DayAvailabilityStatus =
  | 'available'
  | 'partial'
  | 'pending'
  | 'booked'
  | 'unavailable';

export type BookingMode = 'multi_slot' | 'exclusive';

export interface TimeSlotDefinition {
  id: TimeSlotId;
  label: string;
  shortLabel: string;
  timeRange: string;
}

export interface SlotAvailability {
  slotId: TimeSlotId;
  label: string;
  timeRange: string;
  status: 'available' | 'pending' | 'booked' | 'unavailable';
  bookedCount: number;
  pendingCount: number;
  capacity: number;
}

export interface DayAvailabilitySummary {
  date: string; // YYYY-MM-DD
  status: DayAvailabilityStatus;
  mode: BookingMode;
  capacity: number;
  isBlocked: boolean;
  blockedSlots: TimeSlotId[];
  availableSlotsCount: number;
  pendingCount: number;
  bookedCount: number;
  publicNote: string;
}

export interface DayAvailabilityDetail extends DayAvailabilitySummary {
  slots: SlotAvailability[];
}

export interface BookingRecord {
  id: string;
  referenceCode: string;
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
  status: BookingStatus;
  adminNote: string;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BookingStatusHistory {
  id: string;
  bookingId: string;
  fromStatus: BookingStatus | null;
  toStatus: BookingStatus;
  changedAt: string;
  changedBy: string;
}

export interface EventSlotSetting {
  id: TimeSlotId;
  label: string;
  timeRange: string;
}

export interface ContactInquiry {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  venue: string;
  message: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAt: string;
}

export interface DateOverride {
  date: string;
  mode: BookingMode;
  capacity: number;
  isBlocked: boolean;
  blockedSlots: TimeSlotId[];
  publicNote: string;
}

export interface BookingConfig {
  defaultMode: BookingMode;
  defaultDailyCapacity: number;
  pendingReservationMinutes: number;
}

export interface PublicBookingStatusLookup {
  referenceCode: string;
  eventType: EventType;
  eventDate: string;
  timeSlotLabel: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AdminDashboardData {
  config: BookingConfig;
  bookings: BookingRecord[];
  bookingHistory: BookingStatusHistory[];
  slots: EventSlotSetting[];
  inquiries: ContactInquiry[];
  overrides: DateOverride[];
}
