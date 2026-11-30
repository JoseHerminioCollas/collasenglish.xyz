import Link from "next/link";
import CopyLinkButton from "./CopyLinkButton";
import { ContactCta } from "./TrackedLink";
import { getDictionary } from "../_content";
import { lessonPath, localePath, type Locale, type Section } from "../_lib/i18n";
import { getLessons } from "../_lib/lessons";

/**
 * Readable anchor from a heading or term, in the page's language:
 * "Sustantivo (noun)" -> "sustantivo", "Futuro con will" -> "futuro-con-will".
 * The bracketed English name on Spanish terms is left out.
 */
function slugify(text: string): string {
  return text
    .replace(/\(.*?\)/g, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Anchors for the contents, each part and each term; duplicates get -2, -3… */
function makeAnchors(contentsTitle: string, outline: { title: string; items: { term: string }[] }[]) {
  const used = new Map<string, number>();
  const unique = (text: string) => {
    const base = slugify(text);
    const n = (used.get(base) ?? 0) + 1;
    used.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };
  const contents = unique(contentsTitle);
  const parts = outline.map(({ title, items }) => ({
    id: unique(title),
    items: items.map(({ term }) => unique(term)),
  }));
  return { contents, parts };
}

export default function SectionIndexView({
  section,
  locale,
}: {
  section: Section;
  locale: Locale;
}) {
  const g = getDictionary(locale)[section];
  const lessons = getLessons(section, locale);
  const anchors = makeAnchors(g.contentsTitle, g.outline);
  const copyButton = (anchor: string, name: string) => (
    <CopyLinkButton
      anchor={anchor}
      title={g.copyLink.replace("{term}", name.replace(/\s*\(.*?\)/, ""))}
      copiedText={g.linkCopied}
      failedText={g.linkCopyFailed}
    />
  );

  // Lesson pages grouped by topic, if the section has any.
  const lessonGroups = Object.entries(g.topics)
    .map(([topic, label]) => ({
      label,
      lessons: lessons.filter((lesson) => lesson.topic === topic),
    }))
    .filter((group) => group.lessons.length > 0);

  return (
    <div className="w-full max-w-3xl flex flex-col gap-12 px-2 sm:px-6 py-8">
      <section className="text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">{g.h1}</h1>
        <p className="text-lg">{g.intro}</p>
      </section>

      <nav id={anchors.contents} aria-labelledby="contents-title" className="scroll-mt-8">
        <h2 id="contents-title" className="text-2xl font-bold mb-4">
          {g.contentsTitle}
        </h2>
        <ol className="flex flex-col gap-4">
          {g.outline.map(({ title, items }, i) => (
            <li key={title}>
              <a href={`#${anchors.parts[i].id}`} className="font-semibold hover:underline">
                {i + 1}. {title}
              </a>
              <ol className="mt-1 pl-6 grid sm:grid-cols-2 gap-x-6">
                {items.map(({ term }, j) => (
                  <li key={term}>
                    <a href={`#${anchors.parts[i].items[j]}`} className="hover:underline">
                      {i + 1}.{j + 1} {term}
                    </a>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </nav>

      {g.outline.map(({ title, intro, items }, i) => (
        <section key={title} id={anchors.parts[i].id} className="anchor-target scroll-mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-foreground pb-2 mb-3">
            <h2 className="text-3xl font-bold">
              {i + 1}. {title} {copyButton(anchors.parts[i].id, title)}
            </h2>
            <a
              href={`#${anchors.contents}`}
              title={g.backToContentsTitle}
              className="text-sm underline hover:opacity-80"
            >
              {g.backToContents}
            </a>
          </div>
          <p className="mb-6 italic">{intro}</p>
          <dl className="flex flex-col gap-5">
            {items.map(({ term, definition, example, groups }, j) => (
              <div
                key={term}
                id={anchors.parts[i].items[j]}
                className="anchor-target scroll-mt-8 rounded-lg -mx-3 px-3 py-2"
              >
                <dt className="font-bold text-lg">
                  {i + 1}.{j + 1} {term} {copyButton(anchors.parts[i].items[j], term)}
                </dt>
                <dd className="pl-6">{definition}</dd>
                <dd className="pl-6 italic opacity-80">{example}</dd>
                {groups && (
                  <dd className="pl-6 mt-2">
                    <ul className="list-disc pl-5 flex flex-col gap-1">
                      {groups.map(({ label, words }) => (
                        <li key={label}>
                          <span className="font-semibold">{label}:</span>{" "}
                          <span className="italic">{words}</span>
                        </li>
                      ))}
                    </ul>
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </section>
      ))}

      {lessonGroups.map(({ label, lessons }) => (
        <section key={label}>
          <h2 className="text-2xl font-bold mb-4">{label}</h2>
          <ul className="flex flex-col gap-4">
            {lessons.map((lesson) => (
              <li key={lesson.slug}>
                <Link
                  href={lessonPath(section, locale, lesson.slug)}
                  className="block border border-foreground/20 rounded-lg p-5 hover:border-foreground transition"
                >
                  <span className="block text-xl font-semibold mb-1">
                    {lesson.title}
                  </span>
                  <span className="block">{lesson.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <aside className="border border-foreground/20 rounded-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">{g.ctaTitle}</h2>
        <p className="mb-6">{g.ctaText}</p>
        <ContactCta
          href={localePath(locale, "/contact/")}
          location={`${section}_index`}
          className="inline-block px-6 py-3 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition"
        >
          {g.ctaButton}
        </ContactCta>
      </aside>
    </div>
  );
}
