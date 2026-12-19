| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# tech-breaking-news
Tech breaking news digest focused on cybersecurity and data breaches. One-line summaries, newest first, linked to the original source.

**Live pages:**
- English: https://cpzjunior.github.io/tech-breaking-news/
- Português (Brasil): https://cpzjunior.github.io/tech-breaking-news/pt-br/

## How it works

- The news lives in `src/data/news.json`, shared by both pages. Each item has `date` (YYYY-MM-DD), `time` (HH:MM, Brasília time: the source's publish time, or the time it was found when the source shows none), `summary` (one line in English), `summary_pt` (one line in Brazilian Portuguese), `source` and `url` (the original article).
- The page groups items by date, newest first, and lists each day by time, newest first.
- UI texts for each language are in `src/i18n.js`.
- `npm test` checks the JSON: required fields, https links, no duplicate links, newest first.
- Every push to `main` runs the tests, builds the site with Astro and publishes it to GitHub Pages.

## Run locally

```sh
npm ci
npm test
npm run dev
```
