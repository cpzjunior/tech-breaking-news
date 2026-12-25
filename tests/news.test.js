import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { REGIONS } from '../src/regions.js';

const FIELDS = ['date', 'time', 'summary', 'source', 'url'];
const file = (id) => new URL(`../src/data/news/${id}.json`, import.meta.url);

for (const region of REGIONS) {
  const name = `${region.id}.json`;

  test(`${name} exists and is an array`, () => {
    assert.ok(existsSync(file(region.id)), `create src/data/news/${name} with []`);
    assert.ok(Array.isArray(JSON.parse(readFileSync(file(region.id), 'utf8'))));
  });

  const news = existsSync(file(region.id)) ? JSON.parse(readFileSync(file(region.id), 'utf8')) : [];

  test(`${name}: every item has the required fields with valid values`, () => {
    for (const [i, item] of news.entries()) {
      for (const field of FIELDS) {
        assert.equal(typeof item[field], 'string', `item ${i}: ${field} must be a string`);
        assert.ok(item[field].trim(), `item ${i}: ${field} must not be empty`);
      }
      assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `item ${i}: date must be YYYY-MM-DD`);
      assert.ok(!Number.isNaN(Date.parse(`${item.date}T00:00:00Z`)), `item ${i}: invalid date`);
      assert.match(item.time, /^([01]\d|2[0-3]):[0-5]\d$/, `item ${i}: time must be HH:MM`);
      assert.ok(!item.summary.includes('\n'), `item ${i}: summary must be one line`);
      const url = new URL(item.url);
      assert.equal(url.protocol, 'https:', `item ${i}: url must be https`);
    }
  });

  test(`${name}: categories are the region's`, () => {
    const ids = new Set(region.categories.map((c) => c.id));
    for (const [i, item] of news.entries()) {
      if (item.category !== undefined) assert.ok(ids.has(item.category), `item ${i}: unknown category ${item.category}`);
    }
  });

  test(`${name}: no duplicate urls`, () => {
    const urls = news.map((item) => item.url);
    assert.equal(new Set(urls).size, urls.length);
  });

  test(`${name}: sorted newest first`, () => {
    for (let i = 1; i < news.length; i++) {
      const prev = `${news[i - 1].date} ${news[i - 1].time}`;
      const cur = `${news[i].date} ${news[i].time}`;
      assert.ok(prev >= cur, `item ${i} (${cur}) is newer than item ${i - 1} (${prev})`);
    }
  });
}

test('the World news is not empty', () => {
  assert.ok(JSON.parse(readFileSync(file('world'), 'utf8')).length > 0);
});
