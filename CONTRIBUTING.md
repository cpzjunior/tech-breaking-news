| 🇺🇸 [en](CONTRIBUTING.md) | 🇧🇷 [pt-BR](CONTRIBUTING.pt-BR.md) |
|---|---|

# Contributing

Thank you for your interest in contributing to Tech Breaking News!

Corrections to summaries and translations, news suggestions, and fixes to the site are welcome.

## How to contribute

1. Fork the repository.
2. Create a branch for your contribution.
3. Make your changes.
4. Submit a Pull Request to the `main` branch.
5. Wait for the review.

For larger changes to the site, open an Issue before starting work.

## Guidelines

- **Suggest a news item:** open an Issue with the link to the original article. Prefer the outlet that broke the story or the company's own statement over a copy of it.
- **Correct a news item:** open an Issue or a Pull Request that changes the item in [`src/data/news.json`](src/data/news.json), and explain what was wrong, with the link that shows it.
- Each item keeps one line in `summary` and in `summary_pt`, written in your own words, never copied from the article. State claims as the source's, not as facts.
- Keep the list newest first, with Brasília time, and don't add a link or a story that is already there.
- Update the interface texts and the documentation in both languages. If you don't speak one of them, say so in the Pull Request.
- The page has no JavaScript and loads nothing from other sites. Do not loosen the Content Security Policy.
- Avoid new dependencies. If one is essential, explain why in an Issue first.

Run the tests and the build before submitting:

```bash
npm test
npm run build
```

## Pull Requests

Every Pull Request must include:

- A clear and descriptive title.
- A description of the purpose and changes made.
- Tests performed, when applicable.

Never include real tokens, keys, or personal data in Issues, tests, or screenshots.

## Security issues

Do not open a public Issue for a vulnerability. Report it in private, in the repository's **Security** tab, under **Report a vulnerability**.

Include the affected page, the steps to reproduce, and what an attacker could do. Use made-up data.

## Licensing

By contributing, you agree that your contribution will be distributed under the [MIT License](LICENSE).

Make sure you have the necessary rights to the content you submit.

## Code of Conduct

Maintain a respectful, collaborative, and constructive attitude. Everyone is welcome, regardless of their technical experience.
