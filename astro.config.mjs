import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cpzjunior.github.io',
  base: '/tech-breaking-news/',
  trailingSlash: 'always',
  // Nothing inlined in the HTML: the CSP only accepts scripts and styles served as files by the site itself.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
