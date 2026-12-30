// Finds the ingredients in a photo of the fridge or in a voice recording.
import { findIngredients } from '../services/ai.service.js';

const FORMATS = { image: 'image/jpeg', audio: 'audio/wav' }; // the client always converts to these
const LANGS = ['dz', 'fr', 'ar'];

export async function readIngredients(req, res) {
  const { type, mimeType, data, lang } = req.body ?? {};

  if (!FORMATS[type] || FORMATS[type] !== mimeType || typeof data !== 'string' || !data || !LANGS.includes(lang)) {
    return res.status(400).json({ error: 'invalid' });
  }
  if (!process.env.GEMINI_API_KEY) {
    return res.status(503).json({ error: 'noKey' });
  }

  const ingredients = await findIngredients({ type, mimeType, data, lang });
  if (ingredients.length === 0) return res.status(422).json({ error: 'nothingFound' });
  res.json({ ingredients });
}
