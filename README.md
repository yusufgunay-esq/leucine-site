<div align="center">

<img src="assets/img/icon-192.png" width="88" alt="Leucine: a two-leaf sprout on a forest green tile">

# LEUCINE

**Protein, precisely.**

A calm, local-first protein tracker for Android.

[**Open the site**](https://yusufgunay-esq.github.io/leucine-site/) · [Türkçe](https://yusufgunay-esq.github.io/leucine-site/tr/) · [Ask for a beta seat](mailto:get.leucine@gmail.com?subject=Leucine%20beta)

<img src="assets/img/og-en.png" alt="Protein, precisely: three meals on a 0 to 5 g leucine scale" width="760">

</div>

---

Most protein trackers count the day. **Leucine counts the meal.**

Tell it what you ate, the way you would text a friend. It splits the plate into its parts and
hands back the grams: protein, energy, and the leucine content of that meal against the
2.5 to 3 g range that research on muscle protein synthesis associates with starting the process.

- **Type it or snap it.** A sentence, up to four photos, Android share straight from the
  gallery, a barcode or a nutrition label. The meal comes back split into its parts.
- **Change anything.** Estimates are never final because a model said so. Scale a portion,
  edit protein or calories by hand, or write the correction as a sentence. You see what a
  meal would do to your day before you save it.
- **One number, then the week.** Daily protein against the target you set, grams remaining,
  streaks, Quick Add, weekday routines, home screen widgets, weekly insights.
- **Your body. Your data.** The food log lives on your phone and browsing works offline.
  No analytics SDK, no ad pixel, no data broker. Optional backup into a private folder in
  your own Google Drive, full JSON and CSV export, Health Connect when you want it.

Android 8.0 and newer. English and Turkish. Light and dark. A nutrition tracking tool,
not a medical device.

## Inside

<img src="assets/img/shot-1.webp" width="24%"> <img src="assets/img/shot-2.webp" width="24%"> <img src="assets/img/shot-3.webp" width="24%"> <img src="assets/img/shot-4.webp" width="24%">

## Try it

Leucine is in a closed test on Android. Write a line to
[get.leucine@gmail.com](mailto:get.leucine@gmail.com?subject=Leucine%20beta) and we will send
the link to join, then tell us what broke. There is no mailing list; the mail is the whole system.

## Türkçe

**Leucine**, Android için sakin ve yerel öncelikli bir protein takip uygulamasıdır. Ne yediğini
arkadaşına yazar gibi anlatırsın; uygulama tabağı parçalarına ayırır ve her öğünün proteinini
ve lösin eşiğini (yaklaşık 2,5 ile 3 gram) gösterir. Yemek kaydın telefonunda kalır: analitik
SDK'sı yok, reklam pikseli yok, veri simsarı yok. Uygulama kapalı testte; katılmak için
[get.leucine@gmail.com](mailto:get.leucine@gmail.com?subject=Leucine%20beta) adresine bir satır yaz.

---

## This repository

The public product page: two static pages, English and Turkish, served from the `main` branch
root by GitHub Pages. It holds **only** the site: HTML, CSS, one small vanilla script, the
brand fonts and the store artwork. The application source lives in a private repository.

| Path | Role |
|---|---|
| `index.html` | English page: metadata, `hreflang` pair, `SoftwareApplication` + `FAQPage` JSON-LD |
| `tr/index.html` | Turkish page, same structure, Turkish copy and number formatting |
| `404.html` | Branded not-found page, `noindex` |
| `assets/css/site.css` | The app's own design tokens (leaf green `#3F6A3A` on warm paper, Plus Jakarta Sans with Newsreader for display), light and dark, and the layout |
| `assets/js/site.js` | Scroll reveals, the header hairline, the hero's meal resolver |
| `assets/fonts/` | Self-hosted WOFF2 subsets, `latin` + `latin-ext` so Turkish glyphs are correct |
| `assets/img/` | Store artwork as WebP at two widths, icons, the two 1200x630 OG cards |
| `assets/og.html`, `assets/og-tr.html` | Render sources for the OG cards (`noindex`, not pages) |
| `assets/mk-*.cjs` | Helpers that regenerate the Turkish OG card, the gallery `srcset` pairs, the font list |
| `llms.txt`, `sitemap.xml`, `robots.txt`, `site.webmanifest` | Discovery for search engines and AI assistants |

**The page is its own argument.** A meal is written, the card splits it, the protein counts up
and the leucine marker settles against the 2.5 to 3 g band. The motion runs once, and
`prefers-reduced-motion` skips to the resolved state. Everything is static HTML: the estimate
card is written in the markup, so it reads correctly without JavaScript, and the script only
animates and re-renders on click. No framework, no build step, no third-party request.

### Work on it

```bash
npx serve .
```

- Every claim on the page is true in the app today. Copy follows the Google Play listing;
  nothing ships here before it ships there.
- Motion uses `transform` and `opacity` only, with a reduced-motion path for every state.
- Both languages change together. Edit `index.html` and `tr/index.html` in the same commit.
- Turkish is a test case, not a translation: check `ı İ ş ğ ç ö ü` on a real screen, and
  remember `text-transform: uppercase` is language aware (in `lang="tr"` it turns "Leucine"
  into "LEUCÎNE"). Brand strings are written in capitals instead of transformed.
- `site.css` tokens mirror the app's `:root` block. Change them in both places.

### Checks

Rendered in a real browser (1440 desktop and a throttled 390 phone): zero serious axe findings,
CLS 0.001 desktop and 0 phone, LCP about 1.0 s and 1.3 s on slow 4G, no horizontal overflow,
no primary target under 44 px.

Two warnings are deliberate, so nobody "fixes" them by inventing data:

- `assets/og.html` and `assets/og-tr.html` are render sources, `noindex`, not pages; missing
  canonical/OG/JSON-LD on them is expected.
- The JSON-LD carries no `aggregateRating`, and `sameAs` points at this repository rather than
  a store listing, because the app is in closed testing with no public listing yet. Both change
  the day the listing is public. Never add a rating that no one gave.

### Publishing

GitHub Pages publishes the `main` branch root; push and it is live. If the site moves to its own
domain, update the canonical URL, the `hreflang` pairs, the Open Graph URLs, `sitemap.xml` and
`llms.txt` in the same commit, then re-ping the IndexNow key file at the root.

## License

Site text and artwork © 2026 Yusuf Günay. All rights reserved.
Fonts: Newsreader and Plus Jakarta Sans, SIL Open Font License.
Contact: get.leucine@gmail.com
