// Sends JSON to our Express server. On a problem, it throws an Error with a short code.
const KNOWN_ERRORS = ['empty', 'notFood', 'noKey', 'nothingFound', 'limit', 'badModel', 'badKey'];

export async function post(url, body, signal) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(KNOWN_ERRORS.includes(data.error) ? data.error : 'server');
  return data;
}
