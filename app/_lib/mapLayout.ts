// The options the grammar map (#22) passes to hierarchyLayout.ts, the layout
// copied from d3-strategy. The layout never measures the page, so `measure`
// sizes each label from Geist's character widths, at build time.
import { DEFAULT_WIDTH, GEIST_WIDTHS } from "./geistWidths";
import type { HierarchyLayoutOptions, Kind } from "./hierarchyLayout";

/**
 * Font size of the parts and terms in SVG units; the root's is 1.25 times
 * larger. The SVG scales to the page width, so what matters is how much of
 * the width the text gets.
 */
export const MAP_FONT_SIZE = 16;

/** Bold text is wider than regular: Geist bold (root) and semibold (parts) vs. regular. */
const WEIGHT: Record<Kind, number> = { root: 1.08, branch: 1.06, leaf: 1 };

/** Width of a label in SVG units, from Geist Regular's widths and the label's weight. */
export function measure(text: string, fontSize: number, kind: Kind): number {
  let em = 0;
  for (const ch of text) em += GEIST_WIDTHS[ch] ?? DEFAULT_WIDTH;
  return em * fontSize * WEIGHT[kind];
}

/** The layout's options: part labels longer than 9 em wrap onto two lines. */
export const MAP_LAYOUT: HierarchyLayoutOptions = {
  fontSize: MAP_FONT_SIZE,
  wrapWidth: 9,
  measure,
};
