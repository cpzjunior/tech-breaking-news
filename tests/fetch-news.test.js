import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseFeed, toEntries, merge, localDateTime, normalizeUrl, inSections } from '../scripts/fetch-news.js';

const rss = readFileSync(new URL('./fixtures/sample-rss.xml', import.meta.url), 'utf8');
const atom = readFileSync(new URL('./fixtures/sample-atom.xml', import.meta.url), 'utf8');
const AFTER = '2026-12-24 20:55';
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
  const entries = toEntries(parseFeed(rss), 'Sample', { after: AFTER, now: NOW });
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
  assert.equal(toEntries(parseFeed(rss), 'Sample', { after: AFTER, known, now: NOW }).length, 0);
});

test('merges newest first and keeps existing entries intact', () => {
  const existing = [
    { date: '2026-12-24', time: '20:55', summary: 'b', source: 'X', url: 'https://x/b' },
    { date: '2026-12-24', time: '08:00', summary: 'c', source: 'X', url: 'https://x/c' },
  ];
  const added = [
    ...toEntries(parseFeed(atom), 'Atom', { after: AFTER, now: NOW }),
    ...toEntries(parseFeed(rss), 'Sample', { after: AFTER, now: NOW }),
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
  assert.deepEqual(toEntries(items, 'X', { after: AFTER, now }).map((e) => e.url), ['https://example.com/real']);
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
  const entries = toEntries(parseFeed(rssBr), 'Exemplo', { after: AFTER, now: NOW, sections: ['seguranca'] });
  assert.deepEqual(entries.map((e) => [e.date, e.time, e.url]), [
    ['2026-12-25', '12:10', 'https://exemplo.com.br/2026/12/25/seguranca/vazamento-expoe-dados/'],
    ['2026-12-25', '10:00', 'https://exemplo.com.br/seguranca/golpe-do-pix-pagina-falsa/'],
  ]);
});

test('without sections, keeps every section', () => {
  const entries = toEntries(parseFeed(rssBr), 'Exemplo', { after: AFTER, now: NOW });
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
  assert.deepEqual(toEntries(items, 'X', { after: AFTER, now: NOW }).map((e) => e.url), ['https://a.com.br/h']);
});
