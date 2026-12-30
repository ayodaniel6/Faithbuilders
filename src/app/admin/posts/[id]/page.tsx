import { notFound } from "next/navigation";
import { toPost } from "@/lib/content";
import { requireAdmin } from "@/lib/supabase";
import { AdminNav } from "../../admin-nav";
import { PostForm } from "./post-form";

/** Edits a post, or writes a new one at /admin/posts/new. */
export default async function EditPost({
  params,
}: PageProps<"/admin/posts/[id]">) {
  const { id } = await params;
  const db = await requireAdmin();
  const isNew = id === "new";
  if (!isNew && !/^[0-9a-f-]{36}$/.test(id)) notFound();

  const [categories, series, post] = await Promise.all([
    db.from("categories").select("slug, name").order("name"),
    db.from("series").select("slug, title").order("title"),
    isNew ? null : db.from("posts").select("*").eq("id", id).maybeSingle(),
  ]);
  const error = categories.error ?? series.error ?? post?.error;
  if (error) throw new Error(error.message);
  if (post && !post.data) notFound();

  return (
    <>
      <AdminNav />
      <h1>{isNew ? "Write a post" : "Edit post"}</h1>
      <PostForm
        id={isNew ? null : id}
        post={post ? toPost(post.data) : null}
        categories={categories.data!}
        series={series.data!}
      />
    </>
  );
}
