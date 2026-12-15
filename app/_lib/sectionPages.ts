// Server-only: reads term pages and tutorials (Markdown) at build time.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { getDictionary } from "../_content";
import {
  TUTORIAL_LEVELS,
  TUTORIAL_TOPICS,
  type Term,
  type TutorialLevel,
  type TutorialTopic,
} from "../_content/types";
import { makeAnchors } from "./anchors";
import {
  SECTIONS,
  SECTION_MAPS,
  QUIZZES,
  TUTORIALS,
  quizPath,
  sectionPath,
  termPath,
  tutorialPath,
  type Locale,
  type Section,
} from "./i18n";

/**
 * Two kinds of Markdown pages, one folder per language:
 *
 * content/<section>/<locale>/terms/<link-name>.md
 *   The page a term's "Learn more" opens. The file name is the term's link
 *   name in the guide (present-simple, verbos-de-estado). The term, its
 *   definition and example come from the guide; the file adds the in-depth
 *   explanation. Front matter: description, examples (a list of
 *   { sentence, translation }; translation is optional, used on Spanish
 *   pages; mark the key words of a sentence **like this** to show them in
 *   bold), updated (YYYY-MM-DD).
 *   The Spanish and English pages of a term are matched by its place in the
 *   guide, so the two outlines must stay in the same order.
 *
 * content/tutorials/<locale>/<slug>.md
 *   Tutorials: their own section (/tutoriales/, /en/tutorials/), and listed
 *   on the page of each grammar term they cover. Front matter: title,
 *   description, pair (same in both languages), terms (link names of the
 *   grammar terms it covers, in this language), levels (from
 *   TUTORIAL_LEVELS, e.g. [a1, a2]), topics (from TUTORIAL_TOPICS),
 *   optional time and target (lesson points shown in the header; inline
 *   Markdown), optional watch (likely mistakes: a list whose entries are
 *   [wrong, right] pairs or a note), optional order, updated.
 *
 * content/quizzes/<locale>/<tutorial-slug>.md
 *   A tutorial's quiz (/tutoriales/<slug>/cuestionario/, /en/tutorials/<slug>/quiz/),
 *   named after its tutorial. The Markdown body is an optional intro. Front
 *   matter: title, description, updated, and parts: a list of
 *   { instruction, questions }. Each question has a prompt (inline Markdown)
 *   and an answer. With options (a list of 2 or more), the learner chooses a
 *   button and answer must be one of the options; without them, the prompt
 *   needs a gap, ___, to type the answer in, and answer can be a list of
 *   every accepted answer (e.g. [Here's, Here is]). A prompt has one gap at
 *   most. Every question needs explain: the rule behind the answer, shown
 *   after checking, right or wrong (inline Markdown).
 */
const CONTENT_DIR = path.join(process.cwd(), "content");
const LOCALES = ["es", "en"] as const;
const otherLocale = (locale: Locale): Locale => (locale === "es" ? "en" : "es");
/** Section whose terms tutorials cover. */
const TUTORIAL_TERMS: Section = "grammar";

type Common = {
  section: Section;
  locale: Locale;
  slug: string;
  description: string;
  updated: string;
  html: string;
};

export type Example = { sentence: string; translation?: string };

export type TermPage = Common & {
  kind: "term";
  item: Term;
  examples: Example[];
  /** Title of the guide part the term belongs to. */
  partTitle: string;
  /** Place in the guide: [part, term], used for numbering and to match languages. */
  position: [number, number];
};

/** One "Watch out for" entry, as HTML: a wrong and a right sentence, or a note. */
export type WatchEntry = { wrong: string; right: string } | { note: string };

export type Tutorial = Common & {
  kind: "tutorial";
  title: string;
  pair: string;
  terms: string[];
  levels: TutorialLevel[];
  topics: TutorialTopic[];
  /** Lesson points shown in the header, as HTML (from inline Markdown). Optional. */
  points: { time?: string; target?: string; watch?: WatchEntry[] };
  order: number;
};

/** One quiz question, as HTML: the prompt before and after its gap (no gap: after is undefined). */
export type QuizQuestion = {
  before: string;
  after?: string;
  /** Choices shown as buttons (plain text); without them, the learner types in the gap. */
  options?: string[];
  /** Accepted answers (plain text); the first is the one shown as the answer. */
  answers: string[];
  /** Why the answer is right: the rule, shown after checking, whether the learner got it right or not. */
  explain: string;
};

export type QuizPart = { instruction: string; questions: QuizQuestion[] };

export type Quiz = Common & {
  kind: "quiz";
  title: string;
  /** The tutorial it belongs to (same slug). */
  tutorial: Tutorial;
  parts: QuizPart[];
};

