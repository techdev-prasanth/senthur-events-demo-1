import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { AsyncLocalStorage } from 'node:async_hooks';
import { fileURLToPath } from 'node:url';
import {
  initializeLocalStore,
  LocalStoreConnection,
  openLocalStoreConnection,
} from './localstore/sqlite';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const LOCALSTORE_PATH = path.resolve(
  __dirname,
  process.env.LOCALSTORE_PATH?.trim() || 'data/senthur-localstore.db'
);
const SCHEMA_PATH = path.resolve(__dirname, 'localstore', 'schema.sql');
const transactionClient = new AsyncLocalStorage<LocalStoreConnection>();
let primaryStore: LocalStoreConnection | null = null;

const SESSION_SECRET =
  process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const PENDING_EXPIRED_NOTE = 'Pending reservation expired.';
let writeQueue: Promise<unknown> = Promise.resolve();

const SLOT_DEFS = [
  { id: 'morning', label: 'Morning Muhurtham', timeRange: '5:00 AM – 11:30 AM' },
  { id: 'afternoon', label: 'Midday / Lunch Function', timeRange: '12:00 PM – 4:00 PM' },
  { id: 'evening', label: 'Evening / Reception', timeRange: '5:00 PM – 10:30 PM' },
  { id: 'full_day', label: 'Full Day Exclusive', timeRange: 'Complete Event Day' },
] as const;

type SlotId = (typeof SLOT_DEFS)[number]['id'];
type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled' | 'unavailable';
type BookingMode = 'multi_slot' | 'exclusive';

interface StoredSlot {
  id: SlotId;
  label: string;
  timeRange: string;
  enabled: boolean;
}

