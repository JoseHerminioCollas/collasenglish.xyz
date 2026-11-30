// Server-only: reads lesson Markdown files at build time.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import {
  SECTIONS,
  lessonPath,
  sectionPath,
  type Locale,
  type Section,
} from "./i18n";

/**
 * Lessons live in content/<section>/<locale>/<slug>.md. The file name is the
 * URL slug. Front matter:
 *   title:       page title and <h1>
 *   description: one sentence for search results and the section index
 *   pair:        same value in the Spanish and English files of one lesson
 *   topic:       key from the section's "topics" in app/_content/{es,en}.ts
 *   order:       optional number, sorts lessons within a topic (default: by title)
 *   updated:     YYYY-MM-DD
 */
const CONTENT_DIR = path.join(process.cwd(), "content");

export type Lesson = {
  section: Section;
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  pair: string;
  topic: string;
  order: number;
  updated: string;
  html: string;
};

const otherLocale = (locale: Locale): Locale => (locale === "es" ? "en" : "es");

function readLessons(section: Section, locale: Locale): Lesson[] {
  const dir = path.join(CONTENT_DIR, section, locale);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const where = `content/${section}/${locale}/${file}`;
      const { data, content } = matter(
        fs.readFileSync(path.join(dir, file), "utf8"),
      );
      for (const key of ["title", "description", "pair", "topic"]) {
        if (!data[key]) throw new Error(`${where} is missing "${key}"`);
      }
      return {
        section,
        locale,
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        description: String(data.description),
        pair: String(data.pair),
        topic: String(data.topic),
        order: Number(data.order ?? Number.MAX_SAFE_INTEGER),
        // gray-matter parses unquoted dates as Date objects
        updated:
          data.updated instanceof Date
            ? data.updated.toISOString().slice(0, 10)
            : String(data.updated ?? ""),
        html: marked.parse(content, { async: false }),
      };
    })
    .sort(
      (a, b) => a.order - b.order || a.title.localeCompare(b.title, locale),
    );
}

export function getLessons(section: Section, locale: Locale): Lesson[] {
  return readLessons(section, locale);
}

export function getLesson(
  section: Section,
  locale: Locale,
  slug: string,
): Lesson | undefined {
  return readLessons(section, locale).find((lesson) => lesson.slug === slug);
}

/** The same lesson in the other language, if it exists. */
export function getCounterpart(lesson: Lesson): Lesson | undefined {
  return readLessons(lesson.section, otherLocale(lesson.locale)).find(
    (l) => l.pair === lesson.pair,
  );
}

/**
 * Map of path -> same page in the other language, for the language switch:
 * every section index and every lesson. A lesson without a translation
 * switches to the other language's section index.
 */
export function lessonPathPairs(): Record<string, string> {
  const pairs: Record<string, string> = {};
  for (const section of Object.keys(SECTIONS) as Section[]) {
    pairs[sectionPath(section, "es")] = sectionPath(section, "en");
    pairs[sectionPath(section, "en")] = sectionPath(section, "es");
    for (const locale of ["es", "en"] as const) {
      const other = otherLocale(locale);
      for (const lesson of readLessons(section, locale)) {
        const counterpart = getCounterpart(lesson);
        pairs[lessonPath(section, locale, lesson.slug)] = counterpart
          ? lessonPath(section, other, counterpart.slug)
          : sectionPath(section, other);
      }
    }
  }
  return pairs;
}