/** Markdown files in content/<folder>/ (relative path), for pages of a section. */
function readMarkdown(section: Section, locale: Locale, folder: string) {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const where = `content/${folder}/${file}`;
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      const html = marked.parse(content, { async: false });
      // Markdown that didn't format shows its symbols as text, e.g. I**'m (bold can't
      // start between a letter and an apostrophe; bold the whole word: **I'm**).
      const leftover = html.replace(/<[^>]+>/g, "").match(/.{0,20}(\*\*|~~).{0,20}/);
      if (leftover) {
        throw new Error(`${where}: Markdown shows as text near "${leftover[0].trim()}"`);
      }
      const required = (key: string) => {
        if (!data[key]) throw new Error(`${where} is missing "${key}"`);
        return data[key];
      };
      return {
        where,
        data,
        required,
        common: {
          section,
          locale,
          slug: file.replace(/\.md$/, ""),
          description: String(required("description")),
          // gray-matter parses unquoted dates as Date objects
          updated:
            data.updated instanceof Date
              ? data.updated.toISOString().slice(0, 10)
              : String(data.updated ?? ""),
          html,
        },
      };
    });
}

/** Link name of every term in the guide, with its place and part. */
function guideTerms(section: Section, locale: Locale) {
  const g = getDictionary(locale)[section];
  const anchors = makeAnchors(g.contentsTitle, g.outline);
  const terms = new Map<string, { item: Term; partTitle: string; position: [number, number] }>();
  g.outline.forEach((part, i) =>
    part.items.forEach((item, j) =>
      terms.set(anchors.parts[i].items[j], { item, partTitle: part.title, position: [i, j] }),
    ),
  );
  return terms;
}

// Read each folder once per build. In development, read every time, so edits
// to the Markdown files show on refresh (they aren't code, so they don't
// trigger a reload).
const cache = new Map<string, unknown>();
function cached<T>(key: string, load: () => T): T {
  if (process.env.NODE_ENV !== "production") return load();
  if (!cache.has(key)) cache.set(key, load());
  return cache.get(key) as T;
}

export function getTermPages(section: Section, locale: Locale): TermPage[] {
  return cached(`terms:${section}:${locale}`, () => {
    const terms = guideTerms(section, locale);
    return readMarkdown(section, locale, `${section}/${locale}/terms`)
      .map(({ where, required, common }) => {
        const term = terms.get(common.slug);
        if (!term) {
          throw new Error(
            `${where}: no term in the guide has the link name "${common.slug}". ` +
              "Name the file after the term's link (the part after # in its URL).",
          );
        }
        const examples = required("examples");
        if (!Array.isArray(examples) || examples.some((e) => !e?.sentence)) {
          throw new Error(`${where}: "examples" must be a list of { sentence, translation }`);
        }
        for (const e of examples) {
          // Key words are marked **like this**; an unmatched ** would show as text.
          if ((String(e.sentence).match(/\*\*/g) ?? []).length % 2) {
            throw new Error(`${where}: unmatched ** in the example "${e.sentence}"`);
          }
        }
        return {
          ...common,
          kind: "term" as const,
          ...term,
          examples: examples.map((e) => ({
            sentence: String(e.sentence),
            ...(e.translation && { translation: String(e.translation) }),
          })),
        };
      })
      .sort((a, b) => a.position[0] - b.position[0] || a.position[1] - b.position[1]);
  });
}

export function getTermPage(section: Section, locale: Locale, slug: string) {
  return getTermPages(section, locale).find((page) => page.slug === slug);
}

/** The same term's page in the other language, if it has one. */
export function getTermCounterpart(page: TermPage): TermPage | undefined {
  const [i, j] = page.position;
  return getTermPages(page.section, otherLocale(page.locale)).find(
    (p) => p.position[0] === i && p.position[1] === j,
  );
}

/** Inline Markdown (e.g. *italics*) from a front matter string, as HTML. */
function inline(value: unknown): string | undefined {
  return value ? (marked.parseInline(String(value), { async: false }) as string) : undefined;
}

/** The "watch" front matter: a list of [wrong, right] pairs and notes. */
function watchList(where: string, value: unknown): WatchEntry[] | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) throw new Error(`${where}: "watch" must be a list`);
  return value.map((entry) => {
    if (typeof entry === "string") return { note: inline(entry)! };
    if (Array.isArray(entry) && entry.length === 2) {
      return { wrong: inline(entry[0])!, right: inline(entry[1])! };
    }
    throw new Error(`${where}: each "watch" entry must be a note or a [wrong, right] pair`);
  });
}

