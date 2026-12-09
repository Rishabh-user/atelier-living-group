"use client";

import { useSite } from "@/components/SiteProvider";
import { track } from "@/lib/analytics";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Icon({ id }: { id: "instagram" | "facebook" | "houzz" | "youtube" }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
          <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.5-3.5 3.6V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9c0-.3.2-.5.5-.5Z" />
        </svg>
      );
    case "houzz":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
          <path d="M8 3v18M8 3l9 5.5V21M8 12.5l9 4" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" {...stroke}>
          <rect x="2.8" y="5.8" width="18.4" height="12.4" rx="3.5" />
          <path d="m10.3 9.3 4.4 2.7-4.4 2.7Z" fill="currentColor" />
        </svg>
      );
  }
}

/** Round social icons. An icon with no address yet links to "#" and does nothing when clicked. */
export default function SocialIcons({ className = "" }: { className?: string }) {
  const { socialLinks } = useSite();
  return (
    <ul className={`social-icons ${className}`.trim()} aria-label="Follow us">
      {socialLinks.map((s) => (
        <li key={s.id}>
          <a
            href={s.url || "#"}
            {...(s.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={`Atelier Living Group on ${s.label}`}
            title={s.label}
            onClick={(e) => {
              // No address yet: keep the page where it is.
              if (!s.url) {
                e.preventDefault();
                return;
              }
              track("click_social", { social_network: s.label });
            }}
          >
            <Icon id={s.id} />
          </a>
        </li>
      ))}
    </ul>
  );
}
