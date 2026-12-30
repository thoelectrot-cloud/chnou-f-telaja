// Small food drawings for the ingredient lists.
const icons = {
  egg: (
    <>
      <path d="M12 3c4 0 7 6 7 10.5S16 21 12 21s-7-3-7-7.5S8 3 12 3Z" fill="#E9B98F" />
    </>
  ),
  tomato: (
    <>
      <path d="M12 6.5c5 0 8.5 2.5 8.5 7S17 21 12 21s-8.5-3-8.5-7.5 3.5-7 8.5-7Z" fill="#D25A41" />
      <path d="M12 8c-1-2-3-2.5-5-2 1.5 1 2.2 2 2.5 3.3L12 8l2.5 1.3C14.8 8 15.5 7 17 6c-2-.5-4 0-5 2Zm0 0V4" fill="#4E8A4B" stroke="#4E8A4B" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
    </>
  ),
  onion: (
    <>
      <path d="M12 2.5c.5 3.5 2 5 4.5 7 2.2 1.8 3 3.5 3 5.5 0 4-3.3 6.3-7.5 6.3S4.5 19 4.5 15c0-2 .8-3.7 3-5.5 2.5-2 4-3.5 4.5-7Z" fill="#A65F82" />
      <path d="M12 7v14M12 7c-3 4-4 6-4 8.5 0 2 .8 4 2 5.3M12 7c3 4 4 6 4 8.5 0 2-.8 4-2 5.3" fill="none" stroke="#E0B4C8" strokeWidth="1" />
    </>
  ),
  oil: (
    <>
      <path d="M10 2.5h4V7c2 1.5 3 3 3 5.5V19a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 19v-6.5C7 10 8 8.5 10 7Z" fill="#7F9A45" />
      <path d="M10 2.5h4V5h-4Z" fill="#C98C1D" />
      <path d="M9.5 13.5h5v4h-5Z" fill="#F3ECE1" />
    </>
  ),
  spice: (
    <>
      <path d="M3.5 12h17c0 5-3.5 8.5-8.5 8.5S3.5 17 3.5 12Z" fill="#5673E0" />
      <path d="M5.5 11.5C6.5 7.5 9 5.5 12 5.5s5.5 2 6.5 6Z" fill="#B9772B" />
    </>
  ),
  bread: (
    <>
      <path d="M3 17.5C3 11 7 8 12 8s9 3 9 9.5c0 1.5-.8 2.5-2.3 2.5H5.3C3.8 20 3 19 3 17.5Z" fill="#DB9A24" />
      <path d="M8 11l2 2.5M12 10l2 2.5M16 11l1.7 2.5" stroke="#FBE3AE" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  herb: (
    <>
      <path d="M12 21V11" stroke="#3E7340" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="6.5" r="3.7" fill="#57985A" />
      <circle cx="7.3" cy="10.5" r="3.5" fill="#4E8A4B" />
      <circle cx="16.7" cy="10.5" r="3.5" fill="#4E8A4B" />
    </>
  ),
  potato: (
    <>
      <path d="M8 6c4-2 12-1 13 4.5S17 19 11.5 19 3 17 3 12.5C3 9.5 5 7.3 8 6Z" fill="#C99A5B" />
      <path d="M9 10h1.5M14 9h1.5M12.5 14H14M7.5 14H9" stroke="#8C6432" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  carrot: (
    <>
      <path d="M15 9c0-3 2-5.5 4.5-6-.2 1.5-.6 2.5-1.5 3.5 1.2-.2 2.3 0 3 .8-1.5 1.9-3.5 2.5-6 1.7Z" fill="#4E8A4B" />
      <path d="M15.5 9c2 2.2 1.2 4.7-1.3 6.2C11 17.3 7 19.5 3.5 20.5c1-3.5 3.2-7.5 5.3-10.7C10.3 7.3 13.3 6.8 15.5 9Z" fill="#E5822E" />
    </>
  ),
  other: (
    <>
      <path d="M3.5 11h17c0 5.5-3.5 9-8.5 9s-8.5-3.5-8.5-9Z" fill="#C8553D" />
      <path d="M9 3.5c-1.5 1.5 1.5 2.5 0 4.5M12.5 3.5c-1.5 1.5 1.5 2.5 0 4.5M16 3.5c-1.5 1.5 1.5 2.5 0 4.5" fill="none" stroke="#E3A72F" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
};

export default function FoodIcon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {icons[name] ?? icons.other}
    </svg>
  );
}
