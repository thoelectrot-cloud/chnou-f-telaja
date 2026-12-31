// ============================================================================
// THE 3 URLS OF OUR API
//
//   POST /api/recipes   ingredients      ->  2 recipes
//   POST /api/photo     photo            ->  the foods in it
//   POST /api/voice     recording        ->  the foods we heard
//
// Each route does the same 3 things:
//   1. check the data (never trust what the browser sends)
//   2. ask Groq, with a function from js/groq.js
//   3. answer in JSON
//
// "async (req, res)": req is what we receive, res is what we send back.
// "await": wait here for the AI. The server can still answer other people meanwhile.
// There is no try/catch: in Express 5, an error goes to the end of server/index.js by itself.
// ============================================================================
import express, { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { LANGUAGE, MEAL, getRecipes, readPhoto, readVoice, useKey } from '../js/groq.js';

// Tells js/groq.js where the key is. process.env holds the values of the .env file.
useKey(() => process.env.GROQ_API_KEY);

const router = Router();

// 15 requests per minute for each person, so nobody can use up our Groq limit.
router.use(rateLimit({
  windowMs: 60_000,
  limit: 15,
  handler: (req, res) => res.status(429).json({ error: 'limit' }),
}));

// The answer when the data is wrong. 400 = "the mistake is in your request".
const invalid = (res) => res.status(400).json({ error: 'invalid' });

// POST /api/recipes   { ingredients, time, meal, lang }  ->  { recipes }
router.post('/recipes', express.json({ limit: '10kb' }), async (req, res) => {
// express.json() already read the JSON, so the data is in req.body.
  const { ingredients, time, meal, lang } = req.body ?? {};

  if (typeof ingredients !== 'string' || !ingredients.trim() || ingredients.length > 300) return invalid(res);
  if (!Number.isInteger(time) || time < 5 || time > 180) return invalid(res);
  if (!Object.hasOwn(MEAL, meal) || !Object.hasOwn(LANGUAGE, lang)) return invalid(res);

  res.json({ recipes: await getRecipes({ ingredients, time, meal, lang }) });
});

// POST /api/photo   { photos }  ->  { foods }   A food: { name: { dz, fr, ar }, sure }
router.post('/photo', express.json({ limit: '4mb' }), async (req, res) => {
  const { photos } = req.body ?? {};
// A photo is sent as text: "data:image/jpeg;base64,..."
  const isPhoto = (photo) => typeof photo === 'string' && photo.startsWith('data:image/jpeg;base64,');
  if (!Array.isArray(photos) || photos.length < 1 || photos.length > 2 || !photos.every(isPhoto)) return invalid(res);

  res.json({ foods: await readPhoto(photos) });
});

// POST /api/voice?lang=dz   (the sound file)  ->  { foods }
router.post('/voice', express.raw({ type: 'audio/*', limit: '4mb' }), async (req, res) => {
  const { lang } = req.query;
  if (!Buffer.isBuffer(req.body) || req.body.length === 0 || !Object.hasOwn(LANGUAGE, lang)) return invalid(res);

  res.json({ foods: await readVoice(req.body, req.headers['content-type'], lang) });
});

export default router;
