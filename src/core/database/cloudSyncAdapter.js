import { localStorageAdapter } from './localStorageAdapter.js';
import { DEFAULT_FIREBASE_CONFIG } from './firebaseDefaultConfig.js';
import { pushToRtdb, pullFromRtdb } from './firebaseRtdbAdapter.js';
import { pushToFirestore, pullFromFirestore } from './firebaseFirestoreAdapter.js';
import { isNavigatorOnline, markSynced, markSyncError, setSyncing } from './offlineSyncQueue.js';

const CFG_KEY = 'money_tracker_cloud_cfg';

export const CLOUD_PROVIDERS = Object.freeze({
  NONE: 'NONE',
  FIREBASE_RTDB: 'FIREBASE_RTDB',
  FIREBASE_FIRESTORE: 'FIREBASE_FIRESTORE',
  CUSTOM: 'CUSTOM'
});

const DEFAULT_CFG = {
  enabled: true,
  autoSync: true,
  provider: CLOUD_PROVIDERS.FIREBASE_RTDB,
  databaseURL: DEFAULT_FIREBASE_CONFIG.databaseURL,
  projectId: DEFAULT_FIREBASE_CONFIG.projectId,
  apiKey: DEFAULT_FIREBASE_CONFIG.apiKey,
  authToken: '',
  syncKey: 'default_user',
  endpointUrl: ''
};

function loadCfg() {
  try {
    const raw = localStorageAdapter.getItem(CFG_KEY);
    return raw ? { ...DEFAULT_CFG, ...JSON.parse(raw) } : { ...DEFAULT_CFG };
  } catch {
    return { ...DEFAULT_CFG };
  }
}

let syncConfig = loadCfg();

async function customFetch(url, opts, fetchFn) {
  if (!url) throw new Error('Cloud endpoint or Firebase config missing');
  const res = await fetchFn(url, opts);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

export const cloudSyncAdapter = {
  getConfig() { return { ...syncConfig }; },

  configure(partial) {
    syncConfig = { ...syncConfig, ...partial };
    localStorageAdapter.setItem(CFG_KEY, JSON.stringify(syncConfig));
    return this.getConfig();
  },

  async pushSnapshot(snapshot, fetchFn = fetch) {
    if (!syncConfig.enabled) return { ok: false, reason: 'CLOUD_SYNC_DISABLED' };
    if (!isNavigatorOnline()) return { ok: false, reason: 'OFFLINE' };
    setSyncing(true);
    try {
      let res;
      if (syncConfig.provider === CLOUD_PROVIDERS.FIREBASE_RTDB) {
        res = await pushToRtdb(syncConfig, snapshot, fetchFn);
      } else if (syncConfig.provider === CLOUD_PROVIDERS.FIREBASE_FIRESTORE) {
        res = await pushToFirestore(syncConfig, snapshot, fetchFn);
      } else {
        await customFetch(syncConfig.endpointUrl, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(snapshot)
        }, fetchFn);
        res = { ok: true, syncedAt: new Date().toISOString() };
      }
      markSynced(res.syncedAt);
      return res;
    } catch (err) {
      markSyncError(err.message);
      return { ok: false, reason: err.message };
    }
  },

  async pullSnapshot(fetchFn = fetch) {
    if (!syncConfig.enabled) return { ok: false, reason: 'CLOUD_SYNC_DISABLED' };
    if (!isNavigatorOnline()) return { ok: false, reason: 'OFFLINE' };
    setSyncing(true);
    try {
      let res;
      if (syncConfig.provider === CLOUD_PROVIDERS.FIREBASE_RTDB) {
        res = await pullFromRtdb(syncConfig, fetchFn);
      } else if (syncConfig.provider === CLOUD_PROVIDERS.FIREBASE_FIRESTORE) {
        res = await pullFromFirestore(syncConfig, fetchFn);
      } else {
        const r = await customFetch(syncConfig.endpointUrl, { method: 'GET' }, fetchFn);
        res = { ok: true, data: await r.json() };
      }
      setSyncing(false);
      return res;
    } catch (err) {
      markSyncError(err.message);
      return { ok: false, reason: err.message };
    }
  }
};
