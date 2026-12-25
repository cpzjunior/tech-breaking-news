// Languages, routes and UI texts.
// English is served at the root. To bring pt-BR back in /pt-br/, add 'pt-BR' to LANGS.
import { CONFIG } from './config.js';

export const LANGS = ['en'];
export const DEFAULT_LANG = 'en';

const PREFIX = { en: '', 'pt-BR': 'pt-br' };

/** Path with the site's base path, like /tech-breaking-news/favicon.svg. */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

/** Path segment for the route (undefined for the root). */
export const routePath = (lang) => PREFIX[lang] || undefined;

/** Page URL with the site's base path, like /tech-breaking-news/pt-br/. */
export const pageUrl = (lang) => withBase(PREFIX[lang] ? `${PREFIX[lang]}/` : '');

/** Back link for the language: one address for all, one per language, or none. */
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
  'pt-BR': {
    intro: 'Cibersegurança, vazamentos de dados e outras notícias de tecnologia. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original.',
    timeNote: 'Horários de Brasília (UTC−3).',
    source: 'Fonte:',
    license: 'Licença MIT',
    sourceCode: 'Código-fonte',
    basedOn: 'Baseado em',
    by: 'de',
    summary: (item) => item.summary_pt,
  },
};
