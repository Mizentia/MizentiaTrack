import { LOAN_STATUSES } from '../../../core/constants/loanDirections.js';

export function calculateLoanBalance(loan, repayments = []) {
  const principal = Math.trunc(Number(loan?.principalAmount) || 0);
  const repaid = repayments
    .filter((r) => !r.isDeleted && r.loanId === loan?.id)
    .reduce((sum, r) => sum + Math.trunc(Number(r.amount) || 0), 0);
  const remaining = Math.max(0, principal - repaid);
  const status =
    remaining === 0
      ? LOAN_STATUSES.SETTLED
      : repaid > 0
      ? LOAN_STATUSES.PARTIAL
      : LOAN_STATUSES.OPEN;
  return { principal, repaid, remaining, status };
}
