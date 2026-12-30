import { useSettings } from '../context/SettingsContext.jsx';
import { STAR } from '../utils/shapes.js';
import { recipeToText } from '../utils/recipeToText.js';
import CopyButton from './CopyButton.jsx';
import DishArt from './DishArt.jsx';
import FoodIcon from './FoodIcon.jsx';
import Icon from './Icon.jsx';

const mealIcons = { ftor: 'sunrise', ghda: 'sun', '3cha': 'moon' };

// <bdi> keeps the recipe readable if the user changes the language after getting it.
export default function RecipeCard({ recipe, meal }) {
  const { t } = useSettings();
  return (
    <article className="recipe">
      <div className="recipe__art"><DishArt art={recipe.art} /></div>

      <div className="recipe__head">
        <div className="recipe__badges">
          <span className="badge"><Icon name="clock" size={18} />{t.minutes(recipe.minutes)}</span>
          <span className="badge badge--meal"><Icon name={mealIcons[meal]} size={18} />{t.meals[meal]}</span>
        </div>
        <h2><bdi>{recipe.name}</bdi></h2>
      </div>

      <section className="recipe__ingredients">
        <h3>{t.ingredients}</h3>
        <ul>
          {recipe.ingredients.map((item, i) => (
            <li key={i}>
              <span className="recipe__food"><FoodIcon name={item.icon} size={22} /></span>
              <bdi className="recipe__name">{item.name}</bdi>
              <bdi className="recipe__quantity">{item.quantity}</bdi>
            </li>
          ))}
        </ul>
      </section>

      <section className="recipe__steps">
        <h3>{t.steps}</h3>
        <ol>
          {recipe.steps.map((step, i) => (
            <li key={i}>
              <span className="recipe__number" aria-hidden="true">
                <svg viewBox="0 0 80 80"><path d={STAR} fill="var(--step-bg)" /></svg>
                <span>{i + 1}</span>
              </span>
              {/* A hidden joiner after "l-" keeps words like "l-basla" on one line. */}
              <bdi>{step.replaceAll('-', '-\u2060')}</bdi>
            </li>
          ))}
        </ol>
      </section>

      <div className="recipe__copy"><CopyButton text={recipeToText(recipe, t)} /></div>
    </article>
  );
}
