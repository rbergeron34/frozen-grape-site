// Whether a game may sell its packs where somebody is. The App Store can leave out a whole country but not one US state,
// so the game asks here when its shop opens and again when a price is tapped. A place is added or taken out in this file,
// with no new version of the game.
//
// Vercel works out the place from the internet address. It's roughly right: phones on mobile networks and VPNs can look
// like the next state. So an unsure answer counts as no, and the game also asks the player. Nothing is kept or logged.

export type Answer = "yes" | "no" | "unsure";

/** Where each game's packs aren't sold: a whole country, or some of its states by their two letters. */
export const CLOSED: Record<string, Record<string, "all" | ReadonlySet<string>>> = {
  // Washington State counts play you can win or buy as something of value, so paid rolls may be gambling there (RCW 9.46.0285).
  ballaroundtheworld: { US: new Set(["WA"]) },
};

/** Null for a game that isn't in the list. */
export function soldHere(app: string, country: string | null, region: string | null): Answer | null {
  if (!Object.hasOwn(CLOSED, app)) return null;
  const place = (country ?? "").trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(place) || place === "XX") return "unsure";
  const closed = Object.hasOwn(CLOSED[app], place) ? CLOSED[app][place] : undefined;
  if (closed === undefined) return "yes";
  if (closed === "all") return "no";
  const state = (region ?? "").trim().toUpperCase().replace(`${place}-`, "");
  if (!/^[A-Z0-9]{1,3}$/.test(state)) return "unsure";
  return closed.has(state) ? "no" : "yes";
}
