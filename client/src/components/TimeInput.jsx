// Type any number of minutes, or use the - and + buttons.
import { useSettings } from '../context/SettingsContext.jsx';

export const MIN_TIME = 5;
export const MAX_TIME = 180;

const keepInRange = (value) => Math.min(MAX_TIME, Math.max(MIN_TIME, Math.round(value) || 20));

// "value" is the text in the field, so the user can erase it and type again.
export const toMinutes = (value) => keepInRange(Number(value));

export default function TimeInput({ value, onChange }) {
  const { t } = useSettings();
  const change = (step) => onChange(String(keepInRange(toMinutes(value) + step)));

  return (
    <div className="time">
      <label htmlFor="time">{t.timeQuestion}</label>
      <div className="time__field">
        <button type="button" aria-label={t.timeLess} onClick={() => change(-5)}><span aria-hidden="true">−</span></button>
        <input
          id="time"
          type="text"
          inputMode="numeric"
          maxLength={3}
          autoComplete="off"
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/[^0-9]/g, ''))}
          onBlur={() => onChange(String(toMinutes(value)))}
        />
        <span className="time__unit" aria-hidden="true">{t.timeUnit}</span>
        <button type="button" aria-label={t.timeMore} onClick={() => change(5)}><span aria-hidden="true">+</span></button>
      </div>
    </div>
  );
}
