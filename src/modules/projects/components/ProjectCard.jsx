import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { ProjectStatusBadge } from './ProjectStatusBadge.jsx';

export function ProjectCard({ project, pl, onOpenDetail, onAddEntry }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const netTone = pl.netResult >= 0 ? 'text-success' : 'text-danger';

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <h3 className="font-bold">💼 {project.name}</h3>
        <ProjectStatusBadge status={project.status} />
      </div>
      <div className="grid-2 text-sm">
        <div>{t('project.revenue')}: <strong className="text-success">{format(pl.revenue)}</strong></div>
        <div>{t('project.expense')}: <strong className="text-danger">{format(pl.expense)}</strong></div>
        <div>{pl.netResult >= 0 ? t('project.netProfit') : t('project.netLoss')}: <strong className={netTone}>{format(pl.netResult, { signed: true })}</strong></div>
        <div>{t('project.roi')}: <strong>{pl.roiPercent}%</strong></div>
      </div>
      <div className="flex-row">
        <Button onClick={() => onOpenDetail(project)}>{t('project.viewDetails')}</Button>
        {onAddEntry ? <Button variant="primary" onClick={() => onAddEntry(project)}>{t('project.addEntry')}</Button> : null}
      </div>
    </div>
  );
}
