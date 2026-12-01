/**
 * Google Tag Manager + dataLayer helpers (browser side).
 *
 * Tags themselves (GA4, Google Ads, Meta, etc.) live in the GTM container. The
 * site only does two things: loads the container, and pushes plain events onto
 * window.dataLayer so GTM triggers can react to them. Events never carry
 * personal details (no name, email or phone number of a visitor).
 *
 * Events pushed by the site (use them as "Custom Event" triggers in GTM):
 *   generate_lead        a consultation form was sent successfully
 *   form_step_complete   step 1 of the consultation form was completed
 *   click_to_call        a tel: link (the showroom phone number) was clicked
 *   click_directions     a Google/Apple Maps directions link was clicked
 *   click_email          a mailto: link was clicked
 */

/** The GTM container. Override with NEXT_PUBLIC_GTM_ID if it ever changes. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-TH8D3W5K";

type DataLayerEvent = { event: string } & Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Pushes one event. Safe to call before GTM has loaded, or when it is blocked. */
export function track(event: string, params: Record<string, string | number | boolean | undefined> = {}): void {
  try {
    window.dataLayer = window.dataLayer || [];
    const payload: DataLayerEvent = { event, ...params };
    window.dataLayer.push(payload);
  } catch {
    /* tracking must never break the page */
  }
}
