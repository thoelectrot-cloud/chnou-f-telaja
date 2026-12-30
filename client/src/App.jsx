import { useRef, useState } from 'react';
import { fetchRecipes } from './api/recipes.js';
import { useSettings } from './context/SettingsContext.jsx';
import { pickRandom } from './utils/pickRandom.js';
import Header from './components/Header.jsx';
import Zellige from './components/Zellige.jsx';
import Home from './pages/Home.jsx';
import Loading from './pages/Loading.jsx';
import Results from './pages/Results.jsx';

export default function App() {
  const { lang, t } = useSettings();

  const [screen, setScreen] = useState('home'); // 'home' | 'loading' | 'results'
  const [ingredients, setIngredients] = useState('');
  const [time, setTime] = useState(20);
  const [meal, setMeal] = useState('3cha');
  const [error, setError] = useState(null); // null | 'empty' | 'notFood' | 'server'
  const [recipes, setRecipes] = useState([]);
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

    try {
      setRecipes(await fetchRecipes({ ingredients: list, time, meal, lang }, controller.signal));
      setScreen('results');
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
      <Zellige />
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
          onSubmit={() => search()}
          onSurprise={surprise}
        />
      )}
      {screen === 'loading' && <Loading onCancel={goHome} />}
      {screen === 'results' && <Results recipes={recipes} meal={meal} onEdit={goHome} />}
    </div>
  );
}
