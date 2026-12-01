"use client";

import { useEffect } from "react";

import { track } from "@/lib/analytics";

/** Where on the page a link sits, for reports: header, footer, form or page. */
function placement(el: Element): string {
  if (el.closest("footer")) return "footer";
  if (el.closest("header, .site-nav, nav")) return "header";
  if (el.closest("form, .consultation, .invite-form")) return "form";
  return "page";
}

/**
 * Renders nothing. One delegated click listener turns clicks on phone,
 * directions and email links into dataLayer events for Google Tag Manager.
 */
export default function TrackingEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const text = (link.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60);
      const where = placement(link);

      if (href.startsWith("tel:")) {
        track("click_to_call", {
          phone_number: href.replace("tel:", ""),
          link_text: text,
          link_location: where,
          page_path: location.pathname,
        });
      } else if (/(^|\/\/)(www\.)?(google\.[a-z.]+\/maps|maps\.google\.|maps\.apple\.com|goo\.gl\/maps|maps\.app\.goo\.gl)/i.test(href)) {
        track("click_directions", {
          link_text: text,
          link_location: where,
          page_path: location.pathname,
        });
      } else if (href.startsWith("mailto:")) {
        track("click_email", { link_text: text, link_location: where, page_path: location.pathname });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
