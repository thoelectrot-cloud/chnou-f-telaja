<img src="assets/logo-full.svg" alt="t-tlaja" width="180" />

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
  intro.js          the fridge that opens before the home page, with its sound
  app.js            buttons, form, changing screens
  api.js            calls our server, or Groq directly on GitHub Pages
  groq.js           everything about the AI: models, prompts
  recipes.js        draws the recipe cards
  media.js          photo and microphone
  foods.js          the food list in 3 languages, and how we understand other spellings
  darija.js         writes the recipes in Darija
  texts.js          all the other words, in 3 languages
  samples.js        sample recipes, used without a key
  utils.js          small helpers
server/             runs in Node
  index.js          starts Express, gives the page, handles errors
  routes.js         the 3 URLs, checks the data
assets/             drawings, and the sound of the intro
```

## How one click works

1. `js/app.js`: the user clicks "3tini l-wasfa!", `search()` runs.
2. `js/api.js` sends `POST /api/recipes` to our server.
3. `server/routes.js` checks the data.
4. `js/groq.js` adds the secret key and asks Groq.
5. The recipes come back as JSON, and `js/recipes.js` draws the cards.

## How the scan works

1. `js/media.js` cuts a big photo in 2 halves, so small things are easier to see.
2. The AI looks at the photo and answers with simple names from our list, like `egg` or `green_pepper`.
3. `js/groq.js` finds each name in `js/foods.js`, which has the right word in Darija, French and Arabic.
4. Foods the AI is sure about go in the field, with a × to remove them. The others are shown with a +.

**A word is wrong or missing?** Change `js/foods.js`. A new food is one line:

```js
truffle: { dz: 'terfas', fr: 'truffes', ar: 'ترفاس' },
```

Add other spellings with `also: ['terfass']`. Small mistakes, like "krafess", are understood without that.

## How the Darija is written

The AI is bad at Darija, so it never writes it. It only gives a plan in English, like `fry, onion, 3 minutes`.
`js/darija.js` has the right sentence for each action: "9elli l-basla f zit l-3oud, 3 d9aye9."
A sentence sounds wrong? Change it in `STEPS`, and it is right in every recipe.

## API

| URL                         | Send                                | Get               |
| --------------------------- | ----------------------------------- | ----------------- |
| `POST /api/recipes`         | `{ ingredients, time, meal, lang }` | `{ recipes }`     |
| `POST /api/photo`           | `{ photos }` (1 or 2 JPEG)          | `{ foods }`       |
| `POST /api/voice?lang=dz`   | the sound file                      | `{ foods }`       |

- A food looks like `{ "name": { "dz": "bayd", "fr": "œufs", "ar": "بيض" }, "sure": true }`.

- `time`: 5 to 180. `meal`: `ftor`, `ghda`, `kaskrot`, `3cha`. `lang`: `dz`, `fr`, `ar`.
- Errors look like `{ "error": "limit" }`. The texts are in `js/texts.js`.

## If it does not work

- **Nothing happens, or "S-server ma khdamch":** run `npm run dev` and open http://localhost:3000, not Live Server.
- **"Groq ma 9bletch l-key":** the key in `.env` is wrong.
- **"Wselti l-limit d Groq":** wait one minute and try again.
- **Anything else:** read the terminal. The line starts with `Groq problem:`.

## Put it online (GitHub Pages)

Repo **Settings > Pages**: source "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
The site: https://thoelectrot-cloud.github.io/chnou-f-telaja/

GitHub Pages has no server, so each person clicks the key button and pastes their own free Groq key.
The key stays in their browser. Never write a key in the code.

## Put it online with the server (Render)

1. Push to GitHub.
2. On https://dashboard.render.com: **New > Web Service**, and choose this repo.
3. Language `Node`, branch `main`, build command `npm install`, start command `npm start`, instance type `Free`.
4. Add an environment variable: `GROQ_API_KEY` with your key.
5. Deploy. After that, each push to `main` updates the site.

## Before a public launch

Tailwind says its browser version is for development, so build the CSS file first.
