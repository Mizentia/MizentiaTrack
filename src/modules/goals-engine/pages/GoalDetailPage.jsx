import React from 'react';
import { getById, listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { getTheoryEligibleBalance } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { findReadyAccounts } from '../calculators/findReadyAccounts.js';
import { calculateGoalEta } from '../calculators/calculateGoalEta.js';
import { GoalDualReadinessBadge } from '../components/GoalDualReadinessBadge.jsx';
import { GoalAccountMatcherCard } from '../components/GoalAccountMatcherCard.jsx';
import { GoalMilestoneList } from '../components/GoalMilestoneList.jsx';

export function GoalDetailPage({ goalId, onBack }) {
  useDbTick();
  const { t } = useTranslation();
  const { format } = useCurrency();
  const goal = getById('goals', goalId);
  if (!goal) return null;

  const readiness = findReadyAccounts({
    goal,
    accounts: listCollection('accounts'),
    transactions: listCollection('transactions'),
    loans: listCollection('loans'),
    loanRepayments: listCollection('loanRepayments'),
    goalAllocations: listCollection('goalAllocations'),
    eligibleBalance: getTheoryEligibleBalance()
  });
  const eta = calculateGoalEta({
    shortfall: readiness.combinedMatch.shortfall,
    deadline: goal.deadline
  });

  return (
    <div className="flex-col">
      <div className="flex-between">
        <Button onClick={onBack}>← {t('common.close')}</Button>
        <h2 className="text-xl font-bold">{goal.icon} {goal.title}</h2>
      </div>
      <div className="card flex-col">
        <div className="flex-between">
          <span>{t('goals.targetAmount')}: <strong>{format(goal.targetAmount)}</strong></span>
          <span>{t('goals.allocated')}: <strong>{format(readiness.totalAllocatedToGoal)}</strong></span>
        </div>
        <GoalDualReadinessBadge readiness={readiness} />
        <GoalAccountMatcherCard readiness={readiness} />
        {eta.requiredPerDay > 0 ? (
          <div className="text-sm text-muted">
            {t('goals.etaLabel')}: {format(eta.requiredPerDay)} / day
          </div>
        ) : null}
      </div>
      <GoalMilestoneList goalId={goal.id} allocatedAmount={readiness.totalAllocatedToGoal} />
    </div>
  );
}
