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

/** The same page in the other language, for the header language switch. */
export function switchLocalePath(pathname: string): string {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (path === "/en/" || path.startsWith("/en/")) {
    return path.slice(3) || "/";
  }
  return `/en${path}`;
}

/** Canonical URL plus hreflang links to both language versions of a page. */
export function pageAlternates(
  locale: Locale,
  path: string,
): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: {
      es: localePath("es", path),
      en: localePath("en", path),
      "x-default": localePath("es", path),
    },
  };
}
