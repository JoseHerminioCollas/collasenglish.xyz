"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about_jose", label: "About Jose" },
  // { href: "/lessons", label: "Lessons" },
  { href: "/contact", label: "Contact" },
];

// trailingSlash: true in next.config, so normalize "/about_jose/" -> "/about_jose"
function normalize(path: string) {
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

export default function NavLinks() {
  const pathname = normalize(usePathname() ?? "/");

  return (
    <nav className="flex gap-6 text-sm font-medium">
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
