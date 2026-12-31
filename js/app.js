// The heart of the app: the state, and what every button does.
import { NO_SERVER, getKey, getRecipes, readPhoto, readVoice, saveKey } from './api.js';
import { FOODS, findFood, splitFoods, translate } from './foods.js';
import { cutPhoto, record } from './media.js';
import { showRecipes } from './recipes.js';
import { SAMPLES } from './samples.js';
import { TEXTS } from './texts.js';
import { $, $$, addWords, flyTo, hasWord, icon, removeWord, splitList, wait } from './utils.js';

const SHELF = ['egg', 'tomato', 'bread', 'onion', 'potato', 'carrot']; // names from foods.js
const SURPRISE = [...SHELF, 'chicken', 'tuna', 'fresh_cheese', 'green_pepper', 'lentils', 'rice', 'zucchini', 'olives', 'minced_meat'];
const MIN_TIME = 5;
const MAX_TIME = 180;

const field = $('#ingredients');
const timeInput = $('#time');

// ---------- State: everything the app needs to remember ----------

const saved = localStorage.getItem('lang');
const state = {
  lang: TEXTS[saved] ? saved : 'dz',
  meal: mealNow(),
  found: [], // the foods from the last photo or recording: { name: { dz, fr, ar }, sure }
  error: null, // a name from TEXTS.errors, or null
  results: null, // { recipes, sample }
  request: null, // lets us cancel the search
};
const t = () => TEXTS[state.lang];

function mealNow() {
  const hour = new Date().getHours();
  if (hour < 11) return 'ftor';
  if (hour < 16) return 'ghda';
  if (hour < 19) return 'kaskrot';
  return '3cha';
}

// ---------- Drawing the page from the state ----------

function show(screen) {
  for (const id of ['home', 'loading', 'results']) $(`#${id}`).hidden = id !== screen;
  scrollTo(0, 0);
}

function drawTexts() {
  document.documentElement.lang = t().lang;
  document.documentElement.dir = t().dir; // "rtl" flips the whole page for Arabic

  $$('[data-text]').forEach((element) => (element.textContent = t()[element.dataset.text]));
  $$('.lang').forEach((button) => button.setAttribute('aria-pressed', button.dataset.lang === state.lang));
  field.placeholder = t().placeholder;
  $('#time-less').ariaLabel = t().timeLess;
  $('#time-more').ariaLabel = t().timeMore;

  const today = new Date();
  const greeting = today.getDay() === 5 ? 'friday' : today.getHours() < 12 ? 'morning' : 'evening';
  $('#greeting span').textContent = t().greetings[greeting];

  drawMeals();
  drawShelf();
  drawFound();
  drawError();
  drawUnknown();
  if (state.results) showRecipes(state.results.recipes, state.meal, t());
}

function drawMeals() {
  $$('[data-meal]').forEach((button) => {
    button.textContent = t().meals[button.dataset.meal];
    button.setAttribute('aria-pressed', button.dataset.meal === state.meal);
  });
}

function drawShelf() {
  const buttons = SHELF.map((food) => `
    <button type="button" data-food="${food}" aria-pressed="${hasWord(field.value, FOODS[food][state.lang])}">
      <img src="assets/food/${food}.svg" alt="">${icon('check')}<span>${FOODS[food][state.lang]}</span>
    </button>`).join('');

  $('#shelf').innerHTML = `<div class="shelf-track">${buttons}${buttons}</div>`;
}


// The foods that the AI found. In the field: tap to remove. Not sure: tap to add.
function drawFound() {
  const inField = (food) => hasWord(field.value, food.name[state.lang]);
  const draw = (list, foods, sign, action) => {
    list.replaceChildren(...foods.map((food) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'found-chip';
      button.ariaLabel = `${action} ${food.name[state.lang]}`;
      button.append(food.name[state.lang], Object.assign(document.createElement('span'), { textContent: sign, className: 'text-xl leading-none text-accent' }));
      button.addEventListener('click', () => toggle(food.name[state.lang]));
      return button;
    }));
    list.parentElement.hidden = foods.length === 0;
  };
  draw($('#found-list'), state.found.filter(inField), '×', t().remove);
  draw($('#maybe-list'), state.found.filter((food) => !food.sure && !inField(food)), '+', t().add);
}

