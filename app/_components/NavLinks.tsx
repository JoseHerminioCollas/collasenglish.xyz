"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, type Locale } from "../_lib/i18n";
import type { Dictionary } from "../_content";

// trailingSlash: true in next.config, so normalize "/about_jose/" -> "/about_jose"
function normalize(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export default function NavLinks({
  locale,
  nav,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
}) {
  const pathname = normalize(usePathname() ?? localePath(locale, "/"));

  const links = [
    { href: localePath(locale, "/"), label: nav.home },
    { href: localePath(locale, "/about_jose/"), label: nav.about },
    { href: localePath(locale, "/contact/"), label: nav.contact },
  ];

  return (
    <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
      {links.map(({ href, label }) =>
        normalize(href) === pathname ? (
          <span
            key={href}
            aria-current="page"
            className="font-bold underline decoration-2 underline-offset-4 cursor-default"
          >
            {label}
          </span>
        ) : (
          <Link key={href} href={href} className="hover:underline">
            {label}
          </Link>
        ),
      )}
    </nav>
  );
}
