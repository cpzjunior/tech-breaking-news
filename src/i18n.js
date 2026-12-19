// Languages, routes and UI texts.
// English is served at the root; pt-BR lives in /pt-br/.

export const LANGS = ['en', 'pt-BR'];
export const DEFAULT_LANG = 'en';

const PREFIX = { en: '', 'pt-BR': 'pt-br' };

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path segment for the route (undefined for the root). */
export const routePath = (lang) => PREFIX[lang] || undefined;

/** Page URL with the site's base path, like /tech-breaking-news/pt-br/. */
export const pageUrl = (lang) => `${base}/${PREFIX[lang] ? `${PREFIX[lang]}/` : ''}`;

export const T = {
  en: {
    title: 'Tech Breaking News',
    intro: 'Cybersecurity, data breaches and other tech news. One-line summaries, newest first, linked to the original source.',
    timeNote: 'Times are Brasília time (UTC−3).',
    source: 'Source:',
    home: 'https://cpzjunior.github.io/',
    license: 'MIT License',
    sourceCode: 'Source code',
    summary: (item) => item.summary,
  },
  'pt-BR': {
    title: 'Tech Breaking News',
    intro: 'Cibersegurança, vazamentos de dados e outras notícias de tecnologia. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original.',
    timeNote: 'Horários de Brasília (UTC−3).',
    source: 'Fonte:',
    home: 'https://cpzjunior.github.io/pt-br/',
    license: 'Licença MIT',
    sourceCode: 'Código-fonte',
    summary: (item) => item.summary_pt,
  },
};