// "We do not know this word: ..." above the recipes
function drawUnknown() {
  const words = state.found.flatMap((food) => Object.values(food.name)); // the names from a photo are fine
  const unknown = splitFoods(field.value).filter((word) => !findFood(word) && !words.includes(word));
  $('#unknown-note').hidden = unknown.length === 0;
  $('#unknown-note span').textContent = `${t().unknown} ${unknown.join(t().comma)}`;
}

function drawPressedFoods() {
  $$('[data-food]').forEach((button) => button.setAttribute('aria-pressed', hasWord(field.value, FOODS[button.dataset.food][state.lang])));
}

function drawError() {
  const empty = state.error === 'empty';
  $('#greeting').hidden = empty;
  $('#title1').textContent = empty ? t().emptyTitle1 : t().title1;
  $('#title2').textContent = empty ? t().emptyTitle2 : t().title2;
  $('#title2').classList.toggle('text-accent', empty);
  $('#title-mark').textContent = empty ? '' : t().titleMark;
  $('#subtitle').textContent = empty ? t().emptyText : t().subtitle;

  field.setAttribute('aria-invalid', state.error !== null);
  $('#message').hidden = state.error === null;
  $('#message span').textContent = t().errors[state.error] ?? '';
}

function setError(error) {
  state.error = error;
  drawError();
}

function setIngredients(text) {
  field.value = text.slice(0, 300);
  drawPressedFoods();
  drawFound();
}

function inNewLanguage(word) {
  const found = state.found.find((food) => Object.values(food.name).includes(word));
  return found ? found.name[state.lang] : translate(word, state.lang);
}

// Adds the word, or removes it if it is already there.
function toggle(word) {
  setIngredients(hasWord(field.value, word) ? removeWord(field.value, word, t().comma) : addWords(field.value, [word], t().comma));
  setError(null);
}

// ---------- Searching for recipes ----------

async function search() {
  if (!field.value.trim()) return setError('empty');
  if (NO_SERVER && !getKey() && !keySkipped) return askKey(search);

  setError(null);
  show('loading');
  const stopLines = changeLines();
  const request = new AbortController();
  state.request = request;

  try {
    const question = { ingredients: field.value, time: minutes(), meal: state.meal, lang: state.lang };
    let sample = false;
    const [recipes] = await Promise.all([
      getRecipes(question, request.signal).catch((error) => {
        if (error.message !== 'noKey') throw error;
        sample = true; // no key yet: show the example recipes
        return SAMPLES[state.lang];
      }),
      wait(1800), // the door needs a moment to open
    ]);
    if (request.signal.aborted) return;

    state.results = { recipes, sample };
    $('#sample-note').hidden = !sample;
    drawUnknown();
    showRecipes(recipes, state.meal, t());
    show('results');
  } catch (error) {
    if (request.signal.aborted) return; // the user pressed cancel
    show('home');
    showProblem(error);
  } finally {
    stopLines();
  }
}

// Shows the sentences of the loading page one after the other.
function changeLines() {
  let number = 0;
  const line = $('#loading-line');
  const next = () => {
    const fresh = line.cloneNode();
    fresh.textContent = t().loadingLines[number++ % t().loadingLines.length];
    $('#loading-line').replaceWith(fresh); // a new element plays the animation again
  };
  next();
  const timer = setInterval(next, 2600);
  return () => clearInterval(timer);
}

function showProblem(error) {
  const known = error.message in t().errors;
  if (!known) console.error(error);
  setError(known ? error.message : 'server');
  if (NO_SERVER && ['noKey', 'badKey'].includes(error.message)) askKey();
}

function goHome() {
  state.request?.abort();
  show('home');
}

// ---------- Time ----------

const inRange = (number) => Math.min(MAX_TIME, Math.max(MIN_TIME, Math.round(number) || 20));
const minutes = () => inRange(Number(timeInput.value));

$('#time-less').addEventListener('click', () => (timeInput.value = inRange(minutes() - 5)));
$('#time-more').addEventListener('click', () => (timeInput.value = inRange(minutes() + 5)));
timeInput.addEventListener('input', () => (timeInput.value = timeInput.value.replace(/[^0-9]/g, '')));
timeInput.addEventListener('blur', () => (timeInput.value = minutes()));

// ---------- Photo and voice ----------

