import type { OutlinePart } from "../_content/types";

/**
 * Readable anchor from a heading or term, in the page's language:
 * "Sustantivo (noun)" -> "sustantivo", "Futuro con will" -> "futuro-con-will".
 * The bracketed English name on Spanish terms is left out.
 */
export function slugify(text: string): string {
  return text
    .replace(/\(.*?\)/g, "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Anchors for the contents, each part and each term. A part or term with a
 * fixed `id` uses it; others are made from their text. Duplicates get -2, -3…
 */
export function makeAnchors(contentsTitle: string, outline: OutlinePart[]) {
  const used = new Map<string, number>();
  const unique = (base: string) => {
    const n = (used.get(base) ?? 0) + 1;
    used.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  };
  // Fixed ids are claimed first, so a made-up anchor never takes one.
  for (const part of outline) {
    if (part.id) used.set(part.id, 1);
    for (const item of part.items) if (item.id) used.set(item.id, 1);
  }
  const contents = unique(slugify(contentsTitle));
  const parts = outline.map((part) => ({
    id: part.id ?? unique(slugify(part.title)),
    items: part.items.map((item) => item.id ?? unique(slugify(item.term))),
  }));
  return { contents, parts };
}
