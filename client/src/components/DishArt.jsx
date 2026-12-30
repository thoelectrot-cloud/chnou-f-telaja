// The dish inside its Moroccan arch. The AI picks the drawing with recipe.art.
import { useId } from 'react';
import { archWindow } from '../utils/shapes.js';
import { ZelligePattern } from './Zellige.jsx';

const drawings = {
  eggs: (
    <>
      <circle r="86" cy="5" fill="#17287A" opacity="0.35" />
      <circle r="84" fill="#C8553D" />
      <circle r="84" fill="none" stroke="#E98A70" strokeWidth="3" />
      <circle r="70" fill="#8F2F1F" />
      <circle r="66" fill="#D2432B" />
      <path d="M-50 18c10 24 34 36 58 30M20-56c18 4 32 18 36 36M-56-14c2-10 7-20 15-27" stroke="#EE7A5C" strokeWidth="5" strokeLinecap="round" fill="none" />
      <g transform="translate(-22 -26) rotate(-12)">
        <path d="M-24 -4c0-14 12-20 24-19 13 1 26 8 25 21-1 14-12 21-26 21-13 0-23-8-23-23Z" fill="#FFFFFF" />
        <circle cx="1" cy="-1" r="10.5" fill="#F0B02E" />
        <path d="M-4-5a7 7 0 0 1 6-4" stroke="#FBE3AE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>
      <g transform="translate(27 -8) rotate(20)">
        <path d="M-24 -4c0-14 12-20 24-19 13 1 26 8 25 21-1 14-12 21-26 21-13 0-23-8-23-23Z" fill="#FFFFFF" />
        <circle cx="1" cy="-1" r="10.5" fill="#F0B02E" />
        <path d="M-4-5a7 7 0 0 1 6-4" stroke="#FBE3AE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>
      <g transform="translate(-10 30) rotate(65)">
        <path d="M-24 -4c0-14 12-20 24-19 13 1 26 8 25 21-1 14-12 21-26 21-13 0-23-8-23-23Z" fill="#FFFFFF" />
        <circle cx="1" cy="-1" r="10.5" fill="#F0B02E" />
        <path d="M-4-5a7 7 0 0 1 6-4" stroke="#FBE3AE" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>
      <g fill="#4E8A4B">
        <path d="M10-44c8-6 16-4 18 2-7 5-14 5-18-2ZM-50 6c4-8 12-9 16-5-3 8-10 10-16 5ZM22 36c9-3 15 2 15 7-8 3-14 0-15-7ZM4 4c-7 1-11 6-9 10 6 0 10-4 9-10Z" />
      </g>
    </>
  ),
  toast: (
    <>
      <circle r="86" cy="5" fill="#8A5F0E" opacity="0.35" />
      <circle r="84" fill="#FFFFFF" />
      <path transform="rotate(0) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(30) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(60) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(90) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(120) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(150) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(180) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(210) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(240) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(270) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(300) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <path transform="rotate(330) translate(0 -75) rotate(45)" d="M-4-4h8v8h-8Z" fill="#2E4BC6" />
      <circle r="65" fill="#F3ECE1" />
      <g transform="translate(-40 26)">
        <circle r="15" fill="#C8553D" />
        <circle r="11" fill="#E8816A" />
        <path d="M0-9V9M-9 0H9" stroke="#C8553D" strokeWidth="3" />
      </g>
      <g transform="translate(-24 42)">
        <circle r="15" fill="#C8553D" />
        <circle r="11" fill="#E8816A" />
        <path d="M0-9V9M-9 0H9" stroke="#C8553D" strokeWidth="3" />
      </g>
      <g transform="translate(20 -22) rotate(14)">
        <path d="M-30 20V-6c-8-4-8-20 6-22h48c14 2 14 18 6 22v26c0 5-3 8-8 8h-44c-5 0-8-3-8-8Z" fill="#A9651B" />
        <path d="M-24 18V-8c-7-4-6-13 2-14h44c8 1 9 10 2 14v26c0 3-1 4-4 4h-40c-3 0-4-1-4-4Z" fill="#F3BE5B" />
        <path d="M-14-12h10M6-4h9M-15 8h8M2 14h12" stroke="#C9852A" strokeWidth="4" strokeLinecap="round" />
        <path d="M-2-14l6 3M-14-2l5 3M10 5l5-3M-6 16l5-3" stroke="#4E8A4B" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g transform="translate(-14 -8) rotate(-14)">
        <path d="M-30 20V-6c-8-4-8-20 6-22h48c14 2 14 18 6 22v26c0 5-3 8-8 8h-44c-5 0-8-3-8-8Z" fill="#A9651B" />
        <path d="M-24 18V-8c-7-4-6-13 2-14h44c8 1 9 10 2 14v26c0 3-1 4-4 4h-40c-3 0-4-1-4-4Z" fill="#F3BE5B" />
        <path d="M-14-12h10M6-4h9M-15 8h8M2 14h12" stroke="#C9852A" strokeWidth="4" strokeLinecap="round" />
        <path d="M-2-14l6 3M-14-2l5 3M10 5l5-3M-6 16l5-3" stroke="#4E8A4B" strokeWidth="3.5" strokeLinecap="round" />
      </g>
      <g transform="translate(24 24) rotate(4)">
        <path d="M-30 20V-6c-8-4-8-20 6-22h48c14 2 14 18 6 22v26c0 5-3 8-8 8h-44c-5 0-8-3-8-8Z" fill="#A9651B" />
        <path d="M-24 18V-8c-7-4-6-13 2-14h44c8 1 9 10 2 14v26c0 3-1 4-4 4h-40c-3 0-4-1-4-4Z" fill="#F3BE5B" />
        <path d="M-14-12h10M6-4h9M-15 8h8M2 14h12" stroke="#C9852A" strokeWidth="4" strokeLinecap="round" />
        <path d="M-2-14l6 3M-14-2l5 3M10 5l5-3M-6 16l5-3" stroke="#4E8A4B" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </>
  ),
  tajine: (
    <>
      <path d="M-78 40h156c0 26-22 40-50 40h-56c-28 0-50-14-50-40Z" fill="#8F2F1F" />
      <path d="M-86 28h172c3 0 5 2 5 5v5c0 3-2 5-5 5H-86c-3 0-5-2-5-5v-5c0-3 2-5 5-5Z" fill="#C8553D" />
      <path d="M0-66c8 44 28 78 70 94H-70C-28 12-8-22 0-66Z" fill="#D9694F" />
      <path d="M0-66c8 44 28 78 70 94H30C14 4 4-28 0-66Z" fill="#C8553D" />
      <circle cy="-70" r="13" fill="#F2C14E" />
      <path d="M-26-2h52M-46 14h92" stroke="#FBE3AE" strokeWidth="5" strokeLinecap="round" strokeDasharray="7 10" />
    </>
  ),
  bowl: (
    <>
      <path d="M-84-4H84c0 48-34 78-84 78S-84 44-84-4Z" fill="#FFFFFF" />
      <path d="M-79 16H79c-2 8-5 14-9 20H-70c-4-6-7-12-9-20Z" fill="#17287A" />
      <path d="M-60 26l8-6 8 6-8 6ZM-28 26l8-6 8 6-8 6ZM4 26l8-6 8 6-8 6ZM36 26l8-6 8 6-8 6Z" fill="#FFFFFF" />
      <path d="M-74-4c2-30 32-46 74-46s72 16 74 46Z" fill="#4E8A4B" />
      <circle cx="-34" cy="-22" r="15" fill="#D25A41" />
      <circle cx="30" cy="-26" r="16" fill="#D25A41" />
      <circle cx="-2" cy="-34" r="12" fill="#F2C14E" />
      <path d="M-14-12h22M44-12h14M-58-10h10" stroke="#FBE3AE" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
};

// The colour behind each dish.
const backgrounds = { eggs: 'var(--primary)', bowl: 'var(--gold)', toast: 'var(--gold)', tajine: 'var(--primary)' };

function Arch({ width, height, head, scale, art, className }) {
  const id = useId();
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <ZelligePattern id={id} scale={0.35} centerX={width / 2} strokeWidth={2.6} />
      <path d={archWindow(width, height, head, 1)} fill="var(--field)" stroke="var(--gold)" strokeWidth="1.5" />
      <path d={archWindow(width, height, head, 1)} fill={`url(#${id})`} opacity="0.3" />
      <path d={archWindow(width, height, head, 11)} fill={backgrounds[art]} />
      <g transform={`translate(${width / 2} ${height * 0.6}) scale(${scale})`}>{drawings[art]}</g>
    </svg>
  );
}

// A tall arch on desktop, a wide one on phones. The CSS shows one of the two.
export default function DishArt({ art }) {
  const safeArt = drawings[art] ? art : 'tajine';
  return (
    <>
      <Arch className="dish dish--tall" width={220} height={272} head={101} scale={0.98} art={safeArt} />
      <Arch className="dish dish--wide" width={326} height={236} head={117} scale={0.92} art={safeArt} />
    </>
  );
}
