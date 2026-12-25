import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function GoalAccountMatcherCard({ readiness }) {
  const { t } = useTranslation();
  const { format } = useCurrency();

  if (readiness.singleReadyAccounts.length > 0) {
    const top = readiness.singleReadyAccounts[0];
    return (
      <div className="text-sm text-success">
        ✓ {t('goals.singleAccountReady')}: <strong>{top.account.name}</strong> ({format(top.availableForGoal)})
      </div>
    );
  }

  if (readiness.combinedMatch.isReady) {
    const parts = readiness.combinedMatch.selected
      .map((s) => `${s.account.name} (${format(s.contribution)})`)
      .join(' + ');
    return (
      <div className="text-sm text-warning">
        ⚡ {t('goals.combinedReady')}: {parts}
      </div>
    );
  }

  return (
    <div className="text-sm text-muted">
      {t('goals.shortfallLabel')}: <strong>{format(readiness.combinedMatch.shortfall)}</strong>
    </div>
  );
}
