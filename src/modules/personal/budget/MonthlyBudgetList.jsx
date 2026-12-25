import React from 'react';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function MonthlyBudgetList({ budgets = [] }) {
  const { t, lang } = useTranslation();
  const { format } = useCurrency();
  if (!budgets.length) return <EmptyState icon="📊" message={t('common.empty')} />;

  return (
    <div className="grid-2">
      {budgets.map((b) => (
        <div key={b.category.id} className="card flex-col" style={{ gap: 8 }}>
          <div className="flex-between">
            <span className="font-bold">{b.category.icon} {lang === 'bn' ? b.category.nameBn : b.category.nameEn}</span>
            <span className="text-sm font-bold">{b.percent}%</span>
          </div>
          <div className="text-sm text-muted">
            {format(b.spent)} / {format(b.limit)}
          </div>
          <ProgressBar
            percent={b.percent}
            tone={b.percent >= 100 ? 'danger' : b.percent >= 80 ? 'warning' : 'success'}
          />
        </div>
      ))}
    </div>
  );
}
