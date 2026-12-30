// Starts the server. All the setup is in app.js.
import 'dotenv/config';
import app from './app.js';

const port = process.env.PORT || 3001;

app.listen(port, () => {
  const mode = process.env.ANTHROPIC_API_KEY ? 'AI recipes' : 'sample recipes (no API key in .env)';
  console.log(`Server: http://localhost:${port}  |  mode: ${mode}`);
});
