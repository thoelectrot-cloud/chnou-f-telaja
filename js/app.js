// The heart of the app: the state, and what every button does.
import { getKey, getRecipes, readPhoto, readVoice, saveKey } from './groq.js';
import { record, shrinkPhoto } from './media.js';
import { showRecipes } from './recipes.js';
import { SAMPLES } from './samples.js';
import { TEXTS } from './texts.js';
import { $, $$, addWords, flyTo, hasWord, icon, removeWord, wait } from './utils.js';

const FOODS = ['egg', 'tomato', 'bread', 'onion', 'potato', 'carrot'];
const MIN_TIME = 5;
const MAX_TIME = 180;

const field = $('#ingredients');
const timeInput = $('#time');

// ---------- State: everything the app needs to remember ----------

const saved = localStorage.getItem('lang');
const state = {
  lang: TEXTS[saved] ? saved : 'dz',
  meal: mealNow(),
  error: null, // a name from TEXTS.errors, or null
  results: null, // { recipes, sample }
  request: null, // lets us cancel the search
  useSamples: false, // the user chose to try without a key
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
  drawError();
  if (state.results) showRecipes(state.results.recipes, state.meal, t());
}

function drawMeals() {
  $$('[data-meal]').forEach((button) => {
    button.textContent = t().meals[button.dataset.meal];
    button.setAttribute('aria-pressed', button.dataset.meal === state.meal);
  });
}

function drawShelf() {
  $('#shelf').innerHTML = FOODS.map((food) => `
    <button type="button" data-food="${food}" aria-pressed="${hasWord(field.value, t().foods[food])}">
      <img src="assets/food/${food}.svg" alt="">${icon('check')}<span>${t().foods[food]}</span>
    </button>`).join('');
}

function drawPressedFoods() {
  $$('[data-food]').forEach((button) => button.setAttribute('aria-pressed', hasWord(field.value, t().foods[button.dataset.food])));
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
  drawMessage(state.error ? t().errors[state.error] : '', 'warning', 'text-error');
}

function drawMessage(message, iconName, colour) {
  const box = $('#message');
  box.hidden = !message;
  box.classList.remove('text-error', 'text-ok');
  box.classList.add(colour);
  box.innerHTML = icon(iconName);
  box.append(message);
}

function setError(error) {
  state.error = error;
  drawError();
}

function setIngredients(text) {
  field.value = text.slice(0, 300);
  drawPressedFoods();
}

// ---------- Searching for recipes ----------

async function search() {
  if (!field.value.trim()) return setError('empty');
  if (!getKey() && !state.useSamples) return askKey(search);

  setError(null);
  show('loading');
  const stopLines = changeLines();
  const request = new AbortController();
  state.request = request;

  try {
    const sample = !getKey();
    const question = { ingredients: field.value, time: minutes(), meal: state.meal, lang: state.lang };
    const [recipes] = await Promise.all([
      sample ? SAMPLES[state.lang] : getRecipes(question, request.signal),
      wait(1800), // the door needs a moment to open
    ]);
    if (request.signal.aborted) return;

    state.results = { recipes, sample };
    $('#sample-note').hidden = !sample;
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
  if (error.message === 'badKey' || error.message === 'noKey') askKey();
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

// Adds the words that the AI found, or shows the problem.
async function addFound(findWords) {
  try {
    const words = await findWords();
    setIngredients(addWords(field.value, words, t().comma));
    setError(null);
    drawMessage(t().found, 'check', 'text-ok');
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
    const photo = await shrinkPhoto(file).catch(() => { throw new Error('badPhoto'); });
    return readPhoto(photo, state.lang);
  });
  URL.revokeObjectURL(url);
}

let stopRecording = () => {};

async function startMic() {
  if (!getKey()) return showProblem(new Error('noKey'));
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

function pickFile(input) {
  if (!getKey()) return showProblem(new Error('noKey'));
  $(input).click();
}

$('#camera').addEventListener('click', () => pickFile('#camera-file'));
$('#photo').addEventListener('click', () => pickFile('#photo-file'));
$('#camera-file').addEventListener('change', usePhoto);
$('#photo-file').addEventListener('change', usePhoto);
$('#mic').addEventListener('click', startMic);
$('#stop').addEventListener('click', () => stopRecording());

// ---------- Groq key window ----------

let afterKey = null; // what to do after the window closes

function askKey(next = null) {
  afterKey = next;
  $('#key').value = getKey();
  $('#key-window').showModal();
}

$('#open-key').addEventListener('click', () => askKey());
$('#key-form').addEventListener('submit', () => {
  saveKey($('#key').value);
  if (getKey()) afterKey?.();
});
$('#key-skip').addEventListener('click', () => {
  state.useSamples = true;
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
  const words = [...t().surpriseList].sort(() => Math.random() - 0.5).slice(0, 4);
  setIngredients(words.join(t().comma));
  search();
});

field.addEventListener('input', () => {
  setError(null);
  drawPressedFoods();
});

$('#shelf').addEventListener('click', (event) => {
  const button = event.target.closest('[data-food]');
  if (!button) return;
  const word = t().foods[button.dataset.food];

  if (hasWord(field.value, word)) {
    setIngredients(removeWord(field.value, word, t().comma));
  } else {
    flyTo($('img', button), field);
    setIngredients(addWords(field.value, [word], t().comma));
  }
  setError(null);
});

$$('[data-meal]').forEach((button) => button.addEventListener('click', () => {
  state.meal = button.dataset.meal;
  drawMeals();
}));

$$('.lang').forEach((button) => button.addEventListener('click', () => {
  state.lang = button.dataset.lang;
  localStorage.setItem('lang', state.lang);
  drawTexts();
}));

$('#theme').addEventListener('click', () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', html.dataset.theme);
});

// ---------- Start ----------

drawTexts();
