import { connection } from "next/server";
import { hasSupabase, visitorClient } from "@/lib/supabase";

/**
 * Vercel calls this once a day (see vercel.json) so that Supabase's free plan
 * sees regular activity. It reads one public row and changes nothing.
 */
export async function GET() {
  // Run on every request; a cached answer would never reach the database.
  await connection();
  const headers = { "Cache-Control": "no-store" };
  if (!hasSupabase) {
    return Response.json({ ok: false }, { status: 503, headers });
  }

  const { error } = await visitorClient()
    .from("categories")
    .select("slug")
    .limit(1);
  if (error) {
    console.error("Daily Supabase check failed:", error.message);
    return Response.json({ ok: false }, { status: 503, headers });
  }
  return Response.json({ ok: true }, { headers });
}
