// ============================================================================
// DRAWS THE 2 RECIPE CARDS on the results page
//
// js/app.js calls showRecipes(). A recipe looks like this:
//   {
//     name: 'Bayd b maticha', minutes: 10, art: 'eggs',
//     ingredients: [{ name: 'Bayd', quantity: '3', icon: 'egg' }],
//     steps: ['9ette3 l-basla...', ...],
//   }
// "art" and "icon" are names of drawings in assets/dishes and assets/icons.
// In this file, t is the texts of the current language (js/texts.js).
// ============================================================================
import { $, $$, icon, keepTogether } from './utils.js';

const MEAL_ICONS = { ftor: 'sunrise', ghda: 'sun', kaskrot: 'tea', '3cha': 'moon' };

// "10 min", or in Arabic "10 دقائق" / "20 دقيقة"
function minutesText(n, t) {
  if (t.dir === 'rtl' && n >= 3 && n <= 10) return `${n} دقائق`;
  return `${n} ${t.minutes}`;
}

// One ingredient: a checkbox, a small drawing, the name and the quantity.
// The AI wrote these words, so we always use textContent, never innerHTML:
// innerHTML could run bad code hidden in the text, textContent only shows it.
function ingredientLine(item) {
  const li = document.createElement('li');
  li.innerHTML = `
    <label>
      <input type="checkbox" class="sr-only">
      <span class="picture"><img width="22" height="22" alt="">${icon('check', 'tick')}</span>
      <bdi class="item"></bdi>
      <bdi class="quantity"></bdi>
    </label>`;
  $('img', li).src = `assets/icons/${item.icon}.svg`;
  $('.item', li).textContent = keepTogether(item.name);
  $('.quantity', li).textContent = item.quantity;
  return li;
}

// One step: a star with its number, and the sentence. Ticking it is only CSS (:checked).
function stepLine(step, number) {
  const li = document.createElement('li');
  li.innerHTML = `
    <label>
      <input type="checkbox" class="sr-only">
      <span class="number"><svg viewBox="0 0 80 80" aria-hidden="true"><use href="#star" /></svg><b>${number}</b>${icon('check', 'tick')}</span>
      <bdi></bdi>
    </label>`;
  $('bdi', li).textContent = keepTogether(step);
  return li;
}

// The text that "Copy recipe" copies
function recipeText(recipe, t) {
  return [
    `${recipe.name} (${minutesText(recipe.minutes, t)})`,
    '',
    t.ingredients,
    ...recipe.ingredients.map((item) => `- ${item.name}: ${item.quantity}`),
    '',
    t.steps,
    ...recipe.steps.map((step, i) => `${i + 1}. ${step}`),
  ].join('\n');
}

async function copyRecipe(button, recipe, t) {
  const label = $('span', button);
  try {
    await navigator.clipboard.writeText(recipeText(recipe, t));
    label.textContent = t.copied;
  } catch {
    label.textContent = t.copyFailed;
  }
  setTimeout(() => (label.textContent = t.copy), 2000);
}

// Copies the <template> of index.html and fills it with one recipe.
function recipeCard(recipe, meal, t) {
  const card = $('#recipe-template').content.cloneNode(true).firstElementChild;

  $('.dish', card).src = `assets/dishes/${recipe.art}.svg`;
  $('.name', card).textContent = keepTogether(recipe.name);
  $('.minutes', card).textContent = minutesText(recipe.minutes, t);
  $('.meal', card).textContent = t.meals[meal];
  $('.meal-icon', card).setAttribute('href', `assets/icons.svg#${MEAL_ICONS[meal]}`);
  $$('[data-text]', card).forEach((element) => (element.textContent = t[element.dataset.text]));

  $('.ingredients', card).append(...recipe.ingredients.map(ingredientLine));
  $('.steps', card).append(...recipe.steps.map((step, i) => stepLine(step, i + 1)));

  // All steps ticked? Bssa7a w ra7a!
  $('.steps', card).addEventListener('change', () => {
    $('.done', card).hidden = $$('.steps input', card).some((box) => !box.checked);
  });
  $('.copy', card).addEventListener('click', (event) => copyRecipe(event.currentTarget, recipe, t));
  return card;
}

// The main function of this file. Computer: 2 cards side by side. Phone: one card, and tabs to change.
export function showRecipes(recipes, meal, t) {
  const cards = recipes.map((recipe) => recipeCard(recipe, meal, t));

  // Phones: a tab for each recipe
  const tabs = recipes.map((recipe, i) => {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'min-h-13 cursor-pointer rounded-3xl px-2.5 py-1.5 text-[15px] leading-tight font-extrabold aria-pressed:bg-primary aria-pressed:text-on-primary';
    tab.textContent = keepTogether(recipe.name);
    tab.addEventListener('click', () => choose(i));
    return tab;
  });

// Shows one recipe on phones. The CSS class "other" hides the card that is not chosen.
  function choose(number) {
    cards.forEach((card, i) => card.classList.toggle('other', i !== number));
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', i === number));
  }

  $('#tabs').replaceChildren(...tabs);
  $('#recipes').replaceChildren(...cards);
  choose(0);
}
