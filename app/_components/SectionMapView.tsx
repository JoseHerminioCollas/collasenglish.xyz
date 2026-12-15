import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "../_content";
import { sectionPath, type Locale, type Section } from "../_lib/i18n";

/**
 * A section's mind map page (#22). For now only its title and intro: the
 * map itself is drawn from d3-strategy's hierarchyLayout.ts in a later step.
 */
export default function SectionMapView({ section, locale }: { section: Section; locale: Locale }) {
  const g = getDictionary(locale)[section];
  if (!g.map) notFound();
  const t = g.map;

  return (
    <div className="w-full max-w-3xl flex flex-col gap-6 px-2 sm:px-6 pb-8">
      <h1 className="text-3xl font-bold">{t.h1}</h1>
      <p>{t.intro}</p>
      <p>
        <Link href={sectionPath(section, locale)} className="underline hover:opacity-80">
          {t.root}
        </Link>
      </p>
    </div>
  );
}
