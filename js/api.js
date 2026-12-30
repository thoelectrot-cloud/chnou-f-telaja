// How the page gets its recipes and foods. There are 2 ways:
// - with our server (your computer, Render): we call /api, and the server has the key
// - on GitHub Pages: there is no server, so we call Groq directly with the user's own key
import * as groq from './groq.js';

export const NO_SERVER = location.hostname.endsWith('.github.io');

export const getKey = () => localStorage.getItem('groq-key') ?? '';
export const saveKey = (key) => localStorage.setItem('groq-key', key.trim());
groq.useKey(getKey);

async function post(path, options) {
  const response = await fetch(`/api/${path}`, { method: 'POST', ...options }).catch((error) => {
    if (error.name === 'AbortError') throw error; // the user pressed cancel
    throw new Error('noServer');
  });
  const data = await response.json().catch(() => { throw new Error('noServer'); });
  if (!response.ok) throw new Error(data.error); // a code from TEXTS.errors
  return data;
}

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
