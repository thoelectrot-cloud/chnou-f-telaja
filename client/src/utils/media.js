// Makes photos and recordings small and simple before we send them to the server.

const toBase64 = (blob) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

// Any photo -> a JPEG, 1280px at most.
export async function photoToJpeg(file, maxSize = 1280) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8));
  return { type: 'image', mimeType: 'image/jpeg', data: await toBase64(blob) };
}

// Any recording -> a WAV with one channel at 16 kHz, good for speech.
export async function recordingToWav(blob) {
  const rate = 16000;
  const context = new AudioContext();
  const sound = await context.decodeAudioData(await blob.arrayBuffer());
  context.close();

  const offline = new OfflineAudioContext(1, Math.ceil(sound.duration * rate), rate);
  const source = offline.createBufferSource();
  source.buffer = sound;
  source.connect(offline.destination);
  source.start();
  const samples = (await offline.startRendering()).getChannelData(0);

  const wav = new Blob([wavHeader(samples.length, rate), toInt16(samples)], { type: 'audio/wav' });
  return { type: 'audio', mimeType: 'audio/wav', data: await toBase64(wav) };
}

function toInt16(samples) {
  return Int16Array.from(samples, (value) => Math.max(-1, Math.min(1, value)) * 32767);
}

// The first 44 bytes of every WAV file describe the sound.
function wavHeader(length, rate) {
  const view = new DataView(new ArrayBuffer(44));
  const write = (at, word) => [...word].forEach((letter, i) => view.setUint8(at + i, letter.charCodeAt(0)));
  write(0, 'RIFF');
  view.setUint32(4, 36 + length * 2, true);
  write(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, 1, true); // one channel
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, length * 2, true);
  return view;
}
