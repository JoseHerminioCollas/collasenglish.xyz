import Link from "next/link";
import { shortName } from "./SectionPageView";
import TutorialThemes from "./TutorialThemes";
import { ContactCta } from "./TrackedLink";
import { TUTORIAL_LEVELS } from "../_content/types";
import { getDictionary } from "../_content";
import { localePath, quizPath, sectionPath, termPath, tutorialPath, type Locale } from "../_lib/i18n";
import { getQuiz, getTutorials, guideTerm } from "../_lib/sectionPages";

/** List of all tutorials in one language, each with the grammar terms it covers. */
export default function TutorialsIndexView({ locale }: { locale: Locale }) {
  const tu = getDictionary(locale).tutorials;
  const tutorials = getTutorials(locale);

  return (
    <div className="w-full max-w-3xl flex flex-col gap-10 px-2 sm:px-6 py-8">
      <section className="text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">{tu.h1}</h1>
        <p className="text-lg">{tu.intro}</p>
      </section>

      {/* Closed by default; the arrow turns when it opens. */}
      <details className="group border border-foreground/20 rounded-lg p-5">
        <summary
          title={tu.levelsToggle}
          className="flex items-center gap-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden"
        >
          <span aria-hidden className="text-xl transition-transform group-open:rotate-90">
            ▶
          </span>
          <h2 className="text-2xl font-bold">{tu.levelsTitle}</h2>
        </summary>
        <p className="mt-4 mb-4">{tu.levelsIntro}</p>
        <dl className="flex flex-col gap-4 mb-4">
          {TUTORIAL_LEVELS.map((level) => (
            <div key={level}>
              <dt>
                <span className="inline-block border border-foreground/30 rounded-full px-3 py-0.5 text-sm font-semibold">
                  {tu.levels[level].name}
                </span>
              </dt>
              <dd className="mt-1">
                {tu.levels[level].title} <strong>{tu.levels[level].start}</strong>
              </dd>
            </div>
          ))}
        </dl>
        <p>
          {tu.levelsNotSure}{" "}
          <ContactCta
            href={localePath(locale, "/contact/")}
            location="tutorials_levels"
            className="underline hover:opacity-80"
          >
            {tu.levelsNotSureLink}
          </ContactCta>
          .
        </p>
      </details>

      <ul className="flex flex-col gap-5">
        {tutorials.map((t) => (
          <li key={t.slug} className="border border-foreground/20 rounded-lg p-5">
            <Link
              href={tutorialPath(locale, t.slug)}
              className="block text-xl font-semibold mb-1 hover:underline"
            >
              {t.title}
            </Link>
            <TutorialThemes locale={locale} tutorial={t} className="mb-2" />
            <p className="mb-2">{t.description}</p>
            <p className="text-sm">
              {tu.covers}:{" "}
              {t.terms.map((slug, i) => {
                const term = guideTerm(t.section, locale, slug)!;
                const href = term.page
                  ? termPath(t.section, locale, slug)
                  : `${sectionPath(t.section, locale)}#${slug}`;
                return (
                  <span key={slug}>
                    {i > 0 && " · "}
                    <Link href={href} className="underline hover:opacity-80">
                      {shortName(term.item.term)}
                    </Link>
                  </span>
                );
              })}
            </p>
            {getQuiz(locale, t.slug) && (
              <p className="text-sm mt-2">
                <Link href={quizPath(locale, t.slug)} title={tu.quizLinkTitle} className="underline hover:opacity-80">
                  {tu.quizLink}
                </Link>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
