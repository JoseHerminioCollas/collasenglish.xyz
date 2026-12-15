import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "../_content";
import { sectionPath, type Locale, type Section } from "../_lib/i18n";
import { hierarchyLayout } from "../_lib/hierarchyLayout";
import { MAP_FONT_SIZE, MAP_LAYOUT } from "../_lib/mapLayout";
import { getSectionTree } from "../_lib/sectionTree";

/**
 * A section's mind map (#22): the root on top, curving down to one branch per part of the
 * guide and one leaf per term, each linking to the term's page. Wide screens
 * get the SVG map; narrow screens get the same tree as nested lists.
 * Hovering or focusing a branch tints its background (CSS only, see globals.css).
 */
export default function SectionMapView({ section, locale }: { section: Section; locale: Locale }) {
  const g = getDictionary(locale)[section];
  const tree = getSectionTree(section, locale);
  if (!g.map || !tree) notFound();
  const t = g.map;
  const index = sectionPath(section, locale);
  // D3 lays the map out here, at build time (copied from d3-strategy).
  const { root, groups, bounds } = hierarchyLayout(tree, MAP_LAYOUT);
  const viewBox = [
    -bounds.left,
    bounds.top,
    bounds.left + bounds.right,
    bounds.bottom - bounds.top,
  ].join(" ");
  const fs = MAP_FONT_SIZE;

  return (
    <div className="w-full flex flex-col items-center gap-10 pb-8">
      {/* The map's root node is the visible title; the h1 stays for search
          engines and screen readers. Hover text on every node describes it. */}
      <h1 className="sr-only">{t.h1}</h1>

      {/* 768px and wider: the SVG map (term text is about 12px at 768px and grows with the width). */}
      <svg
        viewBox={viewBox}
        className="section-map hidden md:block w-full h-auto"
        aria-labelledby="section-map-title section-map-desc"
      >
        <title id="section-map-title">{t.h1}</title>
        <desc id="section-map-desc">{t.intro}</desc>

        {groups.map(({ key, nodes: [branch, ...terms], box }) => (
          <g key={key} className="section-map-branch">
            {/* Background of the branch: tinted while hovered or focused (globals.css). */}
            <rect {...box} className="section-map-box" />
            <path d={branch.path} className="section-map-link" />
            {terms.map((term) => (
              <path key={term.key} d={term.path} className="section-map-link" />
            ))}

            <a href={branch.node.href} className="section-map-part">
              <title>{branch.node.description}</title>
              <rect
                x={branch.x - branch.width / 2}
                y={branch.y - branch.height / 2}
                width={branch.width}
                height={branch.height}
                rx={fs * 0.9}
              />
              <text x={branch.x} y={branch.y} textAnchor="middle" fontSize={fs}>
                {branch.lines.map((line) => (
                  <tspan
                    key={line.text}
                    x={branch.x}
                    y={branch.y + line.y}
                    dominantBaseline="central"
                  >
                    {line.text}
                  </tspan>
                ))}
              </text>
            </a>

            {terms.map((term) => (
              <a key={term.key} href={term.node.href} className="section-map-term">
                <title>{term.node.description}</title>
                <circle cx={term.x} cy={term.y} r={fs * 0.22} />
                <text
                  x={term.x + term.side * fs * 0.5}
                  fontSize={fs}
                  y={term.y}
                  textAnchor={term.side === 1 ? "start" : "end"}
                  dominantBaseline="central"
                >
                  {term.node.name}
                </text>
              </a>
            ))}
          </g>
        ))}

        {root && (
          <a href={index} className="section-map-root">
            <title>{root.node.description}</title>
            <rect
              x={-root.width / 2}
              y={root.y - root.height / 2}
              width={root.width}
              height={root.height}
              rx={root.height / 2}
            />
            <text
              x={0}
              y={root.y}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={root.fontSize}
            >
              {root.node.name}
            </text>
          </a>
        )}
      </svg>

      {/* Narrower than 768px: the same tree as nested lists. */}
      <nav aria-label={t.h1} className="md:hidden w-full max-w-3xl px-2 sm:px-6">
        <p className="mb-4">
          <Link href={index} title={tree.description} className="text-2xl font-bold hover:underline">
            {tree.name}
          </Link>
        </p>
        <ul className="flex flex-col gap-6 border-l-2 border-foreground/30 pl-4">
          {tree.children?.map((branch) => (
            <li key={branch.href}>
              <a
                href={branch.href}
                title={branch.description}
                className="inline-block rounded-full bg-foreground text-background font-semibold px-4 py-1 hover:opacity-80"
              >
                {branch.name}
              </a>
              <ul className="mt-2 ml-3 border-l border-foreground/30 pl-4 flex flex-col gap-1">
                {branch.children?.map((term) => (
                  <li key={term.href}>
                    <Link href={term.href!} title={term.description} className="underline hover:opacity-80">
                      {term.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

    </div>
  );
}
