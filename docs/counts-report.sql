-- The game's anonymous counts, as "of the players who started, how many got this far". Real players only: change 'store' to 'test' for TestFlight.
-- Run it with: psql "$COUNTS_DATABASE_URL" -v app=ballaroundtheworld -v since=2027-01-01 -f docs/counts-report.sql
-- since is the first day somebody opened the game. A total is players, not taps: each player counts once for each.
-- The first visit lasts until somebody has been away for half an hour.
-- A player who started yesterday hasn't had the chance to come back on day 7, so those three rows only look at players who have.
with c as (select mark, day, sum(n) n from counts where app = :'app' and kind = 'store' and day >= :'since'::date group by mark, day),
started as (select day, n from c where mark = 'open'),
steps(at, mark, says, wait) as (values
  (1, 'open', 'Opened it for the first time', 0), (2, 'ready', 'Got to the board', 0), (3, 'roll-1', 'Rolled once', 0), (4, 'roll-5', 'Rolled 5 times on the first visit', 0), (5, 'roll-20', 'Rolled 20 times on the first visit', 0),
  (6, 'build', 'Built something on the first visit', 0), (7, 'hoop', 'Reached a hoop game on the first visit', 0), (8, 'hoop-done', 'Finished it', 0),
  (9, 'day-1', 'Came back the next day', 2), (10, 'day-3', 'Came back on day 3', 4), (11, 'day-7', 'Came back on day 7', 8),
  (12, 'court-1', 'Finished the first court', 0), (13, 'court-2-open', 'Went on to the second', 0), (14, 'court-5', 'Finished five courts', 0),
  (15, 'out', 'Ran out of rolls', 0), (16, 'shop-rose', 'Saw the shop come up', 0), (17, 'shop-opened', 'Opened the shop themselves', 0), (18, 'price', 'Tapped a price', 0), (19, 'cancelled', 'Cancelled', 0), (20, 'failed', 'It didn''t go through', 0),
  (21, 'first-welcome200', 'First bought the welcome offer', 0), (22, 'first-rolls60', 'First bought 60 rolls', 0), (23, 'first-rolls340', 'First bought 340', 0), (24, 'first-rolls800', 'First bought 800', 0), (25, 'first-rolls1800', 'First bought 1,800', 0))
select s.says as "Players who", coalesce(sum(c.n), 0) as "How many", max(o.n) as "Out of", round(100.0 * coalesce(sum(c.n), 0) / nullif(max(o.n), 0), 1) as "%"
from steps s
left join c on c.mark = s.mark and c.day <= (now() at time zone 'utc')::date - s.wait
left join lateral (select sum(n) n from started where day <= (now() at time zone 'utc')::date - s.wait) o on true
group by s.at, s.says order by s.at;
