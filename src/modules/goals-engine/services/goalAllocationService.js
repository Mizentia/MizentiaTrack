import {
  getById,
  insertRecord,
  listCollection,
  updateRecord
} from '../../../core/database/dbInterface.js';
import { createMetaFields } from '../../../core/utils/idGenerator.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { pushUndoSnapshot } from '../../audit-log/services/undoRedoManager.js';
import { calculateFreeBalance } from '../calculators/calculateFreeBalance.js';
import { validateAllocation } from '../validators/validateAllocation.js';

export function allocateFundsToGoal({ goalId, accountId, amount, note = '' }) {
  assertWriteAllowed('allocateFundsToGoal');
  const account = getById('accounts', accountId);
  if (!account) throw new Error('Account not found');
  const { freeBalance } = calculateFreeBalance(
    account,
    listCollection('transactions'),
    listCollection('loans'),
    listCollection('loanRepayments'),
    listCollection('goalAllocations')
  );
  const check = validateAllocation({ goalId, accountId, amount, maxAvailable: freeBalance });
  if (!check.valid) throw new Error(check.errors.join(', '));

  pushUndoSnapshot();
  const existing = listCollection('goalAllocations').find(
    (a) => a.goalId === goalId && a.accountId === accountId
  );
  const now = new Date().toISOString();
  if (existing) {
    updateRecord('goalAllocations', existing.id, {
      allocatedAmount: existing.allocatedAmount + amount,
      lastUpdatedAt: now,
      note: note || existing.note
    });
  } else {
    insertRecord('goalAllocations', {
      ...createMetaFields('gall'),
      goalId,
      accountId,
      allocatedAmount: amount,
      lastUpdatedAt: now,
      note
    });
  }
  emit(EVENT_NAMES.GOAL_CHANGED, { goalId, accountId });
}

export function reallocateBetweenGoals({ fromGoalId, toGoalId, accountId, amount }) {
  assertWriteAllowed('reallocateBetweenGoals');
  if (fromGoalId === toGoalId) throw new Error('Source and target goals must differ');
  const source = listCollection('goalAllocations').find(
    (a) => a.goalId === fromGoalId && a.accountId === accountId
  );
  if (!source || source.allocatedAmount < amount) {
    throw new Error('Insufficient allocated funds in source goal');
  }
  pushUndoSnapshot();
  const now = new Date().toISOString();
  updateRecord('goalAllocations', source.id, {
    allocatedAmount: source.allocatedAmount - amount,
    lastUpdatedAt: now
  });
  const target = listCollection('goalAllocations').find(
    (a) => a.goalId === toGoalId && a.accountId === accountId
  );
  if (target) {
    updateRecord('goalAllocations', target.id, {
      allocatedAmount: target.allocatedAmount + amount,
      lastUpdatedAt: now
    });
  } else {
    insertRecord('goalAllocations', {
      ...createMetaFields('gall'),
      goalId: toGoalId,
      accountId,
      allocatedAmount: amount,
      lastUpdatedAt: now,
      note: 'Reallocated'
    });
  }
  emit(EVENT_NAMES.GOAL_CHANGED, { fromGoalId, toGoalId });
}
