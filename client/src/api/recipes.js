import { post } from './client.js';

// { ingredients, time, meal, lang } -> { recipes: [recipe, recipe], sample: true if there is no API key }
export function fetchRecipes(body, signal) {
  return post('/api/recipes', body, signal);
}
