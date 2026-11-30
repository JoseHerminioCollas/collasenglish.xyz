import type { MetadataRoute } from "next";
import {
  SECTIONS,
  SITE_URL,
  lessonPath,
  localePath,
  type Locale,
  type Section,
} from "./_lib/i18n";
import { getCounterpart, getLessons } from "./_lib/lessons";

// Static export: generate sitemap.xml at build time.
export const dynamic = "force-static";

// Date the main pages last changed; update when their text changes.
const PAGES_UPDATED = "2026-11-30";

type Entry = MetadataRoute.Sitemap[number];

function pair(
  paths: Partial<Record<Locale, string>>,
  lastModified: string,
  priority: number,
  changeFrequency: Entry["changeFrequency"],
): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  if (paths.es) languages.es = `${SITE_URL}${paths.es}`;
  if (paths.en) languages.en = `${SITE_URL}${paths.en}`;
  if (paths.es) languages["x-default"] = `${SITE_URL}${paths.es}`;

  return (["es", "en"] as const)
    .filter((locale) => paths[locale])
    .map((locale) => ({
      url: `${SITE_URL}${paths[locale]}`,
      lastModified,
      changeFrequency,
      priority: locale === "es" ? priority : Math.round((priority - 0.1) * 10) / 10,
      alternates: { languages },
    }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const [path, priority, freq] of [
    ["/", 1.0, "weekly"],
    ["/about_jose/", 0.8, "monthly"],
    ["/contact/", 0.8, "monthly"],
  ] as const) {
    entries.push(
      ...pair(
        { es: localePath("es", path), en: localePath("en", path) },
        PAGES_UPDATED,
        priority,
        freq,
      ),
    );
  }

  for (const section of Object.keys(SECTIONS) as Section[]) {
    entries.push(...pair(SECTIONS[section], PAGES_UPDATED, 0.9, "weekly"));

    // Each lesson once per language; untranslated lessons list only their own URL.
    const seen = new Set<string>();
    for (const locale of ["es", "en"] as const) {
      for (const lesson of getLessons(section, locale)) {
        if (seen.has(lesson.pair)) continue;
        seen.add(lesson.pair);
        const counterpart = getCounterpart(lesson);
        const paths: Partial<Record<Locale, string>> = {
          [locale]: lessonPath(section, locale, lesson.slug),
        };
        if (counterpart) {
          paths[counterpart.locale] = lessonPath(
            section,
            counterpart.locale,
            counterpart.slug,
          );
        }
        const updated =
          [lesson.updated, counterpart?.updated].filter(Boolean).sort().at(-1) ||
          PAGES_UPDATED;
        entries.push(...pair(paths, updated, 0.8, "monthly"));
      }
    }
  }

  return entries;
}
