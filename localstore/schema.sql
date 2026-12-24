CREATE TABLE IF NOT EXISTS booking_config (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  default_mode TEXT NOT NULL CHECK (default_mode IN ('multi_slot', 'exclusive')),
  default_daily_capacity INTEGER NOT NULL CHECK (default_daily_capacity BETWEEN 1 AND 5),
  pending_reservation_minutes INTEGER NOT NULL DEFAULT 15
    CHECK (pending_reservation_minutes BETWEEN 1 AND 1440)
);

INSERT OR IGNORE INTO booking_config (
  id, default_mode, default_daily_capacity, pending_reservation_minutes
) VALUES (1, 'multi_slot', 1, 15);

CREATE TABLE IF NOT EXISTS event_slots (
  id TEXT PRIMARY KEY CHECK (id IN ('morning', 'afternoon', 'evening', 'full_day')),
  label TEXT NOT NULL,
  time_range TEXT NOT NULL,
  sort_order INTEGER NOT NULL UNIQUE,
  enabled INTEGER NOT NULL DEFAULT 1 CHECK (enabled IN (0, 1))
);

INSERT OR IGNORE INTO event_slots (id, label, time_range, sort_order) VALUES
  ('morning', 'Morning Muhurtham', '5:00 AM – 11:30 AM', 1),
  ('afternoon', 'Midday / Lunch Function', '12:00 PM – 4:00 PM', 2),
  ('evening', 'Evening / Reception', '5:00 PM – 10:30 PM', 3),
  ('full_day', 'Full Day Exclusive', 'Complete Event Day', 4);

CREATE TABLE IF NOT EXISTS admin_credentials (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  event_type TEXT NOT NULL,
  event_date TEXT NOT NULL,
  time_slot TEXT NOT NULL REFERENCES event_slots(id),
  alternative_date TEXT,
  venue TEXT NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count > 0),
  decoration_requirements TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL CHECK (
    status IN ('pending', 'confirmed', 'rejected', 'cancelled', 'unavailable')
  ),
  admin_note TEXT NOT NULL DEFAULT '',
  reservation_expires_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS bookings_event_date_status_idx
  ON bookings (event_date, status);
CREATE INDEX IF NOT EXISTS bookings_expiration_idx
  ON bookings (reservation_expires_at) WHERE status = 'pending';

CREATE TABLE IF NOT EXISTS booking_status_history (
  id TEXT PRIMARY KEY,
  booking_id TEXT NOT NULL REFERENCES bookings(id),
  from_status TEXT,
  to_status TEXT NOT NULL,
  changed_at TEXT NOT NULL,
  changed_by TEXT NOT NULL DEFAULT 'system'
);

CREATE INDEX IF NOT EXISTS booking_status_history_booking_idx
  ON booking_status_history (booking_id, changed_at);

CREATE TABLE IF NOT EXISTS date_overrides (
  event_date TEXT PRIMARY KEY,
  mode TEXT NOT NULL CHECK (mode IN ('multi_slot', 'exclusive')),
  capacity INTEGER NOT NULL CHECK (capacity BETWEEN 1 AND 5),
  is_blocked INTEGER NOT NULL DEFAULT 0 CHECK (is_blocked IN (0, 1)),
  blocked_slots TEXT NOT NULL DEFAULT '[]',
  public_note TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_date TEXT,
  venue TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('new', 'contacted', 'resolved')),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS legacy_imports (
  source_key TEXT PRIMARY KEY,
  imported_at TEXT NOT NULL
);
