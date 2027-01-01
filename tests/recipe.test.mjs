import test from 'node:test';
import assert from 'node:assert/strict';
import { formatScaledQuantity } from '../recipe.mjs';

test('keeps the base recipe quantities at two servings', () => {
  assert.equal(formatScaledQuantity(180, 'g', 2), '180 g');
  assert.equal(formatScaledQuantity(1, 'lemon', 2), '1 lemon');
});

test('scales whole-number mass and liquid measures for one and three servings', () => {
  assert.equal(formatScaledQuantity(180, 'g', 1), '90 g');
  assert.equal(formatScaledQuantity(480, 'ml', 3), '720 ml');
});

test('formats fractional measures and ingredient plurals cleanly', () => {
  assert.equal(formatScaledQuantity(1, 'tbsp', 1), '½ tbsp');
  assert.equal(formatScaledQuantity(1, 'lemon', 3), '1 ½ lemons');
  assert.equal(formatScaledQuantity(8, 'leaf', 1), '4 leaves');
  assert.equal(formatScaledQuantity(0.25, 'tsp', 1), '⅛ tsp');
});

test('rounds fractional units to eighths and preserves mixed amounts', () => {
  assert.equal(formatScaledQuantity(3, 'tsp', 1), '1 ½ tsp');
  assert.equal(formatScaledQuantity(1, 'lemon', 5), '2 ½ lemons');
});

test('rejects invalid quantities and yields', () => {
  assert.throws(() => formatScaledQuantity(-1, 'g', 2), RangeError);
  assert.throws(() => formatScaledQuantity(1, 'g', 0), RangeError);
  assert.throws(() => formatScaledQuantity(1, 'g', 2, 0), RangeError);
});
