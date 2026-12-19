| 🇺🇸 [en](README.md) | 🇧🇷 [pt-BR](README.pt-BR.md) |
|---|---|

# tech-breaking-news

Tech breaking news digest focused on cybersecurity and data breaches. One-line summaries, newest first, linked to the original source: [cpzjunior.github.io/tech-breaking-news](https://cpzjunior.github.io/tech-breaking-news/).

Also in Brazilian Portuguese: [cpzjunior.github.io/tech-breaking-news/pt-br](https://cpzjunior.github.io/tech-breaking-news/pt-br/).

## How it works

- The news lives in [`src/data/news.json`](src/data/news.json), shared by both pages, so the English and Portuguese pages always list the same items.
- The page groups items by date, newest first, and lists each day by time, newest first.
- Times are Brasília time (UTC−3): the source's publish time, or the time the item was found when the source shows none.
- Every push to `main` runs the tests, builds the site with [Astro](https://astro.build) and publishes it to GitHub Pages.

## How the news is updated

Several times a day, an automated routine run by the author, outside this repository, searches for recent tech news, skips links and stories already listed, writes the summaries in both languages and commits the new items to `src/data/news.json` on `main`. The commit triggers a new deploy.

Each item has these fields:

| Field | Content |
|---|---|
| `date` | Date, as `YYYY-MM-DD`. |
| `time` | Time, as `HH:MM`, in Brasília time. |
| `summary` | One-line summary in English. |
| `summary_pt` | One-line summary in Brazilian Portuguese. |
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
| `home` | Back link at the top of the page: one address, one per language, or `null` to remove it. |
| `site`, `base`, `repo` | Leave `null`, except when using your own domain or another code repository. |

If `author` or `home` still have the original values, the deploy shows a warning.

### The news in a fork

A fork gets the page and the news listed at the time of the fork, but not the automatic updates: they run outside this repository. To keep your page current, add items to the top of `src/data/news.json` by hand or with a script of your own, following the fields in [How the news is updated](#how-the-news-is-updated), and commit to `main`. **Sync fork** on GitHub also brings in the news added here since your fork.

### Optional changes

- **Own domain:** fill in `site`, such as `https://news.example.com`, and set up the domain in **Settings → Pages**.
- **English only:** remove `pt-BR` from `LANGS` in [`src/i18n.js`](src/i18n.js) and `summary_pt` from `FIELDS` in [`tests/news.test.js`](tests/news.test.js). Then items need only the English summary.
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
| `src/data/news.json` | The news, with the summaries in both languages. |
| `src/i18n.js` | Languages, routes, and every text in the interface. |
| `src/layouts/Base.astro` | Base HTML, metadata, language bar, security policy, and global styles. |
| `src/pages/[...path].astro` | The news page, built once for each language. |
| `tests/` | Tests of the news file and of the configuration. |

## Contributing

Suggestions and fixes are welcome, especially corrections to a summary or a translation. See the [contribution guide](CONTRIBUTING.md).

## License

[MIT](LICENSE)
