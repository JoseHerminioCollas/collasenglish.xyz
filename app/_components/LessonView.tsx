import Link from "next/link";
import { ContactCta } from "./TrackedLink";
import { getDictionary } from "../_content";
import { SITE_URL, lessonPath, localePath, sectionPath, type Locale } from "../_lib/i18n";
import { getCounterpart, type Lesson } from "../_lib/lessons";

export default function LessonView({ lesson }: { lesson: Lesson }) {
  const locale: Locale = lesson.locale;
  const section = lesson.section;
  const g = getDictionary(locale)[section];
  const counterpart = getCounterpart(lesson);
  const otherLocale: Locale = locale === "es" ? "en" : "es";

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: lesson.title,
    description: lesson.description,
    inLanguage: locale,
    ...(lesson.updated && { dateModified: lesson.updated }),
    author: { "@type": "Person", name: "Jose Collas" },
    publisher: { "@type": "Organization", name: "Collas English" },
    url: `${SITE_URL}${lessonPath(section, locale, lesson.slug)}`,
  };

  return (
    <article className="w-full max-w-2xl px-2 sm:px-6 py-8">
      <nav className="flex flex-wrap justify-between gap-4 mb-8 text-sm">
        <Link href={sectionPath(section, locale)} className="underline hover:opacity-80">
          {g.backToIndex}
        </Link>
        {counterpart && (
          <a
            href={lessonPath(section, otherLocale, counterpart.slug)}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="underline hover:opacity-80"
          >
            {g.otherLanguage}
          </a>
        )}
      </nav>

      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
        <p className="text-lg">{lesson.description}</p>
        {lesson.updated && (
          <p className="text-sm opacity-70 mt-2">
            {g.updated}: <time dateTime={lesson.updated}>{lesson.updated}</time>
          </p>
        )}
      </header>

      {/* Lesson HTML comes from our own Markdown files in content/lessons. */}
      <div className="lesson" dangerouslySetInnerHTML={{ __html: lesson.html }} />

      <aside className="mt-12 border border-foreground/20 rounded-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">{g.ctaTitle}</h2>
        <p className="mb-6">{g.ctaText}</p>
        <ContactCta
          href={localePath(locale, "/contact/")}
          location="lesson_end"
          className="inline-block px-6 py-3 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition"
        >
          {g.ctaButton}
        </ContactCta>
      </aside>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </article>
  );
}
