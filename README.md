# Chno f t-tlaja?

Type, say or photograph the ingredients you have at home, get 2 quick Moroccan recipes. In Darija, French and Arabic, light and dark.

**Stack:** React + Vite (client), Node + Express (server), Gemini API (recipes, free plan).

## Start

You need Node.js 22.12 or newer (`node -v`).

```bash
npm run setup
npm run dev
```

Open http://localhost:5173. Without an API key, the app always shows the same 2 sample recipes.

## Turn on the AI

1. Get a free key at https://aistudio.google.com/apikey.
2. In the `server` folder, copy `.env.example` and name the copy `.env`.
3. Put the key after `GEMINI_API_KEY=`.
4. Stop the app with Ctrl+C and run `npm run dev` again. The terminal must say `mode: AI recipes`.

Not working? Open http://localhost:3001/api/status: `apiKey` must be `true`.

Never put the key in the `client` folder or on GitHub. Anyone who has it can use up your free limit.

The free plan has a limit per minute and per day. On the free plan, Google can use what you send to improve its products, so do not send private information. Check that no person or document is visible in the photo.

## Structure

```
client/                     what the user sees
  src/
    App.jsx                 the state: which screen, ingredients, errors
    api/                    the only files that call our server
    hooks/useRecorder.js    records the microphone
    context/                theme and language, shared everywhere
    i18n/                   all the text: dz.js, fr.js, ar.js
    pages/                  Home, Loading, Results
    components/             FridgeCard, IngredientsField, Shelf, TimeInput, RecipeCard...
    styles/                 tokens.css (colours), base, components, pages
    utils/                  arch shapes, photo and sound preparation, small helpers
server/                     talks to the AI and hides the key
  src/
    index.js                starts the server
    app.js                  Express setup and error handler
    routes/                 which URL goes to which function
    controllers/            checks the request, sends the answer
    services/ai.service.js  the prompts and the AI calls
    data/                   sample recipes used without a key
```

## How one click works

1. `Home.jsx`: the user presses "3tini l-wasfa!".
2. `App.jsx`: `search()` shows Loading and calls `fetchRecipes()`.
3. `api/recipes.js` sends `POST /api/recipes`.
4. `recipes.controller.js` checks the data, then calls `ai.service.js`.
5. The AI answers in JSON, the server sends it back, and `App.jsx` shows Results.

## API

`POST /api/recipes`

```json
{ "ingredients": "bayd, maticha", "time": 20, "meal": "3cha", "lang": "dz" }
```

- `time`: whole minutes, 5 to 180
- `meal`: `ftor`, `ghda`, `kaskrot` or `3cha`
- `lang`: `dz`, `fr` or `ar`

Errors: `400 empty`, `400 invalid`, `422 notFood`, `500 server`, and `502` with `badKey`, `badModel` or `limit` when Gemini refuses.

`POST /api/ingredients` finds the food in a photo or a voice recording.

```json
{ "type": "image", "mimeType": "image/jpeg", "data": "<base64>", "lang": "dz" }
```

- For a voice: `"type": "audio"` and `"mimeType": "audio/wav"`
- Answer: `{ "ingredients": ["bayd", "maticha"] }`

Errors: `400 invalid`, `422 nothingFound`, `503 noKey` (photo and voice need an API key).

The microphone only works on `localhost` or on an `https://` address.

## Before you put it online

`npm run build`, then `npm start`: the server also serves the React app. Add a rate limit first, or strangers can use up your free limit.
# chnou-f-telaja
