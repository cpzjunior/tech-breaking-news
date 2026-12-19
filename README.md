# tech-breaking-news
Tech breaking news digest focused on cybersecurity and data breaches. One-line summaries, newest first, linked to the original source.

**Live page:** https://cpzjunior.github.io/tech-breaking-news/

## How it works

- The news lives in `src/data/news.json`. Each item has `date` (YYYY-MM-DD), `time` (HH:MM, Brasília time: the source's publish time, or the time it was found when the source shows none), `summary` (one line), `source` and `url` (the original article).
- The page groups items by date, newest first, and lists each day by time, newest first.
- `npm test` checks the JSON: required fields, https links, no duplicate links, newest first.
- Every push to `main` runs the tests, builds the site with Astro and publishes it to GitHub Pages.

## Run locally

```sh
npm ci
npm test
npm run dev
```
