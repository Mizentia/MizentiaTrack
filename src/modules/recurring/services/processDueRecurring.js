import { updateRecord } from '../../../core/database/dbInterface.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { assertWriteAllowed } from '../../modes/services/assertWriteAllowed.js';
import { createDeposit } from '../../personal/deposit/depositService.js';
import { createExpense } from '../../personal/expense/expenseService.js';
import { getNextRunDate } from '../calculators/getNextRunDate.js';
import { listRecurringRules } from './recurringRepository.js';

export function processDueRecurring(today = todayIsoDate()) {
  assertWriteAllowed('processDueRecurring');
  const rules = listRecurringRules().filter((r) => r.isActive && r.nextRunDate <= today);
  const posted = [];
  const skipped = [];

  for (const rule of rules) {
    try {
      const payload = {
        scope: rule.scope,
        amount: rule.amount,
        accountId: rule.accountId,
        categoryId: rule.categoryId,
        date: rule.nextRunDate,
        note: `[Recurring] ${rule.title}`,
        overrideApproved: false
      };
      if (rule.type === TRANSACTION_TYPES.DEPOSIT) {
        createDeposit(payload);
      } else {
        createExpense(payload);
      }
      updateRecord('recurringRules', rule.id, {
        nextRunDate: getNextRunDate(rule.nextRunDate, rule.frequency)
      });
      posted.push(rule.id);
    } catch (err) {
      skipped.push({ id: rule.id, error: err.message });
    }
  }
  return { posted, skipped };
}
