import { useEffect, useId, useState } from 'react';
import Food from '../components/Food.jsx';
import Spinner from '../components/Spinner.jsx';
import { ZelligePattern } from '../components/Zellige.jsx';
import { useSettings } from '../context/SettingsContext.jsx';
import { STAR } from '../utils/shapes.js';

const FRAME = 'M4 190C4 86 74 34 180 4 286 34 356 86 356 190V404a32 32 0 0 1-32 32H36a32 32 0 0 1-32-32Z';
const INSIDE = 'M20 192C20 98 84 50 180 22 276 50 340 98 340 192V400a22 22 0 0 1-22 22H42a22 22 0 0 1-22-22Z';

// The fridge door opens like a Moroccan door, and the light comes on.
function OpenFridge() {
  const id = useId();
  return (
    <div className="open-fridge">
      <svg viewBox="0 0 360 440" aria-hidden="true">
        <ZelligePattern id={`${id}-in`} scale={0.5} centerX={180} centerY={190} strokeWidth={1.8} />
        <path d={FRAME} fill="var(--card)" />
        <path d={INSIDE} fill="var(--fridge-light)" />
        <path d={INSIDE} fill={`url(#${id}-in)`} opacity="var(--zellige-arch-opacity)" />
        <path d={INSIDE} fill="none" stroke="var(--gold)" strokeWidth="2" />
        <rect x="20" y="362" width="320" height="7" fill="var(--fridge-shelf)" />
      </svg>

      <div className="open-fridge__food">
        <Food name="egg" scale={0.6} />
        <Food name="tomato" scale={0.6} />
        <Food name="bread" scale={0.56} />
        <Food name="onion" scale={0.6} />
      </div>
      <div className="open-fridge__spinner"><Spinner /></div>

      <svg className="open-fridge__door" viewBox="0 0 360 440" aria-hidden="true">
        <ZelligePattern id={`${id}-door`} scale={0.65} centerX={180} centerY={210} strokeWidth={1.6} />
        <path d={FRAME} fill="var(--card)" />
        <path d={INSIDE} fill={`url(#${id}-door)`} opacity="var(--zellige-arch-opacity)" />
        <path d={INSIDE} fill="none" stroke="var(--gold)" strokeWidth="2" />
        <path d={STAR} transform="translate(154 184) scale(0.65)" fill="var(--accent)" />
        <circle cx="180" cy="210" r="7" fill="var(--card)" />
        <rect className="open-fridge__handle" x="318" y="240" width="12" height="80" rx="6" fill="var(--accent)" />
      </svg>
    </div>
  );
}

export default function Loading({ onCancel }) {
  const { t } = useSettings();
  const [line, setLine] = useState(0);

  // A new sentence every 2.6 seconds.
  useEffect(() => {
    const timer = setInterval(() => setLine((value) => (value + 1) % t.loadingLines.length), 2600);
    return () => clearInterval(timer);
  }, [t]);

  return (
    <main className="loading">
      <OpenFridge />
      <h1 className="loading__line" key={line} role="status">{t.loadingLines[line]}</h1>
      <button type="button" className="button button--secondary" onClick={onCancel}>{t.cancel}</button>
    </main>
  );
}
