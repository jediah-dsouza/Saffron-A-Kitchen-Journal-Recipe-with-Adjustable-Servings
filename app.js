import { formatScaledQuantity } from './recipe.mjs';

const BASE_SERVINGS = 2;
const MIN_SERVINGS = 1;
const MAX_SERVINGS = 8;
let servings = BASE_SERVINGS;

const countOutput = document.querySelector('#servings-count');
const servingsWord = document.querySelector('#servings-word');
const announcement = document.querySelector('#servings-announcement');
const decreaseButton = document.querySelector('#decrease-servings');
const increaseButton = document.querySelector('#increase-servings');
const ingredientRows = [...document.querySelectorAll('.ingredient[data-amount]')];

function render({ announce = false } = {}) {
  countOutput.value = String(servings);
  countOutput.textContent = String(servings);
  servingsWord.textContent = servings === 1 ? 'serving' : 'servings';
  decreaseButton.setAttribute('aria-disabled', String(servings === MIN_SERVINGS));
  increaseButton.setAttribute('aria-disabled', String(servings === MAX_SERVINGS));

  for (const row of ingredientRows) {
    const amount = Number(row.dataset.amount);
    const unit = row.dataset.unit;
    row.querySelector('.ingredient__amount').textContent = formatScaledQuantity(amount, unit, servings, BASE_SERVINGS);
  }

  if (announce) {
    announcement.textContent = `Recipe now makes ${servings} ${servings === 1 ? 'serving' : 'servings'}. Ingredient quantities have been updated.`;
  }
}

decreaseButton.addEventListener('click', () => {
  if (servings <= MIN_SERVINGS) return;
  servings -= 1;
  render({ announce: true });
});

increaseButton.addEventListener('click', () => {
  if (servings >= MAX_SERVINGS) return;
  servings += 1;
  render({ announce: true });
});

render();
