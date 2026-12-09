"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const POST_LINKS = [
  { href: "/admin", label: "All posts" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/new", label: "New post" },
];

const TOP = [
  { href: "/admin/pages", label: "Pages" },
  { href: "/admin/header-footer", label: "Header & Footer" },
  { href: "/admin/media", label: "Media library" },
  { href: "/admin/settings", label: "Site settings" },
  { href: "/admin/users", label: "Logins" },
];

export default function AdminNav() {
  const pathname = usePathname();
  const inPosts =
    pathname === "/admin" ||
    pathname.startsWith("/admin/categories") ||
    pathname.startsWith("/admin/new") ||
    /^\/admin\/\d+/.test(pathname);
  const [open, setOpen] = useState(true);

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin" || /^\/admin\/\d+/.test(pathname)
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav className="adm-side-nav" aria-label="Admin">
      <div className="adm-side-group">
        <button
          type="button"
          className="adm-side-toggle"
          aria-expanded={open || inPosts}
          data-active={inPosts}
          onClick={() => setOpen((v) => !v)}
        >
          <span>Posts</span>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" data-open={open || inPosts}>
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
        {open || inPosts ? (
          <div className="adm-side-sub">
            {POST_LINKS.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
      <div className="adm-side-group">
        {TOP.map((item) => (
          <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
