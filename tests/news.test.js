import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const news = JSON.parse(readFileSync(new URL('../src/data/news.json', import.meta.url), 'utf8'));
const FIELDS = ['date', 'time', 'summary', 'summary_pt', 'source', 'url'];

test('news.json is a non-empty array', () => {
  assert.ok(Array.isArray(news));
  assert.ok(news.length > 0);
});

test('every item has the required fields with valid values', () => {
  for (const [i, item] of news.entries()) {
    for (const field of FIELDS) {
      assert.equal(typeof item[field], 'string', `item ${i}: ${field} must be a string`);
      assert.ok(item[field].trim(), `item ${i}: ${field} must not be empty`);
    }
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `item ${i}: date must be YYYY-MM-DD`);
    assert.ok(!Number.isNaN(Date.parse(`${item.date}T00:00:00Z`)), `item ${i}: invalid date`);
    assert.match(item.time, /^([01]\d|2[0-3]):[0-5]\d$/, `item ${i}: time must be HH:MM`);
    assert.ok(!item.summary.includes('\n'), `item ${i}: summary must be one line`);
    assert.ok(!item.summary_pt.includes('\n'), `item ${i}: summary_pt must be one line`);
    const url = new URL(item.url);
    assert.equal(url.protocol, 'https:', `item ${i}: url must be https`);
  }
});

test('no duplicate urls', () => {
  const urls = news.map((item) => item.url);
  assert.equal(new Set(urls).size, urls.length);
});

test('sorted newest first', () => {
  for (let i = 1; i < news.length; i++) {
    const prev = `${news[i - 1].date} ${news[i - 1].time}`;
    const cur = `${news[i].date} ${news[i].time}`;
    assert.ok(prev >= cur, `item ${i} (${cur}) is newer than item ${i - 1} (${prev})`);
  }
});
