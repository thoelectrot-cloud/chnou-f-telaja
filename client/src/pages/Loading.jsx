import { useId } from 'react';
import { FoodRow } from '../components/Shelf.jsx';
import Spinner from '../components/Spinner.jsx';
import { ZelligePattern } from '../components/Zellige.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

const DOOR = 'M4 190C4 86 74 34 180 4 286 34 356 86 356 190V404a32 32 0 0 1-32 32H36a32 32 0 0 1-32-32Z';
const INSIDE = 'M20 192C20 98 84 50 180 22 276 50 340 98 340 192V400a22 22 0 0 1-22 22H42a22 22 0 0 1-22-22Z';

function OpenFridge() {
  const id = useId();
  return (
    <div className="open-fridge">
      <svg viewBox="0 0 360 440" aria-hidden="true">
        <ZelligePattern id={id} scale={0.5} centerX={180} centerY={190} strokeWidth={1.8} />
        <path d={DOOR} fill="var(--card)" />
        <path d={INSIDE} fill="var(--fridge-light)" />
        <path d={INSIDE} fill={`url(#${id})`} opacity="var(--zellige-arch-opacity)" />
        <path d={INSIDE} fill="none" stroke="var(--gold)" strokeWidth="2" />
        <g transform="translate(40 283) scale(0.584)"><FoodRow /></g>
        <rect x="20" y="362" width="320" height="7" fill="var(--fridge-shelf)" />
        <rect x="350" y="214" width="12" height="80" rx="6" fill="var(--accent)" />
      </svg>
      <div className="open-fridge__spinner"><Spinner /></div>
    </div>
  );
}

export default function Loading({ onCancel }) {
  const { t } = useSettings();
  return (
    <main className="loading">
      <OpenFridge />
      <div className="loading__text" role="status">
        <h1>{t.loadingTitle}</h1>
        <p>{t.loadingText}</p>
      </div>
      <button type="button" className="button button--link" onClick={onCancel}>{t.cancel}</button>
    </main>
  );
}