// Covers the text field while we look or listen. kind: 'photo', 'listen', 'voice' or null
function cover(kind, text = '', photo = '') {
  $('#cover').hidden = !kind;
  $('#cover-text').textContent = text;
  $('#cover-photo').hidden = kind !== 'photo';
  $('#cover-photo').src = photo;
  $('#cover-beam').hidden = kind !== 'photo';
  $('#cover-waves').hidden = kind !== 'listen';
  $('#stop').hidden = kind !== 'listen';
  $('#mic').hidden = kind === 'listen';
  for (const id of ['camera', 'photo', 'mic']) $(`#${id}`).disabled = Boolean(kind);
}

// Shows the foods that the AI found, or the problem.
async function addFound(findFoods) {
  try {
    state.found = await findFoods();
    const sure = state.found.filter((food) => food.sure).map((food) => food.name[state.lang]);
    setIngredients(addWords(field.value, sure, t().comma));
    setError(null);
  } catch (error) {
    showProblem(error);
  } finally {
    cover(null);
  }
}

async function usePhoto(event) {
  const file = event.target.files[0];
  event.target.value = ''; // so the same photo can be chosen again
  if (!file) return;

  setError(null);
  const url = URL.createObjectURL(file);
  cover('photo', t().scanning, url);
  await addFound(async () => {
    const photos = await cutPhoto(file).catch(() => { throw new Error('badPhoto'); });
    return readPhoto(photos);
  });
  URL.revokeObjectURL(url);
}

let stopRecording = () => {};

async function startMic() {
  setError(null);
  try {
    stopRecording = await record({
      onSecond: (n) => cover('listen', `${t().listening} ${n}s`),
      onDone: (sound) => {
        cover('voice', t().understanding);
        addFound(() => readVoice(sound, state.lang));
      },
    });
    cover('listen', t().listening);
  } catch {
    setError('noMic'); // the user said no, or there is no microphone
  }
}

$('#camera').addEventListener('click', () => $('#camera-file').click());
$('#photo').addEventListener('click', () => $('#photo-file').click());
$('#camera-file').addEventListener('change', usePhoto);
$('#photo-file').addEventListener('change', usePhoto);
$('#mic').addEventListener('click', startMic);
$('#stop').addEventListener('click', () => stopRecording());

// ---------- Groq key window (only on GitHub Pages) ----------

let afterKey = null; // what to do after the window closes
let keySkipped = false; // the user wants to see the sample recipes

function askKey(next = null) {
  afterKey = next;
  $('#key').value = getKey();
  $('#key-window').showModal();
}

$('#open-key').hidden = !NO_SERVER;
$('#open-key').addEventListener('click', () => askKey());
$('#key-form').addEventListener('submit', () => {
  saveKey($('#key').value);
  if (getKey()) afterKey?.();
});
$('#key-skip').addEventListener('click', () => {
  keySkipped = true;
  $('#key-window').close();
  afterKey?.();
});

// ---------- The other buttons ----------

$('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  search();
});
$('#cancel').addEventListener('click', goHome);
$('#edit').addEventListener('click', goHome);

$('#surprise').addEventListener('click', () => {
  state.found = [];
  const words = [...SURPRISE].sort(() => Math.random() - 0.5).slice(0, 4).map((food) => FOODS[food][state.lang]);
  setIngredients(words.join(t().comma));
  search();
});

field.addEventListener('input', () => {
  setError(null);
  drawPressedFoods();
  drawFound();
});

$('#shelf').addEventListener('click', (event) => {
  const button = event.target.closest('[data-food]');
  if (!button) return;
  const word = FOODS[button.dataset.food][state.lang];

  if (!hasWord(field.value, word)) flyTo($('img', button), field);
  toggle(word);
});

$$('[data-meal]').forEach((button) => button.addEventListener('click', () => {
  state.meal = button.dataset.meal;
  drawMeals();
}));

$$('.lang').forEach((button) => button.addEventListener('click', () => {
  state.lang = button.dataset.lang;
  localStorage.setItem('lang', state.lang);
  field.value = splitList(field.value).map(inNewLanguage).join(t().comma);
  drawTexts();
}));

$('#theme').addEventListener('click', () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', html.dataset.theme);
});

// ---------- Start ----------

drawTexts();
