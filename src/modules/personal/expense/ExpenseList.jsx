import React from 'react';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { ExpenseItem } from './ExpenseItem.jsx';

export function ExpenseList({ items = [] }) {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  if (!items.length) return <EmptyState icon="💸" message={t('common.empty')} />;

  return (
    <div className="card table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>{t('common.date')}</th>
            <th>{t('common.note')}</th>
            <th>100% Theory</th>
            <th className="text-right">{t('common.amount')}</th>
            {canWrite ? <th className="text-right">{t('common.actions')}</th> : null}
          </tr>
        </thead>
        <tbody>
          {items.map((tx) => <ExpenseItem key={tx.id} tx={tx} />)}
        </tbody>
      </table>
    </div>
  );
}
