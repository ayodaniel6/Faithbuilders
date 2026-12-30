// General site details. Leave a value empty and it is hidden on the site.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Faithbuilders",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (host ? `https://${host}` : "http://localhost:3000"),
  description:
    "Building stronger homes, guiding the younger generation and strengthening communities.",
  location: "Lagos, Nigeria",
  // Carried over from the old site. Confirm this inbox is yours before launch.
  email: "hello@faithbuilders.org",
  phone: "",
  facebook: "",
  instagram: "",
  youtube: "",
};
