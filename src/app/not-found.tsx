import Link from "next/link";

export default function NotFound() {
  return (
    <div className="band">
      <h1>We could not find that page</h1>
      <p>It may have moved, or the link may be mistyped.</p>
      <Link className="button" href="/blog">
        Browse all posts
      </Link>
    </div>
  );
}
