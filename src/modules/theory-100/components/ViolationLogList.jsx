import React from 'react';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';

export function ViolationLogList({ violations = [] }) {
  const { t, numberLocale } = useTranslation();
  const { format } = useCurrency();

  if (!violations.length) {
    return <EmptyState icon="✅" message={t('common.empty')} />;
  }

  return (
    <div className="card table-wrap">
      <h3 className="font-bold" style={{ marginBottom: 10 }}>{t('theory100.violationLog')}</h3>
      <table className="data-table">
        <thead>
          <tr>
            <th>{t('common.date')}</th>
            <th>{t('common.amount')}</th>
            <th>{t('theory100.shortfall')}</th>
            <th>{t('theory100.overrideReason')}</th>
          </tr>
        </thead>
        <tbody>
          {violations.map((v) => (
            <tr key={v.id}>
              <td>{formatDisplayDate(v.date, numberLocale)}</td>
              <td className="text-danger">{format(v.expenseAmount)}</td>
              <td>{format(v.shortfall)}</td>
              <td>{v.overrideReason || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
