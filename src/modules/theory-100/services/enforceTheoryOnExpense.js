import { listCollection } from '../../../core/database/dbInterface.js';
import {
  ENFORCEMENT_MODES,
  THEORY_STATUS
} from '../../../core/constants/theoryConstants.js';
import { computeAllAccountsTotal } from '../../accounts/calculators/computeAllAccountsTotal.js';
import { calculateDailySpent } from '../calculators/calculateDailySpent.js';
import { evaluatePlannedExpense } from '../calculators/evaluatePlannedExpense.js';
import { getTheoryConfig } from './theoryConfigStore.js';

export function getTheoryEligibleBalance() {
  const cfg = getTheoryConfig();
  const totals = computeAllAccountsTotal({
    accounts: listCollection('accounts'),
    transactions: listCollection('transactions'),
    loans: listCollection('loans'),
    loanRepayments: listCollection('loanRepayments'),
    goalAllocations: listCollection('goalAllocations'),
    onlyTheoryEligible: true,
    excludeLockedGoalFunds: Boolean(cfg.excludeLockedGoalFunds)
  });
  return totals.eligibleBalance;
}

export function enforceTheoryOnExpense({ amount, date, overrideApproved = false, overrideReason = '' }) {
  const cfg = getTheoryConfig();
  const eligibleBalance = getTheoryEligibleBalance();
  const spentOnDate = calculateDailySpent(listCollection('transactions'), date);
  const evaluation = evaluatePlannedExpense({
    eligibleBalance,
    plannedAmount: amount,
    spentOnDate,
    evaluationMode: cfg.evaluationMode,
    multiplier: cfg.reserveMultiplier
  });

  if (!cfg.enabled || evaluation.passed) {
    return { allowed: true, theoryStatus: THEORY_STATUS.PASSED, evaluation, logViolation: false };
  }
  if (cfg.enforcementMode === ENFORCEMENT_MODES.STRICT_BLOCK) {
    return { allowed: false, reason: 'STRICT_BLOCK', theoryStatus: THEORY_STATUS.OVERRIDDEN, evaluation };
  }
  if (cfg.enforcementMode === ENFORCEMENT_MODES.SOFT_WARN && !overrideApproved) {
    return { allowed: false, reason: 'OVERRIDE_REQUIRED', theoryStatus: THEORY_STATUS.OVERRIDDEN, evaluation };
  }
  if (cfg.enforcementMode === ENFORCEMENT_MODES.SOFT_WARN && !String(overrideReason).trim()) {
    return { allowed: false, reason: 'OVERRIDE_REASON_REQUIRED', theoryStatus: THEORY_STATUS.OVERRIDDEN, evaluation };
  }
  return { allowed: true, theoryStatus: THEORY_STATUS.OVERRIDDEN, evaluation, logViolation: true };
}
