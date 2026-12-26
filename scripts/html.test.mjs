// node --test scripts/html.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, noteToHtml } from '../src/lib/utils/html.ts';

test('escapes markup so note text cannot inject HTML', () => {
  assert.equal(noteToHtml('<img src=x onerror="alert(1)">'), '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
  assert.equal(noteToHtml('**<script>**'), '<strong>&lt;script&gt;</strong>');
});

test('keeps existing entities but escapes a bare ampersand', () => {
  assert.equal(escapeHtml('R&amp;D & more'), 'R&amp;D &amp; more');
});

test('shows bold and leaves other text alone', () => {
  assert.equal(noteToHtml('**Finding:** 2 * 3\n- item'), '<strong>Finding:</strong> 2 * 3\n- item');
});
