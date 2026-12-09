"use client";

import { createContext, useContext } from "react";

import type { Site } from "@/lib/cms/site";

const SiteContext = createContext<Site | null>(null);

/** Hands the editable site settings (phone, menu, social links...) to client components. */
export function SiteProvider({ site, children }: { site: Site; children: React.ReactNode }) {
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside <SiteProvider>");
  return site;
}
