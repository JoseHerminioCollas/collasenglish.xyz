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
  /** The section's mind map page (only grammar has one). */
  map?: SectionMapContent;
};

/** One item of the sub menu: its name, hover text as a link, and hover text when it's the current page. */
export type SectionView = { name: string; title: string; currentTitle: string };

/** Text for a section's mind map page, e.g. /en/grammar/map/. */
export type SectionMapContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Describes the section; hover text of the map's root and the SVG's description. */
  intro: string;
  /** The centre node of the map. */
  root: string;
  /** The sub menu under the main menu on the section's pages (SectionSubNav). */
  views: {
    /** Accessible name of the sub menu. */
    label: string;
    guide: SectionView;
    map: SectionView;
  };
};

/** Language levels (CEFR) a tutorial can have, set in its `levels` front matter. */
export const TUTORIAL_LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type TutorialLevel = (typeof TUTORIAL_LEVELS)[number];

/**
 * Topics a tutorial can have, set in its `topics` front matter. To add one,
 * add it here and give it a name and hover text in both tutorials.ts files.
 */
export const TUTORIAL_TOPICS = [
  "daily-life",
  "home-and-neighborhood",
  "free-time",
  "travel-and-vacations",
  "restaurants-and-food",
  "shopping-and-selling",
  "work",
] as const;
export type TutorialTopic = (typeof TUTORIAL_TOPICS)[number];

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
  /** Label before a tutorial's levels. */
  levelsLabel: string;
  /**
   * Each level's label; what it means (hover text on the label, and the
   * levels section of the list page); and who should start there.
   */
  levels: Record<TutorialLevel, { name: string; title: string; start: string }>;
  /** Labels for a lesson's points in the tutorial header (front matter time, target, watch). */
  timeLabel: string;
  targetLabel: string;
  watchLabel: string;
  /** Label before a tutorial's topics. */
  topicsLabel: string;
  /** Each topic's label, and hover text that explains it. */
  topics: Record<TutorialTopic, { name: string; title: string }>;
  /** List page: section that explains the levels and where to start. */
  levelsTitle: string;
  /** Hover text on the levels title, which opens and closes the section. */
  levelsToggle: string;
  levelsIntro: string;
  /** Advice for readers who don't know their level, then a link to the contact page. */
  levelsNotSure: string;
  levelsNotSureLink: string;
  /** Tutorial page: box at the end that links to its quiz; also the link on the list page. */
  quizTitle: string;
  quizInvite: string;
  quizLink: string;
  /** Hover text for links to a quiz. */
  quizLinkTitle: string;
  /** Quiz page: link back to its tutorial, and the label before the tutorial's name. */
  quizBack: string;
  quizTutorialLabel: string;
  /** Quiz page: buttons, with hover text. */
  quizCheck: string;
  quizCheckTitle: string;
  quizRetry: string;
  quizRetryTitle: string;
  /** Hover text on a choice button; {option} is replaced. */
  quizChooseTitle: string;
  /** Accessible name of a gap; {item} is the question's letter. */
  quizGapLabel: string;
  /** Feedback after checking. */
  quizCorrect: string;
  quizAnswerIs: string;
  /** Shown when a typed answer is wrong only because of capital letters. */
  quizCapitals: string;
  /** Score; {score} and {total} are replaced. */
  quizScore: string;
  /** Shown before checking if some questions have no answer; {count} is replaced. */
  quizUnanswered: string;
  /** Quizzes list page (/cuestionarios/, /en/quizzes/). */
  quizzesMetaTitle: string;
  quizzesMetaDescription: string;
  quizzesH1: string;
  quizzesIntro: string;
  /** Number of questions in a quiz; {count} is replaced. */
  quizQuestions: string;
};
