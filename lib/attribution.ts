/**
 * Remembers where a visitor came from (Google Ads click id and UTM tags) so a
 * consultation request made pages or days later can still be traced to the ad
 * or campaign. Browser only; stored in localStorage for 90 days, all wrapped in
 * try/catch because storage can be blocked or full.
 */

export const ATTRIBUTION_KEYS = [
  "gclid",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "landing_page",
  "referrer",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORE = "alg_attribution";
const TTL_MS = 90 * 24 * 60 * 60 * 1000;
/** Query parameters that count as a fresh campaign visit. */
const CAMPAIGN_PARAMS = ["gclid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function write(data: Attribution): void {
  try {
    localStorage.setItem(STORE, JSON.stringify({ t: Date.now(), d: data }));
  } catch {
    /* storage unavailable: attribution is a bonus, never required */
  }
}

export function readAttribution(): Attribution {
  try {
    const raw = localStorage.getItem(STORE);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { t?: number; d?: Attribution };
    if (!parsed || typeof parsed !== "object" || !parsed.d) return {};
    if (Date.now() - (parsed.t ?? 0) > TTL_MS) return {};
    return parsed.d;
  } catch {
    return {};
  }
}

/** The referring site, or "" when the visitor came from this site or directly. */
function outsideReferrer(): string {
  try {
    if (!document.referrer) return "";
    const ref = new URL(document.referrer);
    return ref.host === location.host ? "" : document.referrer.slice(0, 300);
  } catch {
    return "";
  }
}

/**
 * Call on every page load. A visit carrying a gclid or UTM tags replaces what
 * was stored (the most recent campaign click gets the credit); a plain visit
 * only records the landing page and referrer the first time.
 */
export function captureAttribution(): void {
  try {
    const params = new URLSearchParams(location.search);
    const fresh: Attribution = {};
    for (const key of CAMPAIGN_PARAMS) {
      const value = params.get(key);
      if (value) fresh[key] = value.slice(0, 200);
    }
    if (Object.keys(fresh).length > 0) {
      write({
        ...fresh,
        landing_page: `${location.pathname}${location.search}`.slice(0, 500),
        referrer: outsideReferrer(),
      });
      return;
    }
    if (Object.keys(readAttribution()).length === 0) {
      write({ landing_page: location.pathname.slice(0, 500), referrer: outsideReferrer() });
    }
  } catch {
    /* never break a page over tracking */
  }
}
