import { useRef, useState } from 'react';
import { fetchRecipes } from './api/recipes.js';
import { useSettings } from './context/SettingsContext.jsx';
import { mealNow } from './utils/moment.js';
import { pickRandom } from './utils/pickRandom.js';
import Header from './components/Header.jsx';
import { toMinutes } from './components/TimeInput.jsx';
import ZelligeWall from './components/Zellige.jsx';
import Home from './pages/Home.jsx';
import Loading from './pages/Loading.jsx';
import Results from './pages/Results.jsx';

// The fridge door needs a moment to open, even when the answer is fast.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export default function App() {
  const { lang, t } = useSettings();

  const [screen, setScreen] = useState('home'); // 'home' | 'loading' | 'results'
  const [ingredients, setIngredients] = useState('');
  const [time, setTime] = useState('20'); // text, because it comes from an input
  const [meal, setMeal] = useState(() => mealNow());
  const [error, setError] = useState(null); // null, or a key of t.errors
  const [recipes, setRecipes] = useState([]);
  const [sample, setSample] = useState(false); // true = example recipes, not from the AI
  const request = useRef(null); // lets us cancel the current request

  async function search(list = ingredients) {
    if (!list.trim()) {
      setError('empty');
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setError(null);
    setScreen('loading');
    window.scrollTo(0, 0);

    try {
      const [result] = await Promise.all([
        fetchRecipes({ ingredients: list, time: toMinutes(time), meal, lang }, controller.signal),
        wait(2200),
      ]);
      if (controller.signal.aborted) return;
      setRecipes(result.recipes);
      setSample(Boolean(result.sample));
      setScreen('results');
      window.scrollTo(0, 0);
    } catch (err) {
      if (controller.signal.aborted) return; // the user pressed cancel
      setError(err.message);
      setScreen('home');
    }
  }

  function surprise() {
    const list = pickRandom(t.surpriseList, 4).join(t.comma);
    setIngredients(list);
    search(list);
  }

  function goHome() {
    request.current?.abort();
    setScreen('home');
  }

  function changeIngredients(value) {
    setIngredients(value);
    setError(null);
  }

  return (
    <div className="app">
      <ZelligeWall />
      <Header />
      {screen === 'home' && (
        <Home
          ingredients={ingredients}
          onIngredients={changeIngredients}
          time={time}
          onTime={setTime}
          meal={meal}
          onMeal={setMeal}
          error={error}
          onError={setError}
          onSubmit={() => search()}
          onSurprise={surprise}
        />
      )}
      {screen === 'loading' && <Loading onCancel={goHome} />}
      {screen === 'results' && <Results recipes={recipes} sample={sample} meal={meal} onEdit={goHome} />}
    </div>
  );
}
