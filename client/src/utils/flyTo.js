// Animation: a copy of the food flies from the shelf into the fridge.
export function flyTo(element, target) {
  if (!element || !target || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const from = element.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const copy = element.cloneNode(true);
  Object.assign(copy.style, {
    position: 'fixed',
    left: `${from.left}px`,
    top: `${from.top}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
    zIndex: 10,
    pointerEvents: 'none',
  });
  document.body.append(copy);

  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height / 2 - from.top - from.height / 2;
  copy.animate(
    [
      { transform: 'none' },
      { transform: `translate(${x / 2}px, ${Math.min(0, y) - 90}px) scale(1.1) rotate(12deg)`, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(0.3) rotate(30deg)`, opacity: 0.4 },
    ],
    { duration: 650, easing: 'ease-in-out' }
  ).onfinish = () => copy.remove();
}
