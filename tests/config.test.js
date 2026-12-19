import test from 'node:test';
import assert from 'node:assert/strict';
import { CONFIG, ORIGIN, pendingFields, resolveAddress } from '../src/config.js';

const BLANK = { site: null, base: null, repo: null };
const ORIGINAL = { site: 'https://cpzjunior.github.io', base: '/tech-breaking-news', repo: ORIGIN.repo, isFork: false };

test('original project, on GitHub Actions or outside it', () => {
  assert.deepEqual(resolveAddress(BLANK), ORIGINAL);
  assert.deepEqual(resolveAddress(BLANK, 'cpzjunior/tech-breaking-news'), ORIGINAL);
  assert.equal(resolveAddress(BLANK, 'Cpzjunior/tech-breaking-news').isFork, false);
});

test('fork: address comes from the repository', () => {
  assert.deepEqual(resolveAddress(BLANK, 'Maria/Noticias'), {
    site: 'https://maria.github.io',
    base: '/Noticias',
    repo: 'https://github.com/Maria/Noticias',
    isFork: true,
  });
  assert.equal(resolveAddress(BLANK, 'Maria/maria.github.io').base, '/');
});

test('fork: own domain', () => {
  const own = resolveAddress({ ...BLANK, site: 'https://news.example.com/' }, 'maria/news');
  assert.deepEqual([own.site, own.base, own.isFork], ['https://news.example.com', '/', true]);
  assert.equal(resolveAddress({ ...BLANK, site: 'https://example.com', base: '/news' }, 'maria/x').base, '/news');
  assert.equal(resolveAddress({ ...BLANK, site: 'https://maria.github.io' }, 'maria/x').base, '/x');
});

test('warning for fields not customized', () => {
  const original = { author: ORIGIN.author, home: { en: 'https://cpzjunior.github.io/' } };
  assert.deepEqual(pendingFields(original, { isFork: false }), []);
  assert.deepEqual(pendingFields(original, { isFork: true }), ['author', 'home']);
  assert.deepEqual(pendingFields({ author: 'Maria', home: null }, { isFork: true }), []);
  assert.deepEqual(pendingFields({ author: 'Maria', home: 'https://maria.dev' }, { isFork: true }), []);
});

test('config has a name and an author', () => {
  assert.ok(CONFIG.name);
  assert.ok(CONFIG.author);
});
