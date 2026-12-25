function sanitizePath(segment) {
  return String(segment || 'default_user').replace(/[^a-zA-Z0-9_-]/g, '_');
}

export function buildRtdbUrl({ databaseURL, syncKey = 'default_user', authToken = '' }) {
  const base = String(databaseURL || '').trim().replace(/\/+$/, '');
  if (!base) throw new Error('Firebase Database URL is required');
  const key = sanitizePath(syncKey);
  const query = authToken ? `?auth=${encodeURIComponent(authToken.trim())}` : '';
  return `${base}/money_tracker/${key}.json${query}`;
}

export async function pushToRtdb(config, payload, fetchFn = fetch) {
  const url = buildRtdbUrl(config);
  const res = await fetchFn(url, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`Firebase RTDB push failed (HTTP ${res.status})`);
  return { ok: true, syncedAt: new Date().toISOString() };
}

export async function pullFromRtdb(config, fetchFn = fetch) {
  const url = buildRtdbUrl(config);
  const res = await fetchFn(url, { method: 'GET' });
  if (!res.ok) throw new Error(`Firebase RTDB pull failed (HTTP ${res.status})`);
  const data = await res.json();
  return { ok: true, data };
}
