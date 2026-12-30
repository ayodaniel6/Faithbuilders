import type { Metadata } from "next";
import { Figtree, Marcellus } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { hasContact, site } from "@/lib/site";
import "./globals.css";

const heading = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-heading",
});
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  // Proves to Google Search Console that this site is ours. Keep it here.
  verification: { google: "c6E3Xsf_LrXthfhe9VJk4z-QMLseis02VCaZEJG2vLk" },
  openGraph: {
    siteName: site.name,
    type: "website",
    images: ["/images/logo.png"],
  },
};

const links = [
  ["/blog", "Blog"],
  ["/#about", "About"],
  ["/#founder", "Founder"],
  ...(hasContact ? [["/#contact", "Contact"]] : []),
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header band">
          <Link href="/" className="brand">
            <Image src="/images/logo.png" alt="" width={44} height={44} />
            {site.name}
          </Link>
          <nav aria-label="Main">
            {links.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="weave weave-strip" />
          <div className="band footer-row">
            <p className="brand">{site.name}</p>
            <p>{site.description}</p>
            <p>
              {site.location}
              {site.email && (
                <>
                  <br />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </>
              )}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
