import { listCollection } from '../../../core/database/dbInterface.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { LOAN_DIRECTIONS } from '../../../core/constants/loanDirections.js';
import { GOAL_STATUS } from '../../../core/constants/goalTypes.js';
import { getMonthKey, todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { sortByDateDesc } from '../../../core/utils/sortHelpers.js';
import { computeAllAccountsTotal } from '../../accounts/calculators/computeAllAccountsTotal.js';
import { calculateDailySpent } from '../../theory-100/calculators/calculateDailySpent.js';
import { calculateSafeToSpend } from '../../theory-100/calculators/calculateSafeToSpend.js';
import { calculateTheoryStreak } from '../../theory-100/calculators/calculateTheoryStreak.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { findReadyAccounts } from '../../goals-engine/calculators/findReadyAccounts.js';
import { calculateProjectProfitLoss } from '../../projects/calculators/calculateProjectProfitLoss.js';
import { calculateLoanBalance } from '../../family-friends/loans/calculateLoanBalance.js';

export function getDashboardMetrics() {
  const accounts = listCollection('accounts');
  const transactions = listCollection('transactions');
  const loans = listCollection('loans');
  const loanRepayments = listCollection('loanRepayments');
  const goalAllocations = listCollection('goalAllocations');
  const projects = listCollection('projects');
  const goals = listCollection('goals').filter((g) => g.status === GOAL_STATUS.ACTIVE);
  const violations = listCollection('theoryViolations');
  const cfg = getTheoryConfig();

  const totals = computeAllAccountsTotal({
    accounts, transactions, loans, loanRepayments, goalAllocations,
    onlyTheoryEligible: false, excludeLockedGoalFunds: false
  });
  const theoryTotals = computeAllAccountsTotal({
    accounts, transactions, loans, loanRepayments, goalAllocations,
    onlyTheoryEligible: true, excludeLockedGoalFunds: Boolean(cfg.excludeLockedGoalFunds)
  });

  const today = todayIsoDate();
  const spentToday = calculateDailySpent(transactions, today);
  const theory = calculateSafeToSpend({
    eligibleBalance: theoryTotals.eligibleBalance,
    spentToday,
    multiplier: cfg.reserveMultiplier
  });
  const streak = calculateTheoryStreak(transactions, violations, today);

  const month = getMonthKey(today);
  let monthlyDeposit = 0;
  let monthlyExpense = 0;
  transactions.filter((tx) => getMonthKey(tx.date) === month).forEach((tx) => {
    if (tx.type === TRANSACTION_TYPES.DEPOSIT) monthlyDeposit += tx.amount || 0;
    if (tx.type === TRANSACTION_TYPES.EXPENSE) monthlyExpense += tx.amount || 0;
  });

  const netSavings = monthlyDeposit - monthlyExpense;
  const savingsRate = monthlyDeposit > 0 ? Math.round((netSavings / monthlyDeposit) * 100) : 0;

  let projectNetTotal = 0;
  projects.forEach((p) => { projectNetTotal += calculateProjectProfitLoss(p.id, transactions).netResult; });

  let totalLent = 0;
  let totalBorrowed = 0;
  loans.forEach((l) => {
    const rem = calculateLoanBalance(l, loanRepayments).remaining;
    if (l.direction === LOAN_DIRECTIONS.LENT) totalLent += rem;
    else totalBorrowed += rem;
  });

  const goalPreviews = goals.slice(0, 3).map((goal) => ({
    goal,
    readiness: findReadyAccounts({
      goal, accounts, transactions, loans, loanRepayments, goalAllocations,
      eligibleBalance: theoryTotals.eligibleBalance, multiplier: cfg.reserveMultiplier
    })
  }));

  return {
    netWorth: totals.totalActual,
    reservedBalance: totals.totalAllocated,
    freeBalance: totals.totalFree,
    theory,
    streak,
    monthlyDeposit,
    monthlyExpense,
    netSavings,
    savingsRate,
    projectCount: projects.length,
    projectNetTotal,
    totalLent,
    totalBorrowed,
    goalPreviews,
    recentTransactions: sortByDateDesc(transactions).slice(0, 10)
  };
}
