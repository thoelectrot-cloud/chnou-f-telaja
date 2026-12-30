// Photo and microphone.

// Makes the photo smaller (1280px at most), so it goes faster.
export async function shrinkPhoto(file, maxSize = 1280) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

const MAX_SECONDS = 20;

// Starts the mic. onSecond(n) runs every second, onDone(sound) runs at the end.
// Returns a function that stops the recording.
export async function record({ onSecond, onDone }) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const recorder = new MediaRecorder(stream);
  const parts = [];
  let seconds = 0;

  const timer = setInterval(() => {
    seconds += 1;
    onSecond(seconds);
    if (seconds >= MAX_SECONDS) stop();
  }, 1000);

  function stop() {
    if (recorder.state === 'recording') recorder.stop();
  }

  recorder.ondataavailable = (event) => parts.push(event.data);
  recorder.onstop = () => {
    clearInterval(timer);
    stream.getTracks().forEach((track) => track.stop()); // turns the mic off
    onDone(new Blob(parts, { type: recorder.mimeType }));
  };
  recorder.start();
  return stop;
}
