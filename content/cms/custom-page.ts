import type { Schema } from "@/lib/cms/fields";

/** A page created in the admin, shown at /<slug>. Stored under "cpage.<slug>". */
export type CustomPage = {
  title: string;
  eyebrow: string;
  intro: string;
  image: string;
  imageAlt: string;
  body: string;
  published: boolean;
  metaTitle: string;
  metaDescription: string;
  noindex: boolean;
};

export const customPageDefaults = (title: string): CustomPage => ({
  title,
  eyebrow: "",
  intro: "",
  image: "",
  imageAlt: "",
  body: "",
  published: false,
  metaTitle: "",
  metaDescription: "",
  noindex: false,
});

export const CUSTOM_PREFIX = "cpage.";
export const customKey = (slug: string) => `${CUSTOM_PREFIX}${slug}`;

export const slugify = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

/** Addresses a new page may not take: real routes, public folders and the admin. */
export const RESERVED_SLUGS = new Set([
  "admin", "api", "blog", "media", "new", "trade-professionals", "sitemap", "robots", "favicon",
  "about", "services", "poggenpohl", "showroom", "our-work", "materials", "process", "contact", "faq",
  "service-areas", "catalogue", "privacy", "home",
  "awards", "brand", "consultation", "expertise", "gallery", "images", "journey", "products",
  "team", "thesis", "uploads", "video", "og", "apple-touch-icon", "_next",
]);

export const customPageSchema: Schema = [
  {
    type: "group",
    name: "",
    label: "Page",
    fields: [
      { type: "toggle", name: "published", label: "Published (visible on the website)", help: "Leave off to keep it as a draft that only you can preview." },
      { type: "text", name: "eyebrow", label: "Small label above the heading", help: "Optional, for example Legal." },
      { type: "text", name: "title", label: "Page heading" },
      { type: "textarea", name: "intro", label: "Intro line", help: "Optional short paragraph under the heading." },
      { type: "image", name: "image", label: "Top photo", help: "Optional wide photo shown above the text." },
      { type: "text", name: "imageAlt", label: "Photo description" },
      {
        type: "textarea",
        name: "body",
        label: "Page text",
        help: "Use ## for section headings, a blank line between paragraphs, - for bullet lists, and [text](/link) for links.",
      },
    ],
  },
  {
    type: "group",
    name: "",
    label: "SEO",
    fields: [
      { type: "text", name: "metaTitle", label: "Page title for search results", help: "Leave empty to use the page heading." },
      { type: "textarea", name: "metaDescription", label: "Meta description", help: "About 150 to 160 characters." },
      { type: "toggle", name: "noindex", label: "Hide this page from search engines (noindex)" },
    ],
  },
];
