import type { Metadata } from "next";
import ContactView from "../../_components/ContactView";
import { getDictionary } from "../../_content";
import { pageAlternates } from "../../_lib/i18n";

const { contact } = getDictionary("es");

export const metadata: Metadata = {
  title: contact.metaTitle,
  description: contact.metaDescription,
  alternates: pageAlternates("es", "/contact/"),
};

export default function Page() {
  return <ContactView locale="es" />;
}
