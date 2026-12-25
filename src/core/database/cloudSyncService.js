import { getDb, saveDb } from './dbInterface.js';
import { serializeBackup } from './dbBackupSerializer.js';
import { cloudSyncAdapter } from './cloudSyncAdapter.js';
import { getSyncState, markSynced } from './offlineSyncQueue.js';
import { emit } from '../events/eventBus.js';
import { EVENT_NAMES } from '../events/eventNames.js';

export async function pushLocalToCloud(fetchFn = fetch) {
  const payload = JSON.parse(serializeBackup());
  return cloudSyncAdapter.pushSnapshot(payload, fetchFn);
}

export async function pullCloudToLocal(fetchFn = fetch) {
  const res = await cloudSyncAdapter.pullSnapshot(fetchFn);
  if (!res.ok) return res;
  const incoming = res.data?.data || res.data;
  if (!incoming || !Array.isArray(incoming.accounts)) {
    return { ok: true, empty: true };
  }
  saveDb(incoming, { skipSyncMark: true });
  markSynced();
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { source: 'firebase-pull' });
  return { ok: true, pulled: true };
}

export async function smartSyncWithCloud(fetchFn = fetch) {
  const cfg = cloudSyncAdapter.getConfig();
  if (!cfg.enabled) return { ok: false, reason: 'CLOUD_SYNC_DISABLED' };
  const syncMeta = getSyncState();
  if (!syncMeta.isOnline) return { ok: false, reason: 'OFFLINE' };

  const remote = await cloudSyncAdapter.pullSnapshot(fetchFn);
  if (!remote.ok) return remote;

  const remoteTime = remote.data?.exportedAt || '';
  const localTime = syncMeta.lastModifiedAt || getDb().appSettings?.updatedAt || '';

  if (!remote.data || (syncMeta.pendingChanges && localTime >= remoteTime)) {
    return pushLocalToCloud(fetchFn);
  }
  if (remoteTime > localTime && remote.data?.data) {
    saveDb(remote.data.data, { skipSyncMark: true });
    markSynced();
    emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { source: 'firebase-smart-sync' });
    return { ok: true, direction: 'PULL' };
  }
  return pushLocalToCloud(fetchFn);
}
