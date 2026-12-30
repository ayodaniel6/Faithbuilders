import Link from "next/link";
import { formatDate } from "@/lib/format";
import { requireAdmin } from "@/lib/supabase";
import { AdminNav } from "./admin-nav";

export default async function AdminPosts() {
  const db = await requireAdmin();
  const { data: posts, error } = await db
    .from("posts")
    .select("id, slug, title, status, featured, published_at")
    .order("published_at", { ascending: false, nullsFirst: true });
  if (error) throw new Error(error.message);

  return (
    <>
      <AdminNav />
      <div className="heading-row">
        <h1>Posts</h1>
        <Link className="button" href="/admin/posts/new">
          Write a post
        </Link>
      </div>
      <ul className="rows">
        {posts.map((p) => (
          <li key={p.id}>
            <Link href={`/admin/posts/${p.id}`}>{p.title}</Link>
            <span className={`status ${p.status}`}>
              {p.status === "published" ? "Published" : "Draft"}
            </span>
            <span className="meta">
              {p.featured && <span>Featured</span>}
              <span>{formatDate(p.published_at)}</span>
              {p.status === "published" && (
                <Link href={`/blog/post/${p.slug}`}>View</Link>
              )}
            </span>
          </li>
        ))}
      </ul>
      {!posts.length && <p>No posts yet. Write the first one.</p>}
    </>
  );
}
