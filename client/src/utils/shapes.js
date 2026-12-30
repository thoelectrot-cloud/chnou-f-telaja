// Moroccan shapes as SVG paths, used by many components.

// 8-pointed star in an 80x80 box.
export const STAR =
  'M80 40 68.28 51.72V68.28H51.72L40 80 28.28 68.28H11.72V51.72L0 40 11.72 28.28V11.72H28.28L40 0 51.72 11.72H68.28V28.28Z';

export const SMALL_STAR =
  'M58 40 52.73 45.27V52.73H45.27L40 58 34.73 52.73H27.27V45.27L22 40 27.27 34.73V27.27H34.73L40 22 45.27 27.27H52.73V34.73Z';

// The tile that fills the space between 4 stars.
export const CROSS =
  'M80 40 68.28 51.72V68.28H51.72L40 80 51.72 91.72H68.28V108.28L80 120 91.72 108.28V91.72H108.28L120 80 108.28 68.28H91.72V51.72Z';

// The curve of the arch, from bottom left to bottom right.
function curve(x, y, w, h) {
  const px = (f) => (x + w * f).toFixed(1);
  const py = (f) => (y + h * f).toFixed(1);
  return `M${px(0)} ${py(1)}C${px(0)} ${py(0.44)} ${px(0.177)} ${py(0.16)} ${px(0.5)} ${py(0)} ${px(0.823)} ${py(0.16)} ${px(1)} ${py(0.44)} ${px(1)} ${py(1)}`;
}

// Top of the fridge card. "inset" draws a smaller arch inside.
export function archTop(width, height, inset = 0) {
  const top = inset * 1.08;
  return curve(inset, top, width - 2 * inset, height + 1 - top);
}

// A full arch window with rounded bottom corners, for the recipe picture.
export function archWindow(width, height, head, inset = 0) {
  const r = 26 - inset * 0.8;
  const headHeight = head - inset * 0.4;
  const bottom = height - inset - r;
  return `${curve(inset, inset, width - 2 * inset, headHeight)}V${bottom}a${r} ${r} 0 0 1-${r} ${r}H${inset + r}a${r} ${r} 0 0 1-${r}-${r}Z`;
}
