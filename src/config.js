// The only configuration to edit in a fork.
export const CONFIG = {
  name: 'Tech Breaking News', // site name, in the page title and heading
  author: 'Carlos Zanoveli', // your name, in the footer and the back link

  // Back link at the top of the page: one address, one per language, or null to remove it.
  home: {
    en: 'https://cpzjunior.github.io/',
    'pt-BR': 'https://cpzjunior.github.io/pt-br/',
  },

  // With null, the address comes from the repository on GitHub Pages.
  site: null, // only for your own domain, like 'https://news.example.com'
  base: null, // only if the site lives in a subfolder of your own domain, like '/news'
  repo: null, // only if the code is not in the repository that publishes the site
};

// No need to edit below this line.

/** Original project. In a fork, the footer keeps the credit and the link to it. */
export const ORIGIN = {
  repository: 'cpzjunior/tech-breaking-news',
  name: 'tech-breaking-news',
  author: 'Carlos Zanoveli',
  repo: 'https://github.com/cpzjunior/tech-breaking-news',
};

/**
 * Works out the address of the site and the code.
 * - repository: "owner/name", given by GitHub Actions; outside it, the original project applies
 */
export function resolveAddress(config, repository = ORIGIN.repository) {
  const [owner, name] = repository.split('/');
  const pagesHost = `${owner.toLowerCase()}.github.io`;
  // A repository named user.github.io is published at the root.
  const pagesBase = name.toLowerCase() === pagesHost ? '/' : `/${name}`;

  const site = (config.site ?? `https://${pagesHost}`).replace(/\/+$/, '');
  const ownDomain = !new URL(site).hostname.endsWith('.github.io');
  const same = repository.toLowerCase() === ORIGIN.repository;
  const repo = config.repo ?? (same ? ORIGIN.repo : `https://github.com/${repository}`);
  return {
    site,
    base: config.base ?? (ownDomain ? '/' : pagesBase),
    repo,
    isFork: repo.toLowerCase() !== ORIGIN.repo,
  };
}

/** Fields a fork has not customized yet. */
export function pendingFields(config, { isFork }) {
  if (!isFork) return [];
  const originHost = `${ORIGIN.repository.split('/')[0]}.github.io`;
  return [
    config.author === ORIGIN.author && 'author',
    JSON.stringify(config.home ?? '').includes(originHost) && 'home',
  ].filter(Boolean);
}

export const ADDRESS = resolveAddress(CONFIG, process.env.GITHUB_REPOSITORY || undefined);
