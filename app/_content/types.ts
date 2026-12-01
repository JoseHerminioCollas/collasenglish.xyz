// Shapes shared by the content files.

/** One term in a section's outline (e.g. the grammar guide). */
export type Term = {
  term: string;
  definition: string;
  example: string;
  /** Optional bulleted lists under the term, e.g. kinds of prepositions. */
  groups?: { label: string; words: string }[];
  /**
   * Fixed link name (the part after # in the URL). Without it, the link is
   * made from the term ("People is plural" -> people-is-plural). Before
   * rewording a term whose link you've shared, set id to the old link name
   * so the shared links keep working.
   */
  id?: string;
};

export type OutlinePart = {
  title: string;
  intro: string;
  items: Term[];
  /** Fixed link name for the part; see Term.id. */
  id?: string;
};

/** Text for a section like the grammar guide (lesson themes #10 later). */
export type SectionContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  outline: OutlinePart[];
  contentsTitle: string;
  backToContents: string;
  backToContentsTitle: string;
  /** Hover text for the copy-link button; {term} is replaced. */
  copyLink: string;
  linkCopied: string;
  linkCopyFailed: string;
  /** Link from a term in the guide to its own page (only for terms that have one). */
  learnMore: string;
  /** Hover text for that link; {term} is replaced. */
  learnMoreTitle: string;
  /** Term pages: link back to the guide. */
  backToIndex: string;
  /** Term page: heading over its example sentences. */
  examplesTitle: string;
  /** Term page: heading over its tutorials. */
  tutorialsTitle: string;
};

/** Text for the tutorials list page and the tutorial pages. */
export type TutorialsContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Label before the grammar terms a tutorial covers. */
  covers: string;
  /** Tutorial page: link back to the list. */
  backToIndex: string;
};
