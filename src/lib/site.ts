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
  // Switch this to the domain's own address once it is registered.
  email: "faithbuildersfamilyoutreach@gmail.com",
  phone: "",
  facebook: "",
  instagram: "",
  youtube: "",
};

/** The contact section and its links appear once any of these is filled in. */
export const hasContact = Boolean(
  site.email || site.phone || site.facebook || site.instagram || site.youtube,
);
