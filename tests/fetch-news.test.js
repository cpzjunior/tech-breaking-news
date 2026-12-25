import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseFeed, toEntries, merge, localDateTime, normalizeUrl, inSections, feedCache } from '../scripts/fetch-news.js';

const rss = readFileSync(new URL('./fixtures/sample-rss.xml', import.meta.url), 'utf8');
const atom = readFileSync(new URL('./fixtures/sample-atom.xml', import.meta.url), 'utf8');
// 2026-12-24 20:55 in Brasília time.
const SINCE = Date.parse('2026-12-24T23:55:00Z');
const NOW = Date.parse('2026-12-25T18:00:00Z');

test('parses RSS items', () => {
  const items = parseFeed(rss);
  assert.equal(items.length, 5);
  assert.equal(items[0].title, 'Critical flaw in Acme VPN exploited & patched');
  assert.equal(items[0].published, 'Thu, 25 Dec 2026 15:30:00 +0000');
  assert.deepEqual(items[0].categories, ['Vulnerabilities']);
});

test('parses Atom entries', () => {
  const [item] = parseFeed(atom);
  assert.equal(item.title, 'Ransomware gang hits \u201cBig Retailer\u201d');
  assert.equal(item.url, 'https://example.org/ransomware#comments');
  assert.equal(item.published, '2026-12-25T02:10:00Z');
});

test('converts the publication time to America/Sao_Paulo', () => {
  assert.deepEqual(localDateTime(Date.parse('2026-12-25T02:10:00Z')), { date: '2026-12-24', time: '23:10' });
});

test('removes tracking parameters and the fragment', () => {
  assert.equal(normalizeUrl('https://example.com/a?utm_source=rss&id=2#top'), 'https://example.com/a?id=2');
});

test('keeps only new, dated, non-sponsored items', () => {
  const entries = toEntries(parseFeed(rss), 'Sample', { since: SINCE, now: NOW });
  assert.deepEqual(entries, [{
    date: '2026-12-25',
    time: '12:30',
    summary: 'Critical flaw in Acme VPN exploited & patched',
    source: 'Sample',
    url: 'https://example.com/2026/12/acme-vpn',
  }]);
});

test('skips URLs already on the site or in another feed', () => {
  const known = new Set(['https://example.com/2026/12/acme-vpn']);
  assert.equal(toEntries(parseFeed(rss), 'Sample', { since: SINCE, known, now: NOW }).length, 0);
});

test('merges newest first and keeps existing entries intact', () => {
  const existing = [
    { date: '2026-12-24', time: '20:55', summary: 'b', source: 'X', url: 'https://x/b' },
    { date: '2026-12-24', time: '08:00', summary: 'c', source: 'X', url: 'https://x/c' },
  ];
  const added = [
    ...toEntries(parseFeed(atom), 'Atom', { since: SINCE, now: NOW }),
    ...toEntries(parseFeed(rss), 'Sample', { since: SINCE, now: NOW }),
  ];
  const merged = merge(existing, added);
  assert.deepEqual(merged.map((e) => e.url), ['https://example.com/2026/12/acme-vpn', 'https://example.org/ransomware', 'https://x/b', 'https://x/c']);
  assert.deepEqual(merged.slice(2), existing);
});

test('skips future dates and promoted events', () => {
  const now = Date.parse('2026-12-25T16:00:00Z');
  const items = [
    { title: 'Future item', url: 'https://example.com/future', published: '2027-02-09T16:00:00Z', categories: [] },
    { title: '[VIRTUAL EVENT] Know Your Attack Surface', url: 'https://example.com/a', published: '2026-12-25T15:00:00Z', categories: [] },
    { title: 'Summit day', url: 'https://example.com/events/summit', published: '2026-12-25T15:00:00Z', categories: [] },
    { title: 'Real news', url: 'https://example.com/real', published: '2026-12-25T15:00:00Z', categories: [] },
  ];
  assert.deepEqual(toEntries(items, 'X', { since: SINCE, now }).map((e) => e.url), ['https://example.com/real']);
});

const rssBr = readFileSync(new URL('./fixtures/sample-rss-br.xml', import.meta.url), 'utf8');

test('parses a Portuguese feed with accents and entities', () => {
  const items = parseFeed(rssBr);
  assert.equal(items.length, 4);
  assert.equal(items[0].title, 'Vazamento expõe dados de clientes; empresa orienta a trocar senhas');
  assert.equal(items[1].title, 'Notebooks em promoção: confira as ofertas de \u201cNatal\u201d');
  assert.deepEqual(items[0].categories, ['Segurança']);
});

test('keeps only the sections asked for, and skips Portuguese sponsored items', () => {
  const entries = toEntries(parseFeed(rssBr), 'Exemplo', { since: SINCE, now: NOW, sections: ['seguranca'] });
  assert.deepEqual(entries.map((e) => [e.date, e.time, e.url]), [
    ['2026-12-25', '12:10', 'https://exemplo.com.br/2026/12/25/seguranca/vazamento-expoe-dados/'],
    ['2026-12-25', '10:00', 'https://exemplo.com.br/seguranca/golpe-do-pix-pagina-falsa/'],
  ]);
});

