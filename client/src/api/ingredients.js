import { post } from './client.js';

// A photo or a recording -> ['bayd', 'maticha', ...]
export async function findIngredients({ type, mimeType, data, lang }) {
  const result = await post('/api/ingredients', { type, mimeType, data, lang });
  return result.ingredients;
}
