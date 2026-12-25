import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';

export function PersonCard({ person, onView, onDelete }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <div className="flex-row">
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: person.avatarColor || '#6366f1', display: 'inline-block' }} />
          <strong>{person.name}</strong>
        </div>
        <StatusBadge tone="primary">{person.relation}</StatusBadge>
      </div>
      <div className="text-sm text-muted">
        {person.phone || '-'} {person.monthlyTarget ? `• ${t('familyFriends.monthlyTarget')}: ${format(person.monthlyTarget)}` : ''}
      </div>
      <div className="flex-row">
        <Button onClick={() => onView(person)}>{t('common.view')}</Button>
        {canWrite ? <Button variant="danger" onClick={() => onDelete(person)}>🗑️</Button> : null}
      </div>
    </div>
  );
}
