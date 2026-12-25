import { insertRecord } from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { enforceTheoryOnExpense } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { recordTheoryViolation } from '../../theory-100/services/violationLogRepository.js';
import { validateExpense } from './validateExpense.js';

export function createExpense(input) {
  assertWriteAllowed('createExpense');
  const check = validateExpense(input);
  if (!check.valid) throw new Error(check.errors.join(', '));

  const txDate = input.date || todayIsoDate();
  const theory = enforceTheoryOnExpense({
    amount: input.amount,
    date: txDate,
    overrideApproved: Boolean(input.overrideApproved),
    overrideReason: input.overrideReason || ''
  });
  if (!theory.allowed) {
    const err = new Error(`100% Theory blocked expense: ${theory.reason}`);
    err.code = theory.reason;
    err.evaluation = theory.evaluation;
    throw err;
  }

  pushUndoSnapshot();
  const tx = {
    ...createMetaFields('tx'),
    scope: input.scope || TRANSACTION_SCOPES.PERSONAL,
    type: TRANSACTION_TYPES.EXPENSE,
    amount: input.amount,
    fee: 0,
    accountId: input.accountId,
    toAccountId: null,
    categoryId: input.categoryId || 'cat_misc',
    projectId: input.projectId || null,
    personId: input.personId || null,
    goalId: input.goalId || null,
    tags: input.tags || [],
    date: txDate,
    note: input.note || '',
    receiptRef: input.receiptRef || null,
    theoryStatus: theory.theoryStatus
  };
  insertRecord('transactions', tx);

  if (theory.logViolation) {
    const ev = theory.evaluation;
    recordTheoryViolation({
      transactionId: tx.id,
      date: txDate,
      expenseAmount: input.amount,
      dailyTotalAtTime: ev.dailyTotal,
      requiredBalance: ev.requiredBalance,
      actualBalance: ev.balanceBefore,
      shortfall: ev.shortfall,
      overrideReason: input.overrideReason || 'Advisory breach'
    });
  }

  logAudit('transactions', tx.id, AUDIT_ACTIONS.CREATE, `Expense ${tx.amount} (${tx.theoryStatus})`);
  emit(EVENT_NAMES.TRANSACTION_CHANGED, { id: tx.id });
  return { transaction: tx, theory };
}
