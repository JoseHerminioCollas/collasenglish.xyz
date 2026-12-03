import Link from "next/link";
import Quiz from "./Quiz";
import TutorialThemes from "./TutorialThemes";
import { getDictionary } from "../_content";
import { SITE_URL, quizPath, tutorialPath } from "../_lib/i18n";
import type { Quiz as QuizData } from "../_lib/sectionPages";

/** A tutorial's quiz page: header, optional intro, then the quiz itself. */
export default function QuizView({ quiz }: { quiz: QuizData }) {
  const { locale, tutorial } = quiz;
  const tu = getDictionary(locale).tutorials;
  const tutorialHref = tutorialPath(locale, tutorial.slug);

  const quizJsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: quiz.title,
    description: quiz.description,
    inLanguage: locale,
    educationalLevel: tutorial.levels.map((l) => l.toUpperCase()).join(", "),
    ...(quiz.updated && { dateModified: quiz.updated }),
    author: { "@type": "Person", name: "Jose Collas" },
    isPartOf: { "@type": "Article", headline: tutorial.title, url: `${SITE_URL}${tutorialHref}` },
    url: `${SITE_URL}${quizPath(locale, quiz.slug)}`,
  };

  return (
    <article className="w-full max-w-2xl px-2 sm:px-6 py-8">
      <nav className="mb-8 text-sm">
        <Link href={tutorialHref} className="underline hover:opacity-80">
          {tu.quizBack}
        </Link>
      </nav>

      <header className="mb-10">
        <h1 className="text-4xl font-bold mb-4">{quiz.title}</h1>
        <TutorialThemes locale={locale} tutorial={tutorial} className="mb-3" />
        <p className="text-lg">{quiz.description}</p>
        <p className="mt-3">
          {tu.quizTutorialLabel}:{" "}
          <Link href={tutorialHref} className="underline hover:opacity-80">
            {tutorial.title}
          </Link>
        </p>
      </header>

      {/* HTML comes from our own Markdown files in content/quizzes/<locale>/. */}
      {quiz.html.trim() && <div className="lesson mb-10" dangerouslySetInnerHTML={{ __html: quiz.html }} />}

      <Quiz
        slug={quiz.tutorial.pair}
        parts={quiz.parts}
        labels={{
          check: tu.quizCheck,
          checkTitle: tu.quizCheckTitle,
          retry: tu.quizRetry,
          retryTitle: tu.quizRetryTitle,
          chooseTitle: tu.quizChooseTitle,
          gapLabel: tu.quizGapLabel,
          correct: tu.quizCorrect,
          answerIs: tu.quizAnswerIs,
          capitals: tu.quizCapitals,
          score: tu.quizScore,
          unanswered: tu.quizUnanswered,
        }}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(quizJsonLd) }} />
    </article>
  );
}
