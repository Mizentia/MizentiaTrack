import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function PersonalTargetBridge({ onOpenGoals }) {
  const { t } = useTranslation();
  return (
    <div className="card flex-between">
      <div>
        <h3 className="font-bold">🎯 {t('personal.tabTarget')}</h3>
        <p className="text-muted text-sm">{t('goals.title')}</p>
      </div>
      <Button variant="reserve" onClick={onOpenGoals}>{t('dashboard.openGoals')}</Button>
    </div>
  );
}
