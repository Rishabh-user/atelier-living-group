"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

import { GTM_ID } from "@/lib/analytics";

/**
 * Loads the Google Tag Manager container on the public site.
 *
 *  - Not on /admin: staff activity should not count as visits.
 *  - Production builds only, so local development does not pollute the data.
 *    To test the container while developing, run with
 *    NEXT_PUBLIC_GTM_ENABLE_DEV=true.
 */
export default function GoogleTagManager() {
  const pathname = usePathname();
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  const enabled =
    process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_GTM_ENABLE_DEV === "true";

  if (!enabled || admin || !GTM_ID) return null;

  return (
    <Script id="gtm-loader" strategy="afterInteractive">
      {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});(function(w,d,s,l,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}
