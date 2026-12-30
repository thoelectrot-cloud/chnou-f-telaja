import { useEffect, useState } from 'react';
import { useSettings } from '../context/SettingsContext.jsx';
import Icon from './Icon.jsx';

export default function CopyButton({ text }) {
  const { t } = useSettings();
  const [status, setStatus] = useState('copy'); // 'copy' | 'copied' | 'copyFailed'

  // Go back to the normal label after 2 seconds.
  useEffect(() => {
    if (status === 'copy') return;
    const timer = setTimeout(() => setStatus('copy'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('copyFailed');
    }
  }

  return (
    <button type="button" className="button button--secondary" onClick={copy}>
      <Icon name={status === 'copied' ? 'check' : 'copy'} />
      <span aria-live="polite">{t[status]}</span>
    </button>
  );
}
