import { getDb, saveDb } from '../../../core/database/dbInterface.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { validateImportSchema } from './validateImportSchema.js';

export function executeJsonImport(parsedPayload, mode = 'REPLACE') {
  assertWriteAllowed('executeJsonImport');
  const check = validateImportSchema(parsedPayload);
  if (!check.valid) throw new Error(check.errors.join(', '));

  const incoming = parsedPayload.data || parsedPayload;
  if (mode === 'REPLACE') {
    saveDb(incoming);
  } else {
    const current = getDb();
    const merged = { ...current };
    Object.keys(incoming).forEach((key) => {
      if (Array.isArray(incoming[key]) && Array.isArray(current[key])) {
        const seen = new Set(current[key].map((r) => r.id));
        const extra = incoming[key].filter((r) => !seen.has(r.id));
        merged[key] = [...current[key], ...extra];
      }
    });
    saveDb(merged);
  }
  logAudit('database', 'import', AUDIT_ACTIONS.IMPORT, `JSON import (${mode})`);
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { mode });
}

export function executeCsvImport(txList = []) {
  assertWriteAllowed('executeCsvImport');
  const db = getDb();
  db.transactions = [...db.transactions, ...txList];
  saveDb(db);
  logAudit('transactions', 'csv', AUDIT_ACTIONS.IMPORT, `Imported ${txList.length} CSV rows`);
  emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { count: txList.length });
}
