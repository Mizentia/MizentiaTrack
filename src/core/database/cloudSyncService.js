import { getDb, saveDb } from './dbInterface.js';
import { serializeBackup } from './dbBackupSerializer.js';
import { cloudSyncAdapter } from './cloudSyncAdapter.js';
import { getSyncState, markSynced } from './offlineSyncQueue.js';
import { generateId } from '../utils/idGenerator.js';
import { emit } from '../events/eventBus.js';
import { EVENT_NAMES } from '../events/eventNames.js';

export const LOCAL_CLIENT_ID = generateId('cli');

function hasUserData(db) {
  return (
    (db?.accounts?.length || 0) > 0 ||
    (db?.transactions?.length || 0) > 0 ||
    (db?.projects?.length || 0) > 0 ||
    (db?.people?.length || 0) > 0 ||
    (db?.goals?.length || 0) > 0
  );
}

export async function pushLocalToCloud(fetchFn = fetch) {
  const payload = { ...JSON.parse(serializeBackup()), clientId: LOCAL_CLIENT_ID };
  return cloudSyncAdapter.pushSnapshot(payload, fetchFn);
}

export function applyIncomingSnapshot(payload, source = 'firebase-realtime') {
  const incoming = payload?.data || payload;
  if (!incoming || !Array.isArray(incoming.accounts)) return false;
  saveDb(incoming, { skipSyncMark: true });
  markSynced(payload?.exportedAt || new Date().toISOString());
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { source });
  return true;
}

export async function pullCloudToLocal(fetchFn = fetch) {
  const res = await cloudSyncAdapter.pullSnapshot(fetchFn);
  if (!res.ok) return res;
  const applied = applyIncomingSnapshot(res.data, 'firebase-pull');
  return applied ? { ok: true, pulled: true } : { ok: true, empty: true };
}

export async function smartSyncWithCloud(fetchFn = fetch) {
  const cfg = cloudSyncAdapter.getConfig();
  if (!cfg.enabled) return { ok: false, reason: 'CLOUD_SYNC_DISABLED' };
  const syncMeta = getSyncState();
  if (!syncMeta.isOnline) return { ok: false, reason: 'OFFLINE' };

  const remote = await cloudSyncAdapter.pullSnapshot(fetchFn);
  if (!remote.ok) return remote;

  const localDb = getDb();
  if (!remote.data) {
    if (!hasUserData(localDb)) {
      markSynced();
      return { ok: true, empty: true };
    }
    return pushLocalToCloud(fetchFn);
  }

  const remoteTime = remote.data?.exportedAt || '';
  const localTime = syncMeta.lastModifiedAt || localDb.appSettings?.updatedAt || '';

  if (syncMeta.pendingChanges && localTime >= remoteTime && hasUserData(localDb)) {
    return pushLocalToCloud(fetchFn);
  }
  if (remote.data?.data) {
    applyIncomingSnapshot(remote.data, 'firebase-smart-sync');
    return { ok: true, direction: 'PULL' };
  }
  return { ok: true };
}
