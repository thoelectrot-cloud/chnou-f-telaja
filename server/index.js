// Starts the server: it gives the page to the browser and answers /api.
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import routes from './routes.js';

const file = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

// A hosting service chooses the port. On your computer it is always 3000.
const port = process.env.PORT || 3000;

// Reads the key from .env, in the main folder or in the server folder.
dotenv.config({ path: [file('server/.env'), file('.env')], override: true, quiet: true });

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

app.listen(port, () => {
  console.log(`Open http://localhost:${port}`);
  console.log(process.env.GROQ_API_KEY ? 'Groq key: found' : 'Groq key: MISSING. Write it in the .env file, then restart. Showing sample recipes.');
});
