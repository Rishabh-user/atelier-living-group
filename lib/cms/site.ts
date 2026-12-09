import "server-only";

import { cache } from "react";

import { address as baseAddress, socialLinks as baseSocial } from "@/content/site";
import { settingsDefaults, type SiteSettings } from "@/content/cms/settings";
import { getContent } from "@/lib/cms/store";

export const SETTINGS_KEY = "settings";

/** Everything the site chrome and pages need, with the values the code derives from the saved settings. */
export type Site = SiteSettings & {
  phoneHref: string;
  address: SiteSettings["address"] & {
    full: string;
    schemaStreet: string;
    latitude: number;
    longitude: number;
  };
  socialLinks: { id: "instagram" | "facebook" | "houzz" | "youtube"; label: string; url: string }[];
};

export const getSettings = cache(() => getContent<SiteSettings>(SETTINGS_KEY, settingsDefaults));

export function buildSite(s: SiteSettings): Site {
  const digits = s.phone.replace(/\D/g, "");
  const e164 = digits.length === 10 ? `+1${digits}` : digits.length === 11 && digits.startsWith("1") ? `+${digits}` : `+${digits}`;
  const a = s.address;
  return {
    ...s,
    phoneHref: `tel:${e164}`,
    address: {
      ...a,
      full: `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`,
      // schema.org wants no comma before the unit.
      schemaStreet: a.street.replace(/,\s*(Unit|Suite|Ste|#)/i, " $1"),
      latitude: baseAddress.latitude,
      longitude: baseAddress.longitude,
    },
    socialLinks: baseSocial.map((b) => ({ ...b, url: s.social[b.id] ?? "" })),
  };
}

export const getSite = cache(async (): Promise<Site> => buildSite(await getSettings()));
