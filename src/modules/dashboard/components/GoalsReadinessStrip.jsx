import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { GoalAccountMatcherCard } from '../../goals-engine/components/GoalAccountMatcherCard.jsx';

export function GoalsReadinessStrip({ goalPreviews = [], onOpenGoals }) {
  const { t } = useTranslation();
  return (
    <div className="card flex-col">
      <div className="flex-between">
        <h3 className="font-bold">🎯 {t('dashboard.goalsPreview')}</h3>
        <Button onClick={onOpenGoals}>{t('dashboard.openGoals')}</Button>
      </div>
      {!goalPreviews.length ? <p className="text-muted text-sm">{t('common.empty')}</p> : (
        <div className="flex-col" style={{ gap: 8 }}>
          {goalPreviews.map(({ goal, readiness }) => (
            <div key={goal.id} className="flex-between text-sm">
              <strong>{goal.icon} {goal.title}</strong>
              <GoalAccountMatcherCard readiness={readiness} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
