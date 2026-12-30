import Icon from '../components/Icon.jsx';
import RecipeCard from '../components/RecipeCard.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function Results({ recipes, meal, onEdit }) {
  const { t } = useSettings();
  return (
    <main className="results">
      <div className="results__head">
        <h1>{t.resultsTitle}</h1>
        <button type="button" className="button button--secondary" onClick={onEdit}><Icon name="edit" />{t.editIngredients}</button>
      </div>
      <div className="results__grid">
        {recipes.map((recipe) => <RecipeCard key={recipe.name} recipe={recipe} meal={meal} />)}
      </div>
    </main>
  );
}
