-- Anonymous play counts (src/lib/counts.ts). Run once on the database COUNTS_DATABASE_URL points to.
-- Totals only: no phone, person, address or time is in here.
CREATE TABLE IF NOT EXISTS counts (
  app   text    NOT NULL,
  kind  text    NOT NULL CHECK (kind IN ('store', 'test')),  -- test: TestFlight, App Review and our own copies
  day   date    NOT NULL,                                    -- the day these players started, not the day it happened
  build text    NOT NULL,
  mark  text    NOT NULL,
  n     integer NOT NULL,
  PRIMARY KEY (app, kind, day, build, mark)
);
-- The random number of each send, so a repeat isn't counted twice. Gone after 30 days.
CREATE TABLE IF NOT EXISTS count_sends (
  once text PRIMARY KEY,
  day  date NOT NULL DEFAULT current_date
);
