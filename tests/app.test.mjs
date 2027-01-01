import test from 'node:test';
import assert from 'node:assert/strict';

class FakeElement {
  textContent = '';
  value = '';
  dataset = {};
  attributes = new Map();
  listeners = new Map();

  setAttribute(name, value) { this.attributes.set(name, value); }
  getAttribute(name) { return this.attributes.get(name); }
  addEventListener(name, callback) { this.listeners.set(name, callback); }
  click() { this.listeners.get('click')?.({ target: this }); }
  querySelector() { return this.amount; }
}

const decrease = new FakeElement();
const increase = new FakeElement();
const count = new FakeElement();
const servingsWord = new FakeElement();
const announcement = new FakeElement();
const ingredients = [
  { amount: 180, unit: 'g', expected: ['180 g', '270 g', '90 g'] },
  { amount: 1, unit: 'lemon', expected: ['1 lemon', '1 ½ lemons', '½ lemon'] },
  { amount: 1, unit: 'tbsp', expected: ['1 tbsp', '1 ½ tbsp', '½ tbsp'] },
  { amount: 0.25, unit: 'tsp', expected: ['¼ tsp', '⅜ tsp', '⅛ tsp'] },
].map(({ amount, unit, expected }) => {
  const row = new FakeElement();
  row.dataset = { amount: String(amount), unit };
  row.amount = new FakeElement();
  row.expected = expected;
  return row;
});
const elements = new Map([
  ['#decrease-servings', decrease],
  ['#increase-servings', increase],
  ['#servings-count', count],
  ['#servings-word', servingsWord],
  ['#servings-announcement', announcement],
]);

globalThis.document = {
  querySelector: (selector) => elements.get(selector),
  querySelectorAll: () => ingredients,
};

await import('../app.js');

test('a serving change updates the yield, all ingredient amounts, and a polite announcement', () => {
  assert.equal(count.textContent, '2');
  assert.deepEqual(ingredients.map((row) => row.amount.textContent), ingredients.map((row) => row.expected[0]));

  increase.click();
  assert.equal(count.textContent, '3');
  assert.equal(servingsWord.textContent, 'servings');
  assert.deepEqual(ingredients.map((row) => row.amount.textContent), ingredients.map((row) => row.expected[1]));
  assert.equal(announcement.textContent, 'Recipe now makes 3 servings. Ingredient quantities have been updated.');
});

test('minimum and maximum yields are announced and cannot be crossed', () => {
  for (let index = 0; index < 5; index += 1) increase.click();
  assert.equal(count.textContent, '8');
  assert.equal(increase.getAttribute('aria-disabled'), 'true');
  increase.click();
  assert.equal(count.textContent, '8');
  assert.equal(announcement.textContent, 'Recipe now makes 8 servings. Ingredient quantities have been updated.');
  assert.equal(Object.hasOwn(increase, 'disabled'), false);

  for (let index = 0; index < 7; index += 1) decrease.click();
  assert.equal(count.textContent, '1');
  assert.equal(servingsWord.textContent, 'serving');
  assert.equal(decrease.getAttribute('aria-disabled'), 'true');
  assert.deepEqual(ingredients.map((row) => row.amount.textContent), ingredients.map((row) => row.expected[2]));
  decrease.click();
  assert.equal(count.textContent, '1');
  assert.equal(announcement.textContent, 'Recipe now makes 1 serving. Ingredient quantities have been updated.');
  assert.equal(Object.hasOwn(decrease, 'disabled'), false);
});
