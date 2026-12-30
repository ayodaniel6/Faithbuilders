import Image from "next/image";
import Link from "next/link";
import type { Category, Post } from "@/lib/content";
import { formatDate } from "@/lib/format";

export function PostCard({
  post,
  categories,
  sizes = "(max-width: 640px) 120px, (max-width: 1000px) 45vw, 300px",
}: {
  post: Post;
  categories: Category[];
  sizes?: string;
}) {
  const names = categories
    .filter((c) => post.categories.includes(c.slug))
    .map((c) => c.name);

  return (
    <article className="card">
      <div className="card-picture">
        {post.image ? (
          <Image src={post.image.src} alt="" fill sizes={sizes} />
        ) : (
          <div className="weave" />
        )}
      </div>
      <div>
        <p className="meta">
          {[...names, formatDate(post.publishedAt)].join(" · ")}
        </p>
        <h3>
          <Link href={`/blog/post/${post.slug}`}>{post.title}</Link>
        </h3>
        {post.excerpt && <p className="card-excerpt">{post.excerpt}</p>}
      </div>
    </article>
  );
}
