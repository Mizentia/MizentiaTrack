import React from 'react';
import { CircularGauge } from '../../../shared/components/CircularGauge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function TheoryComplianceChart({ streak }) {
  const { t } = useTranslation();
  return (
    <div className="card flex-between">
      <div>
        <h3 className="font-bold">🛡️ {t('analytics.theoryCompliance')}</h3>
        <p className="text-sm text-muted">
          {t('theory100.streakDays')}: {streak.streakDays} {t('theory100.days')}
        </p>
      </div>
      <CircularGauge percent={streak.complianceScore} size={96} />
    </div>
  );
}
