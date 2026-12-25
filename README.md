# tech-breaking-news

Tech breaking news digest focused on cybersecurity and data breaches. One-line summaries, newest first, linked to the original source: [cpzjunior.github.io/tech-breaking-news](https://cpzjunior.github.io/tech-breaking-news/).

## How it works

- The news lives in [`src/data/news.json`](src/data/news.json).
- The page groups items by date, newest first, and lists each day by time, newest first.
- Times are Brasília time (UTC−3): the time the source published the item.
- Every push to `main` runs the tests, builds the site with [Astro](https://astro.build) and publishes it to GitHub Pages.

## How the news is updated

Every 2 hours, the [Update news](.github/workflows/update-news.yml) workflow runs [`scripts/fetch-news.js`](scripts/fetch-news.js). The script reads the RSS feeds of The Hacker News, TechCrunch, Krebs on Security, SecurityWeek, The Record, Dark Reading and Help Net Security, and adds to `src/data/news.json` the items newer than the newest one already listed. It skips links already listed, sponsored items, events and webinars, and items dated in the future. A feed that fails is skipped and the others go on.

If the file changed, the workflow runs the tests, commits to `main` and starts the Deploy workflow. To run it now, use **Actions → Update news → Run workflow**.

Each item has these fields:

| Field | Content |
|---|---|
| `date` | Date, as `YYYY-MM-DD`. |
| `time` | Time, as `HH:MM`, in Brasília time. |
| `summary` | One line in English: the headline from the source's feed. |
| `source` | Name of the site that published the news. |
| `url` | Link to the original article, with `https`. |

New items go at the top of the file: `npm test` checks that the list is ordered newest first, that every field is filled in and that no link appears twice.

## Privacy you can check

- The page is static HTML and CSS. There is no server, analytics, cookies or JavaScript.
- A [Content Security Policy](src/layouts/Base.astro) allows only styles and images from the site itself and blocks scripts from anywhere else and network requests.
- Links to the original articles open in a new tab with `rel="noopener noreferrer"`, so the news sites don't learn which page sent you.

GitHub Pages hosts the site and, like any host, receives ordinary access data such as your IP address. The news sites you open have their own privacy policies.

## Use it on your own site

A fork publishes your own copy at `https://<your-user>.github.io/<repository>/`. The address is detected automatically.

1. Fork this repository. You can change its name: it becomes part of the address.
2. In the **Actions** tab, enable the workflows. GitHub disables them in forks.
3. In **Settings → Pages → Source**, choose **GitHub Actions**.
4. Edit [`src/config.js`](src/config.js) and replace `public/favicon.svg`.
5. Commit to `main`. The site is published in a few minutes. To publish again without changes, use **Actions → Deploy → Run workflow**.

| Field in `src/config.js` | What it changes |
|---|---|
| `name` | Site name, in the page title and heading. |
| `author` | Your name, in the footer and in the back link. |
| `home` | Back link at the top of the page: one address, or `null` to remove it. |
| `site`, `base`, `repo` | Leave `null`, except when using your own domain or another code repository. |

If `author` or `home` still have the original values, the deploy shows a warning.

### The news in a fork

A fork gets the news listed at the time of the fork and the Update news workflow, which runs once the workflows are enabled in the **Actions** tab. To choose other sources, edit `SOURCES` in [`scripts/fetch-news.js`](scripts/fetch-news.js). You can also add items to the top of `src/data/news.json` by hand, following the fields in [How the news is updated](#how-the-news-is-updated).

### Optional changes

- **Own domain:** fill in `site`, such as `https://news.example.com`, and set up the domain in **Settings → Pages**.
- **Updates:** use **Sync fork** on GitHub to receive fixes.

### Credit

The footer of a fork links to your code and to this project. The MIT License requires keeping the [`LICENSE`](LICENSE) file, with its copyright notice. Keeping the link in the footer is optional, but appreciated.

## Running locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev      # http://localhost:4321/tech-breaking-news/
npm test
npm run build    # output in dist/
```

## Structure

| Path | Description |
|---|---|
| `src/config.js` | Name, author, links, and address. |
| `src/data/news.json` | The news. |
| `src/i18n.js` | Route and every text in the interface. |
| `src/layouts/Base.astro` | Base HTML, metadata, security policy, and global styles. |
| `src/pages/[...path].astro` | The news page. |
| `scripts/fetch-news.js` | Reads the feeds and adds the new items to the news file. |
| `.github/workflows/` | Deploy, and the Update news schedule. |
| `tests/` | Tests of the news file, the feed script and the configuration. |

## Contributing

Suggestions and fixes are welcome, especially corrections to a news item. See the [contribution guide](CONTRIBUTING.md).

## License

[MIT](LICENSE)
