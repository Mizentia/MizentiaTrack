import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function DebtSummaryCard({ totalLent, totalBorrowed }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  return (
    <div className="card flex-col">
      <h3 className="font-bold">🤝 {t('dashboard.debtSummary')}</h3>
      <div className="flex-between text-sm">
        <span>{t('dashboard.lentTotal')}: <strong className="text-success">{format(totalLent)}</strong></span>
        <span>{t('dashboard.borrowedTotal')}: <strong className="text-danger">{format(totalBorrowed)}</strong></span>
      </div>
    </div>
  );
}
