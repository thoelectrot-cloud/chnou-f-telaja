# Chno f t-tlaja?

Type, photograph or say what is in your fridge, and get 2 quick Moroccan recipes.
Darija, French and Arabic. Light and dark.

**Made with:** HTML, Tailwind CSS, JavaScript. The AI is [Groq](https://groq.com).
No install, no `npm`, no server.

## Run it

1. Open this folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` > **Open with Live Server**.

Do not open `index.html` with a double-click: the browser blocks the JavaScript files that way.

## Add your Groq key

1. Make a free key: https://console.groq.com/keys
2. In the app, click the key button at the top and paste it.

Everyone uses their own key. It stays in your browser. **Never write a key in the code, on GitHub or in a chat.**
Without a key, the app shows sample recipes.

## Files

```
index.html        every screen, and the Tailwind theme
css/style.css     colours, animations, what Tailwind cannot do
js/app.js         start here: buttons, form, changing screens
js/groq.js        everything about the AI: models, questions, key
js/recipes.js     draws the recipe cards
js/media.js       photo and microphone
js/texts.js       all the words, in 3 languages
js/samples.js     sample recipes, used without a key
js/utils.js       small helpers
assets/           drawings
```

## Change something

| I want to change      | Open                                |
| --------------------- | ----------------------------------- |
| A word on the screen  | `js/texts.js`                       |
| A colour              | the top of `css/style.css`          |
| How the AI cooks      | `COOK` in `js/groq.js`              |
| The AI model          | `MODELS` in `js/groq.js`            |

## If it does not work

- **Blank or broken page:** use Live Server, not a double-click.
- **"Groq ma 9bletch l-key":** the key is wrong. Click the key button and paste a new one.
- **"Wselti l-limit d Groq":** wait one minute and try again.
- **Anything else:** press F12 > Console and read the line that starts with `Groq:`.

## Before a public launch

Visitors do not have a Groq key. For a real public site, add a small server function that keeps one key secret.
Tailwind also says its browser version is for development, so build the CSS file first.
