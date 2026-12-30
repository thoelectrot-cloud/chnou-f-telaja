// Moroccan zellige: a fine line version for backgrounds, and real coloured tiles for the wall.
import { useId } from 'react';
import { CROSS, SMALL_STAR, STAR } from '../utils/shapes.js';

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

// The 4 stars that repeat on the wall: [x, y, colour, colour of the small star].
const TILES = [
  [0, 0, 'var(--tile-blue)', 'var(--tile-saffron)'],
  [80, 0, 'var(--tile-green)', 'var(--tile-cream)'],
  [0, 80, 'var(--tile-saffron)', 'var(--tile-blue)'],
  [80, 80, 'var(--tile-blue)', 'var(--tile-terracotta)'],
];
const CROSSES = [[0, 0], [-80, 0], [80, 0], [0, -80], [0, 80], [80, 80], [-80, -80], [-80, 80], [80, -80]];

// The lower part of the kitchen wall, with the stepped border on top.
export default function ZelligeWall({ className = '' }) {
  const id = useId();
  return (
    <svg className={`wall ${className}`} aria-hidden="true">
      <defs>
        <pattern id={`${id}-tiles`} width="160" height="160" patternUnits="userSpaceOnUse" patternTransform="translate(0 44) scale(0.5)">
          <rect width="160" height="160" fill="var(--tile-grout)" />
          <g stroke="var(--tile-grout)" strokeWidth="5">
            {CROSSES.map(([x, y]) => <path key={`${x} ${y}`} d={CROSS} transform={`translate(${x} ${y})`} fill="var(--tile-cream)" />)}
            {TILES.map(([x, y, colour, centre]) => (
              <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
                <path d={STAR} fill={colour} />
                <path d={SMALL_STAR} fill={centre} />
              </g>
            ))}
          </g>
        </pattern>
        <pattern id={`${id}-steps`} width="40" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 29V21H7V14H13V7H27V14H33V21H40V29Z" fill="var(--tile-blue)" />
        </pattern>
      </defs>
      <rect width="100%" height="28" fill={`url(#${id}-steps)`} />
      <rect y="28" width="100%" height="6" fill="var(--tile-blue)" />
      <rect y="34" width="100%" height="4" fill="var(--tile-cream)" />
      <rect y="38" width="100%" height="6" fill="var(--tile-terracotta)" />
      <rect y="44" width="100%" height="100%" fill={`url(#${id}-tiles)`} />
    </svg>
  );
}
