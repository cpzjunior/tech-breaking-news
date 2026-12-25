// Reads the RSS/Atom feeds of each category of each region in src/regions.js, adds what
// is new to src/data/news/<region>.json, with the category of the feed, and keeps the
// file sorted. Usage: node scripts/fetch-news.js
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { REGIONS } from '../src/regions.js';


export const TIME_ZONE = 'America/Sao_Paulo';
/** News file of a region. */
export const newsFile = (id) => new URL(`../src/data/news/${id}.json`, import.meta.url);
// Sponsored items, in English and Portuguese, by a word in the title or a category.
const SPONSORED = /(?<![\p{L}\d])(sponsored|sponsor content|partner content|promoted|advertorial|paid post|patrocinad[oa]|conte[uú]do patrocinado|publieditorial|informe publicit[aá]rio|conte[uú]do de marca)(?![\p{L}\d])/iu;
// Events, webinars and similar promotions, by a "[VIRTUAL EVENT]"-style tag in the title or their URL path.
const PROMO_TITLE = /^\s*\[(virtual event|event|webinar|webcast|podcast|sponsored|partner|ad|promo|evento|patrocinado|publieditorial)[^\]]*\]/i;
const PROMO_PATH = /\/(events?|webinars?|webcasts?|sponsored|partner-content|eventos?|patrocinados?|publieditorial|branded-content)\//i;
const FUTURE_SLACK = 15 * 60_000;
// How far back each run looks: items published in this window whose link is not listed
// yet are added. NEWS_WINDOW_HOURS changes it for one run, like 48 to fill in two days.
export const WINDOW_HOURS = 24;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Decodes CDATA, XML entities and strips tags, giving plain one-line text. */
export function cleanText(raw = '') {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') {
        const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : m;
      }
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function tag(block, name) {
  const m = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return m ? m[1] : '';
}

function tags(block, name) {
  return [...block.matchAll(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'gi'))].map((m) => m[1]);
}

function atomLink(block) {
  const links = [...block.matchAll(/<link\b([^>]*?)\/?>/gi)].map((m) => m[1]);
  const attr = (a, n) => (a.match(new RegExp(`\\b${n}\\s*=\\s*["']([^"']*)["']`, 'i')) || [])[1];
  const pick = links.find((a) => !attr(a, 'rel') || attr(a, 'rel') === 'alternate') ?? links[0];
  return pick ? attr(pick, 'href') : '';
}

/** Parses an RSS 2.0 or Atom document into { title, url, published, categories }. */
export function parseFeed(xml) {
  const isAtom = /<feed[\s>]/i.test(xml) && !/<rss[\s>]/i.test(xml);
  const blocks = isAtom ? tags(xml, 'entry') : tags(xml, 'item');
  return blocks.map((b) => ({
    title: cleanText(tag(b, 'title')),
    url: isAtom ? cleanText(atomLink(b)) : cleanText(tag(b, 'link')),
    published: cleanText(tag(b, 'pubDate') || tag(b, 'published') || tag(b, 'updated') || tag(b, 'dc:date')),
    categories: [...tags(b, 'category'), ...[...b.matchAll(/<category\b[^>]*\bterm=["']([^"']*)["']/gi)].map((m) => m[1])].map(cleanText),
  }));
}

/** Removes tracking parameters and the fragment, so the same article keeps one URL. */
export function normalizeUrl(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:') u.protocol = 'https:';
    for (const key of [...u.searchParams.keys()]) {
      if (/^(utm_|guccounter|guce_)/i.test(key)) u.searchParams.delete(key);
    }
    u.hash = '';
    return u.toString();
  } catch {
    return '';
  }
}

/** Date and time in America/Sao_Paulo, as YYYY-MM-DD and HH:MM. */
export function localDateTime(ms, timeZone = TIME_ZONE) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date(ms)).map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
}

export const sortKey = (item) => `${item.date} ${item.time}`;

