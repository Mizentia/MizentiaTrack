import { listCollection } from '../../../core/database/dbInterface.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { getMonthKey, todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { listCategories } from '../../categories/services/categoryRepository.js';

export function getMonthlyBudgetStatuses(monthKey = getMonthKey(todayIsoDate())) {
  const categories = listCategories(TRANSACTION_TYPES.EXPENSE).filter(
    (c) => Number(c.monthlyBudget) > 0
  );
  const txs = listCollection('transactions').filter(
    (tx) => tx.type === TRANSACTION_TYPES.EXPENSE && getMonthKey(tx.date) === monthKey
  );

  return categories.map((cat) => {
    const spent = txs
      .filter((tx) => tx.categoryId === cat.id)
      .reduce((sum, tx) => sum + (tx.amount || 0), 0);
    const limit = cat.monthlyBudget;
    const percent = limit > 0 ? Math.round((spent / limit) * 100) : 0;
    const status = percent >= 100 ? 'EXCEEDED' : percent >= 80 ? 'WARNING' : 'OK';
    return { category: cat, spent, limit, percent, status };
  });
}
