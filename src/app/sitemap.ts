import type { MetadataRoute } from "next";
import { getCategories, getPosts } from "@/lib/content";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  return [
    { url: site.url },
    { url: `${site.url}/blog` },
    ...categories.map((c) => ({ url: `${site.url}/blog/category/${c.slug}` })),
    ...posts.map((p) => ({
      url: `${site.url}/blog/post/${p.slug}`,
      lastModified: p.publishedAt ?? undefined,
    })),
  ];
}
