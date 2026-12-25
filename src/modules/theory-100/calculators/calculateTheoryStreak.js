import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { THEORY_STATUS } from '../../../core/constants/theoryConstants.js';
import { daysBetween, toDateOnly, todayIsoDate } from '../../../core/utils/dateFormatter.js';

export function calculateTheoryStreak(transactions = [], violations = [], today = todayIsoDate()) {
  const expenses = transactions.filter(
    (tx) => !tx.isDeleted && tx.type === TRANSACTION_TYPES.EXPENSE
  );
  const totalExpenses = expenses.length;
  const passedCount = expenses.filter((tx) => tx.theoryStatus === THEORY_STATUS.PASSED).length;
  const complianceScore = totalExpenses > 0 ? Math.round((passedCount / totalExpenses) * 100) : 100;

  const activeViolations = violations.filter((v) => !v.isDeleted);
  if (activeViolations.length === 0) {
    const earliest = expenses
      .map((tx) => toDateOnly(tx.date))
      .sort()[0];
    const streakDays = earliest ? Math.max(1, daysBetween(earliest, today) + 1) : 1;
    return { streakDays, complianceScore, totalExpenses, violationCount: 0 };
  }

  const lastViolationDate = activeViolations
    .map((v) => toDateOnly(v.date))
    .sort()
    .pop();
  const streakDays = Math.max(0, daysBetween(lastViolationDate, today));
  return {
    streakDays,
    complianceScore,
    totalExpenses,
    violationCount: activeViolations.length
  };
}
