import type { Metadata } from "next";
import SectionIndexView from "../../_components/SectionIndexView";
import { getDictionary } from "../../_content";
import { SECTIONS, pairAlternates } from "../../_lib/i18n";

const { grammar } = getDictionary("es");

export const metadata: Metadata = {
  title: grammar.metaTitle,
  description: grammar.metaDescription,
  alternates: pairAlternates("es", SECTIONS.grammar),
};

export default function Page() {
  return <SectionIndexView section="grammar" locale="es" />;
}
