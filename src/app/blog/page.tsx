import type { Metadata } from "next";
import { CategoryNav } from "@/components/category-nav";
import { PostCard } from "@/components/post-card";
import { getCategories, getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Teachings, prayers and reflections on marriage, family, mentorship and faith.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);
  return (
    <div className="band">
      <h1>Teachings, prayers and reflections</h1>
      <CategoryNav />
      <div className="cards">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} categories={categories} />
        ))}
      </div>
    </div>
  );
}
