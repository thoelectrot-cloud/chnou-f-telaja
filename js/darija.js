// ============================================================================
// WRITES THE RECIPES IN DARIJA
//
// The AI is bad at Darija, so it never writes it. It only gives us a plan in simple English:
//   { action: 'fry', foods: ['onion'], with: ['olive_oil'], minutes: 3 }
// and this file writes the sentence:
//   "9elli l-basla f zit l-3oud, 3 d9aye9."
//
// The way of a plan: writeRecipe() at the end of the file
//   title()     finds the name and the drawing of the dish
//   repair()    fixes the mistakes of the AI (raw eggs, forgotten steps...)
//   STEPS       has the sentence for each action
//   quantity()  writes "2 m3ale9" or "nos kas"
//
// A sentence sounds wrong? Change it in STEPS, and it is right in every recipe.
// ============================================================================
import { FOODS } from './foods.js';

// ---------- Words ----------

const name = (food) => (food === 'water' ? 'lma' : FOODS[food]?.dz ?? food);

// With the article: basla -> l-basla, touma -> t-touma, chifleur -> ch-chifleur
function the(food) {
  if (food === 'water') return 'l-ma';
  if (!FOODS[food]) return food; // a word of the user that we do not know: we do not touch it
  const word = name(food);
  if (word.startsWith('zit ')) return word; // zit l-3oud
  const first = word.match(/^(ch|[tdnrsz])/)?.[0] ?? 'l';
  return `${first}-${word}`;
}