test('without sections, keeps every section', () => {
  const entries = toEntries(parseFeed(rssBr), 'Exemplo', { since: SINCE, now: NOW });
  assert.equal(entries.length, 3);
});

test('sections match whole path segments, in any case', () => {
  assert.equal(inSections('https://a.com.br/2026/12/25/seguranca/x/', ['seguranca']), true);
  assert.equal(inSections('https://a.com.br/Seguranca/x/', ['seguranca']), true);
  assert.equal(inSections('https://a.com.br/seguranca-digital/x/', ['seguranca']), false);
  assert.equal(inSections('https://a.com.br/games/seguranca-no-jogo/', ['seguranca']), false);
  assert.equal(inSections('https://a.com.br/games/x/', undefined), true);
});

test('skips sponsored titles in Portuguese', () => {
  const items = [
    { title: 'Patrocinado: conheça a plataforma Y', url: 'https://a.com.br/y', published: '2026-12-25T15:00:00Z', categories: [] },
    { title: '[Publieditorial] Segurança na nuvem', url: 'https://a.com.br/z', published: '2026-12-25T15:00:00Z', categories: [] },
    { title: 'Ataque hacker afeta hospital', url: 'https://a.com.br/h', published: '2026-12-25T15:00:00Z', categories: ['Segurança'] },
  ];
  assert.deepEqual(toEntries(items, 'X', { since: SINCE, now: NOW }).map((e) => e.url), ['https://a.com.br/h']);
});

test('adds the category of the feed', () => {
  const [entry] = toEntries(parseFeed(rss), 'Sample', { since: SINCE, now: NOW, category: 'ai' });
  assert.equal(entry.category, 'ai');
});

test('max keeps only the newest items, and the rest stay free for other feeds', () => {
  const items = [
    { title: 'Older', url: 'https://a.com/1', published: '2026-12-25T13:00:00Z', categories: [] },
    { title: 'Newest', url: 'https://a.com/2', published: '2026-12-25T15:00:00Z', categories: [] },
    { title: 'Middle', url: 'https://a.com/3', published: '2026-12-25T14:00:00Z', categories: [] },
  ];
  const known = new Set();
  assert.deepEqual(toEntries(items, 'X', { since: SINCE, now: NOW, known, max: 1 }).map((e) => e.summary), ['Newest']);
  assert.deepEqual([...known], ['https://a.com/2']);
  assert.deepEqual(toEntries(items, 'X', { since: SINCE, now: NOW }).map((e) => e.summary), ['Newest', 'Middle', 'Older']);
});

test('a link already taken by an earlier category is not repeated', () => {
  const known = new Set();
  const first = toEntries(parseFeed(rss), 'Sample', { since: SINCE, now: NOW, known, category: 'cybersecurity' });
  const second = toEntries(parseFeed(rss), 'Sample', { since: SINCE, now: NOW, known, category: 'ai' });
  assert.equal(first.length, 1);
  assert.equal(second.length, 0);
});

test('skips branded content by its path', () => {
  const items = [
    { title: 'Startup X lança app', url: 'https://startups.com.br/branded-content/x/', published: '2026-12-25T15:00:00Z', categories: [] },
    { title: 'Startup Y capta R$ 10 milhões', url: 'https://startups.com.br/negocios/y/', published: '2026-12-25T15:00:00Z', categories: [] },
  ];
  assert.deepEqual(toEntries(items, 'X', { since: SINCE, now: NOW }).map((e) => e.url), ['https://startups.com.br/negocios/y/']);
});

test('downloads each feed address once', async () => {
  const calls = [];
  const getFeed = feedCache(async (url) => { calls.push(url); return `<rss>${url}</rss>`; });
  assert.equal(await getFeed('https://a.com/rss'), '<rss>https://a.com/rss</rss>');
  await getFeed('https://a.com/rss');
  await getFeed('https://b.com/rss');
  assert.deepEqual(calls, ['https://a.com/rss', 'https://b.com/rss']);
});

test('a slow source still gets in after another source published later', () => {
  const known = new Set(['https://fast.com/new']); // listed at 15:00 UTC by a faster source
  const items = [{ title: 'Slow news', url: 'https://slow.com/a', published: '2026-12-25T13:00:00Z', categories: [] }];
  assert.deepEqual(toEntries(items, 'Slow', { since: SINCE, now: NOW, known }).map((e) => e.url), ['https://slow.com/a']);
});

test('skips items older than the window', () => {
  const items = [
    { title: 'Old', url: 'https://a.com/old', published: '2026-12-24T23:00:00Z', categories: [] },
    { title: 'Inside', url: 'https://a.com/in', published: '2026-12-25T00:30:00Z', categories: [] },
  ];
  assert.deepEqual(toEntries(items, 'X', { since: SINCE, now: NOW }).map((e) => e.url), ['https://a.com/in']);
});
