// The ingredients are one text, separated by commas. These helpers read and change it.
export function splitList(text) {
  return text.split(/[,،\n]/).map((word) => word.trim()).filter(Boolean);
}

const same = (a, b) => a.toLowerCase() === b.toLowerCase();

export function hasWord(text, word) {
  return splitList(text).some((item) => same(item, word));
}

export function addWords(text, words, comma) {
  const list = splitList(text);
  for (const word of words) {
    if (!list.some((item) => same(item, word))) list.push(word);
  }
  return list.join(comma);
}

export function removeWord(text, word, comma) {
  return splitList(text).filter((item) => !same(item, word)).join(comma);
}
