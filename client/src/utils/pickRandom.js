export function pickRandom(list, count) {
  return [...list].sort(() => Math.random() - 0.5).slice(0, count);
}
