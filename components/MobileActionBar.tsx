"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";

import { useSite } from "@/components/SiteProvider";
import { track } from "@/lib/analytics";

/** The consultation form is the first of these ids found on the page. */
const FORM_IDS = ["consultation", "enquiry"];

const findForm = () => {
  for (const id of FORM_IDS) {
    const el = document.getElementById(id);
    if (el) return el;
  }
  return null;
};

/**
 * Phones only (under 768px): a slim bar fixed to the bottom with the two things
 * a visitor most wants, a call and a consultation. It steps aside while the
 * consultation form itself is on screen, so it never sits on top of the form,
 * and it is not shown in the admin.
 */
export default function MobileActionBar() {
  const { phoneHref } = useSite();
  const pathname = usePathname();
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    if (admin) return;
    const form = findForm();
    if (!form) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(form);
    return () => {
      observer.disconnect();
      setFormInView(false);
    };
  }, [admin, pathname]);

  if (admin) return null;

  const book = (event: React.MouseEvent<HTMLAnchorElement>) => {
    track("click_book_consultation", { link_location: "mobile_bar", page_path: location.pathname });
    const form = findForm();
    if (!form) return; // no form on this page: follow the link to the contact page
    event.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="mobile-bar" data-hidden={formInView ? "true" : "false"} role="group" aria-label="Quick actions">
      <a className="mobile-bar-call" href={phoneHref}>
        <Phone aria-hidden="true" />
        Call Showroom
      </a>
      <Link className="mobile-bar-book" href="/contact#enquiry" scroll={false} onClick={book}>
        Book Consultation
      </Link>
    </div>
  );
}
