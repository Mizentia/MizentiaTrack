import {
  getById,
  insertRecord,
  listCollection,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { GOAL_STATUS } from '../../../core/constants/goalTypes.js';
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

export function fulfillGoal({ goalId, payments = [], date, overrideApproved = false, overrideReason = '' }) {
  assertWriteAllowed('fulfillGoal');
  const goal = getById('goals', goalId);
  if (!goal) throw new Error('Goal not found');
  const validPayments = payments.filter((p) => p.accountId && p.amount > 0);
  if (!validPayments.length) throw new Error('Select at least one payment account');

  const totalPaid = validPayments.reduce((s, p) => s + Math.trunc(p.amount), 0);
  const txDate = date || todayIsoDate();
  const theory = enforceTheoryOnExpense({
    amount: totalPaid,
    date: txDate,
    overrideApproved,
    overrideReason
  });
  if (!theory.allowed) throw new Error(`100% Theory blocked goal fulfillment: ${theory.reason}`);

  pushUndoSnapshot();
  let firstTxId = null;
  for (const pay of validPayments) {
    const tx = {
      ...createMetaFields('tx'),
      scope: goal.scope === 'PROJECT' ? TRANSACTION_SCOPES.PROJECT : TRANSACTION_SCOPES.PERSONAL,
      type: TRANSACTION_TYPES.EXPENSE,
      amount: Math.trunc(pay.amount),
      fee: 0,
      accountId: pay.accountId,
      toAccountId: null,
      categoryId: 'cat_goal_fulfill',
      projectId: goal.scope === 'PROJECT' ? goal.refId : null,
      personId: goal.scope === 'FAMILY_FRIEND' ? goal.refId : null,
      goalId: goal.id,
      tags: ['goal-fulfilled'],
      date: txDate,
      note: `Goal fulfilled: ${goal.title}`,
      receiptRef: null,
      theoryStatus: theory.theoryStatus
    };
    insertRecord('transactions', tx);
    if (!firstTxId) firstTxId = tx.id;
  }

  if (theory.logViolation && firstTxId) {
    const ev = theory.evaluation;
    recordTheoryViolation({
      transactionId: firstTxId,
      date: txDate,
      expenseAmount: totalPaid,
      dailyTotalAtTime: ev.dailyTotal,
      requiredBalance: ev.requiredBalance,
      actualBalance: ev.balanceBefore,
      shortfall: ev.shortfall,
      overrideReason: overrideReason || `Fulfilled goal: ${goal.title}`
    });
  }

  listCollection('goalAllocations')
    .filter((a) => a.goalId === goalId)
    .forEach((a) => updateRecord('goalAllocations', a.id, { allocatedAmount: 0 }));

  updateRecord('goals', goalId, {
    status: GOAL_STATUS.ACHIEVED,
    achievedAt: new Date().toISOString(),
    fulfillmentTxId: firstTxId
  });
  logAudit('goals', goalId, AUDIT_ACTIONS.GOAL_FULFILL, `Fulfilled ${goal.title}`);
  emit(EVENT_NAMES.GOAL_CHANGED, { id: goalId });
  emit(EVENT_NAMES.TRANSACTION_CHANGED, { id: firstTxId });
  return { goalId, fulfillmentTxId: firstTxId, totalPaid };
}
