// Starts the server. All the setup is in app.js.
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import app from './app.js';

// Reads server/.env. "override" makes this file win over old values saved in Windows.
dotenv.config({ path: fileURLToPath(new URL('../.env', import.meta.url)), override: true, quiet: true });

const port = process.env.PORT || 3001;

app.listen(port, () => {
  const mode = process.env.GEMINI_API_KEY ? 'AI recipes' : 'sample recipes (GEMINI_API_KEY is empty in server/.env)';
  console.log(`Server: http://localhost:${port}  |  mode: ${mode}`);
});
