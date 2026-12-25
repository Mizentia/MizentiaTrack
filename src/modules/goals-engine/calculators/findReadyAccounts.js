import { THEORY_MULTIPLIER } from '../../../core/constants/theoryConstants.js';
import { calculateFreeBalance } from './calculateFreeBalance.js';
import { findCombinedAccountMatch } from './findCombinedAccountMatch.js';

export function findReadyAccounts({
  goal,
  accounts = [],
  transactions = [],
  loans = [],
  loanRepayments = [],
  goalAllocations = [],
  eligibleBalance = 0,
  multiplier = THEORY_MULTIPLIER
}) {
  const targetAmount = Math.trunc(Number(goal?.targetAmount) || 0);
  const activeAccounts = accounts.filter((a) => !a.isDeleted && !a.isArchived);

  const accountPool = activeAccounts.map((acc) => {
    const { actualBalance, allocatedBalance, freeBalance } = calculateFreeBalance(
      acc,
      transactions,
      loans,
      loanRepayments,
      goalAllocations
    );
    const allocatedToGoal = goalAllocations
      .filter((a) => !a.isDeleted && a.goalId === goal.id && a.accountId === acc.id)
      .reduce((sum, a) => sum + Math.trunc(Number(a.allocatedAmount) || 0), 0);
    const availableForGoal = Math.max(0, freeBalance) + allocatedToGoal;
    return {
      account: acc,
      actualBalance,
      allocatedBalance,
      freeBalance,
      allocatedToGoal,
      availableForGoal
    };
  });

  const singleReadyAccounts = accountPool
    .filter((entry) => entry.availableForGoal >= targetAmount)
    .sort((a, b) => b.availableForGoal - a.availableForGoal);

  const combined = findCombinedAccountMatch(accountPool, targetAmount);
  const totalAllocatedToGoal = accountPool.reduce((s, e) => s + e.allocatedToGoal, 0);
  const directPriceReady = singleReadyAccounts.length > 0 || combined.isReady;
  const requiredTheoryBalance = targetAmount * (multiplier + 1);
  const theorySafeReady = eligibleBalance >= requiredTheoryBalance;

  return {
    targetAmount,
    totalAllocatedToGoal,
    singleReadyAccounts,
    combinedMatch: combined,
    directPriceReady,
    theorySafeReady,
    requiredTheoryBalance,
    theoryShortfall: Math.max(0, requiredTheoryBalance - eligibleBalance),
    accountPool
  };
}
