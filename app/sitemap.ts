import type { MetadataRoute } from "next";
import { QUIZZES, SECTIONS, SECTION_MAPS, SITE_URL, TUTORIALS, localePath, type Locale, type Section } from "./_lib/i18n";
import { quizPageGroups, sectionPageGroups, tutorialPageGroups } from "./_lib/sectionPages";

// Static export: generate sitemap.xml at build time.
export const dynamic = "force-static";

// Date the main pages last changed; update when their text changes.
const PAGES_UPDATED = "2026-12-03";

// Date the section maps (e.g. /gramatica/mapa/) were added or last changed.
const MAPS_UPDATED = "2026-12-15";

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

    // The section's mind map page, if it has one (#25).
    const map = SECTION_MAPS[section];
    if (map) entries.push(...pair(map, MAPS_UPDATED, 0.8, "monthly"));

    // Term pages, once per language they exist in.
    for (const { paths, updated } of sectionPageGroups(section)) {
      entries.push(...pair(paths, updated || PAGES_UPDATED, 0.8, "monthly"));
    }
  }

  entries.push(...pair(TUTORIALS, PAGES_UPDATED, 0.9, "weekly"));
  for (const { paths, updated } of tutorialPageGroups()) {
    entries.push(...pair(paths, updated || PAGES_UPDATED, 0.8, "monthly"));
  }
  entries.push(...pair(QUIZZES, PAGES_UPDATED, 0.8, "weekly"));
  for (const { paths, updated } of quizPageGroups()) {
    entries.push(...pair(paths, updated || PAGES_UPDATED, 0.7, "monthly"));
  }

  return entries;
}
