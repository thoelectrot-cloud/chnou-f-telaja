// The star-and-cross zellige pattern.
import { STAR, SMALL_STAR } from '../utils/shapes.js';

// Put this inside an <svg>, then use fill="url(#id)". One star is centered on (centerX, centerY).
export function ZelligePattern({ id, scale = 1, centerX = 0, centerY = 0, strokeWidth = 1.4 }) {
  const x = centerX - 40 * scale;
  const y = centerY - 40 * scale;
  return (
    <defs>
      <pattern id={id} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform={`translate(${x} ${y}) scale(${scale})`}>
        <path d={STAR + SMALL_STAR} fill="none" stroke="var(--zellige)" strokeWidth={strokeWidth} />
      </pattern>
    </defs>
  );
}

// The faint pattern behind every page.
export default function Zellige() {
  return (
    <svg className="zellige" aria-hidden="true">
      <ZelligePattern id="zellige-page" scale={1.2} />
      <rect width="100%" height="100%" fill="url(#zellige-page)" />
    </svg>
  );
}
