import { TRANSACTION_SCOPES } from '../../../core/constants/transactionTypes.js';
import { createExpense } from '../../personal/expense/expenseService.js';

export function addPersonExpense({ personId, amount, accountId, date, note, overrideApproved, overrideReason }) {
  return createExpense({
    scope: TRANSACTION_SCOPES.FAMILY_FRIEND,
    personId,
    amount,
    accountId,
    categoryId: 'cat_misc',
    date,
    note,
    overrideApproved,
    overrideReason
  });
}
