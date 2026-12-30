// The 3 URLs of our API. Each one checks the data, asks Groq, and answers in JSON.
import express, { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { LANGUAGE, MEAL, getRecipes, readPhoto, readVoice, useKey } from '../js/groq.js';

useKey(() => process.env.GROQ_API_KEY);

const router = Router();

// 15 requests per minute for each person, so nobody can use up our Groq limit.
router.use(rateLimit({
  windowMs: 60_000,
  limit: 15,
  handler: (req, res) => res.status(429).json({ error: 'limit' }),
}));

const invalid = (res) => res.status(400).json({ error: 'invalid' });

// POST /api/recipes   { ingredients, time, meal, lang }  ->  { recipes }
router.post('/recipes', express.json({ limit: '10kb' }), async (req, res) => {
  const { ingredients, time, meal, lang } = req.body ?? {};

  if (typeof ingredients !== 'string' || !ingredients.trim() || ingredients.length > 300) return invalid(res);
  if (!Number.isInteger(time) || time < 5 || time > 180) return invalid(res);
  if (!Object.hasOwn(MEAL, meal) || !Object.hasOwn(LANGUAGE, lang)) return invalid(res);

  res.json({ recipes: await getRecipes({ ingredients, time, meal, lang }) });
});

// POST /api/photo   { photos }  ->  { foods }   A food: { name: { dz, fr, ar }, sure }
router.post('/photo', express.json({ limit: '4mb' }), async (req, res) => {
  const { photos } = req.body ?? {};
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
