import data from "@/content/content.json";

// Every page reads content through this file. To move to Supabase, replace
// the bodies of these functions; the pages do not need to change.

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

/** Published posts, newest first. Drafts never leave this function. */
export async function getPosts(): Promise<Post[]> {
  return (data.posts as Post[])
    .filter((p) => p.status === "published")
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}

export async function getFeaturedPosts(limit = 3) {
  return (await getPosts()).filter((p) => p.featured).slice(0, limit);
}

export async function getCategories(): Promise<Category[]> {
  return data.categories;
}

/** A series with its posts in reading order. */
export async function getSeries(slug: string) {
  const series = data.series.find((s) => s.slug === slug);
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
