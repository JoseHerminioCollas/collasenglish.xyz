import Link from "next/link";
import CopyLinkButton from "./CopyLinkButton";
import TermDetails from "./TermDetails";
import { getDictionary } from "../_content";
import { makeAnchors } from "../_lib/anchors";
import { termPath, type Locale, type Section } from "../_lib/i18n";
import { getTermPages } from "../_lib/sectionPages";

export default function SectionIndexView({
  section,
  locale,
}: {
  section: Section;
  locale: Locale;
}) {
  const g = getDictionary(locale)[section];
  const anchors = makeAnchors(g.contentsTitle, g.outline);
  const copyButton = (anchor: string, name: string) => (
    <CopyLinkButton
      anchor={anchor}
      title={g.copyLink.replace("{term}", name.replace(/\s*\(.*?\)/, ""))}
      copiedText={g.linkCopied}
      failedText={g.linkCopyFailed}
    />
  );

  // Terms that have their own page get a "Learn more" link.
  const termPages = new Set(getTermPages(section, locale).map((page) => page.slug));

  return (
    <div className="w-full max-w-3xl flex flex-col gap-12 px-2 sm:px-6 py-8">
      <section className="text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">{g.h1}</h1>
        <p className="text-lg">{g.intro}</p>
      </section>

      <nav id={anchors.contents} aria-labelledby="contents-title" className="scroll-mt-8">
        <h2 id="contents-title" className="text-2xl font-bold mb-4">
          {g.contentsTitle}
        </h2>
        <ol className="flex flex-col gap-4">
          {g.outline.map(({ title, items }, i) => (
            <li key={title}>
              <a href={`#${anchors.parts[i].id}`} className="font-semibold hover:underline">
                {i + 1}. {title}
              </a>
              <ol className="mt-1 pl-6 grid sm:grid-cols-2 gap-x-6">
                {items.map(({ term }, j) => (
                  <li key={term}>
                    <a href={`#${anchors.parts[i].items[j]}`} className="hover:underline">
                      {i + 1}.{j + 1} {term}
                    </a>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </nav>

      {g.outline.map(({ title, intro, items }, i) => (
        <section key={title} id={anchors.parts[i].id} className="anchor-target scroll-mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-b-2 border-foreground pb-2 mb-3">
            <h2 className="text-3xl font-bold">
              {i + 1}. {title} {copyButton(anchors.parts[i].id, title)}
            </h2>
            <a
              href={`#${anchors.contents}`}
              title={g.backToContentsTitle}
              className="text-sm underline hover:opacity-80"
            >
              {g.backToContents}
            </a>
          </div>
          <p className="mb-6 italic">{intro}</p>
          <dl className="flex flex-col gap-5">
            {items.map((item, j) => {
              const anchor = anchors.parts[i].items[j];
              return (
                <div
                  key={item.term}
                  id={anchor}
                  className="anchor-target scroll-mt-8 rounded-lg -mx-3 px-3 py-2"
                >
                  <dt className="font-bold text-lg">
                    {i + 1}.{j + 1} {item.term} {copyButton(anchor, item.term)}
                  </dt>
                  <TermDetails item={item} />
                  {termPages.has(anchor) && (
                    <dd className="pl-6 mt-2">
                      <Link
                        href={termPath(section, locale, anchor)}
                        title={g.learnMoreTitle.replace("{term}", item.term.replace(/\s*\(.*?\)/, ""))}
                        className="font-semibold underline hover:opacity-80"
                      >
                        {g.learnMore} →
                      </Link>
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </div>
  );
}
