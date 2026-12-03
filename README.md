# Collas English

Source for [collasenglish.xyz](https://collasenglish.xyz), the website of English teacher Jose Collas.

Built with Next.js (App Router) and Tailwind CSS, exported as a static site and served by GitHub Pages from the `docs/` folder.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000 (Spanish) or http://localhost:3000/en/ (English).

The site is bilingual, Spanish first: Spanish pages are at `/`, `/about_jose/`, `/contact/`; English pages are the same paths under `/en/`.

- `app/_content/es/`, `app/_content/en/`: all page text, one folder per language and one file per section (`site`, `home`, `grammar`, `about`, `contact`). Spanish must have the same shape as English; edit text here
- `app/_components/`: shared page views (`HomeView`, `AboutView`, `ContactView`), header/footer (`SiteLayout`), nav with language switch, tracked WhatsApp/contact links
- `app/(es)/`, `app/(en)/en/`: routes for each language; each group has its own root layout (`<html lang>`)
- `app/_lib/i18n.ts`: locale paths, canonical and hreflang links
- `app/global-not-found.tsx`: bilingual 404 page

## Grammar guide

`/gramatica/` and `/en/grammar/` are a reference of grammar terms (word classes, nouns, comparison, verb forms, tenses, moods, phrases, clauses, sentences, questions, and English compared with Spanish), each with a short definition and an example. The text is in `grammar.outline` in `app/_content/es/grammar.ts` and `app/_content/en/grammar.ts`. Edit or add terms there; both files must have the same structure (the `Term` type in `app/_content/types.ts`).

Every part and term has a link, e.g. `/gramatica/#people-es-plural`, made from its text. To reword a term whose link you've shared, give it `id: "<old link>"` so the old link keeps working (and its term page keeps its URL).

## Term pages and tutorials

Written in Markdown and read by `app/_lib/sectionPages.ts` (rendered by `app/_components/SectionPageView.tsx`; the tutorials list by `TutorialsIndexView.tsx`):

- **Term pages:** `content/grammar/<locale>/terms/<link-name>.md`, published at `/gramatica/<link-name>/` and `/en/grammar/<link-name>/`. The file name is the term's link name in the guide (`present-simple`, `verbos-de-estado`). A term with a page gets a "Más información" / "Learn more" link in the guide. The page shows the term's definition and example from the guide, then its example sentences, then the Markdown, then the tutorials that cover it. Front matter: `description`, `examples` (required: a list of `sentence` plus `translation` on Spanish pages), `updated`. The Spanish and English pages of a term are matched by its place in the guide.
- **Tutorials:** their own section with a list page (`/tutoriales/`, `/en/tutorials/`, and "Tutoriales" / "Tutorials" in the header). Files are `content/tutorials/<locale>/<slug>.md`, published at `/tutoriales/<slug>/` and `/en/tutorials/<slug>/`. Front matter: `title`, `description`, `pair` (same in both languages), `terms` (link names of the grammar terms it covers, in that language), `levels` (one or more of `TUTORIAL_LEVELS` in `app/_content/types.ts`: `a1` to `c2`), `topics` (one or more of `TUTORIAL_TOPICS`, e.g. `free-time`, `shopping-and-selling`), optional `time` and `target` (target language), shown in the header under "Covers" (inline Markdown, e.g. *italics*), optional `watch` ("Watch out for": a list of `["*wrong*", "*right*"]` pairs, or a note as plain text; each sentence shows on its own line with ✗ or ✓ after it), optional `order`, `updated`. A tutorial is listed on the page of each term in `terms`, and links to those terms. Its levels and topics show as labels ("Level: A1 Beginner", "Topic: Free time"); their names and hover text are in `app/_content/<locale>/tutorials.ts`. To add a topic, add it to `TUTORIAL_TOPICS` and to both of those files.
- **Tutorial formats:** a grammar explanation (like present simple vs. continuous), or a full lesson in Jose's lesson-plan style (ESA: Engage, Study, Activate). The body starts with warm-up questions under the instruction "Answer each question in a full sentence." (no heading: many learners don't know the word "warm-up"), then `##` sections in this order: Grammar goal ("You will be able to…", then each rule with an example), Conversation goal, the ESA "Engage" stage, with no `##` heading because learners don't know the term: activity `### 1.` is titled like every other activity (`### 1. Rosa's restaurant`), then any description and the instruction "Read the conversation, then answer each question in a full sentence." (or "the text"), then the text or conversation and its questions; `### 2.` spots the grammar, the Practice stage, also with no `##` heading (too vague: the whole lesson is practice): short drills that continue the numbering from 3, `###` each, with an instruction and lettered items a) b) c), the Activate stage, also with no `##` heading (learners don't know the term) and the numbering still continuing (vocabulary, pronunciation, role-play, "Talk about you" questions), the wrap-up as the last numbered activity, "Check yourself" (Spanish "Compruébalo"; no "Wrap-up" heading), with check-yourself questions, then "**Remember:**" and key points. No homework and no review of a previous class. Lettered items are lines ending in a backslash (a line break). Spanish headings: Objetivo de gramática, Objetivo de conversación, "Lee la conversación (el texto) y luego responde cada pregunta en inglés, con una oración completa.", Compruébalo.

