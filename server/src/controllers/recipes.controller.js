// The controller checks the request, calls the service, and sends the answer.
import { generateRecipes } from '../services/ai.service.js';
import { getSampleRecipes } from '../data/sampleRecipes.js';

const MEALS = ['ftor', 'ghda', 'kaskrot', '3cha'];
const LANGS = ['dz', 'fr', 'ar'];
const MAX_LENGTH = 300;
const MIN_TIME = 5;
const MAX_TIME = 180;

export async function createRecipes(req, res) {
  const { ingredients, time, meal, lang } = req.body ?? {};

  // 1. Check what the user sent. Never trust the client.
  if (typeof ingredients !== 'string' || !ingredients.trim()) {
    return res.status(400).json({ error: 'empty' });
  }
  const goodTime = Number.isInteger(time) && time >= MIN_TIME && time <= MAX_TIME;
  if (ingredients.length > MAX_LENGTH || !goodTime || !MEALS.includes(meal) || !LANGS.includes(lang)) {
    return res.status(400).json({ error: 'invalid' });
  }

  // 2. No API key yet? Send the sample recipes, so the app still works.
  if (!process.env.GEMINI_API_KEY) {
    return res.json({ recipes: getSampleRecipes(lang), sample: true });
  }

  // 3. Ask the AI. In Express 5, an error in an async function goes to the error handler in app.js.
  const recipes = await generateRecipes({ ingredients: ingredients.trim(), time, meal, lang });
  if (recipes.length === 0) return res.status(422).json({ error: 'notFood' });
  res.json({ recipes });
}