/** A front matter list whose entries must all come from a fixed list. */
function fromList<T extends string>(where: string, key: string, value: unknown, allowed: readonly T[]): T[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${where}: "${key}" must list at least one of ${allowed.join(", ")}`);
  }
  for (const entry of value) {
    if (!allowed.includes(entry)) {
      throw new Error(`${where}: "${key}" lists "${entry}"; use one of ${allowed.join(", ")}`);
    }
  }
  return value as T[];
}

export function getTutorials(locale: Locale): Tutorial[] {
  return cached(`tutorials:${locale}`, () => {
    const terms = guideTerms(TUTORIAL_TERMS, locale);
    return readMarkdown(TUTORIAL_TERMS, locale, `tutorials/${locale}`)
      .map(({ where, data, required, common }) => {
        const covered = required("terms");
        if (!Array.isArray(covered) || covered.length === 0) {
          throw new Error(`${where}: "terms" must list at least one term's link name`);
        }
        for (const name of covered) {
          if (!terms.has(String(name))) {
            throw new Error(`${where}: "terms" lists "${name}", which is not a term's link name in the guide`);
          }
        }
        const levels = fromList(where, "levels", required("levels"), TUTORIAL_LEVELS);
        const topics = fromList(where, "topics", required("topics"), TUTORIAL_TOPICS);
        return {
          ...common,
          kind: "tutorial" as const,
          title: String(required("title")),
          pair: String(required("pair")),
          terms: covered.map(String),
          levels,
          topics,
          points: {
            time: inline(data.time),
            target: inline(data.target),
            watch: watchList(where, data.watch),
          },
          order: Number(data.order ?? Number.MAX_SAFE_INTEGER),
        };
      })
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, locale));
  });
}

export function getTutorial(locale: Locale, slug: string) {
  return getTutorials(locale).find((t) => t.slug === slug);
}

/** A quiz question from front matter; see the quizzes comment at the top. */
function quizQuestion(where: string, q: Record<string, unknown>): QuizQuestion {
  if (!q?.prompt || q.answer === undefined || q.answer === null || !q.explain) {
    throw new Error(`${where} needs "prompt", "answer" and "explain" (the rule, shown after checking)`);
  }
  const gaps = String(q.prompt).split("___");
  if (gaps.length > 2) throw new Error(`${where}: a prompt can have one gap (___) at most`);
  let options: string[] | undefined;
  if (q.options !== undefined) {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      throw new Error(`${where}: "options" must list two or more choices`);
    }
    options = q.options.map(String);
  }
  const answers = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(String);
  if (options && (answers.length !== 1 || !options.includes(answers[0]))) {
    throw new Error(`${where}: "answer" must be one of the options`);
  }
  if (!options && gaps.length !== 2) {
    throw new Error(`${where}: a question without options needs a gap (___) to type the answer in`);
  }
  return {
    before: inline(gaps[0]) ?? "",
    ...(gaps.length === 2 && { after: inline(gaps[1]) ?? "" }),
    ...(options && { options }),
    answers,
    explain: inline(q.explain)!,
  };
}

export function getQuizzes(locale: Locale): Quiz[] {
  return cached(`quizzes:${locale}`, () => {
    const tutorials = getTutorials(locale);
    return readMarkdown(TUTORIAL_TERMS, locale, `quizzes/${locale}`)
      .map(({ where, required, common }) => {
        const tutorial = tutorials.find((t) => t.slug === common.slug);
        if (!tutorial) {
          throw new Error(`${where}: no tutorial in content/tutorials/${locale}/ is named "${common.slug}"`);
        }
        const parts = required("parts");
        if (!Array.isArray(parts)) throw new Error(`${where}: "parts" must be a list`);
        return {
          ...common,
          kind: "quiz" as const,
          title: String(required("title")),
          tutorial,
          parts: parts.map((part, i) => {
            const at = `${where}, part ${i + 1}`;
            if (!part?.instruction || !Array.isArray(part.questions) || part.questions.length === 0) {
              throw new Error(`${at} needs "instruction" and a list of "questions"`);
            }
            return {
              instruction: inline(part.instruction)!,
              questions: part.questions.map((q: Record<string, unknown>, j: number) =>
                quizQuestion(`${at}, question ${j + 1}`, q),
              ),
            };
          }),
        };
      })
      .sort((a, b) => a.tutorial.order - b.tutorial.order);
  });
}

/** A tutorial's quiz, if it has one. */
export function getQuiz(locale: Locale, slug: string) {
  return getQuizzes(locale).find((q) => q.slug === slug);
}

