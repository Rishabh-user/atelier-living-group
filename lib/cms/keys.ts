import { pages } from "@/content/cms/pages";

/** The documents the admin may save. */
export const CONTENT_KEYS = [
  "settings",
  ...pages.map((p) => `seo.${p.slug}`),
  ...pages.filter((p) => p.content).map((p) => `page.${p.slug}`),
];

/** A page created in the admin: cpage.<slug>. */
export const isCustomKey = (key: string) => /^cpage\.[a-z0-9]+(-[a-z0-9]+)*$/.test(key);
