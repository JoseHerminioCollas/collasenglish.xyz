import type { Metadata } from "next";
import TutorialsIndexView from "../../../_components/TutorialsIndexView";
import { getDictionary } from "../../../_content";
import { TUTORIALS, pairAlternates } from "../../../_lib/i18n";

const { tutorials } = getDictionary("en");

export const metadata: Metadata = {
  title: tutorials.metaTitle,
  description: tutorials.metaDescription,
  alternates: pairAlternates("en", TUTORIALS),
};

export default function Page() {
  return <TutorialsIndexView locale="en" />;
}
