// The big food drawings: on the shelf at home, and inside the fridge while loading.
const foods = {
  egg: {
    box: '20 54 114 84',
    art: (
      <>
      <path d="M52 58c17 0 29 25 29 45s-12 33-29 33-29-13-29-33 12-45 29-45Z" fill="#FFFFFF" />
      <path d="M81 103c0 20-12 33-29 33-9 0-16-3-21-9 26 4 42-12 44-45 4 7 6 14 6 21Z" fill="#EADFCF" />
      <path d="M104 72c15 0 26 22 26 38 0 17-11 26-26 26s-26-9-26-26c0-16 11-38 26-38Z" fill="#E9B98F" />
      <path d="M130 110c0 17-11 26-26 26-8 0-14-2-19-7 24 2 36-12 38-38 4 6 7 13 7 19Z" fill="#D99F70" />
      </>
    ),
  },
  tomato: {
    box: '148 50 100 88',
    art: (
      <>
      <path d="M198 66c29 0 46 14 46 37 0 21-19 33-46 33s-46-12-46-33c0-23 17-37 46-37Z" fill="#D25A41" />
      <path d="M244 103c0 21-19 33-46 33-15 0-28-4-36-11 38 6 64-10 68-45 9 6 14 13 14 23Z" fill="#B24631" />
      <path d="M198 72c-6-8-14-9-22-6 6 4 9 8 11 14 4-3 7-4 11-4s8 1 12 4c1-6 5-10 10-14-8-3-16-2-22 6Zm0 0c-1-8 1-13 5-18" fill="#4E8A4B" stroke="#4E8A4B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  bread: {
    box: '260 64 144 74',
    art: (
      <>
      <path d="M264 122c0-34 30-54 68-54s68 20 68 54c0 9-5 14-14 14H278c-9 0-14-5-14-14Z" fill="#E3A72F" />
      <path d="M400 122c0 9-5 14-14 14H278c-6 0-10-2-12-6 60 2 100-8 112-48 14 9 22 23 22 40Z" fill="#C98C1D" />
      <path d="M304 86l14 16M328 80l14 16M352 84l14 16" stroke="#FBE3AE" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
  },
  onion: {
    box: '404 48 72 90',
    art: (
      <>
      <path d="M440 52c2 14 8 21 18 28 10 7 14 15 14 25 0 20-14 31-32 31s-32-11-32-31c0-10 4-18 14-25 10-7 16-14 18-28Z" fill="#9A5275" />
      <path d="M440 66c-12 16-18 26-18 40 0 12 4 21 9 28M440 66c12 16 18 26 18 40 0 12-4 21-9 28M440 66v70" fill="none" stroke="#CF9AB4" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
  },
  potato: {
    box: '0 0 104 66',
    art: (
      <>
        <path d="M30 6c20-8 62-4 70 20 8 26-14 40-46 40S4 58 4 38C4 22 14 12 30 6Z" fill="#C99A5B" />
        <path d="M100 26c8 26-14 40-46 40-22 0-40-4-47-15 40 10 78-4 82-41 5 4 9 9 11 16Z" fill="#B08246" />
        <path d="M30 24h8M54 16h7M46 38h8M24 42h6M72 30h6" stroke="#8C6432" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
  carrot: {
    box: '0 0 132 58',
    art: (
      <>
        <path d="M92 28c4-14 16-22 30-24-2 8-6 13-12 16 8-1 14 1 19 6-6 5-13 6-20 4 7 3 11 8 13 15-14 0-26-6-30-17Z" fill="#4E8A4B" />
        <path d="M96 30c0 16-10 26-24 26C48 56 18 48 2 40c-3-1-3-4 0-5 20-10 46-23 68-23 16 0 26 6 26 18Z" fill="#E5822E" />
        <path d="M96 30c0 16-10 26-24 26C48 56 18 48 2 40c40 6 74 4 88-22 4 3 6 7 6 12Z" fill="#CB6A1C" />
        <path d="M62 14l-5 12M44 22l-4 9M78 54l3-11M54 53l2-9" stroke="#F6B26B" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
};

// "scale" is the size on screen compared to the drawing.
export default function Food({ name, scale = 1 }) {
  const { box, art } = foods[name];
  const [, , width, height] = box.split(' ').map(Number);
  return (
    <svg className="food" viewBox={box} style={{ width: width * scale, height: height * scale }} aria-hidden="true">
      {art}
    </svg>
  );
}
