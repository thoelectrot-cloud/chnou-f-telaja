import { useSettings } from '../context/SettingsContext.jsx';
import LanguageSwitch from './LanguageSwitch.jsx';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function Header() {
  const { t } = useSettings();
  return (
    <header className="header">
      <Logo name={t.logo} />
      <LanguageSwitch />
      <ThemeToggle />
    </header>
  );
}
