// The arch card that looks like a fridge. It draws the shape and puts the form (children) inside.
import { useId } from 'react';
import { archTop, STAR } from '../utils/shapes.js';
import { ZelligePattern } from './Zellige.jsx';

function Top({ className, width, height, scale }) {
  const id = useId();
  const centerX = width / 2;
  const centerY = height * 0.52;
  const star = `translate(${centerX - 40 * scale} ${centerY - 40 * scale}) scale(${scale})`;
  return (
    <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <ZelligePattern id={id} scale={scale} centerX={centerX} centerY={centerY} strokeWidth={1.6} />
      <path d={`${archTop(width, height)}Z`} fill="var(--card)" />
      <path d={`${archTop(width, height, 12)}Z`} fill={`url(#${id})`} opacity="var(--zellige-arch-opacity)" />
      <path d={archTop(width, height, 12)} fill="none" stroke="var(--gold)" strokeWidth="2" />
      <g transform={star}>
        <path d={STAR} fill="var(--accent)" />
        <circle cx="40" cy="40" r="11" fill="var(--card)" />
      </g>
    </svg>
  );
}

export default function FridgeCard({ label, htmlFor, children, ...formProps }) {
  return (
    <form className="fridge" noValidate {...formProps}>
      <Top className="fridge__top fridge__top--desktop" width={520} height={176} scale={0.65} />
      <Top className="fridge__top fridge__top--mobile" width={358} height={136} scale={0.55} />
      <label className="fridge__label" htmlFor={htmlFor}><span>{label}</span></label>
      <div className="fridge__body">{children}</div>
      <span className="fridge__handle" aria-hidden="true" />
    </form>
  );
}
