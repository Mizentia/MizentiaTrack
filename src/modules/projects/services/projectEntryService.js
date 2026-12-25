import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { createDeposit } from '../../personal/deposit/depositService.js';
import { createExpense } from '../../personal/expense/expenseService.js';

export function addProjectEntry({ projectId, type, amount, accountId, date, note, overrideApproved, overrideReason }) {
  const payload = {
    scope: TRANSACTION_SCOPES.PROJECT,
    amount,
    accountId,
    projectId,
    date,
    note,
    categoryId: type === TRANSACTION_TYPES.DEPOSIT ? 'cat_business' : 'cat_misc',
    overrideApproved,
    overrideReason
  };
  if (type === TRANSACTION_TYPES.DEPOSIT) {
    return createDeposit(payload);
  }
  return createExpense(payload);
}
