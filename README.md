# Collas English

Source for [collasenglish.xyz](https://collasenglish.xyz), the website of English teacher Jose Collas.

Built with Next.js (App Router) and Tailwind CSS, exported as a static site and served by GitHub Pages from the `docs/` folder.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000. Pages live in `app/`:

- `app/page.tsx`: home
- `app/about_jose/page.tsx`: about
- `app/contact/page.tsx`: contact (embedded Google Form)
- `app/layout.tsx`: header, footer, site-wide metadata and analytics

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
