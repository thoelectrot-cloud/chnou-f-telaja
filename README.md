# Chno f t-tlaja?

Type the ingredients you have at home, get 2 quick Moroccan recipes. In Darija, French and Arabic, light and dark.

**Stack:** React + Vite (client), Node + Express (server), Claude API (recipes).

## Start

You need Node.js 22.12 or newer (`node -v`).

```bash
npm run setup
npm run dev
```

Open http://localhost:5173. Without an API key, the app always shows the same 2 sample recipes.

## Turn on the AI

1. Get a key at https://platform.claude.com/settings/keys (API use is paid).
2. In the `server` folder, copy `.env.example` and name the copy `.env`.
3. Put the key after `ANTHROPIC_API_KEY=`.
4. Stop the app with Ctrl+C and run `npm run dev` again. The terminal must say `mode: AI recipes`.

Never put the key in the `client` folder or on GitHub. Anyone who has it can spend your credit.

## Structure

```
client/                     what the user sees
  src/
    App.jsx                 the state: which screen, ingredients, errors
    api/recipes.js          the only file that calls our server
    context/                theme and language, shared everywhere
    i18n/                   all the text: dz.js, fr.js, ar.js
    pages/                  Home, Loading, Results
    components/             FridgeCard, RecipeCard, ChipGroup, Header...
    styles/                 tokens.css (colours), base, components, pages
    utils/                  arch shapes, copy text, random pick
server/                     talks to the AI and hides the key
  src/
    index.js                starts the server
    app.js                  Express setup and error handler
    routes/                 which URL goes to which function
    controllers/            checks the request, sends the answer
    services/ai.service.js  the prompt and the AI call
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

- `time`: 10, 20 or 30
- `meal`: `ftor`, `ghda` or `3cha`
- `lang`: `dz`, `fr` or `ar`

Errors: `400 empty`, `400 invalid`, `422 notFood`, `500 server`.

## Before you put it online

`npm run build`, then `npm start`: the server also serves the React app. Add a rate limit first, or strangers can use up your API credit.
# chnou-f-telaja
