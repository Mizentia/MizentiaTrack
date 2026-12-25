import React from 'react';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function GoalDualReadinessBadge({ readiness }) {
  const { t } = useTranslation();
  return (
    <div className="goal-readiness-row">
      <StatusBadge tone={readiness.directPriceReady ? 'success' : 'warning'}>
        {readiness.directPriceReady ? `✓ ${t('goals.directReady')}` : `⏳ ${t('goals.directNotReady')}`}
      </StatusBadge>
      <StatusBadge tone={readiness.theorySafeReady ? 'success' : 'danger'}>
        {readiness.theorySafeReady ? `🛡️ ${t('goals.theoryReady')}` : `⚠ ${t('goals.theoryNotReady')}`}
      </StatusBadge>
    </div>
  );
}
