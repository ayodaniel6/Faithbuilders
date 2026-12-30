import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkGfm from "remark-gfm";
import { CopyLink } from "@/components/copy-link";
import { Video } from "@/components/video";
import { getCategories, getPost, getPosts, getSeries } from "@/lib/content";
import { formatDate, readingTime, youtubeId } from "@/lib/format";
import { site } from "@/lib/site";

type Props = PageProps<"/blog/post/[slug]">;

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const title = post.seoTitle || post.title;
  const description =
    post.seoDescription || post.excerpt || post.body.slice(0, 155);
  const path = `/blog/post/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: site.name,
      title,
      description,
      url: path,
      publishedTime: post.publishedAt ?? undefined,
      images: [post.image?.src ?? "/images/logo.png"],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const [posts, categories, series] = await Promise.all([
    getPosts(),
    getCategories(),
    post.series ? getSeries(post.series) : undefined,
  ]);
  const index = posts.findIndex((p) => p.slug === slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const video = youtubeId(post.youtubeUrl);
  const url = `${site.url}/blog/post/${slug}`;
  const text = encodeURIComponent(post.title);
  const link = encodeURIComponent(url);

  return (
    <article className="band post">
      <header className={post.image ? "post-top" : "post-top no-picture"}>
        <div>
          <p className="meta">
            {categories
              .filter((c) => post.categories.includes(c.slug))
              .map((c) => (
                <Link key={c.slug} href={`/blog/category/${c.slug}`}>
                  {c.name}
                </Link>
              ))}
            <span>{formatDate(post.publishedAt)}</span>
            <span>{readingTime(post.body)} min read</span>
          </p>
          <h1>{post.title}</h1>
          {post.excerpt && <p className="lead">{post.excerpt}</p>}
        </div>
        {post.image && (
          <Image
            src={post.image.src}
            alt=""
            width={post.image.width}
            height={post.image.height}
            sizes="(max-width: 800px) 90vw, 520px"
            preload
          />
        )}
      </header>

      <div className="prose">
        {video && <Video id={video} title={post.title} />}
        {/* remark-breaks keeps the line breaks that prayers rely on. */}
        <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>
          {post.body}
        </Markdown>
      </div>

      {series && series.posts.length > 1 && (
        <nav className="series" aria-label="Posts in this series">
          <h2>{series.title}</h2>
          <ol>
            {series.posts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/post/${p.slug}`}
                  aria-current={p.slug === slug ? "page" : undefined}
                >
                  {p.excerpt || p.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <section className="share">
        <p>If this message speaks to someone you know, share it with them.</p>
        <div className="chips">
          <a href={`https://wa.me/?text=${text}%20${link}`}>WhatsApp</a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${link}`}>
            Facebook
          </a>
          <a href={`https://twitter.com/intent/tweet?url=${link}&text=${text}`}>
            X
          </a>
          <CopyLink url={url} />
        </div>
      </section>

      <nav className="post-nav" aria-label="More posts">
        {older && (
          <Link href={`/blog/post/${older.slug}`} rel="prev">
            <span>Older</span>
            {older.title}
          </Link>
        )}
        {newer && (
          <Link href={`/blog/post/${newer.slug}`} rel="next">
            <span>Newer</span>
            {newer.title}
          </Link>
        )}
      </nav>
    </article>
  );
}
