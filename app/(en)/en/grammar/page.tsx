import type { Metadata } from "next";
import SectionIndexView from "../../../_components/SectionIndexView";
import { getDictionary } from "../../../_content";
import { SECTIONS, pairAlternates } from "../../../_lib/i18n";

const { grammar } = getDictionary("en");

export const metadata: Metadata = {
  title: grammar.metaTitle,
  description: grammar.metaDescription,
  alternates: pairAlternates("en", SECTIONS.grammar),
};

export default function Page() {
  return <SectionIndexView section="grammar" locale="en" />;
}
