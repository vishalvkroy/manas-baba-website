-- Neon Postgres (project "manas-baba-website", region ap-southeast-1, Postgres 17).
-- Booking enquiries from the website. Already applied; kept here so the schema lives with the code.

CREATE TABLE IF NOT EXISTS booking_requests (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ref        text NOT NULL UNIQUE,                 -- shown to the organiser, e.g. MJ-1A2B3C
  katha      text NOT NULL,
  date1      date NOT NULL,
  date2      date,
  state      text NOT NULL,
  city       text NOT NULL,
  venue      text,
  audience   text,
  name       text NOT NULL,
  phone      varchar(10) NOT NULL CHECK (phone ~ '^[6-9][0-9]{9}$'),
  email      text,
  org        text,
  message    text,
  locale     varchar(2) NOT NULL DEFAULT 'hi',
  status     text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','confirmed','declined')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS booking_requests_status_created_idx ON booking_requests (status, created_at DESC);

-- The website connects as site_writer: it adds rows, and /admin (password-protected) reads them and sets status/notes/follow-up. It cannot delete.
-- (Role created in the Neon console/API; then:)
GRANT INSERT ON booking_requests TO site_writer;
REVOKE SELECT ON booking_requests FROM site_writer;

-- 2026-12-06: booking form upgrade (applied).
ALTER TABLE booking_requests ADD COLUMN IF NOT EXISTS days smallint CHECK (days BETWEEN 1 AND 30), ADD COLUMN IF NOT EXISTS stay text, ADD COLUMN IF NOT EXISTS travel text, ADD COLUMN IF NOT EXISTS consent_at timestamptz;

-- 2026-12-07: office dashboard (/admin) works enquiries here instead of the Studio (applied).
ALTER TABLE booking_requests ADD COLUMN IF NOT EXISTS notes text, ADD COLUMN IF NOT EXISTS follow_up date, ADD COLUMN IF NOT EXISTS updated_at timestamptz;
GRANT SELECT, UPDATE (status, notes, follow_up, updated_at) ON booking_requests TO site_writer;

-- 2026-12-12: organisers abroad (applied). Country (ISO code, default IN); non-Indian numbers are stored as +<country code><number>; state only required in India.
ALTER TABLE booking_requests ALTER COLUMN phone TYPE varchar(16);
ALTER TABLE booking_requests DROP CONSTRAINT booking_requests_phone_check;
ALTER TABLE booking_requests ADD CONSTRAINT booking_requests_phone_check CHECK (phone ~ '^([6-9][0-9]{9}|\+[1-9][0-9]{6,14})$');
ALTER TABLE booking_requests ADD COLUMN IF NOT EXISTS country varchar(2) NOT NULL DEFAULT 'IN' CHECK (country ~ '^[A-Z]{2}$');
ALTER TABLE booking_requests ALTER COLUMN state DROP NOT NULL;
ALTER TABLE booking_requests ADD CONSTRAINT booking_requests_state_india CHECK (country <> 'IN' OR state IS NOT NULL);
