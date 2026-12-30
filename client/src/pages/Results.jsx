import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function Results({ recipes, sample, meal, onEdit }) {
  const { t } = useSettings();
  const [active, setActive] = useState(0); // on phones, we show one recipe at a time

  return (
    <main className="results">
      <div className="results__head">
        <h1>{t.resultsTitle}</h1>
        <button type="button" className="button button--secondary" onClick={onEdit}><Icon name="edit" />{t.editIngredients}</button>
      </div>

      {sample && <p className="results__sample"><Icon name="warning" />{t.sampleNote}</p>}

      <div className="results__tabs">
        {recipes.map((recipe, i) => (
          <button key={i} type="button" aria-pressed={i === active} onClick={() => setActive(i)}><bdi>{recipe.name}</bdi></button>
        ))}
      </div>

      <div className="results__grid">
        {recipes.map((recipe, i) => <RecipeCard key={i} recipe={recipe} meal={meal} active={i === active} />)}
      </div>
    </main>
  );
}
