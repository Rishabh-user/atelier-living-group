import type { Metadata } from "next";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getSite } from "@/lib/cms/site";

/**
 * Next's built-in 404 renders unstyled and, more importantly, carries no
 * robots directive. A missing page that returns a crawlable, indexable body is
 * how soft-404s end up in the index.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default async function NotFound() {
  const { navLinks, phone, phoneHref } = await getSite();
  return (
    <section className="not-found">
      <div className="shell not-found-shell">
        <p className="eyebrow dark">Error 404</p>
        <h1 className="not-found-title">This page has moved or never existed.</h1>
        <p className="not-found-copy">
          Nothing is here at that address. The pages below cover the studio, the
          Buckhead showroom and how a project runs, or call us and we will
          point you at the right one.
        </p>

        <nav className="not-found-links" aria-label="Site sections">
          {navLinks.map((link) => (
            <Button asChild key={link.href} variant="outline" size="wide">
              <Link href={link.href} scroll={false}>
                {link.label}
              </Link>
            </Button>
          ))}
        </nav>
        <Button asChild variant="default" size="wide">
          <a href={phoneHref}>Call {phone}</a>
        </Button>
      </div>
    </section>
  );
}
