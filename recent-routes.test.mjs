import assert from 'node:assert/strict';
import test from 'node:test';
import { restoreRecentRoutes } from './recent-routes.mjs';

const catalog = ['mirror-maze', 'crater-count', 'paper-ferry'];

function restore(savedSlugs, available = catalog) {
  return restoreRecentRoutes(JSON.stringify(savedSlugs), available);
}

test('replays recent entries in saved newest-first order, independent of catalog order', () => {
  assert.deepEqual(restore(['paper-ferry', 'crater-count', 'mirror-maze']), [
    '/play/paper-ferry',
    '/play/crater-count',
    '/play/mirror-maze',
  ]);
});

test('normalizes saved slugs and keeps only their first occurrence', () => {
  assert.deepEqual(restore([' Crater-Count ', 'paper-ferry', 'crater-count', 'Paper-Ferry']), [
    '/play/crater-count',
    '/play/paper-ferry',
  ]);
});

test('drops removed games, non-string entries, and saved URL-shaped values', () => {
  assert.deepEqual(restore([
    'removed-game', null, 9, { slug: 'paper-ferry' },
    '/play/mirror-maze', 'https://example.test/play/crater-count', 'paper-ferry',
  ]), ['/play/paper-ferry']);
});

test('malformed, missing, or non-array storage produces an empty list', () => {
  for (const stored of [null, '', '{', '{}', 'null', '42', '"paper-ferry"']) {
    assert.deepEqual(restoreRecentRoutes(stored, catalog), []);
  }
});

test('validates the current catalog before constructing local links', () => {
  const available = ['bad/slug', 'mistyped?', 'Paper-Ferry', false, 'mirror-maze'];
  assert.deepEqual(restore(['bad/slug', 'mistyped?', 'paper-ferry', 'mirror-maze'], available), [
    '/play/mirror-maze',
  ]);
});
