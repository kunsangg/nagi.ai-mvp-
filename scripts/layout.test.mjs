// node --test scripts/layout.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findClearSpot } from '../src/lib/utils/layout.ts';

const GAP = 40;
const overlaps = (a, b) =>
  Math.abs(a.x - b.x) < (a.w + b.w) / 2 + GAP && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + GAP;

test('leaves a box alone when its spot is free', () => {
  const box = { x: 1000, y: 0, w: 380, h: 250 };
  assert.deepEqual(findClearSpot(box, [{ x: 0, y: 0, w: 420, h: 300 }]), { x: 1000, y: 0 });
});

test('moves a tall note off a paper whose centre is more than 180px away', () => {
  const paper = { x: 0, y: 0, w: 420, h: 300 };
  const note = { x: 150, y: 150, w: 380, h: 700 };
  const spot = findClearSpot(note, [paper]);
  assert.equal(overlaps({ ...note, ...spot }, paper), false);
  assert.ok(Math.hypot(spot.x - note.x, spot.y - note.y) < 600, 'stays close to where it was asked to go');
});

test('several notes added at the same point do not cover papers or each other', () => {
  const placed = [];
  for (let col = 0; col < 5; col++) {
    for (let row = 0; row < 5; row++) placed.push({ x: col * 480, y: row * 360, w: 420, h: 300 });
  }
  for (let i = 0; i < 5; i++) {
    const note = { x: 960, y: 720, w: 380, h: 250 + i * 150 };
    const spot = findClearSpot(note, placed);
    const moved = { ...note, ...spot };
    assert.equal(placed.some(p => overlaps(moved, p)), false);
    placed.push(moved);
  }
});

test('falls back to the right when nothing nearby is free', () => {
  const wall = { x: 0, y: 0, w: 20000, h: 20000 };
  const note = { x: 0, y: 0, w: 380, h: 250 };
  assert.equal(overlaps({ ...note, ...findClearSpot(note, [wall]) }, wall), false);
});
