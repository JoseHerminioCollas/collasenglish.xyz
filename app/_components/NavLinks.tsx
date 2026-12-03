"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, quizzesPath, sectionPath, tutorialsPath, type Locale } from "../_lib/i18n";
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

  // A quiz page lives under its tutorial (/tutoriales/<slug>/cuestionario/) but belongs to Quizzes.
  const onQuiz = /\/(cuestionario|quiz)$/.test(pathname);
  const links = [
    { href: localePath(locale, "/"), label: nav.home },
    { href: sectionPath("grammar", locale), label: nav.grammar, section: true },
    { href: tutorialsPath(locale), label: nav.tutorials, section: !onQuiz },
    { href: quizzesPath(locale), label: nav.quizzes, section: true, current: onQuiz },
    { href: localePath(locale, "/about_jose/"), label: nav.about },
    { href: localePath(locale, "/contact/"), label: nav.contact },
  ];

  return (
    <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
      {links.map(({ href, label, section, current }) =>
        normalize(href) === pathname ? (
          <span
            key={href}
            aria-current="page"
            className="font-bold underline decoration-2 underline-offset-4 cursor-default"
          >
            {label}
          </span>
        ) : (
          <Link
            key={href}
            href={href}
            // Term pages and tutorials sit under their section, so mark the section link as current.
            aria-current={
              current || (section && pathname.startsWith(normalize(href))) ? "true" : undefined
            }
            className="hover:underline aria-[current]:font-bold aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-4"
          >
            {label}
          </Link>
        ),
      )}
    </nav>
  );
}
