"use client";

import Link from "next/link";
import { browserClient } from "@/lib/supabase-browser";

export function AdminNav() {
  return (
    <nav className="chips admin-nav" aria-label="Admin">
      <Link href="/admin">Posts</Link>
      <Link href="/admin/topics">Topics and series</Link>
      <button
        type="button"
        onClick={async () => {
          await browserClient().auth.signOut({ scope: "local" });
          // A full load clears the previous session and form.
          // eslint-disable-next-line @next/next/no-location-assign-relative-destination
          window.location.assign("/admin/login");
        }}
      >
        Sign out
      </button>
    </nav>
  );
}
