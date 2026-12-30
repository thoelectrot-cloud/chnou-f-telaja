// The food drawn on the fridge shelf. Also used inside the Loading screen.
export function FoodRow() {
  return (
    <>
      <g>
        <path d="M52 58c17 0 29 25 29 45s-12 33-29 33-29-13-29-33 12-45 29-45Z" fill="#FFFFFF" />
        <path d="M81 103c0 20-12 33-29 33-9 0-16-3-21-9 26 4 42-12 44-45 4 7 6 14 6 21Z" fill="#EADFCF" />
        <path d="M104 72c15 0 26 22 26 38 0 17-11 26-26 26s-26-9-26-26c0-16 11-38 26-38Z" fill="#E9B98F" />
        <path d="M130 110c0 17-11 26-26 26-8 0-14-2-19-7 24 2 36-12 38-38 4 6 7 13 7 19Z" fill="#D99F70" />
      </g>
      <g>
        <path d="M198 66c29 0 46 14 46 37 0 21-19 33-46 33s-46-12-46-33c0-23 17-37 46-37Z" fill="#D25A41" />
        <path d="M244 103c0 21-19 33-46 33-15 0-28-4-36-11 38 6 64-10 68-45 9 6 14 13 14 23Z" fill="#B24631" />
        <path d="M198 72c-6-8-14-9-22-6 6 4 9 8 11 14 4-3 7-4 11-4s8 1 12 4c1-6 5-10 10-14-8-3-16-2-22 6Zm0 0c-1-8 1-13 5-18" fill="#4E8A4B" stroke="#4E8A4B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g>
        <path d="M264 122c0-34 30-54 68-54s68 20 68 54c0 9-5 14-14 14H278c-9 0-14-5-14-14Z" fill="#E3A72F" />
        <path d="M400 122c0 9-5 14-14 14H278c-6 0-10-2-12-6 60 2 100-8 112-48 14 9 22 23 22 40Z" fill="#C98C1D" />
        <path d="M304 86l14 16M328 80l14 16M352 84l14 16" stroke="#FBE3AE" strokeWidth="6" strokeLinecap="round" />
      </g>
      <g>
        <path d="M440 52c2 14 8 21 18 28 10 7 14 15 14 25 0 20-14 31-32 31s-32-11-32-31c0-10 4-18 14-25 10-7 16-14 18-28Z" fill="#9A5275" />
        <path d="M440 66c-12 16-18 26-18 40 0 12 4 21 9 28M440 66c12 16 18 26 18 40 0 12-4 21-9 28M440 66v70" fill="none" stroke="#CF9AB4" strokeWidth="3" strokeLinecap="round" />
      </g>
    </>
  );
}

function LonelyOlive() {
  return (
    <>
      <g>
        <ellipse cx="250" cy="120" rx="21" ry="16" transform="rotate(-14 250 120)" fill="#6F8A3A" />
        <path d="M270 113c3 10-6 20-18 22-8 2-15 0-19-4 16 1 30-6 37-18Z" fill="#566D2A" />
        <circle cx="235" cy="123" r="5" fill="#C8553D" />
      </g>
      <path d="M292 96l12-8M296 112h14M284 84l5-13" stroke="var(--gold)" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

export default function Shelf({ empty = false }) {
  return (
    <svg className={`shelf ${empty ? 'shelf--empty' : ''}`} viewBox="0 0 480 150" aria-hidden="true">
      {empty ? <LonelyOlive /> : <FoodRow />}
      <rect x="0" y="136" width="480" height="8" rx="4" fill="var(--shelf)" />
    </svg>
  );
}
