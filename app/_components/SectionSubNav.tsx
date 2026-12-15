"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type SubNavItem = { href: string; name: string; title: string; currentTitle: string };

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/**
 * Sub menu under the main menu, shown on every page of a section that has
 * more than one view (grammar: the guide and the map, #23). The current page
 * is bold and underlined like the main menu; on a term page, the guide is
 * marked as the section the page belongs to.
 */
export default function SectionSubNav({
  sections,
}: {
  /** Per section: its path (the first item's href), the menu's name and its items. */
  sections: { label: string; items: SubNavItem[] }[];
}) {
  const pathname = normalize(usePathname() ?? "/");
  const section = sections.find(({ items }) => pathname.startsWith(normalize(items[0].href)));
  if (!section) return null;
  const onItem = section.items.some(({ href }) => normalize(href) === pathname);

  return (
    <nav
      aria-label={section.label}
      // A shade of gray between the header and the page: 85% header colour, in light and dark mode.
      className="bg-[color-mix(in_srgb,var(--foreground)_85%,var(--background))] px-6 py-1 flex flex-wrap justify-start gap-x-6 gap-y-1 text-sm font-medium"
    >
      {section.items.map(({ href, name, title, currentTitle }, i) =>
        normalize(href) === pathname ? (
          <span
            key={href}
            aria-current="page"
            title={currentTitle}
            className="font-bold underline decoration-2 underline-offset-4 cursor-default"
          >
            {name}
          </span>
        ) : (
          <Link
            key={href}
            href={href}
            title={title}
            // Term pages belong to the guide (the first item).
            aria-current={!onItem && i === 0 ? "true" : undefined}
            className="hover:underline aria-[current]:font-bold aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-4"
          >
            {name}
          </Link>
        ),
      )}
    </nav>
  );
}
