import { localStorageAdapter } from './localStorageAdapter.js';

const META_KEY = 'money_tracker_sync_meta';
const listeners = new Set();

function readMeta() {
  try {
    const raw = localStorageAdapter.getItem(META_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore parse failure
  }
  return {
    pendingChanges: false,
    pendingCount: 0,
    lastModifiedAt: null,
    lastSyncedAt: null,
    lastSyncError: null,
    syncing: false
  };
}

let state = readMeta();

function persistAndNotify() {
  const { syncing, ...persisted } = state;
  localStorageAdapter.setItem(META_KEY, JSON.stringify(persisted));
  listeners.forEach((fn) => fn(getSyncState()));
}

export function isNavigatorOnline() {
  if (typeof navigator === 'undefined') return true;
  return navigator.onLine !== false;
}

export function getSyncState() {
  return { ...state, isOnline: isNavigatorOnline() };
}

export function markPendingSync() {
  state = {
    ...state,
    pendingChanges: true,
    pendingCount: (state.pendingCount || 0) + 1,
    lastModifiedAt: new Date().toISOString()
  };
  persistAndNotify();
}

export function setSyncing(flag) {
  state = { ...state, syncing: Boolean(flag) };
  listeners.forEach((fn) => fn(getSyncState()));
}

export function markSynced(syncedAt = new Date().toISOString()) {
  state = {
    ...state,
    pendingChanges: false,
    pendingCount: 0,
    lastSyncedAt: syncedAt,
    lastSyncError: null,
    syncing: false
  };
  persistAndNotify();
}

export function markSyncError(message) {
  state = { ...state, lastSyncError: String(message || 'Sync failed'), syncing: false };
  persistAndNotify();
}

export function subscribeSyncState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function resetSyncMeta() {
  state = {
    pendingChanges: false,
    pendingCount: 0,
    lastModifiedAt: null,
    lastSyncedAt: null,
    lastSyncError: null,
    syncing: false
  };
  persistAndNotify();
}
