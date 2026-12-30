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

export async function readPhoto(photo, lang) {
  const { ingredients } = await post('photo', json({ photo, lang }));
  return ingredients;
}

export async function readVoice(sound, lang) {
  const { ingredients } = await post(`voice?lang=${lang}`, { body: sound });
  return ingredients;
}
