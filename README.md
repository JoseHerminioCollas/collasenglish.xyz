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

- `app/_content/es.ts`, `app/_content/en.ts`: all page text, one file per language (same shape; edit text here)
- `app/_components/`: shared page views (`HomeView`, `AboutView`, `ContactView`), header/footer (`SiteLayout`), nav with language switch, tracked WhatsApp/contact links
- `app/(es)/`, `app/(en)/en/`: routes for each language; each group has its own root layout (`<html lang>`)
- `app/_lib/i18n.ts`: locale paths, canonical and hreflang links
- `app/global-not-found.tsx`: bilingual 404 page

To add a page, add its text to both content files, a view in `app/_components/`, a `page.tsx` in both route groups, and both URLs to `public/sitemap.xml`.

Static files (`robots.txt`, `sitemap.xml`, `CNAME`, Open Graph image) are in `public/`.

## Build and deploy

```bash
npm run build   # writes the static site to docs/
npm start       # serves docs/ locally to check the build
```

Commit the updated `docs/` folder and push to `main`; GitHub Pages serves it at collasenglish.xyz.

When a page's content changes, update its `<lastmod>` date in `public/sitemap.xml`.

## Lint

```bash
npm run lint
```
