import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

import AttributionCapture from "@/components/AttributionCapture";
import GoogleTagManager from "@/components/GoogleTagManager";
import MobileActionBar from "@/components/MobileActionBar";
import TrackingEvents from "@/components/TrackingEvents";
import { GTM_ID } from "@/lib/analytics";
import { SiteProvider } from "@/components/SiteProvider";
import { getSite } from "@/lib/cms/site";
import SiteChrome from "@/components/SiteChrome";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import StartAtTop from "@/components/StartAtTop";
import { siteUrl } from "@/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Display serif. Replaces "Times New Roman", which is a system default and
 * read as an unstyled document rather than a considered brand face.
 *
 * Cormorant Garamond is bundled in app/fonts (latin subset, variable weight
 * 400 to 600) instead of fetched from Google at build time: the Google Fonts
 * response format changed and broke Turbopack's loader in development.
 */
const displaySerif = localFont({
  variable: "--font-display-serif",
  src: [
    { path: "./fonts/CormorantGaramond-normal.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/CormorantGaramond-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    // Kept under ~60 characters so the brand is not cut off in results; the
    // fuller keyword set lives in the h1 and description.
    default: "Poggenpohl Atlanta | Luxury German Kitchens in Buckhead",
    template: "%s | Atelier Living Group",
  },
  description:
    "Discover bespoke German kitchens at Poggenpohl Atlanta. Visit our Buckhead showroom to explore cabinetry, finishes, and layouts tailored to the way you live.",
  applicationName: "Atelier Living Group",
  authors: [{ name: "Atelier Living Group", url: siteUrl }],
  creator: "Atelier Living Group",
  publisher: "Atelier Living Group",
  category: "Home & Garden",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // The phone number is already a tel: link; leaving auto-detection on lets
  // iOS Safari restyle it and other numerals on the page.
  formatDetection: { telephone: false, address: false, email: false },
  // The Atelier Living Group leaf mark, in the sizes browsers and phones ask for.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "256x256", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Poggenpohl Atlanta | Luxury German Kitchens in Buckhead",
    description:
      "Discover bespoke German kitchens at Poggenpohl Atlanta. Visit our Buckhead showroom to explore cabinetry, finishes, and layouts tailored to the way you live.",
    url: "/",
    siteName: "Atelier Living Group",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Poggenpohl Atlanta: luxury German kitchens in Buckhead, by Atelier Living Group",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Poggenpohl Atlanta | Luxury German Kitchens in Buckhead",
    description:
      "Discover bespoke German kitchens at Poggenpohl Atlanta. Visit our Buckhead showroom to explore cabinetry, finishes, and layouts tailored to the way you live.",
    images: ["/og.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getSite();
  return (
    // Font variables go on <html>, not <body>: globals.css composes --serif
    // and --sans on :root, and a var() there cannot see a custom property
    // defined one level below it.
    <html
      lang="en-US"
      className={`${geistSans.variable} ${geistMono.variable} ${displaySerif.variable}`}
    >
      {/* <script src="https://chatbot-frontend-zo7f.onrender.com/widget.js" data-key="pk_16x8Uj9KXUZFxWY1ctrMBsC4" async></script> */}
      <body className="antialiased">
        {/* Google Tag Manager (noscript): for visitors with JavaScript off. */}
        {process.env.NODE_ENV === "production" && GTM_ID ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        <GoogleTagManager />
        <TrackingEvents />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <StartAtTop />
        <AttributionCapture />
        <SiteProvider site={site}>
          <SiteChrome nav={<SiteNav />} footer={<SiteFooter />}>
            {children}
          </SiteChrome>
          <MobileActionBar />
        </SiteProvider>
      </body>
    </html>
  );
}