/** The same quiz in the other language, if it exists. */
export function getQuizCounterpart(quiz: Quiz): Quiz | undefined {
  const other = getTutorialCounterpart(quiz.tutorial);
  return other && getQuiz(other.locale, other.slug);
}

/** The same tutorial in the other language, if it exists. */
export function getTutorialCounterpart(tutorial: Tutorial): Tutorial | undefined {
  return getTutorials(otherLocale(tutorial.locale)).find(
    (t) => t.pair === tutorial.pair,
  );
}

/** Tutorials that cover a term, in their listed order. */
export function tutorialsForTerm(page: TermPage): Tutorial[] {
  return getTutorials(page.locale).filter(
    (t) => t.section === page.section && t.terms.includes(page.slug),
  );
}

/** Guide term for a link name, with its page if it has one. */
export function guideTerm(section: Section, locale: Locale, slug: string) {
  const term = guideTerms(section, locale).get(slug);
  return term && { ...term, page: getTermPage(section, locale, slug) };
}

type PageGroup = { paths: Partial<Record<Locale, string>>; updated: string };
const latest = (...dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1) ?? "";

/**
 * Every term page of a section once, with its URL in each language it exists
 * in and the latest update date. Used by the sitemap and the language switch.
 */
export function sectionPageGroups(section: Section): PageGroup[] {
  const groups: PageGroup[] = [];
  const seen = new Set<string>();
  for (const locale of LOCALES) {
    for (const page of getTermPages(section, locale)) {
      const key = page.position.join(".");
      if (seen.has(key)) continue;
      seen.add(key);
      const other = getTermCounterpart(page);
      groups.push({
        paths: {
          [locale]: termPath(section, locale, page.slug),
          ...(other && { [other.locale]: termPath(section, other.locale, other.slug) }),
        },
        updated: latest(page.updated, other?.updated),
      });
    }
  }
  return groups;
}

/** Every tutorial once, like sectionPageGroups. */
export function tutorialPageGroups(): PageGroup[] {
  const groups: PageGroup[] = [];
  const seen = new Set<string>();
  for (const locale of LOCALES) {
    for (const tutorial of getTutorials(locale)) {
      if (seen.has(tutorial.pair)) continue;
      seen.add(tutorial.pair);
      const other = getTutorialCounterpart(tutorial);
      groups.push({
        paths: {
          [locale]: tutorialPath(locale, tutorial.slug),
          ...(other && { [other.locale]: tutorialPath(other.locale, other.slug) }),
        },
        updated: latest(tutorial.updated, other?.updated),
      });
    }
  }
  return groups;
}

/** Every quiz once, like sectionPageGroups. */
export function quizPageGroups(): PageGroup[] {
  const groups: PageGroup[] = [];
  const seen = new Set<string>();
  for (const locale of LOCALES) {
    for (const quiz of getQuizzes(locale)) {
      if (seen.has(quiz.tutorial.pair)) continue;
      seen.add(quiz.tutorial.pair);
      const other = getQuizCounterpart(quiz);
      groups.push({
        paths: {
          [locale]: quizPath(locale, quiz.slug),
          ...(other && { [other.locale]: quizPath(other.locale, other.slug) }),
        },
        updated: latest(quiz.updated, other?.updated),
      });
    }
  }
  return groups;
}

/**
 * Map of path -> same page in the other language, for the language switch.
 * A page without a translation switches to the other language's list page.
 */
export function sectionPathPairs(): Record<string, string> {
  const pairs: Record<string, string> = {};
  for (const section of Object.keys(SECTIONS) as Section[]) {
    pairs[sectionPath(section, "es")] = sectionPath(section, "en");
    pairs[sectionPath(section, "en")] = sectionPath(section, "es");
    const map = SECTION_MAPS[section];
    if (map) {
      pairs[map.es] = map.en;
      pairs[map.en] = map.es;
    }
    for (const { paths } of sectionPageGroups(section)) {
      for (const locale of LOCALES) {
        const own = paths[locale];
        if (own) pairs[own] = paths[otherLocale(locale)] ?? sectionPath(section, otherLocale(locale));
      }
    }
  }
  pairs[TUTORIALS.es] = TUTORIALS.en;
  pairs[TUTORIALS.en] = TUTORIALS.es;
  pairs[QUIZZES.es] = QUIZZES.en;
  pairs[QUIZZES.en] = QUIZZES.es;
  for (const { paths } of [...tutorialPageGroups(), ...quizPageGroups()]) {
    for (const locale of LOCALES) {
      const own = paths[locale];
      if (own) pairs[own] = paths[otherLocale(locale)] ?? TUTORIALS[otherLocale(locale)];
    }
  }
  return pairs;
}
