// ============================================================================
// THE SERVER (back end). It starts with: npm run dev
//
// Why do we need it? The Groq key is a secret. Everything in js/ can be read by
// anyone in the browser, so the key stays here, on the server.
//
// It does 2 jobs:
//   1. It gives the page (index.html, css, js, assets) to the browser.
//   2. It answers the 3 URLs of our API: /api/recipes, /api/photo, /api/voice.
//
// The way of one request:
//   browser -> server/index.js -> server/routes.js -> js/groq.js -> Groq (the AI)
//   and the answer comes back the same way, as JSON.
// ============================================================================
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import routes from './routes.js';

// Turns 'index.html' into the full path on this computer.
// import.meta.url is the address of this file, and '../' goes up to the main folder.
const file = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

// A hosting service chooses the port. On your computer it is always 3000.
const port = process.env.PORT || 3000;

// Reads the key from .env, in the main folder or in the server folder.
dotenv.config({ path: [file('server/.env'), file('.env')], override: true, quiet: true });

// app is our server. app.use() and app.get() tell it what to do with each request.
// The order matters: Express tries them from top to bottom.
const app = express();
app.set('trust proxy', 1); // online, the host stands between us and the visitor

// 1. The page. Only these folders are public, so nobody can open .env or the server code.
app.get('/', (req, res) => res.sendFile(file('index.html')));
for (const folder of ['assets', 'css', 'js']) app.use(`/${folder}`, express.static(file(folder)));

// 2. The API
app.use('/api', routes);

// 3. Every error ends here. The browser only gets a short code, the details stay in the terminal.
app.use((error, req, res, next) => {
  console.error(error.message, error.details ?? '');
  res.status(error.status ?? 500).json({ error: error.code ?? 'server' });
});

// Now the server waits for visitors. Without this line, the program would just stop.
app.listen(port, () => {
  console.log(`Open http://localhost:${port}`);
  console.log(process.env.GROQ_API_KEY ? 'Groq key: found' : 'Groq key: MISSING. Write it in the .env file, then restart. Showing sample recipes.');
});
