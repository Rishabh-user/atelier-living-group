import "server-only";

import type { Metadata } from "next";

import { pageBySlug } from "@/content/cms/pages";
import { seoDefaults, type SeoDoc } from "@/content/cms/seo";
import { getSaved } from "@/lib/cms/store";
import { deepMerge } from "@/lib/cms/merge";
import { pageMetadata } from "@/lib/seo";

export const seoKey = (slug: string) => `seo.${slug}`;

/**
 * Applies the SEO saved in the admin on top of a page's built-in metadata.
 * With nothing saved the built-in metadata is returned untouched.
 */
export async function withSeo(slug: string, base: Metadata): Promise<Metadata> {
  const page = pageBySlug(slug);
  if (!page) return base;
  const saved = await getSaved(seoKey(slug));
  if (!saved) return base;

  const s = deepMerge<SeoDoc>(seoDefaults(page), saved);
  const defaults = page.seo;
  const customImage = s.image !== defaults.image;

  // pageMetadata builds the title, canonical, Open Graph and Twitter blocks together.
  const built = pageMetadata({
    title: s.title || defaults.title,
    description: s.description || defaults.description,
    path: page.path,
    image: s.image || defaults.image,
    imageAlt: s.imageAlt,
  });

  const og = (built.openGraph ?? {}) as Record<string, unknown>;
  const tw = (built.twitter ?? {}) as Record<string, unknown>;
  const shareTitle = s.ogTitle || s.title || defaults.title;
  const shareDescription = s.ogDescription || s.description || defaults.description;
  // An uploaded or replaced photo has unknown dimensions, so none are declared.
  const image = customImage ? [{ url: s.image, alt: s.imageAlt }] : og.images;

  return {
    ...base,
    ...built,
    ...(s.keywords.trim() ? { keywords: s.keywords.split(",").map((k) => k.trim()).filter(Boolean) } : {}),
    ...(s.canonical.trim() ? { alternates: { canonical: s.canonical.trim() } } : {}),
    ...(s.noindex ? { robots: { index: false, follow: true } } : { robots: base.robots }),
    openGraph: { ...og, title: shareTitle, description: shareDescription, images: image },
    twitter: { ...tw, title: shareTitle, description: shareDescription, images: customImage ? [s.image] : tw.images },
  } as Metadata;
}
