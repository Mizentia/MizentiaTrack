import { listCollection, restoreRecord } from '../../../core/database/dbInterface.js';
import { daysBetween, todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from './auditLogRepository.js';

const TRASH_COLLECTIONS = ['transactions', 'accounts', 'projects', 'people', 'loans', 'goals', 'categories', 'recurringRules'];
const RETENTION_DAYS = 30;

export function listTrashItems() {
  const today = todayIsoDate();
  const items = [];
  TRASH_COLLECTIONS.forEach((collection) => {
    const all = listCollection(collection, { includeDeleted: true });
    all
      .filter((r) => r.isDeleted)
      .forEach((r) => {
        const age = r.deletedAt ? daysBetween(r.deletedAt, today) : 0;
        if (age <= RETENTION_DAYS) {
          items.push({ collection, record: r, daysLeft: Math.max(0, RETENTION_DAYS - age) });
        }
      });
  });
  return items.sort((a, b) => String(b.record.deletedAt || '').localeCompare(String(a.record.deletedAt || '')));
}

export function restoreTrashItem(collection, id) {
  assertWriteAllowed('restoreTrashItem');
  const restored = restoreRecord(collection, id);
  if (restored) {
    logAudit(collection, id, AUDIT_ACTIONS.RESTORE, `Restored ${collection}:${id}`);
    emit(EVENT_NAMES.DATA_IMPORTED_OR_RESET, { collection, id });
  }
  return restored;
}
