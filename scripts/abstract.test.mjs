// node --test scripts/abstract.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { decodeAbstract } from '../src/lib/providers/openalex.ts';

test('restores word order and repeated words', () => {
  // OpenAlex lists each word once, with every position it appears at.
  const index = { not: [3], the: [0, 4], model: [1], reads: [2], code: [5] };
  assert.equal(decodeAbstract(index), 'the model reads not the code');
});

test('missing or empty abstract gives an empty string', () => {
  assert.equal(decodeAbstract(undefined), '');
  assert.equal(decodeAbstract(null), '');
  assert.equal(decodeAbstract({}), '');
});
