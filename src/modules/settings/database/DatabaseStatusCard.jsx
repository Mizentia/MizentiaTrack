import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { getDatabaseStats } from './databaseMaintenanceService.js';

export function DatabaseStatusCard({ onOpenReset }) {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const stats = getDatabaseStats();

  return (
    <div className="card flex-col">
      <h3 className="font-bold">🗄️ {t('settings.database')}</h3>
      <div className="grid-2 text-sm">
        <div>{t('settings.recordsCount')}: <strong>{stats.totalRecords}</strong></div>
        <div>{t('settings.storageUsed')}: <strong>{stats.storageKb} KB</strong></div>
      </div>
      {canWrite ? (
        <div className="flex-row">
          <Button variant="danger" onClick={onOpenReset}>{t('settings.factoryReset')}</Button>
        </div>
      ) : null}
    </div>
  );
}
