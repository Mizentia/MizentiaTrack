export function parseFirebaseConfigSnippet(snippet) {
  const text = String(snippet || '').trim();
  if (!text) return {};
  if (text.startsWith('MT_SYNC_')) {
    return decodeDeviceSyncCode(text);
  }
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

export function encodeDeviceSyncCode(config) {
  const payload = {
    provider: config.provider || 'FIREBASE_RTDB',
    databaseURL: config.databaseURL || '',
    projectId: config.projectId || '',
    apiKey: config.apiKey || '',
    syncKey: config.syncKey || 'my_vault',
    authToken: config.authToken || '',
    endpointUrl: config.endpointUrl || ''
  };
  const json = JSON.stringify(payload);
  const encoded = typeof btoa === 'function'
    ? btoa(unescape(encodeURIComponent(json)))
    : Buffer.from(json, 'utf8').toString('base64');
  return `MT_SYNC_${encoded}`;
}

export function decodeDeviceSyncCode(code) {
  const raw = String(code || '').trim();
  if (!raw.startsWith('MT_SYNC_')) return {};
  try {
    const b64 = raw.slice('MT_SYNC_'.length);
    const json = typeof atob === 'function'
      ? decodeURIComponent(escape(atob(b64)))
      : Buffer.from(b64, 'base64').toString('utf8');
    const obj = JSON.parse(json);
    return {
      provider: obj.provider || 'FIREBASE_RTDB',
      databaseURL: obj.databaseURL || '',
      projectId: obj.projectId || '',
      apiKey: obj.apiKey || '',
      syncKey: obj.syncKey || 'my_vault',
      authToken: obj.authToken || '',
      endpointUrl: obj.endpointUrl || ''
    };
  } catch {
    return {};
  }
}
