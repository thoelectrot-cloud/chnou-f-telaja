// Theme and language, shared with every component.
import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/index.js';

const SettingsContext = createContext(null);

function useSaved(key, fallback, allowed) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return allowed.includes(saved) ? saved : fallback;
  });
  useEffect(() => localStorage.setItem(key, value), [key, value]);
  return [value, setValue];
}

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useSaved('theme', 'light', ['light', 'dark']);
  const [lang, setLang] = useSaved('lang', 'dz', Object.keys(translations));
  const t = translations[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = theme;
    html.lang = t.htmlLang;
    html.dir = t.dir; // "rtl" for Arabic flips the whole layout
  }, [theme, t]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return <SettingsContext value={{ theme, toggleTheme, lang, setLang, t }}>{children}</SettingsContext>;
}

export const useSettings = () => useContext(SettingsContext);
