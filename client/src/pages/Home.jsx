import ChipGroup from '../components/ChipGroup.jsx';
import FridgeCard from '../components/FridgeCard.jsx';
import IngredientsField from '../components/IngredientsField.jsx';
import Shelf from '../components/Shelf.jsx';
import Star from '../components/Star.jsx';
import TimeInput from '../components/TimeInput.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { greetingNow } from '../utils/moment.js';

export default function Home({ ingredients, onIngredients, time, onTime, meal, onMeal, error, onError, onSubmit, onSurprise }) {
  const { t } = useSettings();
  const meals = Object.entries(t.meals).map(([value, label]) => ({ value, label }));
  const empty = error === 'empty';
  const [line1, line2, mark] = t.title;

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <main className="home">
      <div className="home__text">
        {empty ? (
          <h1>{t.emptyTitle[0]}<br /><em>{t.emptyTitle[1]}</em></h1>
        ) : (
          <>
            <p className="home__greeting"><Star size={20} />{t.greetings[greetingNow()]}</p>
            <h1>{line1}<br />{line2}<em>{mark}</em></h1>
          </>
        )}
        <p className="home__subtitle">{empty ? t.emptyText : t.subtitle}</p>
      </div>

      <Shelf ingredients={ingredients} onChange={onIngredients} />

      <FridgeCard label={t.inputLabel} htmlFor="ingredients" onSubmit={handleSubmit}>
        <IngredientsField value={ingredients} onChange={onIngredients} error={error} onError={onError} />
        <TimeInput value={time} onChange={onTime} />
        <ChipGroup question={t.mealQuestion} options={meals} value={meal} onChange={onMeal} />

        <div className="fridge__actions">
          <button type="submit" className="button button--primary">{t.submit}</button>
          <button type="button" className="button button--text" aria-label={t.surprise} onClick={onSurprise}>
            <Star /><span>{t.surprise}</span>
          </button>
        </div>
      </FridgeCard>
    </main>
  );
}
