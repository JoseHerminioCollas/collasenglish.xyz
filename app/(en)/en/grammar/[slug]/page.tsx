import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionPageView from "../../../../_components/SectionPageView";
import { getDictionary } from "../../../../_content";
import { pairAlternates, termPath } from "../../../../_lib/i18n";
import { getTermCounterpart, getTermPage, getTermPages } from "../../../../_lib/sectionPages";

// A term's own page, from content/grammar/en/terms/<link-name>.md.
const SECTION = "grammar";
const LOCALE = "en";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTermPages(SECTION, LOCALE).map((page) => ({ slug: page.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getTermPage(SECTION, LOCALE, (await params).slug);
  if (!page) return {};
  const other = getTermCounterpart(page);
  const own = termPath(SECTION, LOCALE, page.slug);
  return {
    title: `${page.item.term} | ${getDictionary(LOCALE)[SECTION].h1} | Collas English`,
    description: page.description,
    alternates: other
      ? pairAlternates(LOCALE, { en: own, es: termPath(SECTION, "es", other.slug) })
      : { canonical: own },
  };
}

export default async function Page({ params }: Props) {
  const page = getTermPage(SECTION, LOCALE, (await params).slug);
  if (!page) notFound();
  return <SectionPageView page={page} />;
}
