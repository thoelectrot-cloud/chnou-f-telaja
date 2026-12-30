// The dish on a Moroccan table, seen through an arch. The AI picks the drawing with recipe.art.
import { useId } from 'react';
import { archWindow, STAR } from '../utils/shapes.js';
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
  salad: (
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
  soup: (
    <>
      <path d="M-84-6H84c0 50-34 80-84 80S-84 44-84-6Z" fill="#2E7D62" />
      <path d="M-80 14H80c-2 8-5 14-9 20H-71c-4-6-7-12-9-20Z" fill="#F7F1E8" />
      <path d="M-62 24l8-6 8 6-8 6ZM-30 24l8-6 8 6-8 6ZM2 24l8-6 8 6-8 6ZM34 24l8-6 8 6-8 6Z" fill="#C8553D" />
      <ellipse cy="-6" rx="84" ry="24" fill="#F7F1E8" />
      <ellipse cy="-5" rx="74" ry="18" fill="#C4502F" />
      <circle cx="-30" cy="-8" r="7" fill="#E3B36A" />
      <circle cx="-8" cy="2" r="7" fill="#E3B36A" />
      <circle cx="26" cy="-9" r="7" fill="#E3B36A" />
      <path d="M-48 0c6-5 12-4 14 0-5 4-10 4-14 0ZM6-13c6-5 12-4 14 0-5 4-10 4-14 0ZM40 2c6-5 12-4 14 0-5 4-10 4-14 0Z" fill="#4E8A4B" />
      <path d="M-22-40c-8 8 8 14 0 24M4-46c-8 9 8 16 0 27M30-40c-8 8 8 14 0 24" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
    </>
  ),
  couscous: (
    <>
      <path d="M-34 56h68l8 18h-84Z" fill="#17287A" />
      <path d="M-92 22H92c-4 24-34 38-92 38S-88 46-92 22Z" fill="#FFFFFF" />
      <path d="M-84 34H84c-3 5-8 9-14 12H-70c-6-3-11-7-14-12Z" fill="#17287A" />
      <path d="M-80 22C-70-12-40-48 0-48s70 36 80 70Z" fill="#F0C766" />
      <path d="M80 22C70-12 40-48 0-48c30 14 44 42 46 70Z" fill="#DDAE45" />
      <path d="M-20-44c-10 14-18 34-20 58l14 2c0-22 4-42 12-58Z" fill="#E5822E" />
      <path d="M8-48c10 16 16 36 16 62l14-2c-2-24-10-44-20-58Z" fill="#6D9A4C" />
      <path d="M-8-50C-14-28-10-6-4 14L10 14C12-8 10-30 4-50Z" fill="#D9694F" />
      <circle cx="-54" cy="8" r="5" fill="#FBE8C2" />
      <circle cx="58" cy="10" r="5" fill="#FBE8C2" />
      <circle cx="-26" cy="-46" r="6" fill="#FBE8C2" />
      <circle cx="26" cy="-44" r="6" fill="#FBE8C2" />
      <circle cx="0" cy="-54" r="7" fill="#FBE8C2" />
    </>
  ),
};

// The colour of the wall behind each dish.
const backgrounds = {
  eggs: 'var(--tile-blue)',
  toast: 'var(--tile-saffron)',
  tajine: 'var(--tile-blue)',
  salad: 'var(--tile-saffron)',
  soup: 'var(--tile-saffron)',
  couscous: 'var(--tile-green)',
};

// A glass of mint tea.
function TeaGlass() {
  return (
    <g>
      <path d="M-20-34H20L15 34H-15Z" fill="#FFFFFF" opacity="0.35" />
      <path d="M-18-16H18L14.5 30H-14.5Z" fill="#C98A1E" />
      <path d="M-18-16H18L17-8H-17Z" fill="#F0C766" />
      <path d="M-6-14C-14-30-8-44 2-50c4 12 4 24-2 36M2-16c4-14 12-20 22-20-2 12-10 20-20 22" fill="#4E8A4B" />
      <path d="M-19-24H19M-16 14H16" stroke="#F2C14E" strokeWidth="3" />
    </g>
  );
}

// The silver teapot (berrad).
function Teapot() {
  return (
    <g>
      <path d="M34-6c26-2 28 26 2 32" fill="none" stroke="#AEB6C4" strokeWidth="7" strokeLinecap="round" />
      <path d="M-30 14c-14-2-22-14-26-34l-8-4 14-2c6 14 14 20 24 20Z" fill="#C6CCD8" />
      <path d="M-24-14H24c14 10 18 34 8 48H-32c-10-14-6-38 8-48Z" fill="#DDE2EA" />
      <path d="M24-14c14 10 18 34 8 48H6C20 20 22 0 12-14Z" fill="#BCC3D0" />
      <path d="M-24-14C-20-30-8-38 0-40c8 2 20 10 24 26Z" fill="#C6CCD8" />
      <circle cy="-45" r="6" fill="#DDE2EA" />
      <path d="M-34 14H34" stroke="#9AA3B5" strokeWidth="3" strokeDasharray="5 5" />
      <path d="M-24 34h48l4 6h-56Z" fill="#9AA3B5" />
    </g>
  );
}

const W = 480;
const H = 260;
const HEAD = 120;

export default function DishArt({ art }) {
  const id = useId();
  const safeArt = drawings[art] ? art : 'tajine';
  return (
    <svg className="dish" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <ZelligePattern id={`${id}-line`} scale={0.35} centerX={W / 2} strokeWidth={2.6} />
      <clipPath id={`${id}-clip`}><path d={archWindow(W, H, HEAD, 11)} /></clipPath>

      <path d={archWindow(W, H, HEAD, 1)} fill="var(--field)" stroke="var(--gold)" strokeWidth="1.5" />
      <path d={archWindow(W, H, HEAD, 1)} fill={`url(#${id}-line)`} opacity="0.3" />

      <g clipPath={`url(#${id}-clip)`}>
        <rect width={W} height={H} fill={backgrounds[safeArt]} />
        <path d={STAR} transform={`translate(${W / 2 - 116} 32) scale(2.9)`} fill="#FFFFFF" opacity="0.13" />
        <rect y="206" width={W} height="54" fill="#8F4A2B" />
        <rect y="206" width={W} height="6" fill="#B5653F" />
      </g>

      <g transform="translate(86 186)"><Teapot /></g>
      <g transform="translate(398 188)"><TeaGlass /></g>
      <g className="dish__food" transform={`translate(${W / 2} 146)`}>{drawings[safeArt]}</g>
    </svg>
  );
}
