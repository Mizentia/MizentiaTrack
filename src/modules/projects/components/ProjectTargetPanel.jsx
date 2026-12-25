import React from 'react';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function ProjectTargetPanel({ project, pl }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const budgetPct = project.budgetLimit ? Math.round((pl.expense / project.budgetLimit) * 100) : 0;
  const profitPct = project.targetProfit ? Math.max(0, Math.round((pl.netResult / project.targetProfit) * 100)) : 0;

  return (
    <div className="card flex-col">
      {project.budgetLimit ? (
        <div>
          <div className="flex-between text-sm">
            <span>{t('project.budgetLimit')}</span>
            <strong>{format(pl.expense)} / {format(project.budgetLimit)} ({budgetPct}%)</strong>
          </div>
          <ProgressBar percent={budgetPct} tone={budgetPct >= 100 ? 'danger' : 'warning'} />
        </div>
      ) : null}
      {project.targetProfit ? (
        <div>
          <div className="flex-between text-sm">
            <span>{t('project.targetProfit')}</span>
            <strong>{format(pl.netResult)} / {format(project.targetProfit)} ({profitPct}%)</strong>
          </div>
          <ProgressBar percent={profitPct} tone="success" />
        </div>
      ) : null}
    </div>
  );
}
