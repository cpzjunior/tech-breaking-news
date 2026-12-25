| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# tech-breaking-news

Tech breaking news digest in categories: cybersecurity, AI, innovation, crypto and fintech, in regions. One-line summaries, newest first, linked to the original source.

- **World**, in English, from international sources: [cpzjunior.github.io/tech-breaking-news](https://cpzjunior.github.io/tech-breaking-news/).
- **Brasil**, in Portuguese, from Brazilian sources: [cpzjunior.github.io/tech-breaking-news/pt-br](https://cpzjunior.github.io/tech-breaking-news/pt-br/).

Each region has its own sources and its own news. Nothing is translated: the headlines come in the language the sources publish them. The buttons at the top of the page switch between regions, and the buttons above the list filter it by category.

## How it works

- The regions, with their categories and sources, are in [`src/regions.js`](src/regions.js).
- The news of each region lives in `src/data/news/<region>.json`, like [`world.json`](src/data/news/world.json) and [`br.json`](src/data/news/br.json).
- Each page groups items by date, newest first, and lists each day by time, newest first.
- Times are Brasília time (UTC−3): the time the source published the item.
- Every push to `main` runs the tests, builds the site with [Astro](https://astro.build) and publishes it to GitHub Pages.

## How the news is updated

Every 4 hours, the [Update news](.github/workflows/update-news.yml) workflow runs [`scripts/fetch-news.js`](scripts/fetch-news.js). For each region, the script reads the RSS feeds of the sources of each category and adds to the region's file the items published in the last 24 hours whose link is not listed yet, with the category of the feed. So a source that publishes less often doesn't lose an item because another source published later. To look further back once, run the workflow by hand with a larger number of hours, like 48. It skips links already listed, sponsored items, events and webinars, and items dated in the future. A feed that fails is skipped and the others go on.

| Category | World | Brasil |
|---|---|---|
| Cybersecurity (Segurança) | The Hacker News, SecurityWeek, The Record, Dark Reading | Tecnoblog, Olhar Digital, Canaltech |
| AI (IA) | TechCrunch, MIT Technology Review, The Verge, Ars Technica | Tecnoblog, Olhar Digital, Canaltech |
| Innovation (Inovação) | MIT Technology Review, IEEE Spectrum, TechCrunch Startups, Engadget | MIT Technology Review Brasil, Startups.com.br, Convergência Digital |
| Crypto (Cripto) | Cointelegraph, Decrypt, The Block, Bitcoin Magazine | Cointelegraph Brasil, Livecoins |
| Fintech | TechCrunch, Payments Dive, PYMNTS | Finsiders Brasil |

The category of an item is the category of the feed it came from: there is no automatic classification. When the same link comes from two feeds, it stays in the first category of the list. Items listed before the categories existed have the category of their source when it is clear, and otherwise none: they only show under All.

A source can list `sections`: then only links whose path has one of those segments are kept, like `seguranca` in `https://olhardigital.com.br/2026/12/25/seguranca/...`. This splits general sites by section: Olhar Digital and Canaltech give security news and AI news from one download each. A source can also have `max`, the most new items it adds per run, for feeds that publish a lot.

If a file changed, the workflow runs the tests, commits to `main` and starts the Deploy workflow. To run it now, use **Actions → Update news → Run workflow**.

Each item has these fields:

| Field | Content |
|---|---|
| `date` | Date, as `YYYY-MM-DD`. |
| `time` | Time, as `HH:MM`, in Brasília time. |
| `summary` | One line: the headline from the source's feed, in the source's language. |
| `source` | Name of the site that published the news. |
| `url` | Link to the original article, with `https`. |
| `category` | Category `id` of the feed, like `ai`. Optional: an item without it only shows under All. |

New items go at the top of the file: `npm test` checks, for every region, that the list is ordered newest first, that every field is filled in, that the categories are the region's and that no link appears twice.

## Add a region

1. Add an entry to `REGIONS` in [`src/regions.js`](src/regions.js): `id`, the button `label`, `lang`, the page `path`, `name`, `intro` and `categories`, each with an `id`, a button `label` and its `sources`.
2. Create `src/data/news/<id>.json` with `[]`.
3. If the region's language is new, add its texts to `T` in [`src/i18n.js`](src/i18n.js) and, if `home` in [`src/config.js`](src/config.js) has one link per language, a link for it.
4. Run `npm test`. The tests say what is missing.

The next run of Update news fills the new page.

## Privacy you can check

- The pages are static HTML and CSS. There is no server, analytics or cookies. The only JavaScript is [`public/filter.js`](public/filter.js), a few lines that filter the list by category; without it the page shows everything.
- A [Content Security Policy](src/layouts/Base.astro) allows only scripts, styles and images from the site itself and blocks everything from other sites and network requests.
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
| `name` | Site name, in the page title and heading. The regions in `src/regions.js` use it, like `Tech Breaking News Brasil`. |
| `author` | Your name, in the footer and in the back link. |
| `home` | Back link at the top of the page: one address, one per language, or `null` to remove it. |
| `site`, `base`, `repo` | Leave `null`, except when using your own domain or another code repository. |

If `author` or `home` still have the original values, the deploy shows a warning.

### The news in a fork

A fork gets the news listed at the time of the fork and the Update news workflow, which runs once the workflows are enabled in the **Actions** tab. To choose other sources or regions, edit [`src/regions.js`](src/regions.js). With a single region, the buttons at the top are hidden. You can also add items to the top of a region's file by hand, following the fields in [How the news is updated](#how-the-news-is-updated).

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
| `src/regions.js` | The regions, with their page, language, categories and sources. |
| `src/data/news/` | The news, one file per region. |
| `src/i18n.js` | Routes and the interface texts of each language. |
| `src/layouts/Base.astro` | Base HTML, metadata, region buttons, security policy, and global styles. |
| `src/pages/[...path].astro` | The news page, built once for each region, with the category buttons. |
| `public/filter.js` | Filters the list by category, from the address, like `#ai`. |
| `scripts/fetch-news.js` | Reads the feeds and adds the new items to each region's file. |
| `.github/workflows/` | Deploy, and the Update news schedule. |
| `tests/` | Tests of the news files, the regions, the feed script and the configuration. |

## Contributing

Suggestions and fixes are welcome, especially corrections to a news item and new sources. See the [contribution guide](CONTRIBUTING.md).

## License

[MIT](LICENSE)
