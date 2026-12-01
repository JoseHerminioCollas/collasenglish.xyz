import Link from "next/link";
import { shortName } from "./SectionPageView";
import { getDictionary } from "../_content";
import { sectionPath, termPath, tutorialPath, type Locale } from "../_lib/i18n";
import { getTutorials, guideTerm } from "../_lib/sectionPages";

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

      <ul className="flex flex-col gap-5">
        {tutorials.map((t) => (
          <li key={t.slug} className="border border-foreground/20 rounded-lg p-5">
            <Link
              href={tutorialPath(locale, t.slug)}
              className="block text-xl font-semibold mb-1 hover:underline"
            >
              {t.title}
            </Link>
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
          </li>
        ))}
      </ul>
    </div>
  );
}
