import { STAR } from '../utils/shapes.js';

export default function Star({ size = 18, color = 'var(--gold)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <path d={STAR} fill={color} />
    </svg>
  );
}