The build stops with a clear message if a file name or `terms` entry doesn't match a term in the guide. The sitemap, language switch and hreflang links include these pages automatically. Term pages have no exercises; tutorials have only short practice inside the lesson.

- **Quizzes (#11):** one per tutorial, `content/quizzes/<locale>/<tutorial-slug>.md` (named after its tutorial), published at `/tutoriales/<slug>/cuestionario/` and `/en/tutorials/<slug>/quiz/`. All quizzes are listed on their own page (`/cuestionarios/`, `/en/quizzes/`, and "Cuestionarios" / "Quizzes" in the header, which is also marked on a quiz page). The tutorial page ends with a box linking to it, and the tutorials list shows a "Haz el cuestionario" / "Take the quiz" link. Front matter: `title`, `description`, `updated`, and `parts`: a list of `{ instruction, questions }`. Each question has a `prompt` (inline Markdown) and an `answer`. With `options` (two or more), the learner picks a button and `answer` must be one of them; without, the prompt needs a gap `___` to type in, and `answer` can list every accepted answer (`["aren't", "are not"]`). Capital letters must be right (a capital only at the start of the sentence: `Have you ever been`, but `cities`), and a typed answer that is wrong only in its capitals gets a hint; extra spaces, curly apostrophes and end punctuation are ignored. Every question needs an `explain`: the rule behind the answer, shown after "Check answers" whether the learner got it right or wrong (the build stops if one is missing). The body is an optional intro. Spanish quizzes keep the English sentences and put instructions, situations and explanations in Spanish. The Quiz component (`app/_components/Quiz.tsx`) sends a GA4 `quiz_complete` event with the score.

To add a new section (e.g. themes, #10): add it to `SECTIONS` in `app/_lib/i18n.ts`, add its text (same shape as `grammar`) as a new file in `app/_content/en/` and `app/_content/es/`, include it in each folder's `index.ts` (typed as `SectionContent`), add a nav link in `NavLinks.tsx`, and add the index and `[slug]` routes in both route groups (copy the grammar ones).

To add a page, add its text as a new file in `app/_content/en/` and `app/_content/es/` (included in each `index.ts`), a view in `app/_components/`, a `page.tsx` in both route groups, and both URLs to `app/sitemap.ts`.

Static files (`robots.txt`, `CNAME`, Open Graph image) are in `public/`. `sitemap.xml` is generated from `app/sitemap.ts` (pages plus every term page and tutorial).

## Build and deploy

```bash
npm run build   # writes the static site to docs/
npm start       # serves docs/ locally to check the build
```

Commit the updated `docs/` folder and push to `main`; GitHub Pages serves it at collasenglish.xyz.

When a main page's text changes, update `PAGES_UPDATED` in `app/sitemap.ts`. Term pages and tutorials use their own `updated` date.

## Lint

```bash
npm run lint
```
