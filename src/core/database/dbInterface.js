import { localStorageAdapter } from './localStorageAdapter.js';
import { indexedDbAdapter } from './indexedDbAdapter.js';
import { createEmptyDatabase } from './dbSchemaDefaults.js';
import { ensureLatestSchema, migrateLegacyV1 } from './dbMigrations.js';
import { markPendingSync } from './offlineSyncQueue.js';
import { restoreMetaFields, softDeleteMetaFields, touchMetaFields } from '../utils/idGenerator.js';

export const STORAGE_KEY = 'money_tracker_v2_db';
const LEGACY_KEY = 'money_tracker_data';
let cache = null;

export function getDb() {
  if (cache) return cache;
  const raw = localStorageAdapter.getItem(STORAGE_KEY);
  if (raw) {
    try {
      cache = ensureLatestSchema(JSON.parse(raw));
      return cache;
    } catch {
      cache = createEmptyDatabase(true);
    }
  } else {
    const legacyRaw = localStorageAdapter.getItem(LEGACY_KEY);
    if (legacyRaw) {
      try {
        cache = migrateLegacyV1(JSON.parse(legacyRaw));
      } catch {
        cache = createEmptyDatabase(true);
      }
    } else {
      cache = createEmptyDatabase(true);
    }
  }
  saveDb(cache, { skipSyncMark: true });
  return cache;
}

export function saveDb(nextDb, { skipSyncMark = false } = {}) {
  cache = ensureLatestSchema(nextDb);
  localStorageAdapter.setItem(STORAGE_KEY, JSON.stringify(cache));
  indexedDbAdapter.put(STORAGE_KEY, cache);
  if (!skipSyncMark) markPendingSync();
  return cache;
}

export function clearDbCache() {
  cache = null;
}

export function listCollection(name, { includeDeleted = false } = {}) {
  const rows = getDb()[name] || [];
  return includeDeleted ? [...rows] : rows.filter((r) => !r.isDeleted);
}

export function getById(name, id) {
  return (getDb()[name] || []).find((r) => r.id === id) || null;
}

export function insertRecord(name, record) {
  const db = getDb();
  db[name] = [...(db[name] || []), record];
  saveDb(db);
  return record;
}

export function updateRecord(name, id, updater) {
  const db = getDb();
  let updated = null;
  db[name] = (db[name] || []).map((row) => {
    if (row.id !== id) return row;
    const patch = typeof updater === 'function' ? updater(row) : updater;
    updated = touchMetaFields({ ...row, ...patch, id: row.id });
    return updated;
  });
  saveDb(db);
  return updated;
}

export function softDeleteRecord(name, id) {
  return updateRecord(name, id, (row) => softDeleteMetaFields(row));
}

export function restoreRecord(name, id) {
  return updateRecord(name, id, (row) => restoreMetaFields(row));
}

export function updateSingleton(name, patch) {
  const db = getDb();
  db[name] = touchMetaFields({ ...(db[name] || {}), ...patch });
  saveDb(db);
  return db[name];
}

export function resetDatabase(seedAccounts = true) {
  return saveDb(createEmptyDatabase(seedAccounts));
}
