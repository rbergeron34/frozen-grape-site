// Apple App Site Association for frozengrape.app (universal links).
// Apple's CDN fetches https://frozengrape.app/.well-known/apple-app-site-association
// for any app with an `applinks:frozengrape.app` entitlement. It must be JSON
// (application/json), over HTTPS, and answered without a redirect.
// Each app's entry mirrors a file in its own repo; add a new app as another
// `details` item and keep the rest as they are.
//   Glowcount: release/site/.well-known/apple-app-site-association

export const dynamic = "force-static";

const AASA = {
  applinks: {
    details: [
      {
        appIDs: ["J8H84JG9DC.app.frozengrape.glowcount"],
        components: [
          { "/": "/glowcount", comment: "Tonight" },
          { "/": "/glowcount/????-??-??", comment: "An earlier night, from a shared card" },
        ],
      },
    ],
  },
};

export function GET() {
  return Response.json(AASA);
}
