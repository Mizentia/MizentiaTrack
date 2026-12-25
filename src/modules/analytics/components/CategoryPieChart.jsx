import React from 'react';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function CategoryPieChart({ rows = [] }) {
  const { t, lang } = useTranslation();
  const { format } = useCurrency();

  return (
    <div className="card flex-col">
      <h3 className="font-bold">🥧 {t('analytics.categoryBreakdown')}</h3>
      {rows.map((r) => (
        <div key={r.categoryId} className="flex-col" style={{ gap: 4 }}>
          <div className="flex-between text-sm">
            <span>{lang === 'bn' ? r.nameBn : r.nameEn}</span>
            <strong>{format(r.amount)} ({r.percent}%)</strong>
          </div>
          <ProgressBar percent={r.percent} tone="primary" />
        </div>
      ))}
    </div>
  );
}
