import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function ProjectComparisonChart({ rows = [] }) {
  const { t } = useTranslation();
  const { format } = useCurrency();

  return (
    <div className="card flex-col">
      <h3 className="font-bold">💼 {t('analytics.projectComparison')}</h3>
      {rows.map((r) => (
        <div key={r.id} className="flex-between text-sm">
          <span>{r.name}</span>
          <strong className={r.netResult >= 0 ? 'text-success' : 'text-danger'}>
            {format(r.netResult, { signed: true })} ({r.roiPercent}%)
          </strong>
        </div>
      ))}
    </div>
  );
}
