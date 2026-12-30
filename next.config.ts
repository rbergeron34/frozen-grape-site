import type { NextConfig } from "next";
import { HIDDEN_APPS } from "./src/lib/apps";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "is1-ssl.mzstatic.com",
        pathname: "/image/**",
      },
    ],
  },
  // Daily Wisdom was renamed Daily Proverb; keep old links working.
  async redirects() {
    return [
      // Apps marked `hidden` in src/lib/apps.ts. Temporary, so their page can come back.
      ...HIDDEN_APPS.map((app) => ({
        source: `/apps/${app.slug}`,
        destination: "/",
        permanent: false,
      })),
      {
        source: "/apps/daily-wisdom/:path*",
        destination: "/apps/daily-proverb/:path*",
        permanent: true,
      },
      {
        source: "/apps/daily-wisdom",
        destination: "/apps/daily-proverb",
        permanent: true,
      },
      // Kartfuffle was renamed Kartraption on 2026-12-30; older builds and links use the old address.
      { source: "/kartfuffle/:path*", destination: "/kartraption/:path*", permanent: true },
      { source: "/apps/kartfuffle/:path*", destination: "/apps/kartraption/:path*", permanent: true },
      // Hoop Slate's App Store listing links here for its privacy policy and
      // support URL; the real pages live under /hoopsconnect.
      {
        source: "/hoops-connect/:path*",
        destination: "/hoopsconnect/:path*",
        permanent: true,
      },
      {
        source: "/apps/hoops-connect/privacy",
        destination: "/hoopsconnect/privacy",
        permanent: true,
      },
      {
        source: "/apps/hoops-connect/support",
        destination: "/hoopsconnect/support",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