/** Whether the URL path has one of the sections, like 'seguranca' in /2026/12/25/seguranca/story/. */
export function inSections(url, sections) {
  if (!sections?.length) return true;
  const segments = new URL(url).pathname.split('/').filter(Boolean).map((s) => s.toLowerCase());
  return sections.some((s) => segments.includes(s.toLowerCase()));
}

/**
 * Turns feed items into news entries, keeping only valid ones published after `since`
 * (a time in milliseconds) whose link is not in `known`.
 * - category: added to each entry
 * - max: keep at most this many, the newest
 */
export function toEntries(items, source, { since = 0, known = new Set(), now = Date.now(), sections, category, max } = {}) {
  const out = [];
  const seen = new Set();
  for (const it of items) {
    const ms = Date.parse(it.published);
    const url = normalizeUrl(it.url);
    if (!it.title || !url || Number.isNaN(ms) || ms > now + FUTURE_SLACK || ms <= since) continue;
    if (SPONSORED.test(it.title) || it.categories.some((c) => SPONSORED.test(c))) continue;
    if (PROMO_TITLE.test(it.title) || PROMO_PATH.test(new URL(url).pathname)) continue;
    if (!inSections(url, sections)) continue;
    if (known.has(url) || seen.has(url)) continue;
    const { date, time } = localDateTime(ms);
    const entry = { date, time, summary: it.title, source, url };
    if (category) entry.category = category;
    seen.add(url);
    out.push(entry);
  }
  // Newest first; a stable sort keeps the feed's order for ties.
  out.sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : sortKey(a) > sortKey(b) ? -1 : 0));
  const kept = max > 0 ? out.slice(0, max) : out;
  for (const e of kept) known.add(e.url);
  return kept;
}

/** New entries first, then the existing ones; a stable sort keeps ties in that order. */
export function merge(existing, added) {
  return [...added, ...existing].sort((a, b) => (sortKey(a) < sortKey(b) ? 1 : sortKey(a) > sortKey(b) ? -1 : 0));
}

async function fetchFeed(url) {
  const res = await fetch(url, {
    headers: { 'user-agent': 'tech-breaking-news (+https://github.com/cpzjunior/tech-breaking-news)', accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' },
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

const readNews = (id) => (existsSync(newsFile(id)) ? JSON.parse(readFileSync(newsFile(id), 'utf8')) : []);

async function updateRegion(region, getFeed, since) {
  const existing = readNews(region.id);
  const known = new Set(existing.map((e) => normalizeUrl(e.url)));
  const added = [];
  for (const category of region.categories) {
    for (const { name, feed, sections, max } of category.sources) {
      const label = `[${region.id}/${category.id}] ${name}`;
      try {
        const entries = toEntries(parseFeed(await getFeed(feed)), name, { since, known, sections, max, category: category.id });
        console.log(`${label}: ${entries.length} new`);
        added.push(...entries);
      } catch (err) {
        console.warn(`${label}: skipped (${err.message})`);
      }
    }
  }
  if (!added.length) {
    console.log(`[${region.id}] nothing new since ${new Date(since).toISOString()}`);
    return;
  }
  writeFileSync(newsFile(region.id), `${JSON.stringify(merge(existing, added), null, 2)}\n`);
  console.log(`[${region.id}] added ${added.length} items`);
}

/** Downloads each feed address once per run, even when several sources share it. */
export function feedCache(fetcher = fetchFeed) {
  const cache = new Map();
  return (url) => {
    if (!cache.has(url)) cache.set(url, fetcher(url));
    return cache.get(url);
  };
}

async function main() {
  const hours = Number(process.env.NEWS_WINDOW_HOURS) || WINDOW_HOURS;
  const since = Date.now() - hours * 3_600_000;
  console.log(`Looking at the last ${hours} hours`);
  const getFeed = feedCache();
  for (const region of REGIONS) await updateRegion(region, getFeed, since);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}
