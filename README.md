# Chno f t-tlaja?

Type, photograph or say what is in your fridge, and get 2 quick Moroccan recipes.
Darija, French and Arabic. Light and dark.

- **Front end:** HTML, Tailwind CSS, JavaScript
- **Back end:** Node.js, Express
- **AI:** [Groq](https://groq.com)

## Start

You need Node.js 22 or newer (`node -v`).

1. `npm install`
2. Copy `.env.example` and name the copy `.env`.
3. Make a free key at https://console.groq.com/keys and paste it after `GROQ_API_KEY=`.
4. `npm run dev`
5. Open http://localhost:3000

The terminal must say `Groq key: found`. Without a key, the app shows sample recipes.
After you change `.env`, stop with Ctrl+C and run `npm run dev` again.

**Never put the key in the code, on GitHub or in a chat.** `.env` stays on your computer.

## Files

```
index.html          every screen, and the Tailwind theme
css/style.css       colours, animations, what Tailwind cannot do
js/                 runs in the browser
  app.js            buttons, form, changing screens
  api.js            calls our server
  recipes.js        draws the recipe cards
  media.js          photo and microphone
  texts.js          all the words, in 3 languages
  samples.js        sample recipes, used without a key
  utils.js          small helpers
server/             runs in Node
  index.js          starts Express, gives the page, handles errors
  routes.js         the 3 URLs, checks the data
  groq.js           everything about the AI: models, prompts, key
assets/             drawings
```

## How one click works

1. `js/app.js`: the user clicks "3tini l-wasfa!", `search()` runs.
2. `js/api.js` sends `POST /api/recipes` to our server.
3. `server/routes.js` checks the data.
4. `server/groq.js` adds the secret key and asks Groq.
5. The recipes come back as JSON, and `js/recipes.js` draws the cards.

## API

| URL                         | Send                                | Get               |
| --------------------------- | ----------------------------------- | ----------------- |
| `POST /api/recipes`         | `{ ingredients, time, meal, lang }` | `{ recipes }`     |
| `POST /api/photo`           | `{ photo, lang }`                   | `{ ingredients }` |
| `POST /api/voice?lang=dz`   | the sound file                      | `{ ingredients }` |

- `time`: 5 to 180. `meal`: `ftor`, `ghda`, `kaskrot`, `3cha`. `lang`: `dz`, `fr`, `ar`.
- Errors look like `{ "error": "limit" }`. The texts are in `js/texts.js`.

## If it does not work

- **Nothing happens, or "S-server ma khdamch":** run `npm run dev` and open http://localhost:3000, not Live Server.
- **"Groq ma 9bletch l-key":** the key in `.env` is wrong.
- **"Wselti l-limit d Groq":** wait one minute and try again.
- **Anything else:** read the terminal. The line starts with `Groq problem:`.

## Before a public launch

Tailwind says its browser version is for development, so build the CSS file first.
Behind a host's proxy, set Express `trust proxy` so the limit counts each visitor.
