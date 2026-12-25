import React from 'react';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';

export function ProjectLedgerTable({ transactions = [] }) {
  const { t, numberLocale } = useTranslation();
  const { format } = useCurrency();
  if (!transactions.length) return <EmptyState icon="📑" message={t('common.empty')} />;

  return (
    <div className="card table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>{t('common.date')}</th>
            <th>{t('common.note')}</th>
            <th className="text-right">{t('common.amount')}</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => (
            <tr key={tx.id}>
              <td>{formatDisplayDate(tx.date, numberLocale)}</td>
              <td>{tx.note || tx.type}</td>
              <td className={`text-right font-bold ${tx.type === 'DEPOSIT' ? 'text-success' : 'text-danger'}`}>
                {format(tx.type === 'EXPENSE' ? -tx.amount : tx.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
