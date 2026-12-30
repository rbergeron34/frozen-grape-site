-- Kartfuffle's anonymous counts, as "of the players who started, how many got this far". Change 'store' to 'test' for TestFlight.
-- Run it with: psql "$COUNTS_DATABASE_URL" -v app=kartfuffle -v since=2027-01-01 -f docs/counts-report-kartfuffle.sql
-- since is the first day somebody opened the game. A race between friends counts on each phone that finished it.
with c as (select mark, day, sum(n) n from counts where app = :'app' and kind = 'store' and day >= :'since'::date group by mark, day),
started as (select day, n from c where mark = 'open'),
steps(at, mark, says, wait) as (values
  (1, 'open', 'Opened it for the first time', 0),
  (2, 'race-1', 'Finished a race alone', 0),
  (3, 'story-4', 'Finished the last free story race', 0),
  (4, 'friends', 'Tapped RACE WITH FRIENDS', 0),
  (5, 'found', 'Found another phone', 0),
  (6, 'friend-race', 'Finished a race with a friend', 0),
  (7, 'rematch', 'Raced the same friends again', 0),
  (8, 'friends-3', 'Raced with three or more people', 0),
  (9, 'day-1', 'Came back the next day', 2),
  (10, 'day-7', 'Came back on day 7', 8),
  (11, 'offer', 'Saw the purchase screen', 0),
  (12, 'price', 'Tapped a price', 0),
  (13, 'first-party', 'First bought the Party Pass', 0),
  (14, 'first-full', 'First bought the Full Game', 0))
select s.says as "Players who", coalesce(sum(c.n), 0) as "How many", max(o.n) as "Out of", round(100.0 * coalesce(sum(c.n), 0) / nullif(max(o.n), 0), 1) as "%"
from steps s
left join c on c.mark = s.mark and c.day <= (now() at time zone 'utc')::date - s.wait
left join lateral (select sum(n) n from started where day <= (now() at time zone 'utc')::date - s.wait) o on true
group by s.at, s.says order by s.at;
