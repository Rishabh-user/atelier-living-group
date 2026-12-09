import type { PageEntry } from "@/content/cms/pages";
import type { Schema } from "@/lib/cms/fields";

/** What each page's SEO form edits. Title, description and photo start as the page's current values. */
export type SeoDoc = {
  title: string;
  description: string;
  keywords: string;
  noindex: boolean;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  image: string;
  imageAlt: string;
};

export const seoDefaults = (page: PageEntry): SeoDoc => ({
  title: page.seo.title,
  description: page.seo.description,
  keywords: "",
  noindex: false,
  canonical: "",
  ogTitle: "",
  ogDescription: "",
  image: page.seo.image,
  imageAlt: page.seo.imageAlt,
});

export const seoSchema: Schema = [
  {
    type: "group",
    name: "",
    label: "Search results (Google)",
    help: "Titles over about 60 characters and descriptions over about 160 get cut off in search results.",
    fields: [
      { type: "text", name: "title", label: "Page title", help: "The site name is added automatically when it fits." },
      { type: "textarea", name: "description", label: "Meta description" },
      { type: "text", name: "keywords", label: "Keywords", help: "Optional, comma separated. Search engines mostly ignore these." },
      { type: "url", name: "canonical", label: "Canonical address", help: "Leave empty. Only set this if another address should be treated as the main one." },
      { type: "toggle", name: "noindex", label: "Hide this page from search engines (noindex)" },
    ],
  },
  {
    type: "group",
    name: "",
    label: "Social sharing (Facebook, LinkedIn, X, WhatsApp)",
    help: "Leave the title and description empty to reuse the ones above.",
    fields: [
      { type: "text", name: "ogTitle", label: "Share title" },
      { type: "textarea", name: "ogDescription", label: "Share description" },
      { type: "image", name: "image", label: "Share image", help: "Best at 1200 x 630 px. Shown when the page is shared." },
      { type: "text", name: "imageAlt", label: "Share image description" },
    ],
  },
];
