import { computeAccountBalance } from '../../accounts/calculators/computeAccountBalance.js';

export function calculateAccountAllocated(accountId, goalAllocations = []) {
  return goalAllocations
    .filter((a) => !a.isDeleted && a.accountId === accountId)
    .reduce((sum, a) => sum + Math.trunc(Number(a.allocatedAmount) || 0), 0);
}

export function calculateFreeBalance(account, transactions, loans, loanRepayments, goalAllocations) {
  const actualBalance = computeAccountBalance(account, transactions, loans, loanRepayments);
  const allocatedBalance = calculateAccountAllocated(account.id, goalAllocations);
  return {
    actualBalance,
    allocatedBalance,
    freeBalance: actualBalance - allocatedBalance
  };
}
