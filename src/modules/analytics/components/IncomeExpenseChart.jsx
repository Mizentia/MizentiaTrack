import React from 'react';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function IncomeExpenseChart({ periods = [] }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const maxVal = Math.max(1, ...periods.flatMap((p) => [p.deposit, p.expense]));

  return (
    <div className="card flex-col">
      <h3 className="font-bold">📊 {t('analytics.incomeVsExpense')}</h3>
      {periods.map((p) => (
        <div key={p.period} className="flex-col" style={{ gap: 4 }}>
          <div className="flex-between text-sm">
            <strong>{p.period}</strong>
            <span>+{format(p.deposit)} / -{format(p.expense)}</span>
          </div>
          <ProgressBar percent={(p.deposit / maxVal) * 100} tone="success" />
          <ProgressBar percent={(p.expense / maxVal) * 100} tone="danger" />
        </div>
      ))}
    </div>
  );
}
