import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseFeed, toEntries, merge, localDateTime, normalizeUrl, translate, untranslated } from '../scripts/fetch-news.js';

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
    summary_pt: 'Critical flaw in Acme VPN exploited & patched',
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
    { date: '2026-12-24', time: '20:55', summary: 'b', summary_pt: 'b', source: 'X', url: 'https://x/b' },
    { date: '2026-12-24', time: '08:00', summary: 'c', summary_pt: 'c', source: 'X', url: 'https://x/c' },
  ];
  const added = [
    ...toEntries(parseFeed(atom), 'Atom', { after: AFTER, now: NOW }),
    ...toEntries(parseFeed(rss), 'Sample', { after: AFTER, now: NOW }),
  ];
  const merged = merge(existing, added);
  assert.deepEqual(merged.map((e) => e.url), ['https://example.com/2026/12/acme-vpn', 'https://example.org/ransomware', 'https://x/b', 'https://x/c']);
  assert.deepEqual(merged.slice(2), existing);
});

test('translation fills summary_pt and falls back to English on failure', async () => {
  const entries = [{ summary: 'Hello' }, { summary: 'World' }];
  entries.forEach((e) => { e.summary_pt = e.summary; });
  const ok = await translate(entries, 'token', async (titles) => titles.map((t) => `pt ${t}`));
  assert.deepEqual(ok, { translated: 2, failed: 0 });
  assert.deepEqual(entries.map((e) => e.summary_pt), ['pt Hello', 'pt World']);

  const again = [{ summary: 'Hello', summary_pt: 'Hello' }];
  const bad = await translate(again, 'token', async () => { throw new Error('rate limit'); });
  assert.deepEqual(bad, { translated: 0, failed: 1 });
  assert.equal(again[0].summary_pt, 'Hello');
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

test('finds recent entries still in English for a new translation', () => {
  const now = Date.parse('2026-12-25T16:00:00Z');
  const entries = [
    { date: '2026-12-25', time: '10:00', summary: 'a', summary_pt: 'a' },
    { date: '2026-12-25', time: '09:00', summary: 'b', summary_pt: 'b traduzido' },
    { date: '2026-12-20', time: '09:00', summary: 'c', summary_pt: 'c' },
  ];
  assert.deepEqual(untranslated(entries, now).map((e) => e.summary), ['a']);
});
