import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryNav } from "@/components/category-nav";
import { PostCard } from "@/components/post-card";
import { getCategories, getPosts } from "@/lib/content";

type Props = PageProps<"/blog/category/[slug]">;

export async function generateStaticParams() {
  const slugs = (await getCategories()).map(({ slug }) => ({ slug }));
  // Next.js needs at least one entry, even for an empty site.
  return slugs.length ? slugs : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = (await getCategories()).find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description || `Posts about ${category.name}`,
    alternates: { canonical: `/blog/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const [all, categories] = await Promise.all([getPosts(), getCategories()]);
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  const posts = all.filter((p) => p.categories.includes(slug));

  return (
    <div className="band">
      <h1>{category.name}</h1>
      <CategoryNav current={slug} />
      {posts.length ? (
        <div className="cards">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} categories={categories} />
          ))}
        </div>
      ) : (
        <p>No posts on this topic yet.</p>
      )}
    </div>
  );
}
