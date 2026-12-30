// Records the microphone. onDone gets the sound when the recording stops.
import { useEffect, useRef, useState } from 'react';

const MAX_SECONDS = 20;

export function useRecorder({ onDone, onError }) {
  const [seconds, setSeconds] = useState(null); // null = not recording
  const recorder = useRef(null);
  const recording = seconds !== null;

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const current = new MediaRecorder(stream);
      current.ondataavailable = (event) => chunks.push(event.data);
      current.onstop = () => {
        stream.getTracks().forEach((track) => track.stop()); // turns the mic off
        setSeconds(null);
        onDone(new Blob(chunks, { type: current.mimeType }));
      };
      current.start();
      recorder.current = current;
      setSeconds(0);
    } catch {
      onError(); // the user said no, or there is no microphone
    }
  }

  function stop() {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  }

  // Count the seconds, and stop alone at the limit.
  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);

  useEffect(() => {
    if (seconds >= MAX_SECONDS) stop();
  }, [seconds]);

  // Leaving the page turns the mic off without sending anything.
  useEffect(() => () => {
    const current = recorder.current;
    if (current?.state !== 'recording') return;
    current.onstop = null;
    current.stop();
    current.stream.getTracks().forEach((track) => track.stop());
  }, []);

  return { recording, seconds, start, stop };
}
