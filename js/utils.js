// ============================================================================
// SMALL HELPERS that many files use. They know nothing about the rest of the app.
// ============================================================================

// Short names: $('#form') finds one element, $$('.lang') finds all of them, as a list.
export const $ = (selector, parent = document) => parent.querySelector(selector);
export const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// await wait(1800) waits 1.8 seconds.
export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// The HTML of an icon. All the icons are in one file: assets/icons.svg
export const icon = (name, classes = '') => `<svg class="icon ${classes}" aria-hidden="true"><use href="assets/icons.svg#${name}"></use></svg>`;

// Puts a hidden joiner after "-", so words like "l-basla" stay on one line.
export const keepTogether = (text) => text.replaceAll('-', '-\u2060');

// ---------- The ingredients are one text, separated by commas ----------

// 'bayd, maticha' -> ['bayd', 'maticha']
export const splitList = (text) => text.split(/[,،\n]/).map((word) => word.trim()).filter(Boolean);

const same = (a, b) => a.toLowerCase() === b.toLowerCase();

// Is the word already in the list?
export const hasWord = (text, word) => splitList(text).some((item) => same(item, word));

// Adds words at the end, but never the same word twice.
export function addWords(text, words, comma) {
  const list = splitList(text);
  for (const word of words) {
    if (!list.some((item) => same(item, word))) list.push(word);
  }
  return list.join(comma);
}

export const removeWord = (text, word, comma) => splitList(text).filter((item) => !same(item, word)).join(comma);

// ---------- Animation: the food flies from the shelf into the fridge ----------

// A copy of the picture flies from its place to the target, then disappears.
// People who turned off animations on their device do not see it.
export function flyTo(element, target) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const from = element.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const copy = element.cloneNode();
  copy.style.cssText = `position: fixed; z-index: 20; left: ${from.left}px; top: ${from.top}px; width: ${from.width}px; height: ${from.height}px; max-width: none; pointer-events: none;`;
  document.body.append(copy);

  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height / 2 - from.top - from.height / 2;
  const animation = copy.animate(
    [
      { transform: 'none' },
      { transform: `translate(${x / 2}px, ${Math.min(0, y) - 90}px) scale(1.1) rotate(12deg)`, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(0.3) rotate(30deg)`, opacity: 0.4 },
    ],
    { duration: 650, easing: 'ease-in-out' }
  );
  animation.onfinish = () => copy.remove();
}
