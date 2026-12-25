import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { addDays, toDateOnly, todayIsoDate } from '../../../core/utils/dateFormatter.js';

export function forecastNext30Days({
  currentBalance = 0,
  transactions = [],
  recurringRules = [],
  today = todayIsoDate()
}) {
  const since = addDays(today, -30);
  const recentExpenses = transactions
    .filter((tx) => !tx.isDeleted && tx.type === TRANSACTION_TYPES.EXPENSE && toDateOnly(tx.date) >= since)
    .reduce((sum, tx) => sum + (tx.amount || 0), 0);

  const avgDailyBurn = Math.round(recentExpenses / 30);
  let recurringNet30 = 0;
  for (const rule of recurringRules) {
    if (rule.isDeleted || !rule.isActive) continue;
    const mult = rule.frequency === 'DAILY' ? 30 : rule.frequency === 'WEEKLY' ? 4 : rule.frequency === 'MONTHLY' ? 1 : 0;
    const delta = (rule.amount || 0) * mult;
    recurringNet30 += rule.type === TRANSACTION_TYPES.DEPOSIT ? delta : -delta;
  }

  const projectedBalance = currentBalance + recurringNet30 - avgDailyBurn * 30;
  return { currentBalance, avgDailyBurn, recurringNet30, projectedBalance };
}
