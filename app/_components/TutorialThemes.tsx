import { getDictionary } from "../_content";
import type { Locale } from "../_lib/i18n";
import type { Tutorial } from "../_lib/sectionPages";

/** A tutorial's levels and topics as labels, each with hover text that explains it. */
export default function TutorialThemes({
  locale,
  tutorial,
  className = "",
}: {
  locale: Locale;
  tutorial: Pick<Tutorial, "levels" | "topics">;
  className?: string;
}) {
  const tu = getDictionary(locale).tutorials;
  const rows = [
    { label: tu.levelsLabel, items: tutorial.levels.map((l) => tu.levels[l]) },
    { label: tu.topicsLabel, items: tutorial.topics.map((t) => tu.topics[t]) },
  ];
  return (
    <div className={`flex flex-col gap-1.5 text-sm ${className}`}>
      {rows.map(({ label, items }) => (
        <p key={label} className="flex flex-wrap items-center gap-2">
          <span>{label}:</span>
          {items.map(({ name, title }) => (
            <span key={name} title={title} className="border border-foreground/30 rounded-full px-3 py-0.5">
              {name}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
