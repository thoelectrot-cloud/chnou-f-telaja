// The only file that calls our server. The server talks to the AI.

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

// question: { ingredients, time, meal, lang }
export async function getRecipes(question, signal) {
  const { recipes } = await post('recipes', { ...json(question), signal });
  return recipes;
}

// Both return the foods: [{ name: { dz, fr, ar }, sure }]
export async function readPhoto(photos) {
  const { foods } = await post('photo', json({ photos }));
  return foods;
}

export async function readVoice(sound, lang) {
  const { foods } = await post(`voice?lang=${lang}`, { body: sound });
  return foods;
}
