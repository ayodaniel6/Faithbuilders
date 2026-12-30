import Link from "next/link";
import { getCategories } from "@/lib/content";

export async function CategoryNav({ current }: { current?: string }) {
  const categories = await getCategories();
  return (
    <nav className="chips" aria-label="Topics">
      <Link href="/blog" aria-current={current ? undefined : "page"}>
        All
      </Link>
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/blog/category/${c.slug}`}
          aria-current={current === c.slug ? "page" : undefined}
        >
          {c.name}
        </Link>
      ))}
    </nav>
  );
}
