import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  initializeLocalStore,
  LocalStoreConnection,
} from '../localstore/sqlite';

interface LegacyBooking {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate: string;
  timeSlot: string;
  alternativeDate?: string;
  venue: string;
  guestCount: number;
  decorationRequirements?: string;
  message?: string;
  status: string;
  adminNote?: string;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string | null;
}

interface LegacyInquiry {
  id: string;
  referenceCode: string;
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate?: string;
  venue?: string;
  message: string;
  status: string;
  createdAt: string;
}

interface LegacyStore {
  config?: {
    defaultMode?: string;
    defaultDailyCapacity?: number;
    pendingReservationMinutes?: number;
  };
  adminCredential?: { salt: string; hash: string; createdAt: string } | null;
  bookings?: LegacyBooking[];
  inquiries?: LegacyInquiry[];
  overrides?: Record<
    string,
    {
      date: string;
      mode: string;
      capacity: number;
      isBlocked: boolean;
      blockedSlots: string[];
      publicNote?: string;
    }
  >;
}

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(scriptDir, '..');
const storePath = path.resolve(
  projectDir,
  process.env.LOCALSTORE_PATH?.trim() || 'data/senthur-localstore.db'
);
const schemaPath = path.join(projectDir, 'localstore', 'schema.sql');

const rawStore = await fs.readFile(path.join(projectDir, 'data', 'senthur-store.json'), 'utf8');
const store = JSON.parse(rawStore) as LegacyStore;
const db = await initializeLocalStore(storePath, schemaPath);
let migratedBookings = 0;
let migratedInquiries = 0;

async function importLegacyStore(connection: LocalStoreConnection): Promise<void> {
  const pendingMinutes = Math.min(
    1440,
    Math.max(1, Math.floor(store.config?.pendingReservationMinutes ?? 15))
  );
  const importCheck = await connection.query(
    "SELECT 1 FROM legacy_imports WHERE source_key = 'senthur-store-json'"
  );

  if (importCheck.rowCount === 0) {
    await connection.query(
      `INSERT INTO booking_config (
         id, default_mode, default_daily_capacity, pending_reservation_minutes
       ) VALUES (1, $1, $2, $3)
       ON CONFLICT (id) DO UPDATE SET
         default_mode = excluded.default_mode,
         default_daily_capacity = excluded.default_daily_capacity,
         pending_reservation_minutes = excluded.pending_reservation_minutes`,
      [
        store.config?.defaultMode === 'exclusive' ? 'exclusive' : 'multi_slot',
        Math.min(5, Math.max(1, Math.floor(store.config?.defaultDailyCapacity ?? 1))),
        pendingMinutes,
      ]
    );
    await connection.query(
      "INSERT INTO legacy_imports (source_key, imported_at) VALUES ('senthur-store-json', $1)",
      [new Date().toISOString()]
    );
  }

  if (store.adminCredential) {
    await connection.query(
      `INSERT INTO admin_credentials (id, salt, password_hash, created_at)
       VALUES (1, $1, $2, $3)
       ON CONFLICT (id) DO NOTHING`,
      [store.adminCredential.salt, store.adminCredential.hash, store.adminCredential.createdAt]
    );
  }

  for (const booking of store.bookings ?? []) {
    const expiresAt =
      booking.status === 'pending'
        ? booking.expiresAt ??
          new Date(
            new Date(booking.createdAt).getTime() + pendingMinutes * 60 * 1000
          ).toISOString()
        : null;
    const result = await connection.query(
      `INSERT INTO bookings (
         id, reference_code, full_name, phone, email, event_type, event_date, time_slot,
         alternative_date, venue, guest_count, decoration_requirements, message, status,
         admin_note, reservation_expires_at, created_at, updated_at
       ) VALUES (
         $1, $2, $3, $4, $5, $6, $7, $8, NULLIF($9, ''), $10, $11, $12, $13, $14,
         $15, $16, $17, $18
       )
       ON CONFLICT (id) DO NOTHING`,
      [
        booking.id || crypto.randomUUID(),
        booking.referenceCode,
        booking.fullName,
        booking.phone,
        booking.email ?? '',
        booking.eventType,
        booking.eventDate,
        booking.timeSlot,
        booking.alternativeDate ?? '',
        booking.venue,
        booking.guestCount,
        booking.decorationRequirements ?? '',
        booking.message ?? '',
        booking.status,
        booking.adminNote ?? '',
        expiresAt,
        booking.createdAt,
        booking.updatedAt,
      ]
    );
    migratedBookings += result.rowCount;
    if (result.rowCount > 0) {
      await connection.query(
        `INSERT INTO booking_status_history
           (id, booking_id, from_status, to_status, changed_at, changed_by)
         VALUES ($1, $2, NULL, $3, $4, 'migration')`,
        [crypto.randomUUID(), booking.id, booking.status, booking.createdAt]
      );
    }
  }

  for (const inquiry of store.inquiries ?? []) {
    const result = await connection.query(
      `INSERT INTO contact_inquiries (
         id, reference_code, full_name, phone, email, event_type, event_date,
         venue, message, status, created_at
       ) VALUES ($1, $2, $3, $4, $5, $6, NULLIF($7, ''), $8, $9, $10, $11)
       ON CONFLICT (id) DO NOTHING`,
      [
        inquiry.id || crypto.randomUUID(),
        inquiry.referenceCode,
        inquiry.fullName,
        inquiry.phone,
        inquiry.email,
        inquiry.eventType,
        inquiry.eventDate ?? '',
        inquiry.venue ?? '',
        inquiry.message,
        inquiry.status,
        inquiry.createdAt,
      ]
    );
    migratedInquiries += result.rowCount;
  }

  for (const override of Object.values(store.overrides ?? {})) {
    await connection.query(
      `INSERT INTO date_overrides (
         event_date, mode, capacity, is_blocked, blocked_slots, public_note
       ) VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (event_date) DO NOTHING`,
      [
        override.date,
        override.mode === 'exclusive' ? 'exclusive' : 'multi_slot',
        Math.min(5, Math.max(1, Math.floor(override.capacity))),
        override.isBlocked ? 1 : 0,
        JSON.stringify(override.blockedSlots),
        override.publicNote ?? '',
      ]
    );
  }
}

try {
  db.exec('BEGIN IMMEDIATE');
  await importLegacyStore(db);
  db.exec('COMMIT');
  console.log(
    `Imported ${migratedBookings} booking records and ${migratedInquiries} enquiries into SQLite.`
  );
} catch (error) {
  try {
    db.exec('ROLLBACK');
  } catch {
    // The transaction may already have rolled back after a connection error.
  }
  throw error;
} finally {
  db.close();
}
