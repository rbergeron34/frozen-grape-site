// Anonymous play counts: how many players got as far as something, and nothing about any one of them.
//
// A phone sends each milestone once, ever, with the day it started playing and the app's version. We add one to a
// total and keep no ID for the phone, no address and no time. `once` is a random number made for that send alone, so
// a send repeated on a bad connection isn't counted twice; it's deleted after 30 days. Milestones that arrive together
// are added to their own totals, and nothing says they came together.
// What each milestone means: Assets/Game/Core/Counts.cs in the game. The table: docs/counts.sql.

/** The milestones each app may add to. Anything else is dropped. */
export const MILESTONES: Record<string, ReadonlySet<string>> = {
  // A new one goes in Core/Counts.cs too, and in docs/counts-report.sql.
  ballaroundtheworld: new Set([
    // The first visit, until the player has been away for half an hour.
    "open", "ready", "roll-1", "roll-5", "roll-20", "build", "hoop", "hoop-done",
    // Came back 24 to 48 hours after the first time, and so on.
    "day-1", "day-3", "day-7",
    "court-1", "court-2-open", "court-5",
    // Out of rolls; the shop came up by itself or was opened; what happened at the till the first time.
    "out", "shop-rose", "shop-opened", "price", "cancelled", "failed",
    "first-welcome200", "first-rolls60", "first-rolls340", "first-rolls800", "first-rolls1800",
  ]),
  // What each one means: docs/brief/U2-play-counts.md in the Kartraption repo. The game was called Kartfuffle; this key stays, because the app sends it. Its report: docs/counts-report-kartfuffle.sql.
  kartfuffle: new Set([
    "open", "day-1", "day-7", "race-1", "story-4",
    "friends", "found", "friend-race", "rematch", "friends-3",
    "offer", "price", "first-party", "first-full",
  ]),
};

export type Send = { app: string; kind: "store" | "test"; once: string; day: string; build: string; marks: string[] };

const DAY = 86_400_000;
/** Before this nobody had the game, so an earlier day is a clock set wrong. A player's day is when they started, so it can be long ago. */
const FIRST = Date.parse("2026-12-29T00:00:00Z");

/** What a phone sent, checked, or the reason it can't be used. */
export function read(app: string, body: unknown, now = Date.now()): Send | string {
  const allowed = Object.hasOwn(MILESTONES, app) ? MILESTONES[app] : undefined;
  if (!allowed) return "unknown app";
  if (!body || typeof body !== "object" || Array.isArray(body)) return "not an object";
  const { once, day, build, test, marks } = body as Record<string, unknown>;
  if (typeof once !== "string" || !/^[0-9a-f]{32}$/.test(once)) return "bad once";
  if (typeof build !== "string" || !/^\d{1,3}(\.\d{1,3}){1,2}$/.test(build)) return "bad build";
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return "bad day";
  const at = Date.parse(`${day}T00:00:00Z`);
  if (Number.isNaN(at) || new Date(at).toISOString().slice(0, 10) !== day) return "bad day";
  if (!Array.isArray(marks) || marks.length > 64) return "bad marks";
  const inTime = at <= now + DAY && at >= FIRST;
  const known = inTime ? [...new Set(marks)].filter((m): m is string => typeof m === "string" && allowed.has(m)) : [];
  return { app, kind: test === true ? "test" : "store", once, day, build, marks: known };
}

/** Adds one to each total, unless this very send has been counted. One statement, so it's all or nothing. */
export const ADD = `
WITH fresh AS (
  INSERT INTO count_sends (once) VALUES ($1) ON CONFLICT DO NOTHING RETURNING once
), old AS (
  DELETE FROM count_sends WHERE day < current_date - 30
)
INSERT INTO counts (app, kind, day, build, mark, n)
SELECT $2, $3, $4::date, $5, mark, 1 FROM fresh, unnest($6::text[]) AS mark ORDER BY mark
ON CONFLICT (app, kind, day, build, mark) DO UPDATE SET n = counts.n + 1`;

export const values = (s: Send) => [s.once, s.app, s.kind, s.day, s.build, s.marks];
