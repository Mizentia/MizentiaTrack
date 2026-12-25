export function parseFirebaseConfigSnippet(snippet) {
  const text = String(snippet || '').trim();
  if (!text) return {};
  const extract = (key) => {
    const rx = new RegExp(`["']?${key}["']?\\s*:\\s*["']([^"']+)["']`);
    const match = text.match(rx);
    return match ? match[1].trim() : '';
  };
  const databaseURL = extract('databaseURL');
  const projectId = extract('projectId');
  const apiKey = extract('apiKey');
  const provider = databaseURL ? 'FIREBASE_RTDB' : projectId ? 'FIREBASE_FIRESTORE' : '';
  return { databaseURL, projectId, apiKey, provider };
}
