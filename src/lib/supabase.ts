import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
export const hasSupabase = Boolean(supabaseUrl && key);

/** Reads as a visitor: the database only returns published posts. */
export function visitorClient() {
  return createClient(supabaseUrl, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Acts as whoever is signed in. */
async function sessionClient() {
  const store = await cookies();
  return createServerClient(supabaseUrl, key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach((c) => store.set(c.name, c.value, c.options));
        } catch {
          // Pages cannot set cookies; proxy.ts keeps the session fresh.
        }
      },
    },
  });
}

/** Call first in every admin page and action. The database checks again. */
export async function requireAdmin() {
  // Session checks read the clock, so never run them while prerendering.
  await connection();
  const db = await sessionClient();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: isAdmin, error } = await db.rpc("is_admin");
  if (error) throw new Error(`Could not check admin access: ${error.message}`);
  if (!isAdmin) redirect("/admin/login?denied=1");
  return db;
}
