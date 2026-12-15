// Server-only: a section's mind map (#22) as a tree, the data shape that
// d3-strategy's hierarchy map layout takes (TreeNode, in shapes.ts, copied
// unchanged from d3-strategy).
import { getDictionary } from "../_content";
import { makeAnchors } from "./anchors";
import { sectionPath, termPath, type Locale, type Section } from "./i18n";
import { getTermPages } from "./sectionPages";
import type { TreeNode } from "./shapes";

/** "Sustantivo (noun)" -> "Sustantivo": the map shows the term in the page's language. */
const shortName = (term: string) => term.replace(/\s*\(.*?\)/, "");

/**
 * The section's map as a tree: the root links to the section's guide, each
 * part to its place in the guide, and each term to its own page (or its
 * place in the guide if it has none). Descriptions are the hover text.
 */
export function getSectionTree(section: Section, locale: Locale): TreeNode | undefined {
  const g = getDictionary(locale)[section];
  if (!g.map) return undefined;
  const anchors = makeAnchors(g.contentsTitle, g.outline);
  const pages = new Set(getTermPages(section, locale).map((page) => page.slug));
  const index = sectionPath(section, locale);

  return {
    name: g.map.root,
    href: index,
    description: g.map.intro,
    children: g.outline.map((part, i) => ({
      name: part.title,
      href: `${index}#${anchors.parts[i].id}`,
      description: part.intro,
      children: part.items.map((item, j) => {
        const slug = anchors.parts[i].items[j];
        return {
          name: shortName(item.term),
          href: pages.has(slug) ? termPath(section, locale, slug) : `${index}#${slug}`,
          description: item.definition,
        };
      }),
    })),
  };
}
