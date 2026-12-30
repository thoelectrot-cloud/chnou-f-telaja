import { useSettings } from '../context/SettingsContext.jsx';
import Icon from './Icon.jsx';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useSettings();
  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <button type="button" className="theme-toggle" dir="ltr" aria-label={`Switch to ${next} theme`} onClick={toggleTheme}>
      <span className="theme-toggle__knob" />
      <span className="theme-toggle__icon"><Icon name="sun" size={22} /></span>
      <span className="theme-toggle__icon"><Icon name="moon" size={22} /></span>
    </button>
  );
}
