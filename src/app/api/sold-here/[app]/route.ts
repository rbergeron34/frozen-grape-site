import { soldHere } from "@/lib/sold-here";

// Tells a game whether its packs may be sold where the player is (src/lib/sold-here.ts). It never writes down who asked.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ app: string }> }) {
  const answer = soldHere(
    (await params).app,
    request.headers.get("x-vercel-ip-country"),
    request.headers.get("x-vercel-ip-country-region"),
  );
  return Response.json(answer ? { sold: answer } : { error: "unknown app" }, {
    status: answer ? 200 : 404,
    headers: { "Cache-Control": "no-store" },
  });
}
