import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import ingredientsRouter from './routes/ingredients.routes.js';
import recipesRouter from './routes/recipes.routes.js';

const app = express();

// Photos and sound are big, so this route accepts more data than the others.
app.use('/api/ingredients', express.json({ limit: '6mb' }), ingredientsRouter);
app.use('/api/recipes', express.json({ limit: '10kb' }), recipesRouter);

// Open http://localhost:3001/api/status to check your setup. It never shows the key.
app.get('/api/status', (req, res) => {
  res.json({
    envFile: existsSync(fileURLToPath(new URL('../.env', import.meta.url))),
    apiKey: Boolean(process.env.GEMINI_API_KEY),
    model: process.env.AI_MODEL || 'gemini-3.8-flash',
  });
});

// After "npm run build", this same server also serves the React app.
const dist = fileURLToPath(new URL('../../client/dist', import.meta.url));
if (existsSync(dist)) app.use(express.static(dist));

// Every error from the routes ends here. The client only gets a short code.
app.use((err, req, res, next) => {
  console.error(err.message);
  const known = ['limit', 'badModel', 'badKey'].includes(err.code);
  res.status(known ? 502 : err.status || 500).json({ error: known ? err.code : 'server' });
});

export default app;
