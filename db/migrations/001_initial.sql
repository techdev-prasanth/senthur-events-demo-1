CREATE TABLE IF NOT EXISTS booking_config (
  id SMALLINT PRIMARY KEY CHECK (id = 1),
  default_mode TEXT NOT NULL CHECK (default_mode IN ('multi_slot', 'exclusive')),
  default_daily_capacity INTEGER NOT NULL CHECK (default_daily_capacity BETWEEN 1 AND 5),
  pending_reservation_minutes INTEGER NOT NULL DEFAULT 15
    CHECK (pending_reservation_minutes BETWEEN 1 AND 1440)
);

INSERT INTO booking_config (id, default_mode, default_daily_capacity, pending_reservation_minutes)
VALUES (1, 'multi_slot', 1, 15)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS event_slots (
  id TEXT PRIMARY KEY CHECK (id IN ('morning', 'afternoon', 'evening', 'full_day')),
  label TEXT NOT NULL,
  time_range TEXT NOT NULL,
  sort_order SMALLINT NOT NULL UNIQUE,
  enabled BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO event_slots (id, label, time_range, sort_order) VALUES
  ('morning', 'Morning Muhurtham', '5:00 AM – 11:30 AM', 1),
  ('afternoon', 'Midday / Lunch Function', '12:00 PM – 4:00 PM', 2),
  ('evening', 'Evening / Reception', '5:00 PM – 10:30 PM', 3),
  ('full_day', 'Full Day Exclusive', 'Complete Event Day', 4)
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS admin_credentials (
  id SMALLINT PRIMARY KEY CHECK (id = 1),
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  event_type TEXT NOT NULL,
  event_date DATE NOT NULL,
  time_slot TEXT NOT NULL REFERENCES event_slots(id),
  alternative_date DATE,
  venue TEXT NOT NULL,
  guest_count INTEGER NOT NULL CHECK (guest_count > 0),
  decoration_requirements TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'rejected', 'cancelled', 'unavailable')),
  admin_note TEXT NOT NULL DEFAULT '',
  reservation_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS bookings_event_date_status_idx
  ON bookings (event_date, status);
CREATE INDEX IF NOT EXISTS bookings_expiration_idx
  ON bookings (reservation_expires_at)
  WHERE status = 'pending';

CREATE TABLE IF NOT EXISTS booking_status_history (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_id UUID NOT NULL REFERENCES bookings(id),
  from_status TEXT,
  to_status TEXT NOT NULL,
  changed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  changed_by TEXT NOT NULL DEFAULT 'system'
);

CREATE INDEX IF NOT EXISTS booking_status_history_booking_idx
  ON booking_status_history (booking_id, changed_at);

CREATE OR REPLACE FUNCTION record_booking_status_change()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO booking_status_history (booking_id, from_status, to_status, changed_by)
    VALUES (NEW.id, NULL, NEW.status,
            COALESCE(NULLIF(current_setting('senthur.actor', TRUE), ''), 'system'));
  ELSIF OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO booking_status_history (booking_id, from_status, to_status, changed_by)
    VALUES (NEW.id, OLD.status, NEW.status,
            COALESCE(NULLIF(current_setting('senthur.actor', TRUE), ''), 'system'));
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS bookings_status_history_trigger ON bookings;
CREATE TRIGGER bookings_status_history_trigger
AFTER INSERT OR UPDATE OF status ON bookings
FOR EACH ROW EXECUTE FUNCTION record_booking_status_change();

CREATE TABLE IF NOT EXISTS date_overrides (
  event_date DATE PRIMARY KEY,
  mode TEXT NOT NULL CHECK (mode IN ('multi_slot', 'exclusive')),
  capacity INTEGER NOT NULL CHECK (capacity BETWEEN 1 AND 5),
  is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
  blocked_slots TEXT[] NOT NULL DEFAULT '{}',
  public_note TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id UUID PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  event_type TEXT NOT NULL,
  event_date DATE,
  venue TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('new', 'contacted', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS legacy_imports (
  source_key TEXT PRIMARY KEY,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
