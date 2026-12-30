import { neon } from "@neondatabase/serverless";
import { ADD, read, values } from "@/lib/counts";

// Takes anonymous play counts from a game (src/lib/counts.ts). It never writes down who sent them.
export const runtime = "nodejs";

const LONGEST = 4096;
const say = (status: number, error?: string) =>
  Response.json(error ? { error } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request, { params }: { params: Promise<{ app: string }> }) {
  if (Number(request.headers.get("content-length") ?? 0) > LONGEST) return say(413, "too long");
  const text = await request.text();
  if (text.length > LONGEST) return say(413, "too long");
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return say(400, "not JSON");
  }
  const sent = read((await params).app, body);
  if (typeof sent === "string") return say(400, sent);
  if (sent.marks.length === 0) return say(200);
  // With nowhere to keep them, the phone holds on to its counts and tries again another day.
  const store = process.env.COUNTS_DATABASE_URL;
  if (!store) return say(503, "not set up");
  try {
    await neon(store)(ADD, values(sent));
    return say(200);
  } catch (e) {
    console.error("counts: couldn't add", e instanceof Error ? e.message : "");
    return say(503, "try again later");
  }
}
