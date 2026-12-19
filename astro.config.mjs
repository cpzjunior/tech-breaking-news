import { defineConfig } from 'astro/config';
import { ADDRESS, CONFIG, pendingFields } from './src/config.js';

const pending = pendingFields(CONFIG, ADDRESS);
if (pending.length) {
  // On GitHub Actions, this format shows up as a warning in the deploy summary.
  const prefix = process.env.GITHUB_ACTIONS ? '::warning file=src/config.js::' : '';
  console.log(`${prefix}This fork still uses the original project's values in src/config.js: ${pending.join(', ')}`);
}

export default defineConfig({
  site: ADDRESS.site,
  base: ADDRESS.base,
  trailingSlash: 'always',
  // Nothing inlined in the HTML: the CSP only accepts scripts and styles served as files by the site itself.
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
