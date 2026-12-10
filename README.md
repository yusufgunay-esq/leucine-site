# Leucine site

The public product page for **Leucine**, a local-first protein tracker for Android.
Two static pages, English and Turkish, served by GitHub Pages.

- English: `index.html`
- Turkish: `tr/index.html`

This repository holds **only** the marketing site: HTML, CSS, a small vanilla script,
the brand fonts and the store artwork. The application source lives in a private
repository and is not part of this repo.

## What the page is made of

| File | Role |
|---|---|
| `assets/css/site.css` | The app's own design tokens (leaf green `#3F6A3A` on warm paper, Plus Jakarta Sans with Newsreader for display), light and dark, plus the layout |
| `assets/js/site.js` | Scroll reveals, the header hairline, and the hero's meal resolver (three canned example entries, no network) |
| `assets/fonts/` | Self-hosted WOFF2 subsets, including the Turkish glyphs |
| `assets/img/` | Store artwork as WebP, icons |
| `llms.txt`, `sitemap.xml`, `robots.txt` | Discovery for search engines and AI assistants |

## Work on it

Plain files, no build step and no dependencies. Preview locally with any static server:

```bash
npx serve .
```

Editing rules worth keeping:

- Copy lives beside the app's own store text. A claim that is not true in the app does not
  belong on this page.
- Motion uses `transform` and `opacity` only, and every animated state has a
  `prefers-reduced-motion` fallback.
- Both languages change together. If you edit a section in `index.html`, edit its twin in
  `tr/index.html`.

## Publishing

The site is published from the `main` branch root by GitHub Pages. Push and it is live.
If the site moves to its own domain, update the canonical, `hreflang`, Open Graph URLs,
`sitemap.xml` and `llms.txt` in the same commit.

## Checks

Two things the machine checkers flag on purpose, so nobody "fixes" them by inventing data:

- `assets/og.html` and `assets/og-tr.html` are render sources for the Open Graph cards. They are
  `noindex` helpers, not pages, so missing canonical/OG/JSON-LD on them is expected.
- The JSON-LD has no `aggregateRating` and no Play `sameAs` link, because the app is in closed
  testing with no public listing. Both go in the day the listing is public. Never add a rating
  that no one gave.

## License

Site text and artwork © 2026 Yusuf Günay. All rights reserved. Contact: get.leucine@gmail.com.
