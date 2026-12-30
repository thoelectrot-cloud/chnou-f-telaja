// Asks our Express server for 2 recipes.
const KNOWN_ERRORS = ['empty', 'notFood'];

export async function fetchRecipes(body, signal) {
  const res = await fetch('/api/recipes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(KNOWN_ERRORS.includes(data.error) ? data.error : 'server');
  return data.recipes;
}
