import { getDb, resetDatabase, STORAGE_KEY } from '../../../core/database/dbInterface.js';
import { localStorageAdapter } from '../../../core/database/localStorageAdapter.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';

export function getDatabaseStats() {
  const db = getDb();
  const collections = [
    'accounts', 'transactions', 'projects', 'people',
    'loans', 'loanRepayments', 'goals', 'goalAllocations',
    'categories', 'recurringRules', 'auditLogs'
  ];
  const totalRecords = collections.reduce((sum, key) => sum + (db[key]?.length || 0), 0);
  const bytes = localStorageAdapter.estimateBytes(STORAGE_KEY);
  return {
    totalRecords,
    storageKb: Math.round((bytes / 1024) * 10) / 10,
    lastBackupAt: db.appSettings?.lastBackupAt || null
  };
}

export function executeFactoryReset() {
  assertWriteAllowed('executeFactoryReset');
  resetDatabase(false);
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { reset: true });
}
