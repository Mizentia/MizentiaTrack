import { insertRecord, softDeleteRecord } from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { THEORY_STATUS } from '../../../core/constants/theoryConstants.js';
import { AUDIT_ACTIONS } from '../../../core/constants/notificationTypes.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { logAudit } from '../../audit-log/services/auditLogRepository.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { allocateFundsToGoal } from '../../goals-engine/services/goalAllocationService.js';
import { validateDeposit } from './validateDeposit.js';

export function createDeposit(input) {
  assertWriteAllowed('createDeposit');
  const check = validateDeposit(input);
  if (!check.valid) throw new Error(check.errors.join(', '));
  pushUndoSnapshot();

  const tx = {
    ...createMetaFields('tx'),
    scope: input.scope || TRANSACTION_SCOPES.PERSONAL,
    type: TRANSACTION_TYPES.DEPOSIT,
    amount: input.amount,
    fee: 0,
    accountId: input.accountId,
    toAccountId: null,
    categoryId: input.categoryId || 'cat_salary',
    projectId: input.projectId || null,
    personId: input.personId || null,
    goalId: null,
    tags: input.tags || [],
    date: input.date || todayIsoDate(),
    note: input.note || '',
    receiptRef: input.receiptRef || null,
    theoryStatus: THEORY_STATUS.EXEMPT
  };
  insertRecord('transactions', tx);

  if (input.autoGoalId && Number(input.autoGoalPercent) > 0) {
    const splitAmt = Math.floor((input.amount * Number(input.autoGoalPercent)) / 100);
    if (splitAmt > 0) {
      allocateFundsToGoal({
        goalId: input.autoGoalId,
        accountId: input.accountId,
        amount: splitAmt,
        note: `Auto-split ${input.autoGoalPercent}%`
      });
    }
  }

  logAudit('transactions', tx.id, AUDIT_ACTIONS.CREATE, `Deposit ${tx.amount}`);
  emit(EVENT_NAMES.TRANSACTION_CHANGED, { id: tx.id });
  return tx;
}

export function deleteTransaction(id) {
  assertWriteAllowed('deleteTransaction');
  pushUndoSnapshot();
  const res = softDeleteRecord('transactions', id);
  logAudit('transactions', id, AUDIT_ACTIONS.DELETE, `Deleted transaction ${id}`);
  emit(EVENT_NAMES.TRANSACTION_CHANGED, { id });
  return res;
}
