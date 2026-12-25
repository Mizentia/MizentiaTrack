function sanitizeDocId(segment) {
  return String(segment || 'default_user').replace(/[^a-zA-Z0-9_-]/g, '_');
}

export function buildFirestoreUrl({ projectId, syncKey = 'default_user', apiKey = '' }) {
  const proj = String(projectId || '').trim();
  if (!proj) throw new Error('Firebase Project ID is required');
  const docId = sanitizeDocId(syncKey);
  const base = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(proj)}/databases/(default)/documents/money_tracker/${docId}`;
  return apiKey ? `${base}?key=${encodeURIComponent(apiKey.trim())}` : base;
}

function buildHeaders(authToken) {
  const headers = { 'Content-Type': 'application/json' };
  if (authToken && authToken.trim()) {
    headers.Authorization = `Bearer ${authToken.trim()}`;
  }
  return headers;
}

export async function pushToFirestore(config, payload, fetchFn = fetch) {
  const url = buildFirestoreUrl(config);
  const body = {
    fields: {
      snapshotJson: { stringValue: JSON.stringify(payload) },
      updatedAt: { stringValue: payload.exportedAt || new Date().toISOString() }
    }
  };
  const res = await fetchFn(url, {
    method: 'PATCH',
    headers: buildHeaders(config.authToken),
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`Firestore push failed (HTTP ${res.status})`);
  return { ok: true, syncedAt: new Date().toISOString() };
}

export async function pullFromFirestore(config, fetchFn = fetch) {
  const url = buildFirestoreUrl(config);
  const res = await fetchFn(url, {
    method: 'GET',
    headers: buildHeaders(config.authToken)
  });
  if (res.status === 404) return { ok: true, data: null };
  if (!res.ok) throw new Error(`Firestore pull failed (HTTP ${res.status})`);
  const doc = await res.json();
  const raw = doc?.fields?.snapshotJson?.stringValue;
  return { ok: true, data: raw ? JSON.parse(raw) : null };
}
