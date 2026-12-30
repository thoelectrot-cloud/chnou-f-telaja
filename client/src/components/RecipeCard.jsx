import { useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import { STAR } from '../utils/shapes.js';
import { keepTogether } from '../utils/keepTogether.js';
import { recipeToText } from '../utils/recipeToText.js';
import CopyButton from './CopyButton.jsx';
import DishArt from './DishArt.jsx';
import FoodIcon from './FoodIcon.jsx';
import Icon from './Icon.jsx';
import Star from './Star.jsx';

const mealIcons = { ftor: 'sunrise', ghda: 'sun', kaskrot: 'tea', '3cha': 'moon' };

// Remembers which lines are ticked, by their number.
function useTicks() {
  const [ticks, setTicks] = useState([]);
  const toggle = (i) => setTicks(ticks.includes(i) ? ticks.filter((n) => n !== i) : [...ticks, i]);
  return [ticks, toggle];
}

// <bdi> keeps the recipe readable if the user changes the language after getting it.
export default function RecipeCard({ recipe, meal, active }) {
  const { t } = useSettings();
  const [bought, toggleBought] = useTicks();
  const [doneSteps, toggleStep] = useTicks();
  const finished = doneSteps.length === recipe.steps.length;

  return (
    <article className="recipe" data-active={active}>
      <DishArt art={recipe.art} />

      <div className="recipe__head">
        <h2><bdi>{keepTogether(recipe.name)}</bdi></h2>
        <div className="recipe__badges">
          <span className="badge"><Icon name="clock" size={18} />{t.minutes(recipe.minutes)}</span>
          <span className="badge badge--meal"><Icon name={mealIcons[meal]} size={18} />{t.meals[meal]}</span>
        </div>
      </div>

      <div className="recipe__columns">
        <section>
          <h3>{t.ingredients}</h3>
          <ul className="ingredients">
            {recipe.ingredients.map((item, i) => (
              <li key={i}>
                <label>
                  <input type="checkbox" className="sr-only" checked={bought.includes(i)} onChange={() => toggleBought(i)} />
                  <span className="ingredients__icon">
                    {bought.includes(i) ? <Icon name="check" size={20} /> : <FoodIcon name={item.icon} size={22} />}
                  </span>
                  <bdi className="ingredients__name">{keepTogether(item.name)}</bdi>
                  <bdi className="ingredients__quantity">{item.quantity}</bdi>
                </label>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>{t.steps}</h3>
          <ol className="steps">
            {recipe.steps.map((step, i) => (
              <li key={i}>
                <label>
                  <input type="checkbox" className="sr-only" checked={doneSteps.includes(i)} onChange={() => toggleStep(i)} />
                  <span className="steps__number">
                    <svg viewBox="0 0 80 80" aria-hidden="true"><path d={STAR} /></svg>
                    <span>{doneSteps.includes(i) ? <Icon name="check" size={18} /> : i + 1}</span>
                  </span>
                  <bdi>{keepTogether(step)}</bdi>
                </label>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="recipe__foot">
        <div role="status">
          {finished && <p className="recipe__done"><Star size={22} />{t.done}<Star size={22} /></p>}
        </div>
        <CopyButton text={recipeToText(recipe, t)} />
      </div>
    </article>
  );
}
