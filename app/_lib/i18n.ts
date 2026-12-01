import type { Metadata } from "next";

export type Locale = "es" | "en";

export const SITE_URL = "https://collasenglish.xyz";

/**
 * Spanish is the main version and lives at the root ("/", "/about_jose/").
 * English lives under "/en" ("/en/", "/en/about_jose/"). Paths keep the
 * trailing slash because next.config sets trailingSlash: true.
 */
export function localePath(locale: Locale, path: string): string {
  return locale === "es" ? path : `/en${path}`;
}

/**
 * The same page in the other language, for the header language switch.
 * `pairs` maps paths whose counterpart isn't just the /en prefix (term pages and tutorials).
 */
export function switchLocalePath(
  pathname: string,
  pairs: Record<string, string> = {},
): string {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (pairs[path]) return pairs[path];
  if (path === "/en/" || path.startsWith("/en/")) {
    return path.slice(3) || "/";
  }
  return `/en${path}`;
}

/**
 * Sections like the grammar guide. Each has an index page per language and a
 * page for each term that has one (see app/_lib/sectionPages.ts).
 * To add a section (e.g. themes, #10), add it here and to the dictionaries.
 */
export const SECTIONS = {
  grammar: { es: "/gramatica/", en: "/en/grammar/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type Section = keyof typeof SECTIONS;

export function sectionPath(section: Section, locale: Locale): string {
  return SECTIONS[section][locale];
}

/** A term's own page: /gramatica/present-simple/ (the slug is the term's link name). */
export function termPath(section: Section, locale: Locale, slug: string): string {
  return `${SECTIONS[section][locale]}${slug}/`;
}

/**
 * Tutorials are their own section with a list page per language. Each one
 * covers terms from the grammar guide (see app/_lib/sectionPages.ts).
 */
export const TUTORIALS = { es: "/tutoriales/", en: "/en/tutorials/" } as const satisfies Record<Locale, string>;

export function tutorialsPath(locale: Locale): string {
  return TUTORIALS[locale];
}

export function tutorialPath(locale: Locale, slug: string): string {
  return `${TUTORIALS[locale]}${slug}/`;
}

/**
 * Canonical URL plus hreflang links, for a page whose Spanish and English
 * URLs are given explicitly (e.g. tutorials: /tutoriales/presente-simple-y-continuo/
 * and /en/tutorials/present-simple-vs-continuous/).
 */
export function pairAlternates(
  locale: Locale,
  paths: Record<Locale, string>,
): Metadata["alternates"] {
  return {
    canonical: paths[locale],
    languages: { es: paths.es, en: paths.en, "x-default": paths.es },
  };
}

/** Canonical URL plus hreflang links for a page with the same path in both languages. */
export function pageAlternates(
  locale: Locale,
  path: string,
): Metadata["alternates"] {
  return pairAlternates(locale, {
    es: localePath("es", path),
    en: localePath("en", path),
  });
}
