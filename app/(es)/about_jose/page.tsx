import type { Metadata } from "next";
import AboutView from "../../_components/AboutView";
import { getDictionary } from "../../_content";
import { pageAlternates } from "../../_lib/i18n";

const { about } = getDictionary("es");

export const metadata: Metadata = {
  title: about.metaTitle,
  description: about.metaDescription,
  alternates: pageAlternates("es", "/about_jose/"),
};

export default function Page() {
  return <AboutView locale="es" />;
}
