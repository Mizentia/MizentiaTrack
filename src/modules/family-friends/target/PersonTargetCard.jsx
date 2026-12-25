import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';

export function PersonTargetCard({ person, spent = 0, onEdit }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  const target = person.monthlyTarget || 0;
  const pct = target > 0 ? Math.round((spent / target) * 100) : 0;

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <span className="font-bold">{t('familyFriends.monthlyTarget')}</span>
        {canWrite ? <Button onClick={onEdit}>{t('common.edit')}</Button> : null}
      </div>
      <div className="text-sm">{format(spent)} / {format(target)} ({pct}%)</div>
      <ProgressBar percent={pct} tone={pct >= 100 ? 'danger' : 'primary'} />
    </div>
  );
}
