import { STAR } from '../utils/shapes.js';

export default function Spinner({ size = 92 }) {
  return (
    <svg className="spinner" width={size} height={size} viewBox="-60 -60 120 120" aria-hidden="true">
      <g className="spinner__outer">
        <path transform="translate(-54 -54) scale(1.35)" d={STAR} fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinejoin="round" strokeDasharray="150 32" />
      </g>
      <g className="spinner__inner">
        <path transform="translate(-28 -28) scale(0.7)" d={STAR} fill="var(--accent)" />
      </g>
      <circle r="8" fill="var(--card)" />
    </svg>
  );
}
