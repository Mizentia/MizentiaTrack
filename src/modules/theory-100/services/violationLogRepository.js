import { insertRecord, listCollection } from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';

export function listTheoryViolations() {
  return listCollection('theoryViolations').sort((a, b) =>
    String(b.date || b.createdAt).localeCompare(String(a.date || a.createdAt))
  );
}

export function recordTheoryViolation({
  transactionId,
  date,
  expenseAmount,
  dailyTotalAtTime,
  requiredBalance,
  actualBalance,
  shortfall,
  overrideReason
}) {
  const rec = {
    ...createMetaFields('tvio'),
    transactionId,
    date,
    expenseAmount,
    dailyTotalAtTime,
    requiredBalance,
    actualBalance,
    shortfall,
    overrideReason: overrideReason || ''
  };
  insertRecord('theoryViolations', rec);
  logAudit('theoryViolations', rec.id, AUDIT_ACTIONS.THEORY_OVERRIDE, overrideReason || 'Theory breached');
  return rec;
}
