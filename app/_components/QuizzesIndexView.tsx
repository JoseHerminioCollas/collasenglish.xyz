import Link from "next/link";
import TutorialThemes from "./TutorialThemes";
import { getDictionary } from "../_content";
import { quizPath, tutorialPath, type Locale } from "../_lib/i18n";
import { getQuizzes } from "../_lib/sectionPages";

/** List of every quiz in one language, in the order of their tutorials. */
export default function QuizzesIndexView({ locale }: { locale: Locale }) {
  const tu = getDictionary(locale).tutorials;
  const quizzes = getQuizzes(locale);

  return (
    <div className="w-full max-w-3xl flex flex-col gap-10 px-2 sm:px-6 py-8">
      <section className="text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">{tu.quizzesH1}</h1>
        <p className="text-lg">{tu.quizzesIntro}</p>
      </section>

      <ul className="flex flex-col gap-5">
        {quizzes.map((q) => {
          const count = q.parts.reduce((n, part) => n + part.questions.length, 0);
          return (
            <li key={q.slug} className="border border-foreground/20 rounded-lg p-5">
              <Link
                href={quizPath(locale, q.slug)}
                title={tu.quizLinkTitle}
                className="block text-xl font-semibold mb-1 hover:underline"
              >
                {q.title}
              </Link>
              <TutorialThemes locale={locale} tutorial={q.tutorial} className="mb-2" />
              <p className="mb-2">{q.description}</p>
              <p className="text-sm">
                {tu.quizQuestions.replace("{count}", String(count))} · {tu.quizTutorialLabel}:{" "}
                <Link href={tutorialPath(locale, q.slug)} className="underline hover:opacity-80">
                  {q.tutorial.title}
                </Link>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
