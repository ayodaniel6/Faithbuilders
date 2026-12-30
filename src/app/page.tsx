import Image from "next/image";
import Link from "next/link";
import { HeroArt } from "@/components/hero-art";
import { PostCard } from "@/components/post-card";
import { getCategories, getFeaturedPosts, getFounder } from "@/lib/content";
import { hasContact, site } from "@/lib/site";

const work = [
  [
    "Stronger homes",
    "Encouraging healthier relationships, stronger families and homes built on faith, understanding and mutual respect.",
  ],
  [
    "Young lives",
    "Guiding young people through mentorship, wisdom and meaningful conversations that help them grow with confidence and purpose.",
  ],
  [
    "Counselling and support",
    "Creating room for people to talk, reflect and receive compassionate guidance through difficult seasons of life.",
  ],
  [
    "Community",
    "Building a community where people can connect, encourage one another and discover that they do not have to walk through life alone.",
  ],
];

export default async function Home() {
  const [featured, categories, founder] = await Promise.all([
    getFeaturedPosts(4),
    getCategories(),
    getFounder(),
  ]);
  const [verse, reference] = founder.scripture.split(/\n+/);
  const socials = [
    ["Facebook", site.facebook],
    ["Instagram", site.instagram],
    ["YouTube", site.youtube],
  ].filter(([, href]) => href);

  return (
    <>
      <section className="hero">
        <HeroArt />
        <div className="band hero-text">
          <h1>Building stronger homes. Guiding the next generation.</h1>
          <p>
            Faithbuilders is a Christian community committed to strengthening
            families, supporting young people, and building healthier
            communities through faith, wisdom and meaningful connection.
          </p>
          <Link className="button" href="/blog">
            Read our stories
          </Link>
        </div>
      </section>

      <section className="band">
        <div className="heading-row">
          <h2>Stories worth spending time with</h2>
          <Link className="text-link" href="/blog">
            All posts
          </Link>
        </div>
        <div className="cards reveal-each">
          {featured.map((post) => (
            <PostCard key={post.slug} post={post} categories={categories} />
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="band about-columns">
          <div className="reveal">
            <h2>Healthy homes are the foundation of healthy communities</h2>
            <p>
              Through Christian values, counselling, mentorship and practical
              support, we help individuals and families navigate the realities
              of everyday life, and young people discover purpose and develop
              character.
            </p>
          </div>
          <dl className="work reveal-each">
            {work.map(([name, text]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="verse">
        <div className="weave weave-strip" />
        <figure className="band reveal">
          <blockquote>“{verse.replace(/^["“]|["”]$/g, "")}”</blockquote>
          <figcaption>{reference.replace(/^—\s*/, "")}</figcaption>
        </figure>
        <div className="weave weave-strip" />
      </section>

      <section id="founder" className="band founder">
        <figure className="reveal">
          <Image
            src={founder.photo!.src}
            alt={founder.name}
            width={founder.photo!.width}
            height={founder.photo!.height}
            sizes="(max-width: 800px) 90vw, 480px"
          />
        </figure>
        <div className="reveal">
          <p className="meta">Meet our founder</p>
          <h2>{founder.name}</h2>
          <blockquote>“{founder.quote}”</blockquote>
          {founder.summary.split(/\n{2,}/).map((text) => (
            <p key={text}>{text}</p>
          ))}
          <details>
            <summary>Read her full story</summary>
            {founder.biography.split(/\n{2,}/).map((text) => (
              <p key={text}>{text}</p>
            ))}
          </details>
        </div>
      </section>

      {hasContact && (
        <section id="contact" className="contact">
          <div className="band reveal">
            <h2>Sometimes, the first step is simply reaching out</h2>
            <p>
              Whether you would like to learn more about Faithbuilders, seek
              guidance, discuss a family concern, or simply have a conversation,
              we would be glad to hear from you.
            </p>
            <div className="contact-links">
              {site.email && (
                <>
                  <a className="button" href={`mailto:${site.email}`}>
                    Send us an email
                  </a>
                  <span className="address">{site.email}</span>
                </>
              )}
              {site.phone && (
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              )}
              {socials.map(([name, href]) => (
                <a key={name} href={href}>
                  {name}
                </a>
              ))}
            </div>
          </div>
          <svg
            className="hills"
            viewBox="0 0 1200 130"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 70C220 0 420 90 660 45S1010 5 1200 60V130H0Z" fill="#3f7a55" />
            <path d="M0 100C260 35 520 115 760 75S1080 55 1200 95V130H0Z" fill="#0f3d31" />
          </svg>
        </section>
      )}
    </>
  );
}
