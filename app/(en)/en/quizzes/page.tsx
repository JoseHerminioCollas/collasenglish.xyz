import type { Metadata } from "next";
import QuizzesIndexView from "../../../_components/QuizzesIndexView";
import { getDictionary } from "../../../_content";
import { QUIZZES, pairAlternates } from "../../../_lib/i18n";

const { tutorials } = getDictionary("en");

export const metadata: Metadata = {
  title: tutorials.quizzesMetaTitle,
  description: tutorials.quizzesMetaDescription,
  alternates: pairAlternates("en", QUIZZES),
};

export default function Page() {
  return <QuizzesIndexView locale="en" />;
}
