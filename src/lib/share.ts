import type { Metadata } from "next";
import { getApp } from "./apps";

// Link-preview images. The og.png files come from scripts/share-images.mjs,
// except Kartraption's, Ball Around the World's and Glowcount's own art and Hoops Trivia 2.0's generated route.
const SHARE_IMAGES: Record<string, string> = {
  "guiding-light": "/assets/apps/guiding-light/og.png",
  brighterstart: "/assets/apps/brighterstart/og.png",
  "daily-proverb": "/assets/apps/daily-proverb/og.png",
  lockin: "/assets/apps/lockin/og.png",
  count21: "/assets/apps/count21/og.png",
  "hoops-connect": "/assets/apps/hoops-connect/og.png",
  passphoto: "/assets/apps/passphoto/og.png",
  kartraption: "/assets/apps/kartraption/og.png",
  ballaroundtheworld: "/assets/apps/ballaroundtheworld/og.png",
  glowcount: "/assets/apps/glowcount/og.png",
  hoopstrivia2: "/hoopstrivia2/opengraph-image",
};

/**
 * Open Graph and Twitter tags for one app's page. Both are set together because
 * a page that sets only one inherits the studio's title or loses its image.
 */
export function shareTags(
  slug: string,
  { url, title, description }: { url: string; title: string; description: string },
): Pick<Metadata, "openGraph" | "twitter"> {
  const name = getApp(slug)?.name;
  const own = SHARE_IMAGES[slug];
  const image = {
    url: own ?? "/opengraph-image",
    width: 1200,
    height: 630,
    alt: own && name ? `${name}, by Frozen Grape Studios` : "Frozen Grape Studios",
  };
  return {
    openGraph: { type: "website", siteName: "Frozen Grape Studios", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
