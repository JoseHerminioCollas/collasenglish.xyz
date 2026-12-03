import Link from "next/link";
import TutorialThemes from "./TutorialThemes";
import TermDetails from "./TermDetails";
import { getDictionary } from "../_content";
import { SITE_URL, quizPath, sectionPath, termPath, tutorialPath, tutorialsPath } from "../_lib/i18n";
import {
  getQuiz,
  guideTerm,
  tutorialsForTerm,
  type TermPage,
  type Tutorial,
} from "../_lib/sectionPages";

/** Strip the bracketed English name from a Spanish term: "Sustantivo (noun)" -> "Sustantivo". */
export const shortName = (term: string) => term.replace(/\s*\(.*?\)/, "");

/** Example sentence with its key words, marked **like this** in the file, in bold. */
function highlight(sentence: string) {
  return sentence.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
}

/** Page for one grammar term (opened from "Learn more" in the guide) or one tutorial. */
export default function SectionPageView({ page }: { page: TermPage | Tutorial }) {
  const { section, locale } = page;
  const g = getDictionary(locale)[section];
  const tu = getDictionary(locale).tutorials;
  const isTerm = page.kind === "term";
  const url = isTerm
    ? termPath(section, locale, page.slug)
    : tutorialPath(locale, page.slug);
  const title = isTerm ? page.item.term : page.title;

  // Term page: back to its place in the guide. Tutorial: back to the tutorials list.
  const terms = isTerm ? [] : page.terms.map((slug) => ({ slug, ...guideTerm(section, locale, slug)! }));
  const termHref = (t: (typeof terms)[number]) =>
    t.page ? termPath(section, locale, t.slug) : `${sectionPath(section, locale)}#${t.slug}`;
  const back = isTerm
    ? { href: `${sectionPath(section, locale)}#${page.slug}`, text: g.backToIndex }
    : { href: tutorialsPath(locale), text: tu.backToIndex };

  const tutorials = isTerm ? tutorialsForTerm(page) : [];
  const quiz = isTerm ? undefined : getQuiz(locale, page.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: page.description,
    inLanguage: locale,
    ...(page.updated && { dateModified: page.updated }),
    author: { "@type": "Person", name: "Jose Collas" },
    publisher: { "@type": "Organization", name: "Collas English" },
    url: `${SITE_URL}${url}`,
  };

  return (
    <article className="w-full max-w-2xl px-2 sm:px-6 py-8">
      <nav className="mb-8 text-sm">
        <Link href={back.href} className="underline hover:opacity-80">
          {back.text}
        </Link>
      </nav>

      <header className="mb-8">
        {isTerm && (
          <p className="text-sm font-semibold uppercase tracking-wide opacity-70 mb-2">
            {page.position[0] + 1}. {page.partTitle}
          </p>
        )}
        <h1 className="text-4xl font-bold mb-4">{title}</h1>
        {isTerm ? (
          <dl className="text-lg">
            <TermDetails item={page.item} onTermPage />
          </dl>
        ) : (
          <>
            <TutorialThemes locale={locale} tutorial={page} className="mb-3" />
            <p className="text-lg">{page.description}</p>
            <div className="mt-3 flex flex-col gap-2">
              <p>
                {tu.covers}:{" "}
                {terms.map((t, i) => (
                  <span key={t.slug}>
                    {i > 0 && " · "}
                    <Link href={termHref(t)} className="underline hover:opacity-80">
                      {shortName(t.item.term)}
                    </Link>
                  </span>
                ))}
              </p>
              {(
                [
                  [tu.timeLabel, page.points.time],
                  [tu.targetLabel, page.points.target],
                ] as const
              ).map(
                ([label, html]) =>
                  html && (
                    // HTML comes from our own front matter (inline Markdown).
                    <p key={label}>
                      {label}: <span dangerouslySetInnerHTML={{ __html: html }} />
                    </p>
                  ),
              )}
              {page.points.watch && (
                <div>
                  <p>{tu.watchLabel}:</p>
                  {/* Each mistake on its own line, then the right way; ✗ and ✓ after the sentence. */}
                  <ul className="mt-1 flex flex-col gap-2 pl-4">
                    {page.points.watch.map((entry, i) => (
                      <li key={i}>
                        {"note" in entry ? (
                          <span dangerouslySetInnerHTML={{ __html: entry.note }} />
                        ) : (
                          <>
                            <span className="block">
                              <span dangerouslySetInnerHTML={{ __html: entry.wrong }} /> ✗
                            </span>
                            <span className="block">
                              <span dangerouslySetInnerHTML={{ __html: entry.right }} /> ✓
                            </span>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </>
        )}
      </header>

      {isTerm && (
        <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4">{g.examplesTitle}</h2>
          <ul className="pl-6 flex flex-col gap-4 text-lg">
            {page.examples.map(({ sentence, translation }) => (
              <li key={sentence}>
                <span className="block">{highlight(sentence)}</span>
                {translation && <span className="block opacity-70">{translation}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* HTML comes from our own Markdown files in content/<section>/<locale>/. */}
      <div className="lesson" dangerouslySetInnerHTML={{ __html: page.html }} />

      {quiz && (
        <section className="mt-12 border border-foreground/20 rounded-lg p-5">
          <h2 className="text-2xl font-bold mb-2">{tu.quizTitle}</h2>
          <p className="mb-4">{tu.quizInvite}</p>
          <Link
            href={quizPath(locale, quiz.slug)}
            title={tu.quizLinkTitle}
            className="inline-block rounded-lg bg-foreground text-background px-5 py-2 font-semibold hover:opacity-80"
          >
            {tu.quizLink}
          </Link>
        </section>
      )}

      {tutorials.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">{g.tutorialsTitle}</h2>
          <ul className="flex flex-col gap-4">
            {tutorials.map((t) => (
              <li key={t.slug}>
                <Link
                  href={tutorialPath(locale, t.slug)}
                  className="block border border-foreground/20 rounded-lg p-5 hover:border-foreground transition"
                >
                  <span className="block text-xl font-semibold mb-1">{t.title}</span>
                  <span className="block">{t.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
    </article>
  );
}
