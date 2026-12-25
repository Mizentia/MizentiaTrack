import {
  EVALUATION_MODES,
  THEORY_MULTIPLIER
} from '../../../core/constants/theoryConstants.js';

export function evaluatePlannedExpense({
  eligibleBalance = 0,
  plannedAmount = 0,
  spentOnDate = 0,
  evaluationMode = EVALUATION_MODES.CUMULATIVE_DAILY,
  multiplier = THEORY_MULTIPLIER
}) {
  const balance = Math.trunc(Number(eligibleBalance) || 0);
  const amount = Math.max(0, Math.trunc(Number(plannedAmount) || 0));
  const prevSpent = Math.max(0, Math.trunc(Number(spentOnDate) || 0));
  const mult = Math.max(1, Math.trunc(Number(multiplier) || THEORY_MULTIPLIER));

  const isCumulative = evaluationMode === EVALUATION_MODES.CUMULATIVE_DAILY;
  const dailyTotal = isCumulative ? prevSpent + amount : amount;
  const balanceAfter = balance - amount;
  const requiredReserve = dailyTotal * mult;
  const requiredBalance = amount + requiredReserve;
  const passed = amount === 0 ? true : balanceAfter >= requiredReserve;
  const shortfall = Math.max(0, requiredBalance - balance);
  const coveragePercent =
    requiredBalance > 0
      ? Math.min(100, Math.max(0, (balance / requiredBalance) * 100))
      : 100;

  return {
    plannedAmount: amount,
    dailyTotal,
    balanceBefore: balance,
    balanceAfter,
    requiredReserve,
    requiredBalance,
    shortfall,
    coveragePercent,
    passed,
    evaluationMode
  };
}
