import { useSettings } from '../context/SettingsContext.jsx';
import { languageNames } from '../i18n/index.js';

export default function LanguageSwitch() {
  const { lang, setLang } = useSettings();
  return (
    <div className="language" role="group" aria-label="Language" dir="ltr">
      {Object.entries(languageNames).map(([code, name]) => (
        <button key={code} type="button" aria-pressed={code === lang} onClick={() => setLang(code)}>
          {name}
        </button>
      ))}
    </div>
  );
}
