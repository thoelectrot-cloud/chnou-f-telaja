// ============================================================================
// THE BRIDGE between the page and the AI
//
// js/app.js calls getRecipes(), readPhoto() or readVoice() from this file.
// It does not need to know where the answer comes from. There are 2 ways:
//
//   With our server (your computer, Render):
//     app.js -> api.js -> fetch('/api/...') -> server/routes.js -> groq.js -> Groq
//     The key is on the server, in .env.
//
//   On GitHub Pages (it can only show files, it cannot run a server):
//     app.js -> api.js -> groq.js -> Groq
//     Each person pastes their own free key. It stays in their browser.
// ============================================================================
import * as groq from './groq.js';

// true on https://....github.io, false everywhere else
export const NO_SERVER = location.hostname.endsWith('.github.io');

// localStorage is a small memory in the browser. It is still there after a refresh.
export const getKey = () => localStorage.getItem('groq-key') ?? '';
export const saveKey = (key) => localStorage.setItem('groq-key', key.trim());
groq.useKey(getKey);

// Sends data to our server and returns its JSON answer.
// fetch() sends the request. It takes time, so it returns a Promise, and "await" waits for it.
// When something goes wrong we throw an Error with a short code, like 'noServer'.
// js/app.js catches it and shows the right sentence from js/texts.js.
async function post(path, options) {
  const response = await fetch(`/api/${path}`, { method: 'POST', ...options }).catch((error) => {
    if (error.name === 'AbortError') throw error; // the user pressed cancel
    throw new Error('noServer');
  });
  const data = await response.json().catch(() => { throw new Error('noServer'); });
  if (!response.ok) throw new Error(data.error); // a code from TEXTS.errors
  return data;
}

// The options that fetch needs to send an object as JSON.
const json = (data) => ({ headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

// The errors of groq.js have a code. The page wants it as the message.
async function direct(answer) {
  try {
    return await answer;
  } catch (error) {
    console.error(error.message, error.details ?? '');
    throw new Error(error.code ?? 'server');
  }
}

// question: { ingredients, time, meal, lang }
// signal: lets the user cancel the request (the "7bes" button)
export async function getRecipes(question, signal) {
  if (NO_SERVER) return direct(groq.getRecipes(question));
  const { recipes } = await post('recipes', { ...json(question), signal });
  return recipes;
}

// Both return the foods: [{ name: { dz, fr, ar }, sure }]
export async function readPhoto(photos) {
  if (NO_SERVER) return direct(groq.readPhoto(photos));
  const { foods } = await post('photo', json({ photos }));
  return foods;
}

export async function readVoice(sound, lang) {
  if (NO_SERVER) return direct(groq.readVoice(sound, sound.type, lang));
  const { foods } = await post(`voice?lang=${lang}`, { body: sound });
  return foods;
}
