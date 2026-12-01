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

`/gramatica/` and `/en/grammar/` are a reference of grammar terms (word classes, nouns, comparison, verb forms, tenses, moods, phrases, clauses, sentences, questions, and English compared with Spanish), each with a short definition and an example. The text is in `grammar.outline` in `app/_content/es/grammar.ts` and `app/_content/en/grammar.ts`. Edit or add terms there; both files must have the same structure.

## Lesson pages (not used yet)

The site can also publish lesson pages written in Markdown (`app/_lib/lessons.ts`, `app/_components/LessonView.tsx`). Files go in `content/<section>/<locale>/<slug>.md`, with front matter `title`, `description`, `pair` (same in both languages), `topic`, optional `order`, and `updated`. To publish them for a section, add a `[slug]/page.tsx` route in both route groups that uses `getLessons`/`getLesson` and `LessonView`. The sitemap, language switch and hreflang links already include lessons.

To add a new section (e.g. themes, #10): add it to `SECTIONS` in `app/_lib/i18n.ts`, add its text (same shape as `grammar`) as a new file in `app/_content/en/` and `app/_content/es/`, include it in each folder's `index.ts`, a nav link in `NavLinks.tsx`, and an index route in both route groups (copy the grammar ones).

To add a page, add its text as a new file in `app/_content/en/` and `app/_content/es/` (included in each `index.ts`), a view in `app/_components/`, a `page.tsx` in both route groups, and both URLs to `app/sitemap.ts`.

Static files (`robots.txt`, `CNAME`, Open Graph image) are in `public/`. `sitemap.xml` is generated from `app/sitemap.ts` (pages plus every lesson).

## Build and deploy

```bash
npm run build   # writes the static site to docs/
npm start       # serves docs/ locally to check the build
```

Commit the updated `docs/` folder and push to `main`; GitHub Pages serves it at collasenglish.xyz.

When a main page's text changes, update `PAGES_UPDATED` in `app/sitemap.ts`. Lessons use their own `updated` date.

## Lint

```bash
npm run lint
```
