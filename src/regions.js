// The regions of the site. Each one has its own page, its own news file in
// src/data/news/<id>.json and its own sources, grouped in categories. The headlines
// come as the sources publish them: no translation.
//
// To add a region: add an entry here, create src/data/news/<id>.json with [] and,
// for a language not in src/i18n.js yet, add its texts there.
//
// Categories: each source belongs to one category, so the category of a news item
// is the category of the feed it came from. The page shows one filter button per
// category that has news, plus "All". When the same link comes from two feeds, it
// stays in the first category of the list.
//
// Source fields:
// - name: shown next to each item
// - feed: address of the RSS or Atom feed. The same feed can appear in more than one
//   category, with different sections; it is downloaded once per run.
// - sections (optional): keep only links whose path has one of these segments,
//   like 'seguranca' for https://site.com.br/seguranca/some-story/
// - max (optional): at most this many new items per run (the newest), for feeds
//   that publish a lot
import { CONFIG } from './config.js';

export const REGIONS = [
  {
    id: 'world',
    label: 'World', // text of the button
    lang: 'en',
    path: '', // the root of the site
    name: CONFIG.name, // page title and heading
    intro: 'Cybersecurity, AI, innovation, crypto and fintech news. One-line summaries, newest first, linked to the original source.',
    categories: [
      {
        id: 'cybersecurity',
        label: 'Cybersecurity',
        sources: [
          { name: 'The Hacker News', feed: 'https://feeds.feedburner.com/TheHackersNews' },
          { name: 'SecurityWeek', feed: 'https://www.securityweek.com/feed/' },
          { name: 'The Record', feed: 'https://therecord.media/feed' },
          { name: 'Dark Reading', feed: 'https://www.darkreading.com/rss.xml' },
        ],
      },
      {
        id: 'ai',
        label: 'AI',
        sources: [
          { name: 'TechCrunch', feed: 'https://techcrunch.com/category/artificial-intelligence/feed/' },
          { name: 'MIT Technology Review', feed: 'https://www.technologyreview.com/topic/artificial-intelligence/feed' },
          { name: 'The Verge', feed: 'https://www.theverge.com/rss/ai-artificial-intelligence/index.xml' },
          { name: 'Ars Technica', feed: 'https://arstechnica.com/ai/feed/' },
        ],
      },
      {
        id: 'innovation',
        label: 'Innovation',
        sources: [
          { name: 'MIT Technology Review', feed: 'https://www.technologyreview.com/feed/' },
          { name: 'IEEE Spectrum', feed: 'https://spectrum.ieee.org/feeds/feed.rss' },
          { name: 'TechCrunch', feed: 'https://techcrunch.com/category/startups/feed/' },
          { name: 'Engadget', feed: 'https://www.engadget.com/rss.xml', max: 1 },
        ],
      },
      {
        id: 'crypto',
        label: 'Crypto',
        sources: [
          { name: 'Cointelegraph', feed: 'https://cointelegraph.com/rss', max: 1 },
          { name: 'Decrypt', feed: 'https://decrypt.co/feed' },
          { name: 'The Block', feed: 'https://www.theblock.co/rss.xml' },
          { name: 'Bitcoin Magazine', feed: 'https://bitcoinmagazine.com/feed', sections: ['news'] },
        ],
      },
      {
        id: 'fintech',
        label: 'Fintech',
        sources: [
          { name: 'TechCrunch', feed: 'https://techcrunch.com/category/fintech/feed/' },
          { name: 'Payments Dive', feed: 'https://www.paymentsdive.com/feeds/news/' },
          { name: 'PYMNTS', feed: 'https://www.pymnts.com/feed/', max: 1 },
          { name: 'Finextra', feed: 'https://www.finextra.com/rss/headlines.aspx' },
        ],
      },
    ],
  },
  {
    id: 'br',
    label: 'Brasil',
    lang: 'pt-BR',
    path: 'pt-br',
    name: `${CONFIG.name} Brasil`,
    intro: 'Notícias de segurança, IA, cripto, fintech e inovação, de veículos brasileiros. Resumos de uma linha, as mais recentes primeiro, com link para a fonte original.',
    categories: [
      {
        id: 'cybersecurity',
        label: 'Segurança',
        sources: [
          { name: 'Tecnoblog', feed: 'https://tecnoblog.net/tema/seguranca-e-privacidade/feed' },
          { name: 'Olhar Digital', feed: 'https://olhardigital.com.br/rss', sections: ['seguranca'] },
          { name: 'Canaltech', feed: 'https://feeds.feedburner.com/canaltechbr', sections: ['seguranca'] },
        ],
      },
      {
        id: 'ai',
        label: 'IA',
        sources: [
          { name: 'Tecnoblog', feed: 'https://tecnoblog.net/tema/inteligencia-artificial/feed' },
          { name: 'Olhar Digital', feed: 'https://olhardigital.com.br/rss', sections: ['inteligencia-artificial'] },
          { name: 'Canaltech', feed: 'https://feeds.feedburner.com/canaltechbr', sections: ['inteligencia-artificial'] },
        ],
      },
      {
        id: 'innovation',
        label: 'Inovação',
        sources: [
          { name: 'MIT Technology Review Brasil', feed: 'https://mittechreview.com.br/feed/' },
          { name: 'Startups.com.br', feed: 'https://startups.com.br/feed/' },
          { name: 'Convergência Digital', feed: 'https://convergenciadigital.com.br/feed/' },
        ],
      },
      {
        id: 'crypto',
        label: 'Cripto',
        sources: [
          { name: 'Cointelegraph Brasil', feed: 'https://cointelegraph.com.br/rss', max: 1 },
          { name: 'Livecoins', feed: 'https://livecoins.com.br/feed/' },
        ],
      },
      {
        id: 'fintech',
        label: 'Fintech',
        sources: [
          { name: 'Finsiders Brasil', feed: 'https://finsidersbrasil.com.br/feed/' },
        ],
      },
    ],
  },
];

export const DEFAULT_REGION = REGIONS.find((r) => !r.path);
