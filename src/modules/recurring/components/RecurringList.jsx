import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { deleteRecurringRule } from '../services/recurringRepository.js';

export function RecurringList({ rules = [] }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  if (!rules.length) return <EmptyState icon="🔁" message={t('common.empty')} />;

  return (
    <div className="grid-2">
      {rules.map((r) => (
        <div key={r.id} className="card flex-between">
          <div>
            <div className="font-bold">{r.title}</div>
            <div className="text-sm text-muted">
              {r.frequency} • {r.nextRunDate} • <strong>{format(r.amount)}</strong>
            </div>
          </div>
          {canWrite ? <Button variant="danger" onClick={() => deleteRecurringRule(r.id)}>🗑️</Button> : null}
        </div>
      ))}
    </div>
  );
}
