import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import express from 'express';
import recipesRouter from './routes/recipes.routes.js';

const app = express();
app.use(express.json({ limit: '10kb' }));

app.use('/api/recipes', recipesRouter);

// After "npm run build", this same server also serves the React app.
const dist = fileURLToPath(new URL('../../client/dist', import.meta.url));
if (existsSync(dist)) app.use(express.static(dist));

// Every error from the routes ends here. The client only gets a short code.
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({ error: 'server' });
});

export default app;