// ['l-basla', 't-touma', 'l-maticha'] -> "l-basla, t-touma w l-maticha"
const join = (words) => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} w ${words.at(-1)}`);

// 3 -> "3 d9aye9", 20 -> "20 d9i9a", 75 -> "sa3a w 15 d9i9a"
function time(minutes) {
  if (minutes < 1) return '';
  if (minutes === 1) return 'd9i9a';
  if (minutes >= 60) return minutes === 60 ? 'sa3a' : `sa3a w ${minutes - 60} d9i9a`;
  return `${minutes} ${minutes <= 10 ? 'd9aye9' : 'd9i9a'}`;
}

// ---------- Quantities ----------

// [one, many]
const UNITS = {
  piece: ['', ''],
  spoon: ['m3il9a', 'm3ale9'],
  small_spoon: ['m3il9a sghira', 'm3ale9 sghar'],
  glass: ['kas', 'kisan'],
  gram: ['g', 'g'],
  clove: ['fess', 'fsous'],
  slice: ['terf', 'trafat'],
  handful: ['9ebta', '9ebtat'],
};
const PARTS = { 0.25: 'rbe3', 0.5: 'nos', 0.75: 'tlata d rbe3' };

// (2, 'spoon') -> "2 m3ale9", (0.5, 'glass') -> "nos kas", (0, ...) -> "chwiya"
function quantity(amount, unit) {
  if (!UNITS[unit] || !(amount > 0)) return 'chwiya'; // a little
  if (unit === 'small_spoon' && amount < 0.5) return 'chwiya';
  if (unit === 'gram') return `${Math.round(amount)} g`;

  const rounded = Math.max(0.25, Math.round(amount * 4) / 4); // 0.3 -> 0.25
  const whole = Math.floor(rounded);
  const part = PARTS[rounded - whole];
  if (!whole) return `${part} ${UNITS[unit][0]}`.trim(); // nos kas
  const word = UNITS[unit][whole > 1 ? 1 : 0];
  return [`${whole} ${word}`.trim(), part].filter(Boolean).join(' w '); // 1 kas w nos
}

// ---------- Steps ----------
// f: the foods, w: the "with" foods, t: the time. A step that needs foods is skipped when there are none.

const on = (t) => (t ? `, ${t}` : '');
const STEPS = {
  wash: ({ f }) => f && `Ghsel ${f} mzyan`,
  peel: ({ f }) => f && `9echcher ${f}`,
  cut: ({ f }) => f && `9ette3 ${f} trafat`,
  cut_small: ({ f }) => f && `9ette3 ${f} trafat sghar`,
  slice: ({ f }) => f && `9ette3 ${f} trafat r9a9`,
  grate: ({ f }) => f && `7ekk ${f}`,
  crush: ({ f }) => f && `De9 ${f}`,
  mash: ({ f }) => f && `M3es ${f} mzyan`,
  heat: ({ f }) => `Sekhen ${f || 'z-zit'} f l-me9la`,
  fry: ({ f, w, t }) => `9elli ${f || 'kolchi'}${w ? ` f ${w}` : ''}${on(t)}`,
  saute: ({ f, w, t }) => `Chehher ${f || 'kolchi'}${w ? ` f ${w}` : ''}${on(t)}`,
  boil: ({ f, t }) => `Sle9 ${f || 'kolchi'} f l-ma${on(t)}`,
  steam: ({ f, t }) => `Fewwer ${f || 'kolchi'}${on(t)}`,
  grill: ({ f, t }) => `Chwi ${f || 'kolchi'}${on(t)}`,
  toast: ({ f, t }) => `7emmer ${f || 'kolchi'}${on(t)}`,
  bake: ({ f, t }) => `Dir ${f || 'kolchi'} f l-ferran${on(t)}`,
  add: ({ f }) => f && `Zid ${f}`,
  add_water: () => 'Zid chwiya d l-ma',
  cover_with_water: () => 'Zid l-ma 7tta yghetti kolchi',
  beat: ({ f, w }) => f && `Khfe9 ${f}${w ? ` m3a ${w}` : ' mzyan'}`,
  mix: ({ f, w }) => `Khellet ${f || 'kolchi'}${w ? ` m3a ${w}` : ''} mzyan`,
  break_on_top: ({ f }) => `Herres ${f || 'l-bayd'} mn l-fo9`,
  pour: ({ f, w }) => f && `Kebb ${f}${w ? ` fo9 ${w}` : ' mn l-fo9'}`,
  put_on: ({ f, w }) => f && `7ett ${f}${w ? ` fo9 ${w}` : ' mn l-fo9'}`,
  fill: ({ f, w }) => f && w && `3emmer ${f} b ${w}`,
  spread: ({ f, w }) => f && `Dhen ${w || 'l-khobz'} b ${f}`,
  dip: ({ f, w }) => f && w && `Ghettes ${f} f ${w}`,
  marinate: ({ f, w }) => f && `Chermel ${f}${w ? ` b ${w}` : ''}`,
  simmer: ({ t }) => `Khelli kolchi ytib 3la nar hadya${on(t)}`,
  cover: ({ t }) => `Ghetti w khelli kolchi ytib${on(t)}`,
  turn: ({ f, t }) => `9leb ${f || 'kolchi'} l j-jiha khra${on(t)}`,
  drain: ({ f }) => f && `Seffi ${f} mn l-ma`,
  chill: ({ f, t }) => `7ett ${f || 'kolchi'} f t-tlaja${on(t)}`,
  serve: ({ f }) => `9eddem kolchi skhoun${f ? ` m3a ${f}` : ''}`,
  serve_cold: ({ f }) => `9eddem kolchi bared${f ? ` m3a ${f}` : ''}`,
};

// ---------- Names of the dishes: [the word, the drawing in assets/dishes, the foods it must have] ----------

const KNOWN = {
  shakshuka: ['Bayd b maticha', 'eggs', ['egg', 'tomato']],
  zaalouk: ['Za3louk', 'salad', ['eggplant']],
  taktouka: ['Taktouka', 'salad', ['tomato', 'green_pepper']],
  bissara: ['Bissara', 'soup', ['fava_beans']],
  harira: ['Harira', 'soup', ['tomato', 'lentils']],
  maakouda: ['M3a9da', 'toast', ['potato']],
  moroccan_salad: ['Chlada meghribiya', 'salad', ['tomato', 'onion']],
  stewed_lentils: ['3des mtbboukh', 'soup', ['lentils']],
  stewed_white_beans: ['Loubia mtbboukha', 'soup', ['white_beans']],
  kefta_tajine: ['Tajine d l-kefta', 'tajine', ['minced_meat']],
};
const KINDS = {
  omelette: ['Omelette', 'eggs'],
  eggs: ['Bayd', 'eggs'],
  salad: ['Chlada', 'salad'],
  soup: ['Chorba', 'soup'],
  tajine: ['Tajine', 'tajine'],
  stew: ['Mer9a', 'tajine'],
  sandwich: ['Sandwich', 'toast'],
  toast: ['Khobz m7emmer', 'toast'],
  couscous: ['Seksou', 'couscous'],
  pasta: ['Ma9aroni', 'soup'],
  rice: ['Rouz', 'couscous'],
  puree: ['Purée', 'soup'],
  grilled: ['Chwa', 'tajine'],
  fried: ['Me9la', 'tajine'],
  oven: ['Tabsil f l-ferran', 'tajine'],
};
const SAME = { eggs: 'egg', omelette: 'egg', toast: 'bread', sandwich: 'bread', couscous: 'couscous', pasta: 'pasta', rice: 'rice' }; // no "Bayd b l-bayd"

// A known dish first ("Bayd b maticha"), but only if its foods are really in the recipe.
// If not, we build a name: kind + main foods, like "Chorba b l-khizzou".
function title({ known, kind, main_foods, ingredients }) {
  const all = ingredients.map(({ food }) => food);
  if (KNOWN[known]?.[2].every((food) => all.includes(food))) return KNOWN[known];

  const [word, art] = KINDS[kind] ?? KINDS.fried;
  const good = (food) => food !== SAME[kind] && !SMALL.includes(food);
  const main = main_foods.filter(good);
  const foods = (main.length ? main : all.filter(good)).slice(0, 2).map(the);
  return [foods.length ? `${word} b ${join(foods)}` : word, art];
}

// ---------- The icon next to each ingredient ----------

const ICONS = {
  egg: ['egg'], tomato: ['tomato', 'tomato_paste'], onion: ['onion'], potato: ['potato', 'sweet_potato'], carrot: ['carrot'],
  bread: ['bread', 'toast_bread', 'msemen', 'baghrir', 'harcha', 'warka'],
  oil: ['oil', 'olive_oil', 'vinegar'],
  herb: ['parsley', 'coriander', 'celery', 'mint', 'thyme', 'basil', 'bay_leaf'],
  spice: ['salt', 'black_pepper', 'cumin', 'paprika', 'turmeric', 'ginger', 'cinnamon', 'saffron', 'ras_el_hanout', 'harissa'],
};
// Too small to give a dish its name
const SMALL = [...ICONS.oil, ...ICONS.spice, ...ICONS.herb.filter((food) => food !== 'celery'), 'garlic', 'bread'];

const icon = (food) => Object.keys(ICONS).find((key) => ICONS[key].includes(food)) ?? 'other';

// ---------- Repairing the plan: the AI sometimes forgets things ----------

const HEAT = ['fry', 'saute', 'boil', 'steam', 'grill', 'toast', 'bake', 'simmer', 'cover', 'turn'];
const IN_PAN = ['add', 'pour', 'put_on', 'break_on_top', 'mix', 'fill'];
// Foods that we never serve raw, and the minutes that we add when the AI forgets to cook them
const RAW = {
  egg: 4, chicken: 15, turkey: 15, beef: 20, lamb: 20, minced_meat: 10, sausage: 10, liver: 8, fish: 10, salmon: 10, sardines: 8, shrimp: 5, squid: 10,
};
const step = (action, foods = [], minutes = 0) => ({ action, foods, with: [], minutes });

// Is the food cooked, or is it already in the pan when something cooks?
function isCooked(food, steps) {
  const inPan = steps.findIndex(({ action, foods }) => IN_PAN.includes(action) && foods.includes(food));
  return steps.some(({ action, foods, with: under }, i) => HEAT.includes(action)
    && (foods.includes(food) || (inPan >= 0 && i > inPan) || (['fry', 'toast', 'bake'].includes(action) && under.includes(food))));
}

// The foods of the recipe that no step uses. Spices, oil and herbs do not count.
export function forgotten({ ingredients, steps }) {
  const used = new Set(steps.flatMap((one) => [...one.foods, ...one.with]));
  return ingredients.map(({ food }) => food).filter((food) => !used.has(food) && !SMALL.includes(food));
}

// Checks the plan before we write it. The most important rule: never serve raw eggs, meat or fish.
function repair({ kind, steps }) {
  // Only the steps that give a real sentence. A hidden step must not count as cooking.
  let fixed = steps
    .map((one) => (one.action === 'break_on_top' && !one.foods.length ? { ...one, foods: ['egg'] } : one))
    .filter((one) => STEPS[one.action]?.({ f: one.foods.join(), w: one.with.join(), t: '' }));

  // Boiled eggs: 10 minutes, and then we cut them. We do not break them like raw eggs.
  const boiled = fixed.findIndex(({ action, foods }) => action === 'boil' && foods.includes('egg'));
  if (boiled >= 0) {
    fixed = fixed.map((one, i) => {
      if (i === boiled) return { ...one, minutes: Math.max(10, one.minutes) };
      return i > boiled && one.action === 'break_on_top' ? { ...one, action: 'cut' } : one;
    });
  }

  // Eggs, meat and fish must cook. "dip" counts too: the bread with egg goes in the pan after it.
  const used = new Set(fixed.flatMap(({ foods, with: under }) => [...foods, ...under]));
  for (const food of Object.keys(RAW).filter((name) => used.has(name))) {
    const dip = fixed.findIndex(({ action, with: under }) => action === 'dip' && under.includes(food));
    if (isCooked(food, fixed) || (dip >= 0 && fixed.slice(dip + 1).some(({ action }) => HEAT.includes(action)))) continue;
    const end = fixed.at(-1)?.action.startsWith('serve') ? fixed.length - 1 : fixed.length;
    const inPan = fixed.some(({ action, foods }) => IN_PAN.includes(action) && foods.includes(food));
    fixed.splice(end, 0, ...(inPan ? [] : [step(food === 'egg' ? 'pour' : 'add', [food])]), step('cover', [], RAW[food]));
  }

  // Wash everything first, and do not add water twice.
  const wet = fixed.some(({ action }) => action === 'cover_with_water');
  fixed = [...fixed.filter(({ action }) => action === 'wash'), ...fixed.filter(({ action }) => action !== 'wash')]
    .filter(({ action, foods }) => !(wet && (action === 'add_water' || (action === 'add' && foods.join() === 'water'))));

  // A salad is not served hot.
  if (kind === 'salad') fixed = fixed.map((one) => (one.action === 'serve' ? { ...one, action: 'serve_cold' } : one));

  // "9ette3 l-btata." + "9ette3 l-krafes." -> "9ette3 l-btata w l-krafes."
  return fixed.reduce((list, one) => {
    const last = list.at(-1);
    const same = last && last.action === one.action && !last.minutes && !one.minutes && !last.with.length && !one.with.length && one.foods.length;
    if (same) last.foods = [...new Set([...last.foods, ...one.foods])];
    else list.push({ ...one });
    return list;
  }, []);
}

// "l-kamoun, t-ta7mira w l-kherkoum" -> "l-3etriya" (the spices), when they all go in together
const SPICES = ICONS.spice.filter((food) => food !== 'salt');
function shortList(foods, all) {
  const spices = foods.filter((food) => SPICES.includes(food));
  if (spices.length < 3 || spices.length < all.length) return join(foods.map(the));
  return join([...foods.filter((food) => !SPICES.includes(food)).map(the), 'l-3etriya']);
}

// ---------- The plan of the AI -> a recipe for the page ----------

const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// The main function of this file: js/groq.js gives it a plan and gets a recipe that js/recipes.js can draw.
export function writeRecipe(plan) {
  const [dish, art] = title(plan);
  const spices = plan.ingredients.map(({ food }) => food).filter((food) => SPICES.includes(food));
  const steps = repair(plan)
    .map((one) => STEPS[one.action]({ f: shortList(one.foods, spices), w: join(one.with.map(the)), t: time(one.minutes) }))
    .filter(Boolean)
    .map((sentence) => `${capital(sentence)}.`);

  return {
    name: dish,
    minutes: plan.minutes,
    art,
    ingredients: plan.ingredients.map(({ food, amount, unit }) => ({ name: capital(name(food)), quantity: quantity(amount, unit), icon: icon(food) })),
    steps,
  };
}

// The words that the AI may use in its plan. js/groq.js puts them in the prompt.
// So when you add a new action to STEPS, the AI knows it too.
export const PLAN_WORDS = {
  actions: Object.keys(STEPS).join(', '),
  units: Object.keys(UNITS).join(', '),
  kinds: Object.keys(KINDS).join(', '),
  known: Object.keys(KNOWN).join(', '),
};
