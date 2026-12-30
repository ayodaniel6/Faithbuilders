"use server";

import { updateTag } from "next/cache";
import { slugify, youtubeId } from "@/lib/format";
import { requireAdmin, supabaseUrl } from "@/lib/supabase";

type Result = { error?: string };

function explain(error: { code?: string; message: string }) {
  if (error.code === "23505") {
    return "Another entry already uses that web address. Please change it.";
  }
  return `Could not save: ${error.message}`;
}

function readImage(value: string) {
  if (!value) return null;
  const { src, width, height } = JSON.parse(value);
  const allowed =
    typeof src === "string" &&
    (src.startsWith("/images/") ||
      src.startsWith(`${supabaseUrl}/storage/v1/object/public/images/`));
  if (!allowed || !(width > 0) || !(height > 0)) {
    throw new Error("Unexpected image");
  }
  return { src, width, height };
}

export async function savePost(
  id: string | null,
  form: FormData,
): Promise<Result> {
  const db = await requireAdmin();
  const text = (name: string) => String(form.get(name) ?? "").trim();

  const title = text("title");
  if (!title) return { error: "Please add a title." };
  const slug = slugify(text("slug") || title);
  if (!slug) return { error: "Please add a web address using letters a to z." };
  const youtube = text("youtubeUrl");
  if (youtube && !youtubeId(youtube)) {
    return { error: "That does not look like a YouTube video link." };
  }
  const status = form.get("status") === "published" ? "published" : "draft";
  if (status === "published" && !text("body") && !youtube) {
    return { error: "Add some text or a video before publishing." };
  }

  // The date is set the first time a post is published, then kept.
  let publishedAt: string | null = null;
  if (id) {
    const { data, error } = await db
      .from("posts")
      .select("published_at")
      .eq("id", id)
      .maybeSingle();
    if (error) return { error: explain(error) };
    if (!data) return { error: "This post no longer exists." };
    publishedAt = data.published_at;
  }
  const now = new Date().toISOString();
  if (status === "published") publishedAt ??= now;

  const series = text("series") || null;
  const row = {
    title,
    slug,
    excerpt: text("excerpt"),
    body: String(form.get("body") ?? "").replace(/\r\n/g, "\n").trim(),
    image: readImage(text("image")),
    youtube_url: youtube,
    categories: form.getAll("categories").map(String),
    series,
    series_order: series ? parseInt(text("seriesOrder"), 10) || null : null,
    featured: form.get("featured") === "on",
    status,
    published_at: publishedAt,
    seo_title: text("seoTitle"),
    seo_description: text("seoDescription"),
    updated_at: now,
  };
  const { error } = id
    ? await db.from("posts").update(row).eq("id", id)
    : await db.from("posts").insert(row);
  if (error) return { error: explain(error) };

  updateTag("content");
  return {};
}

export async function deletePost(id: string): Promise<Result> {
  const db = await requireAdmin();
  const { error } = await db.from("posts").delete().eq("id", id);
  if (error) return { error: explain(error) };
  updateTag("content");
  return {};
}

/** Topics are stored in "categories"; their label is "name", not "title". */
type Kind = "categories" | "series";

function checkKind(kind: Kind) {
  if (kind !== "categories" && kind !== "series") throw new Error("Bad kind");
}

export async function saveGroup(
  kind: Kind,
  slug: string | null,
  label: string,
): Promise<Result> {
  checkKind(kind);
  const db = await requireAdmin();
  const name = label.trim();
  const newSlug = slugify(name);
  if (!newSlug) return { error: "Please enter a name." };
  const row = kind === "categories" ? { name } : { title: name };
  // Renaming keeps the web address, so shared links still work.
  const { error } = slug
    ? await db.from(kind).update(row).eq("slug", slug)
    : await db.from(kind).insert({ ...row, slug: newSlug });
  if (error) return { error: explain(error) };
  updateTag("content");
  return {};
}

export async function deleteGroup(kind: Kind, slug: string): Promise<Result> {
  checkKind(kind);
  const db = await requireAdmin();
  const posts = db.from("posts").select("id").limit(1);
  const used = await (kind === "categories"
    ? posts.contains("categories", [slug])
    : posts.eq("series", slug));
  if (used.error) return { error: explain(used.error) };
  if (used.data.length) {
    return { error: "Some posts still use this. Change those posts first." };
  }
  const { error } = await db.from(kind).delete().eq("slug", slug);
  if (error) return { error: explain(error) };
  updateTag("content");
  return {};
}
