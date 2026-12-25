import { listCollection } from '../../../core/database/dbInterface.js';
import { NOTIFICATION_TYPES } from '../../../core/constants/notificationTypes.js';
import { GOAL_STATUS } from '../../../core/constants/goalTypes.js';
import { LOAN_STATUSES } from '../../../core/constants/loanDirections.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { computeAllAccountsTotal } from '../../accounts/calculators/computeAllAccountsTotal.js';
import { findReadyAccounts } from '../../goals-engine/calculators/findReadyAccounts.js';
import { getMonthlyBudgetStatuses } from '../../personal/budget/budgetService.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { pushNotification } from './notificationRepository.js';

export function generateSmartAlerts() {
  const today = todayIsoDate();
  const accounts = listCollection('accounts');
  const transactions = listCollection('transactions');
  const loans = listCollection('loans');
  const loanRepayments = listCollection('loanRepayments');
  const goalAllocations = listCollection('goalAllocations');
  const cfg = getTheoryConfig();

  const totals = computeAllAccountsTotal({
    accounts,
    transactions,
    loans,
    loanRepayments,
    goalAllocations,
    onlyTheoryEligible: true,
    excludeLockedGoalFunds: cfg.excludeLockedGoalFunds
  });

  listCollection('goals')
    .filter((g) => g.status === GOAL_STATUS.ACTIVE)
    .forEach((goal) => {
      const readiness = findReadyAccounts({
        goal,
        accounts,
        transactions,
        loans,
        loanRepayments,
        goalAllocations,
        eligibleBalance: totals.eligibleBalance
      });
      if (readiness.directPriceReady) {
        pushNotification({
          type: NOTIFICATION_TYPES.GOAL_READY,
          titleKey: 'notifications.goalReady',
          payload: { goalId: goal.id, title: goal.title },
          actionRoute: 'goals'
        });
      }
    });

  loans
    .filter((l) => l.status !== LOAN_STATUSES.SETTLED && l.dueDate && l.dueDate <= today)
    .forEach((l) => {
      pushNotification({
        type: NOTIFICATION_TYPES.LOAN_DUE,
        titleKey: 'notifications.loanDue',
        payload: { loanId: l.id, dueDate: l.dueDate },
        actionRoute: 'family'
      });
    });

  getMonthlyBudgetStatuses()
    .filter((b) => b.percent >= 80)
    .forEach((b) => {
      pushNotification({
        type: NOTIFICATION_TYPES.BUDGET_ALERT,
        titleKey: 'notifications.budgetAlert',
        payload: { categoryId: b.category.id, percent: b.percent },
        actionRoute: 'personal'
      });
    });

  listCollection('recurringRules')
    .filter((r) => r.isActive && r.nextRunDate <= today)
    .forEach((r) => {
      pushNotification({
        type: NOTIFICATION_TYPES.RECURRING_DUE,
        titleKey: 'notifications.recurringDue',
        payload: { ruleId: r.id, title: r.title },
        actionRoute: 'recurring'
      });
    });
}
