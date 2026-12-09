import type { Metadata } from "next";

import HeroSlider from "@/components/HeroSlider";
import HomePage from "@/components/HomePage";
import { homeDefaults } from "@/content/cms/home";
import { getContent } from "@/lib/cms/store";
import { getSite } from "@/lib/cms/site";
import { withSeo } from "@/lib/cms/seo";

export async function generateMetadata(): Promise<Metadata> {
  return withSeo("home", {});
}

export default async function Home() {
  const [content, site] = await Promise.all([getContent("page.home", homeDefaults), getSite()]);
  return <HomePage hero={<HeroSlider items={content.slides} />} content={content} site={site} />;
}
