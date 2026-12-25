// Routes and interface texts. Each region has a language; the texts below are per language.
import { CONFIG } from './config.js';
import { REGIONS } from './regions.js';

export { REGIONS };

/** Path with the site's base path, like /tech-breaking-news/favicon.svg. */
export const withBase = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;

/** Path segment for the route (undefined for the root). */
export const routePath = (region) => region.path || undefined;

/** Page URL with the site's base path, like /tech-breaking-news/pt-br/. */
export const pageUrl = (region) => withBase(region.path ? `${region.path}/` : '');

/** Back link for the language: one address for all, one per language, or none. */
export const homeUrl = (lang) => (typeof CONFIG.home === 'string' ? CONFIG.home : CONFIG.home?.[lang]);

export const T = {
  en: {
    regions: 'Region',
    categories: 'Category',
    all: 'All',
    timeNote: 'Times are Brasília time (UTC−3).',
    empty: 'No news yet.',
    source: 'Source:',
    license: 'MIT License',
    sourceCode: 'Source code',
    basedOn: 'Based on',
    by: 'by',
  },
  'pt-BR': {
    regions: 'Região',
    categories: 'Categoria',
    all: 'Todas',
    timeNote: 'Horários de Brasília (UTC−3).',
    empty: 'Nenhuma notícia ainda.',
    source: 'Fonte:',
    license: 'Licença MIT',
    sourceCode: 'Código-fonte',
    basedOn: 'Baseado em',
    by: 'de',
  },
};
