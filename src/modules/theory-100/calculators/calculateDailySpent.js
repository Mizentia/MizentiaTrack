import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { isSameDay, todayIsoDate } from '../../../core/utils/dateFormatter.js';

export function calculateDailySpent(transactions = [], targetDate = todayIsoDate()) {
  let total = 0;
  for (const tx of transactions) {
    if (tx.isDeleted) continue;
    if (!isSameDay(tx.date, targetDate)) continue;
    if (tx.type === TRANSACTION_TYPES.EXPENSE) {
      total += Math.trunc(Number(tx.amount) || 0);
    } else if (tx.type === TRANSACTION_TYPES.TRANSFER) {
      total += Math.trunc(Number(tx.fee) || 0);
    }
  }
  return total;
}
