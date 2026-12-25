import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { restoreTrashItem } from '../services/trashRestoreService.js';

export function TrashItemRow({ item }) {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  return (
    <div className="card flex-between">
      <div>
        <strong className="text-sm">{item.collection}</strong>
        <div className="text-sm text-muted">
          {item.record.name || item.record.title || item.record.note || item.record.id} • {item.daysLeft}d left
        </div>
      </div>
      {canWrite ? (
        <Button variant="success" onClick={() => restoreTrashItem(item.collection, item.record.id)}>
          {t('auditLog.restoreItem')}
        </Button>
      ) : null}
    </div>
  );
}
