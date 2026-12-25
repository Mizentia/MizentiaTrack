import React from 'react';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { listTrashItems } from '../services/trashRestoreService.js';
import { TrashItemRow } from '../components/TrashItemRow.jsx';

export function RecycleBinPage() {
  useDbTick();
  const { t } = useTranslation();
  const items = listTrashItems();
  if (!items.length) return <EmptyState icon="♻️" message={t('auditLog.emptyTrash')} />;
  return (
    <div className="flex-col">
      {items.map((item) => (
        <TrashItemRow key={`${item.collection}_${item.record.id}`} item={item} />
      ))}
    </div>
  );
}
