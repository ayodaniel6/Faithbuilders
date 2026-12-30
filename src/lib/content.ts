import { cacheLife, cacheTag } from "next/cache";
import data from "@/content/content.json";
import { hasSupabase, visitorClient } from "@/lib/supabase";

// Every public page reads content through this file. Posts, categories and
// series come from Supabase, or from content.json when it is not set up.
// The founder profile always comes from content.json.

export type Picture = { src: string; width: number; height: number };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  image: Picture | null;
  youtubeUrl: string;
  categories: string[];
  series: string | null;
  seriesOrder: number | null;
  featured: boolean;
  status: string;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
};

export type Category = { slug: string; name: string; description: string };

export type Series = { slug: string; title: string; description: string };

type Row = Record<string, unknown>;

export function toPost(row: Row) {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    image: row.image,
    youtubeUrl: row.youtube_url,
    categories: row.categories,
    series: row.series,
    seriesOrder: row.series_order,
    featured: row.featured,
    status: row.status,
    publishedAt: row.published_at,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  } as Post;
}

/** Everything visitors can see. Kept until an admin saves a change. */
async function load() {
  "use cache";
  cacheLife("max");
  cacheTag("content");

  if (!hasSupabase) {
    return {
      posts: (data.posts as Post[]).filter((p) => p.status === "published"),
      categories: data.categories as Category[],
      series: data.series as Series[],
    };
  }

  const db = visitorClient();
  const [posts, categories, series] = await Promise.all([
    db.from("posts").select("*").eq("status", "published"),
    db.from("categories").select("*").order("name"),
    db.from("series").select("*").order("title"),
  ]);
  const error = posts.error ?? categories.error ?? series.error;
  if (error) throw new Error(`Could not load content: ${error.message}`);
  return {
    posts: posts.data!.map(toPost),
    categories: categories.data as Category[],
    series: series.data as Series[],
  };
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await load()).posts.sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
  );
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}

export async function getFeaturedPosts(limit = 3) {
  return (await getPosts()).filter((p) => p.featured).slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  return (await load()).categories;
}

/** A series with its posts in reading order. */
export async function getSeries(slug: string) {
  const series = (await load()).series.find((s) => s.slug === slug);
  if (!series) return undefined;
  const posts = (await getPosts())
    .filter((p) => p.series === slug)
    .sort(
      (a, b) =>
        (a.seriesOrder ?? 0) - (b.seriesOrder ?? 0) ||
        (a.publishedAt ?? "").localeCompare(b.publishedAt ?? ""),
    );
  return { ...series, posts };
}

export async function getFounder() {
  return data.founder;
}
