// ============================================================================
// THE PHOTO AND THE MICROPHONE
//
// The browser does this work, before anything is sent to the AI:
//   cutPhoto()   makes a photo smaller and cuts it in 2 halves
//   record()     records the voice, 20 seconds at most
// ============================================================================

// Cuts a big photo in 2 halves, so the AI sees small things better.
// The halves share a small part in the middle, so nothing is cut in two. Returns a list of 1 or 2 pictures.
const MAX_SIZE = 1280;
const HALF = 0.55;

export async function cutPhoto(file) {
  const image = await createImageBitmap(file);
  const { width, height } = image;

  if (Math.max(width, height) <= MAX_SIZE) return [picture(image, 0, 0, width, height)];
  if (height >= width) return [0, 1 - HALF].map((start) => picture(image, 0, start * height, width, HALF * height));
  return [0, 1 - HALF].map((start) => picture(image, start * width, 0, HALF * width, height));
}

// Copies one part of the image, 1280px at most, as a JPEG text.
// A canvas is a drawing area in memory: we draw the part on it, then save it as a picture.
// A smaller picture is faster to send.
function picture(image, x, y, width, height) {
  const scale = Math.min(1, MAX_SIZE / Math.max(width, height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  canvas.getContext('2d').drawImage(image, x, y, width, height, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.8);
}

const MAX_SECONDS = 20;

// Starts the mic. onSecond(n) runs every second, onDone(sound) runs at the end.
// Returns a function that stops the recording.
export async function record({ onSecond, onDone }) {
// The browser asks the user for permission here. If the user says no, this line throws an error.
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

// The recorder gives the sound in parts. At the end, we join them in one file (a Blob).
  recorder.ondataavailable = (event) => parts.push(event.data);
  recorder.onstop = () => {
    clearInterval(timer);
    stream.getTracks().forEach((track) => track.stop()); // turns the mic off
    onDone(new Blob(parts, { type: recorder.mimeType }));
  };
  recorder.start();
  return stop;
}
