import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REGIONS, DEFAULT_REGION } from '../src/regions.js';
import { CONFIG } from '../src/config.js';
import { T } from '../src/i18n.js';

test('one region at the root, unique ids, paths and labels', () => {
  assert.ok(DEFAULT_REGION, 'one region needs path: ""');
  assert.equal(REGIONS.filter((r) => !r.path).length, 1);
  for (const key of ['id', 'path', 'label']) {
    const values = REGIONS.map((r) => r[key]);
    assert.equal(new Set(values).size, values.length, `${key} must be unique`);
  }
});

test('every language has the same texts', () => {
  const keys = Object.keys(T.en).sort();
  for (const [lang, texts] of Object.entries(T)) assert.deepEqual(Object.keys(texts).sort(), keys, `${lang}: texts differ from en`);
});

test('every region has what its page needs', () => {
  for (const r of REGIONS) {
    assert.match(r.id, /^[a-z0-9-]+$/, `${r.id}: id is used in the file name`);
    assert.match(r.path, /^([a-z0-9-]+)?$/, `${r.id}: path is one lowercase segment, or empty`);
    for (const key of ['label', 'name', 'intro']) assert.ok(r[key]?.trim(), `${r.id}: ${key} is missing`);
    assert.ok(r.lang in T, `${r.id}: add texts for ${r.lang} in src/i18n.js`);
    if (CONFIG.home && typeof CONFIG.home === 'object') assert.ok(r.lang in CONFIG.home, `${r.id}: home has no link for ${r.lang}`);
  }
});

test('every region has categories with unique ids and labels', () => {
  for (const r of REGIONS) {
    assert.ok(r.categories?.length > 0, `${r.id}: no categories`);
    for (const key of ['id', 'label']) {
      const values = r.categories.map((c) => c[key]);
      assert.equal(new Set(values).size, values.length, `${r.id}: repeated category ${key}`);
    }
    for (const c of r.categories) {
      assert.match(c.id, /^[a-z0-9-]+$/, `${r.id}: category id ${c.id} is used in the address`);
      assert.notEqual(c.id, 'all', `${r.id}: "all" is the button that shows every category`);
      assert.ok(c.label?.trim(), `${r.id}/${c.id}: label is missing`);
    }
  }
});

test('every source has a name and an https feed', () => {
  for (const r of REGIONS) {
    for (const c of r.categories) {
      assert.ok(c.sources?.length > 0, `${r.id}/${c.id}: no sources`);
      const names = c.sources.map((s) => s.name);
      assert.equal(new Set(names).size, names.length, `${r.id}/${c.id}: repeated source name`);
      for (const s of c.sources) {
        assert.ok(s.name?.trim(), `${r.id}/${c.id}: source without a name`);
        assert.equal(new URL(s.feed).protocol, 'https:', `${r.id}/${c.id}: ${s.name} feed must be https`);
        if (s.sections) assert.ok(Array.isArray(s.sections) && s.sections.length, `${r.id}/${c.id}: ${s.name} sections must be a list`);
        if (s.max !== undefined) assert.ok(Number.isInteger(s.max) && s.max > 0, `${r.id}/${c.id}: ${s.name} max must be a positive whole number`);
      }
    }
  }
});

test('a feed used twice in a region is split by different sections', () => {
  for (const r of REGIONS) {
    const byFeed = new Map();
    for (const c of r.categories) for (const s of c.sources) byFeed.set(s.feed, [...(byFeed.get(s.feed) ?? []), s]);
    for (const [feed, uses] of byFeed) {
      if (uses.length < 2) continue;
      assert.ok(uses.every((s) => s.sections), `${r.id}: ${feed} is in more than one category, so each use needs sections`);
    }
  }
});
