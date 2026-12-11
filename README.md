# Leucine site

**Live: https://yusufgunay-esq.github.io/leucine-site/** · Türkçe: [/tr/](https://yusufgunay-esq.github.io/leucine-site/tr/)

The public product page for **Leucine**, a local-first protein tracker for Android.
Two static pages, English and Turkish, served by GitHub Pages.

![The Open Graph card: "Protein, precisely." with three meals on a 0 to 5 g leucine scale](assets/img/og-en.png)

This repository holds **only** the marketing site: HTML, CSS, one small vanilla script,
the brand fonts and the store artwork. The application source lives in a private
repository and is not part of this repo.

## The idea

The page is built around the product's own gesture. A meal is written the way you would
text a friend, the card splits it into its parts, the protein number counts up, and the
leucine marker settles against the 2.5 to 3 g band. Three example entries can be replayed
with a click. The motion runs once, never blocks reading, and `prefers-reduced-motion`
skips straight to the resolved state.

Everything on the page is static HTML. The estimate card is written out in the markup,
so it reads correctly without JavaScript; the script only animates and re-renders on
click. There is no framework, no build step and no third-party request at runtime:
fonts are self-hosted, the only network calls are the two language pages themselves.

## Structure

| File | Role |
|---|---|
| `index.html` | English page. Metadata, `hreflang` pair, `SoftwareApplication` + `FAQPage` JSON-LD |
| `tr/index.html` | Turkish page. Same structure, Turkish copy and number formatting |
| `404.html` | Branded not-found page, `noindex` |
| `assets/css/site.css` | The app's own design tokens (leaf green `#3F6A3A` on warm paper, Plus Jakarta Sans with Newsreader for display), light and dark, and the layout |
| `assets/js/site.js` | Scroll reveals, the header hairline, the meal resolver |
| `assets/fonts/` | Self-hosted WOFF2 subsets, `latin` + `latin-ext` so Turkish glyphs are correct |
| `assets/img/` | Store artwork re-encoded to WebP (two widths each), icons, the two OG cards |
| `assets/og.html`, `assets/og-tr.html` | Render sources for the 1200x630 Open Graph cards (`noindex`, not pages) |
| `assets/mk-og-tr.cjs`, `assets/mk-srcset.cjs`, `assets/mk-trim-fonts.cjs` | Small helpers that regenerate the Turkish OG card, the gallery `srcset` pairs, and the font subset list |
| `llms.txt`, `sitemap.xml`, `robots.txt`, `site.webmanifest` | Discovery for search engines and AI assistants |

## Work on it

Plain files, no dependencies. Preview locally with any static server:

```bash
npx serve .
```

Rules worth keeping:

- Every claim on the page is true in the app today. The copy follows the Google Play
  listing; a feature that is not shipped does not appear here.
- Motion uses `transform` and `opacity` only, with a `prefers-reduced-motion` path for
  every animated state.
- Both languages change together. If you edit a section in `index.html`, edit its twin in
  `tr/index.html`.
- Turkish is a test case, not a translation: check `ı İ ş ğ ç ö ü` on a real screen, and
  remember `text-transform: uppercase` is language aware (in `lang="tr"` it turns
  "Leucine" into "LEUCÎNE"). Brand strings are written in capitals instead of transformed.
- The design tokens in `site.css` mirror the app's `:root` block. Change them in both
  places or the site stops looking like the product.

## Publishing

The site is published from the `main` branch root by GitHub Pages. Push and it is live;
the build is a straight copy of the repository, so `.nojekyll` matters.

If the site moves to its own domain, update the canonical URL, the `hreflang` pairs, the
Open Graph URLs, `sitemap.xml` and `llms.txt` in the same commit, and re-point the GitHub
Pages custom domain. The IndexNow key file at the root (`<key>.txt`) should be re-pinged
after a domain move.

## Checks

Rendered in a real browser (Playwright, 1440 desktop and a throttled 390 phone), the live
page measures: zero serious axe findings, CLS 0.001 on desktop and 0 on the phone, LCP
about 1.0 s desktop and 1.3 s on a slow 4G profile, no horizontal overflow, no primary
target under 44 px.

Two things the machine checkers flag on purpose, so nobody "fixes" them by inventing data:

- `assets/og.html` and `assets/og-tr.html` are render sources for the Open Graph cards.
  They are `noindex` helpers, not pages, so missing canonical/OG/JSON-LD on them is expected.
- The JSON-LD has no `aggregateRating` and no Play `sameAs` link, because the app is in
  closed testing with no public listing. Both go in the day the listing is public. Never
  add a rating that no one gave.

## License

Site text and artwork © 2026 Yusuf Günay. All rights reserved.
The fonts are used under the SIL Open Font License: Newsreader and Plus Jakarta Sans.
Contact: get.leucine@gmail.com
