import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { getMonthKey, toDateOnly } from '../../../core/utils/dateFormatter.js';

export function aggregateByPeriod(transactions = [], granularity = 'MONTH') {
  const buckets = new Map();
  for (const tx of transactions) {
    if (tx.isDeleted || tx.type === TRANSACTION_TYPES.TRANSFER) continue;
    const key = granularity === 'DAY' ? toDateOnly(tx.date) : getMonthKey(tx.date);
    if (!buckets.has(key)) {
      buckets.set(key, { period: key, deposit: 0, expense: 0, net: 0 });
    }
    const row = buckets.get(key);
    if (tx.type === TRANSACTION_TYPES.DEPOSIT) row.deposit += tx.amount || 0;
    if (tx.type === TRANSACTION_TYPES.EXPENSE) row.expense += tx.amount || 0;
    row.net = row.deposit - row.expense;
  }
  return Array.from(buckets.values()).sort((a, b) => a.period.localeCompare(b.period));
}
