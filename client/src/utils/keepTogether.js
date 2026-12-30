// Puts a hidden joiner after "-", so words like "l-basla" stay on one line.
export const keepTogether = (text) => text.replaceAll('-', '-\u2060');
