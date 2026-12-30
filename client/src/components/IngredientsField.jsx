// The ingredients box: type, take or import a photo, or speak.
import { useEffect, useRef, useState } from 'react';
import { findIngredients } from '../api/ingredients.js';
import { useSettings } from '../context/SettingsContext.jsx';
import { useRecorder } from '../hooks/useRecorder.js';
import { keepTogether } from '../utils/keepTogether.js';
import { addWords } from '../utils/list.js';
import { photoToJpeg, recordingToWav } from '../utils/media.js';
import Icon from './Icon.jsx';
import Star from './Star.jsx';

function PhotoButton({ icon, label, className = '', capture, disabled, onPhoto }) {
  const input = useRef(null);
  return (
    <>
      <button type="button" className={`tool ${className}`} disabled={disabled} onClick={() => input.current.click()}>
        <Icon name={icon} />{label}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        capture={capture}
        hidden
        onChange={(event) => {
          const file = event.target.files[0];
          event.target.value = ''; // so the same photo can be chosen again
          if (file) onPhoto(file);
        }}
      />
    </>
  );
}

export default function IngredientsField({ value, onChange, error, onError }) {
  const { lang, t } = useSettings();
  const [busy, setBusy] = useState(null); // null | 'photo' | 'voice'
  const [photo, setPhoto] = useState(null); // the picture we show while scanning
  const [found, setFound] = useState(false);
  const latest = useRef(value);
  latest.current = value;

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  // Same steps for a photo and for a voice: prepare it, ask the server, add the words.
  async function read(kind, prepare, prepareError) {
    onError(null);
    setFound(false);
    setBusy(kind);
    try {
      const media = await prepare().catch(() => { throw new Error(prepareError); });
      const words = await findIngredients({ ...media, lang });
      onChange(addWords(latest.current, words, t.comma).slice(0, 300));
      setFound(true);
    } catch (err) {
      onError(err.message);
    } finally {
      setBusy(null);
      setPhoto(null);
    }
  }

  function readPhoto(file) {
    setPhoto(URL.createObjectURL(file));
    read('photo', () => photoToJpeg(file), 'badPhoto');
  }

  const recorder = useRecorder({
    onDone: (blob) => read('voice', () => recordingToWav(blob), 'noMic'),
    onError: () => onError('noMic'),
  });

  const covered = busy || recorder.recording;

  return (
    <div className="field">
      <div className="field__box">
        <textarea
          id="ingredients"
          value={value}
          maxLength={300}
          placeholder={t.placeholder}
          aria-invalid={error !== null}
          aria-describedby="ingredients-message"
          onChange={(event) => {
            setFound(false);
            onChange(event.target.value);
          }}
        />
        {covered && (
          <div className="field__cover" role="status">
            {busy === 'photo' && photo && <img src={photo} alt="" />}
            {busy === 'photo' && <span className="field__beam" />}
            {recorder.recording && <span className="field__waves" aria-hidden="true"><i /><i /><i /><i /><i /></span>}
            <span className="field__state">
              {busy && <span className="field__star"><Star size={20} /></span>}
              {busy === 'photo' && t.scanning}
              {busy === 'voice' && t.understanding}
              {recorder.recording && `${t.listening} ${recorder.seconds}s`}
            </span>
          </div>
        )}
      </div>

      <div id="ingredients-message" aria-live="polite">
        {error && <p className="field__error"><Icon name="warning" />{t.errors[error]}</p>}
        {found && !error && <p className="field__found"><Icon name="check" />{t.found}</p>}
      </div>

      <div className="field__tools">
        <PhotoButton icon="camera" label={keepTogether(t.tools.camera)} className="tool--camera" capture="environment" disabled={covered} onPhoto={readPhoto} />
        <PhotoButton icon="image" label={t.tools.photo} disabled={covered} onPhoto={readPhoto} />
        {recorder.recording ? (
          <button type="button" className="tool tool--recording" onClick={recorder.stop}><Icon name="stop" />{t.tools.stop}</button>
        ) : (
          <button
            type="button"
            className="tool"
            disabled={covered}
            onClick={() => {
              onError(null);
              setFound(false);
              recorder.start();
            }}
          >
            <Icon name="mic" />{t.tools.mic}
          </button>
        )}
      </div>
    </div>
  );
}
