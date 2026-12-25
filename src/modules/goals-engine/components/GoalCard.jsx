import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { GOAL_STATUS } from '../../../core/constants/goalTypes.js';
import { GoalDualReadinessBadge } from './GoalDualReadinessBadge.jsx';
import { GoalAccountMatcherCard } from './GoalAccountMatcherCard.jsx';

export function GoalCard({ goal, readiness, onAllocate, onFulfill, onOpenDetail }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  const pct = goal.targetAmount > 0
    ? Math.min(100, Math.round((readiness.totalAllocatedToGoal / goal.targetAmount) * 100))
    : 0;

  return (
    <div className="goal-card">
      <div className="flex-between">
        <div className="font-bold">{goal.icon} {goal.title}</div>
        <span className="badge badge-reserve">{goal.status}</span>
      </div>
      <div className="flex-between text-sm">
        <span>{t('goals.allocated')}: <strong>{format(readiness.totalAllocatedToGoal)}</strong></span>
        <span>{format(goal.targetAmount)}</span>
      </div>
      <ProgressBar percent={pct} tone={goal.status === GOAL_STATUS.ACHIEVED ? 'success' : 'reserve'} />
      <GoalDualReadinessBadge readiness={readiness} />
      <GoalAccountMatcherCard readiness={readiness} />
      <div className="flex-row">
        {onOpenDetail ? <Button onClick={() => onOpenDetail(goal)}>{t('common.view')}</Button> : null}
        {canWrite && goal.status === GOAL_STATUS.ACTIVE ? (
          <>
            <Button variant="reserve" onClick={() => onAllocate(goal)}>{t('goals.allocateFunds')}</Button>
            <Button variant="success" onClick={() => onFulfill(goal)}>{t('goals.fulfillGoal')}</Button>
          </>
        ) : null}
      </div>
    </div>
  );
}
