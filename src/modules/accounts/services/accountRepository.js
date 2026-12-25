import {
  insertRecord,
  listCollection,
  softDeleteRecord,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { validateAccount } from '../validators/validateAccount.js';

export function listAccounts({ includeArchived = true } = {}) {
  const rows = listCollection('accounts');
  return includeArchived ? rows : rows.filter((a) => !a.isArchived);
}

export function createAccount(input) {
  assertWriteAllowed('createAccount');
  const check = validateAccount(input);
  if (!check.valid) throw new Error(check.errors.join(', '));
  pushUndoSnapshot();
  const record = {
    ...createMetaFields('acc'),
    name: input.name.trim(),
    type: input.type,
    openingBalance: input.openingBalance,
    currency: input.currency || 'BDT',
    icon: input.icon || '💳',
    color: input.color || '#6366f1',
    includeInTheory100: input.includeInTheory100 !== false,
    isArchived: false,
    note: input.note || ''
  };
  insertRecord('accounts', record);
  logAudit('accounts', record.id, AUDIT_ACTIONS.CREATE, `Created account ${record.name}`);
  emit(EVENT_NAMES.ACCOUNT_CHANGED, { id: record.id });
  return record;
}

export function toggleArchiveAccount(id, isArchived) {
  assertWriteAllowed('toggleArchiveAccount');
  pushUndoSnapshot();
  const updated = updateRecord('accounts', id, { isArchived: Boolean(isArchived) });
  logAudit('accounts', id, AUDIT_ACTIONS.UPDATE, `Archive=${isArchived}`);
  emit(EVENT_NAMES.ACCOUNT_CHANGED, { id });
  return updated;
}

export function deleteAccount(id) {
  assertWriteAllowed('deleteAccount');
  pushUndoSnapshot();
  const res = softDeleteRecord('accounts', id);
  logAudit('accounts', id, AUDIT_ACTIONS.DELETE, `Deleted account ${id}`);
  emit(EVENT_NAMES.ACCOUNT_CHANGED, { id });
  return res;
}
