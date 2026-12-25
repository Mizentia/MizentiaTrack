import { computeAccountBalance } from './computeAccountBalance.js';

export function computeAllAccountsTotal({
  accounts = [],
  transactions = [],
  loans = [],
  loanRepayments = [],
  goalAllocations = [],
  onlyTheoryEligible = false,
  excludeLockedGoalFunds = false
}) {
  let totalActual = 0;
  let totalAllocated = 0;
  const breakdown = [];

  for (const acc of accounts) {
    if (acc.isDeleted || acc.isArchived) continue;
    if (onlyTheoryEligible && acc.includeInTheory100 === false) continue;

    const actualBalance = computeAccountBalance(acc, transactions, loans, loanRepayments);
    const allocatedBalance = goalAllocations
      .filter((a) => !a.isDeleted && a.accountId === acc.id)
      .reduce((sum, a) => sum + Math.trunc(Number(a.allocatedAmount) || 0), 0);
    const freeBalance = actualBalance - allocatedBalance;

    totalActual += actualBalance;
    totalAllocated += allocatedBalance;
    breakdown.push({ account: acc, actualBalance, allocatedBalance, freeBalance });
  }

  const totalFree = totalActual - totalAllocated;
  const eligibleBalance = excludeLockedGoalFunds ? totalFree : totalActual;
  return { totalActual, totalAllocated, totalFree, eligibleBalance, breakdown };
}
