import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function PersonProfileHeader({ person, onBack }) {
  const { t } = useTranslation();
  return (
    <div className="flex-between">
      <Button onClick={onBack}>← {t('common.close')}</Button>
      <div className="flex-row">
        <h2 className="text-xl font-bold">{person.name}</h2>
        <StatusBadge tone="primary">{person.relation}</StatusBadge>
      </div>
      <span className="text-muted text-sm">{person.phone}</span>
    </div>
  );
}
