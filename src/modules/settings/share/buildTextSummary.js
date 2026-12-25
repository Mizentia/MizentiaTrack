import { formatMoney } from '../../../core/utils/moneyMath.js';
import { getDashboardMetrics } from '../../dashboard/services/getDashboardMetrics.js';

export function buildTextSummary(symbol = '৳', numberLocale = 'bn') {
  const m = getDashboardMetrics();
  const fmt = (v) => formatMoney(v, { symbol, numberLocale });
  return [
    '=== Money_Tracker Financial Summary ===',
    `Net Worth: ${fmt(m.netWorth)}`,
    `Free Balance: ${fmt(m.freeBalance)} | Goal Reserved: ${fmt(m.reservedBalance)}`,
    `100% Theory Remaining Safe Today: ${fmt(m.theory.remainingSafeToday)}`,
    `Monthly Deposit: ${fmt(m.monthlyDeposit)} | Expense: ${fmt(m.monthlyExpense)}`,
    `Receivable (Lent): ${fmt(m.totalLent)} | Payable (Borrowed): ${fmt(m.totalBorrowed)}`
  ].join('\n');
}
