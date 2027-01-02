"use client";

import { useSyncExternalStore } from "react";
import { AppStoreBadge } from "../components/AppStoreBadge";

// Each ad links here with its own name (?c=robbed). We hand that name to Apple's
// campaign link, so App Store Connect can count downloads per ad. Nothing is
// stored here, and Apple only shows a campaign once five people have installed.
const PROVIDER = "95788972"; // the studio's provider number, from App Analytics > Campaigns

const noChange = () => () => {};

/** The ad's name, or "website" when there's none or it isn't a plain name. Apple allows 30 characters. */
function campaign(search: string) {
  const name = new URLSearchParams(search).get("c")?.toLowerCase() ?? "";
  return /^[a-z0-9-]{1,30}$/.test(name) ? name : "website";
}

export function StoreButton({ href }: { href: string }) {
  const search = useSyncExternalStore(noChange, () => window.location.search, () => "");
  return <AppStoreBadge href={`${href}?pt=${PROVIDER}&ct=${campaign(search)}&mt=8`} height={48} />;
}
