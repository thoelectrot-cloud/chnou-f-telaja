export default function Logo({ name }) {
  return (
    <div className="logo">
      <svg width="36" height="44" viewBox="0 0 36 44" aria-hidden="true">
        <path d="M0 18C0 8 7 3 18 0 29 3 36 8 36 18V37a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7Z" fill="var(--primary)" />
        <path d="M0 19H36" stroke="var(--bg)" strokeWidth="2.4" />
        <rect x="27" y="24" width="3.6" height="11" rx="1.8" fill="var(--gold)" />
      </svg>
      <span>{name}</span>
    </div>
  );
}
