// The kitchen shelf. Tap a food to put it in the fridge, tap again to take it back.
import { useSettings } from '../context/SettingsContext.jsx';
import { flyTo } from '../utils/flyTo.js';
import { addWords, hasWord, removeWord } from '../utils/list.js';
import Food from './Food.jsx';
import Icon from './Icon.jsx';

const FOODS = ['egg', 'tomato', 'bread', 'onion', 'potato', 'carrot'];

export default function Shelf({ ingredients, onChange }) {
  const { t } = useSettings();

  function toggle(event, word) {
    if (hasWord(ingredients, word)) {
      onChange(removeWord(ingredients, word, t.comma));
      return;
    }
    flyTo(event.currentTarget.querySelector('.food'), document.getElementById('ingredients'));
    onChange(addWords(ingredients, [word], t.comma));
  }

  return (
    <div className="shelf">
      <p className="shelf__hint">{t.shelfHint}</p>
      <div className="shelf__board">
        {FOODS.map((name) => {
          const word = t.foods[name];
          return (
            <button key={name} type="button" aria-pressed={hasWord(ingredients, word)} onClick={(event) => toggle(event, word)}>
              <Food name={name} scale={0.86} />
              <span className="shelf__check"><Icon name="check" size={16} /></span>
              <span className="shelf__name">{word}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
