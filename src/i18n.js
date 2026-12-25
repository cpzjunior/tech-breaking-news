// Language, route and UI texts. The site is in English, served at the root.
import { CONFIG } from './config.js';

export const LANGS = ['en'];
export const DEFAULT_LANG = 'en';

const PREFIX = { en: '' };

/** Path with the site's base path, like /tech-breaking-news/favicon.svg. */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

/** Path segment for the route (undefined for the root). */
export const routePath = (lang) => PREFIX[lang] || undefined;

/** Page URL with the site's base path, like /tech-breaking-news/. */
export const pageUrl = (lang) => withBase(PREFIX[lang] ? `${PREFIX[lang]}/` : '');

/** Back link: one address, or none. */
export const homeUrl = (lang) => (typeof CONFIG.home === 'string' ? CONFIG.home : CONFIG.home?.[lang]);

export const T = {
  en: {
    intro: 'Cybersecurity, data breaches and other tech news. One-line summaries, newest first, linked to the original source.',
    timeNote: 'Times are Brasília time (UTC−3).',
    source: 'Source:',
    license: 'MIT License',
    sourceCode: 'Source code',
    basedOn: 'Based on',
    by: 'by',
    summary: (item) => item.summary,
  },
};
