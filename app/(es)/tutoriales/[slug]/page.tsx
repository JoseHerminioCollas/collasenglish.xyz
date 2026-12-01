import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionPageView from "../../../_components/SectionPageView";
import { pairAlternates, tutorialPath } from "../../../_lib/i18n";
import { getTutorial, getTutorialCounterpart, getTutorials } from "../../../_lib/sectionPages";

// A tutorial, from content/tutorials/es/<slug>.md.
const LOCALE = "es";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTutorials(LOCALE).map((tutorial) => ({ slug: tutorial.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tutorial = getTutorial(LOCALE, (await params).slug);
  if (!tutorial) return {};
  const other = getTutorialCounterpart(tutorial);
  const own = tutorialPath(LOCALE, tutorial.slug);
  return {
    title: `${tutorial.title} | Collas English`,
    description: tutorial.description,
    alternates: other
      ? pairAlternates(LOCALE, { es: own, en: tutorialPath("en", other.slug) })
      : { canonical: own },
  };
}

export default async function Page({ params }: Props) {
  const tutorial = getTutorial(LOCALE, (await params).slug);
  if (!tutorial) notFound();
  return <SectionPageView page={tutorial} />;
}
