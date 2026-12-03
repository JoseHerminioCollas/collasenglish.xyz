import type { Metadata } from "next";
import { notFound } from "next/navigation";
import QuizView from "../../../../../_components/QuizView";
import { pairAlternates, quizPath } from "../../../../../_lib/i18n";
import { getQuiz, getQuizCounterpart, getQuizzes } from "../../../../../_lib/sectionPages";

// A tutorial's quiz, from content/quizzes/en/<slug>.md.
const LOCALE = "en";

export const dynamicParams = false;

export function generateStaticParams() {
  return getQuizzes(LOCALE).map((quiz) => ({ slug: quiz.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const quiz = getQuiz(LOCALE, (await params).slug);
  if (!quiz) return {};
  const other = getQuizCounterpart(quiz);
  const own = quizPath(LOCALE, quiz.slug);
  return {
    title: `${quiz.title} | Collas English`,
    description: quiz.description,
    alternates: other
      ? pairAlternates(LOCALE, { en: own, es: quizPath("es", other.slug) })
      : { canonical: own },
  };
}

export default async function Page({ params }: Props) {
  const quiz = getQuiz(LOCALE, (await params).slug);
  if (!quiz) notFound();
  return <QuizView quiz={quiz} />;
}
