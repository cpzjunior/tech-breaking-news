// The regions of the site. Each one has its own page, its own news file in
// src/data/news/<id>.json and its own sources. The headlines come as the sources
// publish them: no translation.
//
// To add a region: add an entry here, create src/data/news/<id>.json with [] and,
// for a language not in src/i18n.js yet, add its texts there.
//
// Source fields:
// - name: shown next to each item
// - feed: address of the RSS or Atom feed
// - sections (optional): keep only links whose path has one of these segments,
//   like 'seguranca' for https://site.com.br/seguranca/some-story/
import { CONFIG } from './config.js';

export const REGIONS = [
  {
    id: 'world',
    label: 'World', // text of the button
    lang: 'en',
    path: '', // the root of the site
    name: CONFIG.name, // page title and heading
    intro: 'Cybersecurity, data breaches and other tech news. One-line summaries, newest first, linked to the original source.',
    sources: [
      { name: 'The Hacker News', feed: 'https://feeds.feedburner.com/TheHackersNews' },
      { name: 'TechCrunch', feed: 'https://techcrunch.com/feed/' },
      { name: 'Krebs on Security', feed: 'https://krebsonsecurity.com/feed/' },
      { name: 'SecurityWeek', feed: 'https://www.securityweek.com/feed/' },
      { name: 'The Record', feed: 'https://therecord.media/feed' },
      { name: 'Dark Reading', feed: 'https://www.darkreading.com/rss.xml' },
      { name: 'Help Net Security', feed: 'https://www.helpnetsecurity.com/feed/' },
    ],
  },
  {
    id: 'br',
    label: 'Brasil',
    lang: 'pt-BR',
    path: 'pt-br',
    name: `${CONFIG.name} Brasil`,
    intro: 'Cibersegurança, vazamentos de dados e outras notícias de tecnologia, de veículos brasileiros. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original.',
    sources: [
      { name: 'Tecnoblog', feed: 'https://tecnoblog.net/tema/seguranca-e-privacidade/feed' },
      { name: 'Olhar Digital', feed: 'https://olhardigital.com.br/rss', sections: ['seguranca'] },
      { name: 'Canaltech', feed: 'https://feeds.feedburner.com/canaltechbr', sections: ['seguranca'] },
      { name: 'Convergência Digital', feed: 'https://convergenciadigital.com.br/feed/' },
    ],
  },
];

export const DEFAULT_REGION = REGIONS.find((r) => !r.path);
