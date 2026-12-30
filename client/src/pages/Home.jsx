import ChipGroup from '../components/ChipGroup.jsx';
import FoodIcon from '../components/FoodIcon.jsx';
import FridgeCard from '../components/FridgeCard.jsx';
import Icon from '../components/Icon.jsx';
import Shelf from '../components/Shelf.jsx';
import Star from '../components/Star.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

function Welcome() {
  const { t } = useSettings();
  const [line1, line2, mark] = t.title;
  return (
    <div className="home__text">
      <h1>{line1}<br />{line2}<em>{mark}</em></h1>
      <p>{t.subtitle}</p>
      <Shelf />
    </div>
  );
}

function EmptyFridge({ onAdd }) {
  const { t } = useSettings();
  return (
    <div className="home__text">
      <h1>{t.emptyTitle[0]}<br /><em>{t.emptyTitle[1]}</em></h1>
      <p>{t.emptyText}</p>
      <div className="home__quick">
        {Object.entries(t.quickAdd).map(([icon, word]) => (
          <button key={icon} type="button" className="quick-add" onClick={() => onAdd(word)}>
            <FoodIcon name={icon} />+ {word}
          </button>
        ))}
      </div>
      <Shelf empty />
    </div>
  );
}

export default function Home({ ingredients, onIngredients, time, onTime, meal, onMeal, error, onSubmit, onSurprise }) {
  const { t } = useSettings();
  const times = [10, 20, 30].map((n) => ({ value: n, label: t.minutes(n) }));
  const meals = Object.entries(t.meals).map(([value, label]) => ({ value, label }));

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <main className="home">
      {error === 'empty' ? <EmptyFridge onAdd={onIngredients} /> : <Welcome />}

      <FridgeCard label={t.inputLabel} htmlFor="ingredients" onSubmit={handleSubmit}>
        <div className="field">
          <textarea
            id="ingredients"
            value={ingredients}
            maxLength={300}
            placeholder={t.placeholder}
            aria-invalid={error !== null}
            aria-describedby="ingredients-error"
            onChange={(event) => onIngredients(event.target.value)}
          />
          <div id="ingredients-error" role="alert">
            {error && <p className="field__error"><Icon name="warning" />{t.errors[error]}</p>}
          </div>
        </div>

        <ChipGroup question={t.timeQuestion} options={times} value={time} onChange={onTime} />
        <ChipGroup question={t.mealQuestion} options={meals} value={meal} onChange={onMeal} />

        <div className="fridge__actions">
          <button type="submit" className="button button--primary">{t.submit}</button>
          <button type="button" className="button button--text" onClick={onSurprise}><Star />{t.surprise}</button>
        </div>
      </FridgeCard>
    </main>
  );
}
