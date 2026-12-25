import { buildRtdbUrl } from './firebaseRtdbAdapter.js';
import { CLOUD_PROVIDERS, cloudSyncAdapter } from './cloudSyncAdapter.js';
import { isNavigatorOnline } from './offlineSyncQueue.js';

export function applyRemoteRealtimePayload(rawPayload, { localClientId, onRemoteData }) {
  if (!rawPayload || typeof rawPayload !== 'object') return false;
  const payload = rawPayload.data && rawPayload.path === '/' ? rawPayload.data : rawPayload;
  if (!payload || !payload.data || !Array.isArray(payload.data.accounts)) return false;
  if (payload.clientId && payload.clientId === localClientId) return false;
  onRemoteData(payload);
  return true;
}

export function subscribeFirebaseRealtime({ localClientId, onRemoteData, onError }) {
  const cfg = cloudSyncAdapter.getConfig();
  if (!cfg.enabled || cfg.provider !== CLOUD_PROVIDERS.FIREBASE_RTDB) return () => {};
  if (typeof EventSource === 'undefined' || !isNavigatorOnline()) return () => {};

  let source = null;
  try {
    source = new EventSource(buildRtdbUrl(cfg));
    const handleEvent = (ev) => {
      try {
        const parsed = JSON.parse(ev.data);
        applyRemoteRealtimePayload(parsed, { localClientId, onRemoteData });
      } catch {
        // ignore keep-alive or partial patch frames
      }
    };
    source.addEventListener('put', handleEvent);
    source.addEventListener('patch', handleEvent);
    source.onerror = () => {
      if (onError) onError('Realtime stream reconnecting');
    };
  } catch {
    return () => {};
  }

  return () => {
    if (source) source.close();
  };
}
