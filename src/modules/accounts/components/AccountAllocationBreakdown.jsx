import React from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function AccountAllocationBreakdown() {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const allocations = listCollection('goalAllocations').filter((a) => a.allocatedAmount > 0);
  const goals = new Map(listCollection('goals').map((g) => [g.id, g]));
  const accounts = new Map(listCollection('accounts').map((a) => [a.id, a]));

  if (!allocations.length) return null;

  return (
    <div className="card flex-col">
      <h3 className="font-bold">🏦 {t('accounts.reservedBalance')}</h3>
      {allocations.map((a) => (
        <div key={a.id} className="flex-between text-sm">
          <span>{accounts.get(a.accountId)?.name || a.accountId} → {goals.get(a.goalId)?.title || a.goalId}</span>
          <strong className="text-reserve">{format(a.allocatedAmount)}</strong>
        </div>
      ))}
    </div>
  );
}