interface StoredBooking {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  eventType:
    | 'Wedding'
    | 'Engagement'
    | 'Reception'
    | 'Traditional Function'
    | 'Shop Opening'
    | 'Grand Launch'
    | 'Birthday'
    | 'Other Event';
  eventDate: string;
  timeSlot: SlotId;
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

interface StoredInquiry {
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

interface StoredOverride {
  date: string;
  mode: BookingMode;
  capacity: number;
  isBlocked: boolean;
  blockedSlots: SlotId[];
  publicNote: string;
}

interface StoredAdminCredential {
  salt: string;
  hash: string;
  createdAt: string;
}

interface StoreData {
  config: {
    defaultMode: BookingMode;
    defaultDailyCapacity: number;
    pendingReservationMinutes: number;
  };
  slots: StoredSlot[];
  adminCredential: StoredAdminCredential | null;
  bookings: StoredBooking[];
  inquiries: StoredInquiry[];
  overrides: Record<string, StoredOverride>;
  bookingHistory: Array<{
    id: string;
    bookingId: string;
    fromStatus: BookingStatus | null;
    toStatus: BookingStatus;
    changedAt: string;
    changedBy: string;
  }>;
}

function withStoreLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(async () => {
    const client = openLocalStoreConnection(LOCALSTORE_PATH);
    try {
      client.exec('BEGIN IMMEDIATE');
      const result = await transactionClient.run(client, fn);
      client.exec('COMMIT');
      return result;
    } catch (error) {
      try {
        client.exec('ROLLBACK');
      } catch {
        // The transaction may already have rolled back after a connection error.
      }
      throw error;
    } finally {
      client.close();
    }
  });
  writeQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

async function expirePendingReservations(): Promise<void> {
  if (!transactionClient.getStore()) {
    await withStoreLock(() => expirePendingReservations());
    return;
  }
  const db = transactionClient.getStore();
  if (!db) throw new Error('Database transaction is unavailable.');
  const now = new Date().toISOString();
  const expired = await db.query<{ id: string }>(`
    UPDATE bookings
    SET status = 'cancelled',
        admin_note = CASE
          WHEN admin_note = '' THEN $1
          ELSE admin_note || char(10) || $1
        END,
        updated_at = $2,
        reservation_expires_at = NULL
    WHERE status = 'pending'
      AND reservation_expires_at IS NOT NULL
      AND reservation_expires_at <= $2
    RETURNING id
  `, [PENDING_EXPIRED_NOTE, now]);
  for (const booking of expired.rows) {
    await db.query(
      `INSERT INTO booking_status_history
         (id, booking_id, from_status, to_status, changed_at, changed_by)
       VALUES ($1, $2, 'pending', 'cancelled', $3, 'system')`,
      [crypto.randomUUID(), booking.id, now]
    );
  }
}

async function loadStore(dateRange?: { from: string; to: string }): Promise<StoreData> {
  const db = transactionClient.getStore() ?? primaryStore;
  if (!db) throw new Error('Local booking store has not been initialized.');
  await expirePendingReservations();

  const [
    configResult,
    slotResult,
    adminResult,
    bookingResult,
    inquiryResult,
    overrideResult,
    historyResult,
  ] = await Promise.all([
    db.query<StoreData['config']>(
      `SELECT default_mode AS "defaultMode",
              default_daily_capacity AS "defaultDailyCapacity",
              pending_reservation_minutes AS "pendingReservationMinutes"
       FROM booking_config WHERE id = 1`
    ),
    db.query<StoredSlot>(
      `SELECT id, label, time_range AS "timeRange", enabled
       FROM event_slots ORDER BY sort_order`
    ),
    dateRange
      ? Promise.resolve({ rows: [] })
      : db.query<StoredAdminCredential>(
          'SELECT salt, password_hash AS hash, created_at AS "createdAt" FROM admin_credentials WHERE id = 1'
        ),
    dateRange
      ? db.query<StoredBooking>(
          `SELECT id, reference_code AS "referenceCode", full_name AS "fullName",
                  phone, email, event_type AS "eventType", event_date AS "eventDate",
                  time_slot AS "timeSlot", COALESCE(alternative_date, '') AS "alternativeDate",
                  venue, guest_count AS "guestCount", decoration_requirements AS "decorationRequirements",
                  message, status, admin_note AS "adminNote",
                  reservation_expires_at AS "expiresAt", created_at AS "createdAt",
                  updated_at AS "updatedAt"
           FROM bookings WHERE event_date BETWEEN $1 AND $2 ORDER BY created_at DESC`,
          [dateRange.from, dateRange.to]
        )
      : db.query<StoredBooking>(
          `SELECT id, reference_code AS "referenceCode", full_name AS "fullName",
                  phone, email, event_type AS "eventType", event_date AS "eventDate",
                  time_slot AS "timeSlot", COALESCE(alternative_date, '') AS "alternativeDate",
                  venue, guest_count AS "guestCount", decoration_requirements AS "decorationRequirements",
                  message, status, admin_note AS "adminNote",
                  reservation_expires_at AS "expiresAt", created_at AS "createdAt",
                  updated_at AS "updatedAt"
           FROM bookings ORDER BY created_at DESC`
        ),
    dateRange
      ? Promise.resolve({ rows: [] })
      : db.query<StoredInquiry>(
      `SELECT id, reference_code AS "referenceCode", full_name AS "fullName",
              phone, email, event_type AS "eventType",
              COALESCE(event_date, '') AS "eventDate", venue, message, status,
              created_at AS "createdAt"
       FROM contact_inquiries ORDER BY created_at DESC`
    ),
      dateRange
        ? db.query<{
            date: string;
            mode: BookingMode;
            capacity: number;
            isBlocked: number;
            blockedSlots: string;
            publicNote: string;
          }>(
            `SELECT event_date AS date, mode, capacity, is_blocked AS "isBlocked",
                    blocked_slots AS "blockedSlots", public_note AS "publicNote"
             FROM date_overrides
             WHERE event_date BETWEEN $1 AND $2 ORDER BY event_date`,
            [dateRange.from, dateRange.to]
          )
        : db.query<{
            date: string;
            mode: BookingMode;
            capacity: number;
            isBlocked: number;
            blockedSlots: string;
            publicNote: string;
          }>(
            `SELECT event_date AS date, mode, capacity, is_blocked AS "isBlocked",
                    blocked_slots AS "blockedSlots", public_note AS "publicNote"
             FROM date_overrides ORDER BY event_date`
          ),
    dateRange
      ? Promise.resolve({ rows: [] })
      : db.query<StoreData['bookingHistory'][number]>(
      `SELECT id, booking_id AS "bookingId", from_status AS "fromStatus",
              to_status AS "toStatus", changed_at AS "changedAt", changed_by AS "changedBy"
       FROM booking_status_history ORDER BY changed_at DESC`
        ),
  ]);
  const config = configResult.rows[0];
  if (!config) throw new Error('Booking configuration is missing from the local store.');

  const overrides: Record<string, StoredOverride> = {};
  for (const override of overrideResult.rows) {
    overrides[override.date] = {
      ...override,
      isBlocked: Boolean(override.isBlocked),
      blockedSlots: JSON.parse(override.blockedSlots) as SlotId[],
    };
  }
  const credential = adminResult.rows[0];

  return {
    config,
    slots: slotResult.rows.map((slot) => ({ ...slot, enabled: Boolean(slot.enabled) })),
    adminCredential: credential
      ? {
          salt: credential.salt,
          hash: credential.hash,
          createdAt: new Date(credential.createdAt).toISOString(),
        }
      : null,
    bookings: bookingResult.rows.map((booking) => ({
      ...booking,
      expiresAt: booking.expiresAt ? new Date(booking.expiresAt).toISOString() : null,
      createdAt: new Date(booking.createdAt).toISOString(),
      updatedAt: new Date(booking.updatedAt).toISOString(),
    })),
    inquiries: inquiryResult.rows.map((inquiry) => ({
      ...inquiry,
      createdAt: new Date(inquiry.createdAt).toISOString(),
    })),
    overrides,
    bookingHistory: historyResult.rows.map((history) => ({
      ...history,
      changedAt: new Date(history.changedAt).toISOString(),
    })),
  };
}

async function saveStore(data: StoreData): Promise<void> {
  const db = transactionClient.getStore();
  if (!db) throw new Error('Booking data writes must run inside a database transaction.');

  await db.query(
    `UPDATE booking_config
     SET default_mode = $1, default_daily_capacity = $2, pending_reservation_minutes = $3
     WHERE id = 1`,
    [
      data.config.defaultMode,
      data.config.defaultDailyCapacity,
      data.config.pendingReservationMinutes,
    ]
  );

  if (data.adminCredential) {
    await db.query(
      `INSERT INTO admin_credentials (id, salt, password_hash, created_at)
       VALUES (1, $1, $2, $3)
       ON CONFLICT (id) DO UPDATE SET
         salt = EXCLUDED.salt, password_hash = EXCLUDED.password_hash,
         created_at = EXCLUDED.created_at`,
      [data.adminCredential.salt, data.adminCredential.hash, data.adminCredential.createdAt]
    );
  }

  for (const booking of data.bookings) {
    await db.query(
      `INSERT INTO bookings (
         id, reference_code, full_name, phone, email, event_type, event_date, time_slot,
         alternative_date, venue, guest_count, decoration_requirements, message, status,
         admin_note, reservation_expires_at, created_at, updated_at
       ) VALUES (
         $1, $2, $3, $4, $5, $6, $7, $8, NULLIF($9, ''), $10, $11, $12, $13, $14,
         $15, $16, $17, $18
       )
       ON CONFLICT (id) DO UPDATE SET
         full_name = EXCLUDED.full_name, phone = EXCLUDED.phone, email = EXCLUDED.email,
         event_type = EXCLUDED.event_type, event_date = EXCLUDED.event_date,
         time_slot = EXCLUDED.time_slot, alternative_date = EXCLUDED.alternative_date,
         venue = EXCLUDED.venue, guest_count = EXCLUDED.guest_count,
         decoration_requirements = EXCLUDED.decoration_requirements, message = EXCLUDED.message,
         status = EXCLUDED.status, admin_note = EXCLUDED.admin_note,
         reservation_expires_at = EXCLUDED.reservation_expires_at,
         updated_at = EXCLUDED.updated_at`,
      [
        booking.id, booking.referenceCode, booking.fullName, booking.phone, booking.email,
        booking.eventType, booking.eventDate, booking.timeSlot, booking.alternativeDate,
        booking.venue, booking.guestCount, booking.decorationRequirements, booking.message,
        booking.status, booking.adminNote, booking.expiresAt, booking.createdAt, booking.updatedAt,
      ]
    );
  }

  for (const inquiry of data.inquiries) {
    await db.query(
      `INSERT INTO contact_inquiries (
         id, reference_code, full_name, phone, email, event_type, event_date,
         venue, message, status, created_at
       ) VALUES ($1, $2, $3, $4, $5, $6, NULLIF($7, ''), $8, $9, $10, $11)
       ON CONFLICT (id) DO UPDATE SET
         full_name = EXCLUDED.full_name, phone = EXCLUDED.phone, email = EXCLUDED.email,
         event_type = EXCLUDED.event_type, event_date = EXCLUDED.event_date,
         venue = EXCLUDED.venue, message = EXCLUDED.message, status = EXCLUDED.status`,
      [
        inquiry.id, inquiry.referenceCode, inquiry.fullName, inquiry.phone, inquiry.email,
        inquiry.eventType, inquiry.eventDate, inquiry.venue, inquiry.message, inquiry.status,
        inquiry.createdAt,
      ]
    );
  }

  for (const override of Object.values(data.overrides)) {
    await db.query(
      `INSERT INTO date_overrides (
         event_date, mode, capacity, is_blocked, blocked_slots, public_note
       ) VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (event_date) DO UPDATE SET
         mode = EXCLUDED.mode, capacity = EXCLUDED.capacity, is_blocked = EXCLUDED.is_blocked,
         blocked_slots = EXCLUDED.blocked_slots, public_note = EXCLUDED.public_note`,
      [
        override.date, override.mode, override.capacity,         override.isBlocked ? 1 : 0,
        JSON.stringify(override.blockedSlots), override.publicNote,
      ]
    );
  }
}

// --- Password Hashing & Token Utilities ---
function hashPassword(password: string, saltHex?: string): { salt: string; hash: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return { salt, hash: derived };
}

function verifyPasswordHash(password: string, credential: StoredAdminCredential): boolean {
  const candidate = hashPassword(password, credential.salt).hash;
  const a = Buffer.from(candidate, 'hex');
  const b = Buffer.from(credential.hash, 'hex');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function verifyEnvPasscode(input: string, envPasscode: string): boolean {
  const digestA = crypto.createHash('sha256').update(input, 'utf8').digest();
  const digestB = crypto.createHash('sha256').update(envPasscode, 'utf8').digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

const revokedTokenJtis = new Set<string>();

function createAdminToken(): string {
  const payload = {
    role: 'admin',
    jti: crypto.randomBytes(12).toString('hex'),
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token: string | undefined): { valid: boolean; jti?: string } {
  if (!token || !token.includes('.')) return { valid: false };
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return { valid: false };
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  const a = Buffer.from(sig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false };
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as {
      role?: string;
      jti?: string;
      exp?: number;
    };
    if (payload.role !== 'admin' || typeof payload.exp !== 'number' || !payload.jti) {
      return { valid: false };
    }
    if (Date.now() > payload.exp || revokedTokenJtis.has(payload.jti)) {
      return { valid: false };
    }
    return { valid: true, jti: payload.jti };
  } catch {
    return { valid: false };
  }
}

function extractBearerToken(req: express.Request): string | undefined {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return undefined;
  return header.slice(7).trim();
}

function getEnvAdminPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

// --- Rate Limiting (lightweight in-memory per IP) ---
const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = rateLimitBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateLimitBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (bucket.count >= maxRequests) return false;
  bucket.count += 1;
  return true;
}

// --- Date & Availability Computation ---
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MONTH_REGEX = /^\d{4}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

function getTodayDateString(): string {
  const now = new Date();
  // Use IST (+05:30) for Erode, Tamil Nadu date checks
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length >= 10) return digits.slice(-10);
  return digits;
}

function generateReferenceCode(prefix: 'SE' | 'INQ', dateStr: string): string {
  const compact = dateStr.replace(/-/g, '').slice(2);
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${compact}-${rand}`;
}

function computeDayAvailability(store: StoreData, date: string) {
  const override = store.overrides[date];
  const mode: BookingMode = override?.mode ?? store.config.defaultMode;
  const capacity: number = override?.capacity ?? store.config.defaultDailyCapacity;
  const isBlocked = Boolean(override?.isBlocked);
  const blockedSlots: SlotId[] = Array.isArray(override?.blockedSlots)
    ? override.blockedSlots
    : [];
  const publicNote = override?.publicNote ?? '';

  const isPast = date < getTodayDateString();
  const dayBookings = store.bookings.filter(
    (b) =>
      b.eventDate === date &&
      b.status !== 'cancelled' &&
      b.status !== 'rejected'
  );

  const confirmedFullDay = dayBookings.some(
    (b) => b.timeSlot === 'full_day' && b.status === 'confirmed'
  );
  const confirmedExclusive =
    mode === 'exclusive' && dayBookings.some((b) => b.status === 'confirmed');
  const pendingFullDay = dayBookings.some(
    (b) => b.timeSlot === 'full_day' && b.status === 'pending'
  );
  const pendingExclusive =
    mode === 'exclusive' && dayBookings.some((b) => b.status === 'pending');

  const slots = store.slots.filter((slot) => slot.enabled).map((def) => {
    const slotBookings = dayBookings.filter((b) => b.timeSlot === def.id);
    const bookedCount = slotBookings.filter((b) => b.status === 'confirmed').length;
    const pendingCount = slotBookings.filter((b) => b.status === 'pending').length;
    const unavailableCount = slotBookings.filter((b) => b.status === 'unavailable').length;

    const slotCapacity = def.id === 'full_day' || mode === 'exclusive' ? 1 : capacity;
    let status: 'available' | 'pending' | 'booked' | 'unavailable' = 'available';

    if (isPast || isBlocked || blockedSlots.includes(def.id) || unavailableCount > 0) {
      status = 'unavailable';
    } else if (confirmedFullDay || confirmedExclusive) {
      status = 'booked';
    } else if (def.id === 'full_day') {
      const anyConfirmed = dayBookings.some((b) => b.status === 'confirmed');
      const anyPending = dayBookings.some((b) => b.status === 'pending');
      if (anyConfirmed || blockedSlots.length > 0) {
        status = anyConfirmed ? 'booked' : 'unavailable';
      } else if (anyPending) {
        status = 'pending';
      }
    } else if (bookedCount >= slotCapacity) {
      status = 'booked';
    } else if (pendingFullDay || pendingExclusive || bookedCount + pendingCount >= slotCapacity) {
      status = 'pending';
    }

    return {
      slotId: def.id,
      label: def.label,
      timeRange: def.timeRange,
      status,
      bookedCount,
      pendingCount,
      capacity: slotCapacity,
    };
  });

  const availableSlotsCount = slots.filter((s) => s.status === 'available').length;
  const totalBooked = dayBookings.filter((b) => b.status === 'confirmed').length;
  const totalPending = dayBookings.filter((b) => b.status === 'pending').length;

  let dayStatus: 'available' | 'partial' | 'pending' | 'booked' | 'unavailable' = 'available';
  if (isPast || isBlocked) {
    dayStatus = 'unavailable';
  } else if (confirmedFullDay || confirmedExclusive) {
    dayStatus = 'booked';
  } else if (availableSlotsCount === 0 && slots.some((s) => s.status === 'pending')) {
    dayStatus = 'pending';
  } else if (availableSlotsCount === 0 && slots.some((s) => s.status === 'booked')) {
    dayStatus = 'booked';
  } else if (availableSlotsCount === 0) {
    dayStatus = 'unavailable';
  } else if (
    totalBooked > 0 ||
    totalPending > 0 ||
    blockedSlots.length > 0 ||
    slots.some((s) => s.status !== 'available')
  ) {
    dayStatus = 'partial';
  }

  return {
    date,
    status: dayStatus,
    mode,
    capacity,
    isBlocked: isPast || isBlocked,
    blockedSlots,
    availableSlotsCount,
    pendingCount: totalPending,
    bookedCount: totalBooked,
    publicNote,
    slots,
  };
}

// --- Validation Schemas ---
const bookingSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(100),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15, {
      message: 'Please enter a valid phone number.',
    }),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(120)
    .optional()
    .or(z.literal('')),
  eventType: z.enum([
    'Wedding',
    'Engagement',
    'Reception',
    'Traditional Function',
    'Shop Opening',
    'Grand Launch',
    'Birthday',
    'Other Event',
  ]),
  eventDate: z.string().refine(isValidDateString, 'Please choose a valid event date.'),
  timeSlot: z.enum(['morning', 'afternoon', 'evening', 'full_day']),
  alternativeDate: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || isValidDateString(v), 'Invalid alternative date.'),
  venue: z.string().trim().min(2, 'Please enter the venue or location.').max(200),
  guestCount: z.coerce.number().int().min(10, 'Minimum guest count is 10.').max(10000),
  decorationRequirements: z.string().trim().max(500).optional().or(z.literal('')),
  message: z.string().trim().max(1000).optional().or(z.literal('')),
  // Honeypot field for basic spam prevention
  website: z.string().max(0).optional().or(z.literal('')),
});

const inquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(100),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15, {
      message: 'Please enter a valid phone number.',
    }),
  email: z.string().trim().email('Please enter a valid email address.').max(120),
  eventType: z.string().trim().min(1).max(80),
  eventDate: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || isValidDateString(v), 'Please choose a valid date.'),
  venue: z.string().trim().max(200).optional().or(z.literal('')),
  message: z.string().trim().min(5, 'Please share a brief message about your event.').max(1500),
  website: z.string().max(0).optional().or(z.literal('')),
});

const adminBookingPatchSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'rejected', 'cancelled', 'unavailable']).optional(),
  adminNote: z.string().trim().max(500).optional(),
});

const dateOverrideSchema = z.object({
  date: z.string().refine(isValidDateString, 'Invalid date.'),
  mode: z.enum(['multi_slot', 'exclusive']),
  capacity: z.coerce.number().int().min(1).max(5),
  isBlocked: z.boolean(),
  blockedSlots: z.array(z.enum(['morning', 'afternoon', 'evening', 'full_day'])),
  publicNote: z.string().trim().max(200).optional().or(z.literal('')),
});

const configUpdateSchema = z.object({
  defaultMode: z.enum(['multi_slot', 'exclusive']),
  defaultDailyCapacity: z.coerce.number().int().min(1).max(5),
  pendingReservationMinutes: z.coerce.number().int().min(1).max(1440),
});

const slotSettingsSchema = z
  .array(
    z.object({
      id: z.enum(['morning', 'afternoon', 'evening', 'full_day']),
      label: z.string().trim().min(2).max(80),
      timeRange: z.string().trim().min(2).max(80),
    })
  )
  .length(SLOT_DEFS.length);

// --- Express App ---
const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '100kb' }));

app.post('/api/leads', async (req, res) => {
  const leadsApiUrl =
    process.env.LEADS_API_URL?.trim() || 'http://localhost:3001/api/leads';

  try {
    const upstream = await fetch(leadsApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });
    const body = await upstream.text();

    res.status(upstream.status);
    res.type(upstream.headers.get('content-type') || 'application/json');
    res.send(body);
  } catch (err) {
    console.error('Unable to forward lead request:', err);
    res.status(502).json({ error: 'Unable to submit lead request.' });
  }
});

function requireAdmin(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const token = extractBearerToken(req);
  const verification = verifyAdminToken(token);
  if (!verification.valid) {
    res.status(401).json({ error: 'Staff sign-in required.' });
    return;
  }
  next();
}

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    if (!primaryStore) throw new Error('Local booking store has not been initialized.');
    primaryStore.query('SELECT 1');
    res.json({ ok: true });
  } catch (error) {
    console.error('Local store health check failed:', error);
    res.status(503).json({ ok: false, error: 'Booking store is unavailable.' });
  }
});

// Public monthly availability (NO PII)
app.get('/api/availability', async (req, res) => {
  const month = typeof req.query.month === 'string' ? req.query.month : '';
  if (!MONTH_REGEX.test(month)) {
    res.status(400).json({ error: 'Please pass a valid month in YYYY-MM format.' });
    return;
  }
  const [year, monthNum] = month.split('-').map(Number);
  if (monthNum < 1 || monthNum > 12) {
    res.status(400).json({ error: 'Invalid month number.' });
    return;
  }

  try {
    const daysInMonth = new Date(Date.UTC(year, monthNum, 0)).getUTCDate();
    const firstDate = `${month}-01`;
    const lastDate = `${month}-${String(daysInMonth).padStart(2, '0')}`;
    const store = await loadStore({ from: firstDate, to: lastDate });
    const days = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(monthNum).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const detail = computeDayAvailability(store, dateStr);
      days.push({
        date: detail.date,
        status: detail.status,
        mode: detail.mode,
        capacity: detail.capacity,
        isBlocked: detail.isBlocked,
        blockedSlots: detail.blockedSlots,
        availableSlotsCount: detail.availableSlotsCount,
        pendingCount: detail.pendingCount,
        bookedCount: detail.bookedCount,
        publicNote: detail.publicNote,
      });
    }
    res.json({
      month,
      config: store.config,
      days,
    });
  } catch (err) {
    console.error('Error reading availability:', err);
    res.status(500).json({ error: 'Unable to load availability right now.' });
  }
});

// Public single-date slot availability (NO PII)
app.get('/api/availability/date', async (req, res) => {
  const date = typeof req.query.date === 'string' ? req.query.date : '';
  if (!isValidDateString(date)) {
    res.status(400).json({ error: 'Please pass a valid date in YYYY-MM-DD format.' });
    return;
  }
  try {
    const store = await loadStore({ from: date, to: date });
    res.json(computeDayAvailability(store, date));
  } catch (err) {
    console.error('Error reading date availability:', err);
    res.status(500).json({ error: 'Unable to load date availability right now.' });
  }
});

// Submit booking request (concurrency-safe, duplicate-protected)
app.post('/api/bookings', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`booking:${ip}`, 15, 10 * 60 * 1000)) {
    res.status(429).json({ error: 'Too many requests. Please wait a few minutes and try again.' });
    return;
  }

  const parsed = bookingSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    res.status(400).json({
      error: firstIssue?.message || 'Please check your booking details.',
      issues: parsed.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
    return;
  }

  const input = parsed.data;
  if (input.eventDate < getTodayDateString()) {
    res.status(400).json({ error: 'Please select today or a future date.' });
    return;
  }
  if (input.alternativeDate && input.alternativeDate < getTodayDateString()) {
    res.status(400).json({ error: 'Please select a future alternative date.' });
    return;
  }

  try {
    const result = await withStoreLock(async () => {
      const store = await loadStore({ from: input.eventDate, to: input.eventDate });
      const dayDetail = computeDayAvailability(store, input.eventDate);
      const selectedSlot = dayDetail.slots.find((s) => s.slotId === input.timeSlot);

      if (!selectedSlot || selectedSlot.status === 'unavailable') {
        return { ok: false as const, status: 409, error: 'The selected date or slot is unavailable for booking.' };
      }
      if (selectedSlot.status === 'booked') {
        return { ok: false as const, status: 409, error: 'The selected slot is already confirmed as booked. Please choose another slot or date.' };
      }

      const normPhone = normalizePhone(input.phone);
      const duplicate = store.bookings.find(
        (b) =>
          b.eventDate === input.eventDate &&
          b.timeSlot === input.timeSlot &&
          b.status !== 'cancelled' &&
          b.status !== 'rejected' &&
          normalizePhone(b.phone) === normPhone
      );
      if (duplicate) {
        return {
          ok: false as const,
          status: 409,
          error: `A booking request (${duplicate.referenceCode}) already exists for this phone number, date, and slot.`,
        };
      }

      if (selectedSlot.status === 'pending') {
        return {
          ok: false as const,
          status: 409,
          error: 'This slot currently has a pending booking request awaiting confirmation. Please choose another slot or contact us on WhatsApp.',
        };
      }

      const nowIso = new Date().toISOString();
      const booking: StoredBooking = {
        id: crypto.randomUUID(),
        referenceCode: generateReferenceCode('SE', input.eventDate),
        fullName: input.fullName,
        phone: input.phone,
        email: input.email || '',
        eventType: input.eventType,
        eventDate: input.eventDate,
        timeSlot: input.timeSlot,
        alternativeDate: input.alternativeDate || '',
        venue: input.venue,
        guestCount: input.guestCount,
        decorationRequirements: input.decorationRequirements || '',
        message: input.message || '',
        status: 'pending',
        adminNote: '',
        expiresAt: new Date(
          Date.now() + store.config.pendingReservationMinutes * 60 * 1000
        ).toISOString(),
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      store.bookings.unshift(booking);
      await saveStore(store);
      const db = transactionClient.getStore();
      if (!db) throw new Error('Database transaction is unavailable.');
      await db.query(
        `INSERT INTO booking_status_history
           (id, booking_id, from_status, to_status, changed_at, changed_by)
         VALUES ($1, $2, NULL, 'pending', $3, 'customer')`,
        [crypto.randomUUID(), booking.id, nowIso]
      );

      return {
        ok: true as const,
        booking: {
          referenceCode: booking.referenceCode,
          eventType: booking.eventType,
          eventDate: booking.eventDate,
          timeSlotLabel: selectedSlot.label,
          status: booking.status,
          createdAt: booking.createdAt,
        },
      };
    });

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }

    res.status(201).json({
      message:
        'Your booking request has been saved as pending. Our team will contact you to review details and confirm the slot.',
      booking: result.booking,
    });
  } catch (err) {
    console.error('Error creating booking:', err);
    res.status(500).json({ error: 'Could not save your booking request. Please try again.' });
  }
});

// Public booking status lookup (requires BOTH reference code and matching phone)
app.get('/api/bookings/status', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`status:${ip}`, 20, 10 * 60 * 1000)) {
    res.status(429).json({ error: 'Too many lookups. Please wait a few minutes.' });
    return;
  }

  const ref = typeof req.query.ref === 'string' ? req.query.ref.trim().toUpperCase() : '';
  const phone = typeof req.query.phone === 'string' ? normalizePhone(req.query.phone) : '';
  if (!ref || phone.length < 10) {
    res.status(400).json({ error: 'Please enter both your reference code and 10-digit phone number.' });
    return;
  }

  try {
    await expirePendingReservations();
    const result = primaryStore?.query<{
      referenceCode: string;
      eventType: string;
      eventDate: string;
      status: BookingStatus;
      createdAt: string;
      updatedAt: string;
      slotLabel: string;
      timeRange: string;
      phone: string;
    }>(
      `SELECT b.reference_code AS referenceCode, b.event_type AS eventType,
              b.event_date AS eventDate, b.status,
              b.created_at AS "createdAt", b.updated_at AS "updatedAt",
              b.phone, s.label AS slotLabel, s.time_range AS timeRange
       FROM bookings b
       LEFT JOIN event_slots s ON s.id = b.time_slot
       WHERE upper(b.reference_code) = $1
       LIMIT 1`,
      [ref]
    );
    if (!result) throw new Error('Local booking store has not been initialized.');
    const found = result.rows[0];
    if (!found || normalizePhone(found.phone) !== phone) {
      res.status(404).json({ error: 'No booking found matching that reference code and phone number.' });
      return;
    }
    if (!found.slotLabel || !found.timeRange) {
      throw new Error('Booking references an event slot that is not configured.');
    }
    res.json({
      referenceCode: found.referenceCode,
      eventType: found.eventType,
      eventDate: found.eventDate,
      timeSlotLabel: `${found.slotLabel} (${found.timeRange})`,
      status: found.status,
      createdAt: new Date(found.createdAt).toISOString(),
      updatedAt: new Date(found.updatedAt).toISOString(),
    });
  } catch (err) {
    console.error('Error checking booking status:', err);
    res.status(500).json({ error: 'Unable to check booking status right now.' });
  }
});

// Public contact inquiry submission
app.post('/api/inquiries', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`inquiry:${ip}`, 15, 10 * 60 * 1000)) {
    res.status(429).json({ error: 'Too many enquiries. Please wait a few minutes and try again.' });
    return;
  }

  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Please check the contact form fields.',
    });
    return;
  }

  const input = parsed.data;
  try {
    const refCode = await withStoreLock(async () => {
      const store = await loadStore();
      const today = getTodayDateString();
      const referenceCode = generateReferenceCode('INQ', today);
      const inquiry: StoredInquiry = {
        id: crypto.randomUUID(),
        referenceCode,
        fullName: input.fullName,
        phone: input.phone,
        email: input.email,
        eventType: input.eventType,
        eventDate: input.eventDate || '',
        venue: input.venue || '',
        message: input.message,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      store.inquiries.unshift(inquiry);
      await saveStore(store);
      return referenceCode;
    });

    res.status(201).json({
      message: 'Your enquiry has been received by Senthur Events.',
      referenceCode: refCode,
    });
  } catch (err) {
    console.error('Error saving inquiry:', err);
    res.status(500).json({ error: 'Unable to submit your enquiry right now.' });
  }
});

// --- Admin Authentication Routes ---
app.get('/api/admin/auth-state', async (req, res) => {
  try {
    const store = await loadStore();
    const envOverride = Boolean(getEnvAdminPasscode());
    const configured = envOverride || Boolean(store.adminCredential);
    const verified = verifyAdminToken(extractBearerToken(req));
    res.json({
      configured,
      envOverride,
      authenticated: verified.valid,
    });
  } catch (err) {
    console.error('Error reading auth state:', err);
    res.status(500).json({ error: 'Unable to check admin status.' });
  }
});

app.post('/api/admin/setup', async (req, res) => {
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (password.length < 8 || password.length > 128) {
    res.status(400).json({ error: 'Please choose an admin password of at least 8 characters.' });
    return;
  }

  try {
    const result = await withStoreLock(async () => {
      if (getEnvAdminPasscode()) {
        return {
          ok: false as const,
          status: 403,
          error: 'An admin passcode is already configured in server environment secrets.',
        };
      }
      const store = await loadStore();
      if (store.adminCredential) {
        return {
          ok: false as const,
          status: 403,
          error: 'Staff password has already been claimed. Please sign in.',
        };
      }
      const hashed = hashPassword(password);
      store.adminCredential = {
        salt: hashed.salt,
        hash: hashed.hash,
        createdAt: new Date().toISOString(),
      };
      await saveStore(store);
      return { ok: true as const, token: createAdminToken() };
    });

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.status(201).json({ token: result.token });
  } catch (err) {
    console.error('Error during admin setup:', err);
    res.status(500).json({ error: 'Unable to set up staff access.' });
  }
});

app.post('/api/admin/login', async (req, res) => {
  const ip = req.ip || 'unknown';
  if (!checkRateLimit(`login:${ip}`, 10, 10 * 60 * 1000)) {
    res.status(429).json({ error: 'Too many sign-in attempts. Please wait a few minutes.' });
    return;
  }

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!password) {
    res.status(400).json({ error: 'Please enter the staff password.' });
    return;
  }

  try {
    const envPasscode = getEnvAdminPasscode();
    const store = await loadStore();
    let valid = false;

    if (envPasscode) {
      valid = verifyEnvPasscode(password, envPasscode);
    } else if (store.adminCredential) {
      valid = verifyPasswordHash(password, store.adminCredential);
    } else {
      res.status(400).json({ error: 'Staff password has not been set up yet.' });
      return;
    }

    if (!valid) {
      res.status(401).json({ error: 'Incorrect staff password.' });
      return;
    }

    res.json({ token: createAdminToken() });
  } catch (err) {
    console.error('Error signing in:', err);
    res.status(500).json({ error: 'Unable to sign in right now.' });
  }
});

app.post('/api/admin/logout', (req, res) => {
  const verification = verifyAdminToken(extractBearerToken(req));
  if (verification.valid && verification.jti) {
    revokedTokenJtis.add(verification.jti);
  }
  res.json({ ok: true });
});

// --- Protected Admin Management Routes ---
app.get('/api/admin/dashboard', requireAdmin, async (_req, res) => {
  try {
    const store = await loadStore();
    res.json({
      config: store.config,
      bookings: store.bookings,
      bookingHistory: store.bookingHistory,
      slots: store.slots.map(({ id, label, timeRange }) => ({ id, label, timeRange })),
      inquiries: store.inquiries,
      overrides: Object.values(store.overrides).sort((a, b) => a.date.localeCompare(b.date)),
    });
  } catch (err) {
    console.error('Error loading dashboard:', err);
    res.status(500).json({ error: 'Unable to load staff dashboard.' });
  }
});

app.patch('/api/admin/bookings/:id', requireAdmin, async (req, res) => {
  const parsed = adminBookingPatchSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid update payload.' });
    return;
  }

  try {
    const result = await withStoreLock(async () => {
      const store = await loadStore();
      const target = store.bookings.find((b) => b.id === req.params.id);
      if (!target) {
        return { ok: false as const, status: 404, error: 'Booking not found.' };
      }

      const nextStatus = parsed.data.status;
      const allowedTransition =
        !nextStatus ||
        nextStatus === target.status ||
        (target.status === 'pending' &&
          ['confirmed', 'rejected', 'cancelled'].includes(nextStatus)) ||
        (target.status === 'confirmed' && nextStatus === 'cancelled');
      if (!allowedTransition) {
        return {
          ok: false as const,
          status: 409,
          error: `A ${target.status} booking cannot be changed to ${nextStatus}.`,
        };
      }

      if (nextStatus === 'confirmed' && target.status !== 'confirmed') {
        const override = store.overrides[target.eventDate];
        const mode: BookingMode = override?.mode ?? store.config.defaultMode;
        const capacity = override?.capacity ?? store.config.defaultDailyCapacity;

        if (override?.isBlocked || override?.blockedSlots?.includes(target.timeSlot)) {
          return {
            ok: false as const,
            status: 409,
            error: 'This date or slot is currently blocked as unavailable.',
          };
        }

        const otherReservations = store.bookings.filter(
          (b) =>
            b.id !== target.id &&
            b.eventDate === target.eventDate &&
            (b.status === 'confirmed' || b.status === 'pending')
        );

        if (mode === 'exclusive' && otherReservations.length > 0) {
          return {
            ok: false as const,
            status: 409,
            error: 'Another reservation exists on this exclusive date.',
          };
        }
        if (target.timeSlot === 'full_day' && otherReservations.length > 0) {
          return {
            ok: false as const,
            status: 409,
            error: 'Another slot is reserved on this date, so Full Day cannot be confirmed.',
          };
        }
        if (otherReservations.some((b) => b.timeSlot === 'full_day')) {
          return {
            ok: false as const,
            status: 409,
            error: 'A Full Day Exclusive reservation already exists for this date.',
          };
        }
        const sameSlotReservations = otherReservations.filter(
          (b) => b.timeSlot === target.timeSlot
        ).length;
        if (sameSlotReservations >= capacity) {
          return {
            ok: false as const,
            status: 409,
            error: `Slot capacity (${capacity}) is already reserved.`,
          };
        }
      }

      if (nextStatus) {
        if (nextStatus !== target.status) {
          const db = transactionClient.getStore();
          if (!db) throw new Error('Database transaction is unavailable.');
          await db.query(
            `INSERT INTO booking_status_history
               (id, booking_id, from_status, to_status, changed_at, changed_by)
             VALUES ($1, $2, $3, $4, $5, 'admin')`,
            [crypto.randomUUID(), target.id, target.status, nextStatus, new Date().toISOString()]
          );
        }
        target.status = nextStatus;
        if (nextStatus !== 'pending') {
          target.expiresAt = null;
        }
      }
      if (parsed.data.adminNote !== undefined) {
        target.adminNote = parsed.data.adminNote;
      }
      target.updatedAt = new Date().toISOString();
      await saveStore(store);
      return { ok: true as const, booking: target };
    });

    if (!result.ok) {
      res.status(result.status).json({ error: result.error });
      return;
    }
    res.json({ booking: result.booking });
  } catch (err) {
    console.error('Error updating booking:', err);
    res.status(500).json({ error: 'Unable to update booking.' });
  }
});

app.put('/api/admin/availability/date', requireAdmin, async (req, res) => {
  const parsed = dateOverrideSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid date rule.' });
    return;
  }

  try {
    const saved = await withStoreLock(async () => {
      const store = await loadStore();
      const override: StoredOverride = {
        date: parsed.data.date,
        mode: parsed.data.mode,
        capacity: parsed.data.capacity,
        isBlocked: parsed.data.isBlocked,
        blockedSlots: parsed.data.blockedSlots,
        publicNote: parsed.data.publicNote || '',
      };
      store.overrides[override.date] = override;
      await saveStore(store);
      return override;
    });
    res.json({ override: saved });
  } catch (err) {
    console.error('Error saving date override:', err);
    res.status(500).json({ error: 'Unable to update date availability rule.' });
  }
});

app.delete('/api/admin/availability/date/:date', requireAdmin, async (req, res) => {
  const date = req.params.date;
  if (!isValidDateString(date)) {
    res.status(400).json({ error: 'Invalid date.' });
    return;
  }

  try {
    await withStoreLock(async () => {
      const db = transactionClient.getStore();
      if (!db) throw new Error('Database transaction is unavailable.');
      await db.query('DELETE FROM date_overrides WHERE event_date = $1', [date]);
    });
    res.json({ ok: true });
  } catch (err) {
    console.error('Error deleting date override:', err);
    res.status(500).json({ error: 'Unable to clear date override.' });
  }
});

app.put('/api/admin/config', requireAdmin, async (req, res) => {
  const parsed = configUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid configuration.' });
    return;
  }

  try {
    const config = await withStoreLock(async () => {
      const store = await loadStore();
      store.config = parsed.data;
      await saveStore(store);
      return store.config;
    });
    res.json({ config });
  } catch (err) {
    console.error('Error updating config:', err);
    res.status(500).json({ error: 'Unable to save default slot rules.' });
  }
});

app.put('/api/admin/slots', requireAdmin, async (req, res) => {
  const parsed = slotSettingsSchema.safeParse(req.body?.slots);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || 'Invalid event slots.' });
    return;
  }
  if (new Set(parsed.data.map((slot) => slot.id)).size !== SLOT_DEFS.length) {
    res.status(400).json({ error: 'Include each event slot exactly once.' });
    return;
  }

  try {
    const slots = await withStoreLock(async () => {
      const db = transactionClient.getStore();
      if (!db) throw new Error('Database transaction is unavailable.');
      for (const slot of parsed.data) {
        await db.query(
          'UPDATE event_slots SET label = $2, time_range = $3 WHERE id = $1',
          [slot.id, slot.label, slot.timeRange]
        );
      }
      return parsed.data;
    });
    res.json({ slots });
  } catch (err) {
    console.error('Error updating event slots:', err);
    res.status(500).json({ error: 'Unable to update event slot settings.' });
  }
});

app.patch('/api/admin/inquiries/:id', requireAdmin, async (req, res) => {
  const status = req.body?.status;
  if (status !== 'new' && status !== 'contacted' && status !== 'resolved') {
    res.status(400).json({ error: 'Invalid inquiry status.' });
    return;
  }

  try {
    const result = await withStoreLock(async () => {
      const store = await loadStore();
      const target = store.inquiries.find((i) => i.id === req.params.id);
      if (!target) return null;
      target.status = status;
      await saveStore(store);
      return target;
    });
    if (!result) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    res.json({ inquiry: result });
  } catch (err) {
    console.error('Error updating inquiry:', err);
    res.status(500).json({ error: 'Unable to update inquiry status.' });
  }
});

// --- Vite Middleware (Dev) or Static Dist (Prod) ---
async function start() {
  if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET?.trim()) {
    throw new Error('SESSION_SECRET must be configured in production.');
  }
  primaryStore = await initializeLocalStore(LOCALSTORE_PATH, SCHEMA_PATH);
  await loadStore();
  const expiryTimer = setInterval(() => {
    void withStoreLock(() => expirePendingReservations()).catch((err) => {
      console.error('Pending reservation cleanup failed:', err);
    });
  }, 60 * 1000);
  expiryTimer.unref();

  if (process.env.NODE_ENV !== 'production') {
    // Serve a WebSocket-free Vite client shim in dev so Vite 8's client does not
    // open a failing HMR WebSocket behind the preview proxy while preserving CSS injection.
    app.get('/@vite/client', (_req, res) => {
      res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function injectQuery(url, queryToInject) {
  if (url[0] !== '.' && url[0] !== '/') return url;
  const pathname = url.replace(/[?#].*$/, '');
  const { search, hash } = new URL(url, 'http://vite.dev');
  return pathname + '?' + queryToInject + (search ? '&' + search.slice(1) : '') + (hash || '');
}
export class ErrorOverlay extends HTMLElement {}
`);
    });

    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Senthur Events server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
