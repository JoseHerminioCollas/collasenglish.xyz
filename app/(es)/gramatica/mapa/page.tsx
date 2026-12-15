import type { Metadata } from "next";
import SectionMapView from "../../../_components/SectionMapView";
import { getDictionary } from "../../../_content";
import { SECTION_MAPS, pairAlternates } from "../../../_lib/i18n";

// The grammar mind map (#22).
const { grammar } = getDictionary("es");

export const metadata: Metadata = {
  title: grammar.map?.metaTitle,
  description: grammar.map?.metaDescription,
  alternates: SECTION_MAPS.grammar && pairAlternates("es", SECTION_MAPS.grammar),
};

export default function Page() {
  return <SectionMapView section="grammar" locale="es" />;
}
