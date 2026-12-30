import type { Metadata } from "next";
import { Suspense } from "react";
import { hasSupabase } from "@/lib/supabase";
import "./admin.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="band admin">
      {hasSupabase ? (
        <Suspense fallback={<p>Loading…</p>}>{children}</Suspense>
      ) : (
        <>
          <h1>Admin is not connected yet</h1>
          <p>
            Add the two Supabase values listed in .env.example, then restart or
            redeploy the site.
          </p>
        </>
      )}
    </div>
  );
}
