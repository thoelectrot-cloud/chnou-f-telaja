// ============================================================================
// THE HEART OF THE APP. index.html loads this file, and this file uses the others.
//
// The idea of the project:
//   You tell the app what is in your fridge (write it, take a photo, or say it),
//   and the AI gives you 2 quick Moroccan recipes.
//
// The page has 3 screens in index.html: #home, #loading and #results.
// Only one is visible. show('results') changes the screen, the page never reloads.
//
// How this file works:
//   1. "state" remembers everything (language, meal, foods found, error...)
//   2. the draw...() functions show the state on the page
//   3. a click changes the state, then calls a draw...() function
//
// What happens when you click "3tini l-wasfa!":
//   search() -> js/api.js -> the server -> js/groq.js -> Groq
//   -> 2 recipes come back -> js/recipes.js draws the cards
// ============================================================================
import { NO_SERVER, getKey, getRecipes, readPhoto, readVoice, saveKey } from './api.js';
import { FOODS, findFood, splitFoods, translate } from './foods.js';
import { cutPhoto, record } from './media.js';
import { showRecipes } from './recipes.js';
import { SAMPLES } from './samples.js';
import { TEXTS } from './texts.js';
import { $, $$, addWords, flyTo, hasWord, icon, removeWord, splitList, wait } from './utils.js';

// The foods on the wooden shelf, and the foods that "Surprise me" can choose.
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
// All the texts in the current language: t().submit is "3tini l-wasfa!" in Darija.
const t = () => TEXTS[state.lang];

// Chooses the meal from the hour, so the user has one thing less to do.
function mealNow() {
  const hour = new Date().getHours();
  if (hour < 11) return 'ftor';
  if (hour < 16) return 'ghda';
  if (hour < 19) return 'kaskrot';
  return '3cha';
}

// ---------- Drawing the page from the state ----------

// Shows one screen and hides the other two.
function show(screen) {
  for (const id of ['home', 'loading', 'results']) $(`#${id}`).hidden = id !== screen;
  scrollTo(0, 0);
}

// Writes every text of the page again. It runs at the start and when the language changes.
// In index.html, data-text="submit" means: put TEXTS[language].submit here.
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

// The 4 meal buttons. aria-pressed="true" is the chosen one: the CSS makes it blue,
// and a screen reader can say it.
function drawMeals() {
  $$('[data-meal]').forEach((button) => {
    button.textContent = t().meals[button.dataset.meal];
    button.setAttribute('aria-pressed', button.dataset.meal === state.meal);
  });
}

// The moving shelf. The buttons are there 2 times, one group after the other:
// when the first group leaves the screen, the second one takes its place, so the loop never stops.
// The movement itself is in css/style.css ("Shelf animation").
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

// Puts a check on the shelf foods that are already in the text field.
function drawPressedFoods() {
  $$('[data-food]').forEach((button) => button.setAttribute('aria-pressed', hasWord(field.value, FOODS[button.dataset.food][state.lang])));
}

// Shows the error under the field. When the field is empty, the big title changes too: "T-tlaja khawya!"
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

// Every change of the text field by the app goes through here, so the page always follows.
function setIngredients(text) {
  field.value = text.slice(0, 300);
  drawPressedFoods();
  drawFound();
}

// The user changes the language: "maticha" becomes "tomates".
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

// The main function: it takes the ingredients and shows 2 recipes.
//
// try      the normal way: ask, wait, show the results
// catch    something went wrong: go back home and show the error
// finally  always runs at the end, with or without an error
async function search() {
  if (!field.value.trim()) return setError('empty');
  if (NO_SERVER && !getKey() && !keySkipped) return askKey(search);

  setError(null);
  show('loading');
  const stopLines = changeLines();
// An AbortController is a stop button for fetch(). goHome() uses it when the user cancels.
  const request = new AbortController();
  state.request = request;

  try {
    const question = { ingredients: field.value, time: minutes(), meal: state.meal, lang: state.lang };
    let sample = false;
// Promise.all waits for 2 things at the same time: the recipes, and 1.8 seconds.
// So the fridge animation has time to play, even when the AI is very fast.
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

// error.message is a short code, like 'limit'. TEXTS.errors has the sentence for each code.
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

// Keeps the time between 5 and 180 minutes. Not a number? Then 20.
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

// Shows the foods that the AI found, or the problem. The photo and the voice both use it:
// findFoods is the function that asks the AI (readPhoto or readVoice).
// Sure foods go into the text field. The others become buttons with a +.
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

// The user chose a photo: show it, cut it (js/media.js), and ask the AI what is in it.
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

// The user clicked the mic: record (js/media.js), then send the sound to the AI.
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

// The real file inputs are hidden, because we cannot style them.
// Our buttons click on them, and "change" runs when a photo is chosen.
$('#camera').addEventListener('click', () => $('#camera-file').click());
$('#photo').addEventListener('click', () => $('#photo-file').click());
$('#camera-file').addEventListener('change', usePhoto);
$('#photo-file').addEventListener('change', usePhoto);
$('#mic').addEventListener('click', startMic);
$('#stop').addEventListener('click', () => stopRecording());

// ---------- Groq key window (only on GitHub Pages) ----------

let afterKey = null; // what to do after the window closes
let keySkipped = false; // the user wants to see the sample recipes

// Opens the window. next is what we do after the key is saved, for example search().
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

// A form normally reloads the page. preventDefault() stops that, and we search instead.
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

// Runs at every letter that the user types.
field.addEventListener('input', () => {
  setError(null);
  drawPressedFoods();
  drawFound();
});

// One listener for the whole shelf, not one for each food.
// So it still works after drawShelf() makes new buttons. closest() finds the button that was clicked.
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
// Everything above only prepares the app. This line shows the page for the first time.

drawTexts();
