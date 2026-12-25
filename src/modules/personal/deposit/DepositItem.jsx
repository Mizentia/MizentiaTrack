import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';
import { deleteTransaction } from './depositService.js';

export function DepositItem({ tx }) {
  const { numberLocale } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();

  return (
    <tr>
      <td>{formatDisplayDate(tx.date, numberLocale)}</td>
      <td>{tx.note || '-'}</td>
      <td className="text-right text-success font-bold">{format(tx.amount, { signed: true })}</td>
      {canWrite ? (
        <td className="text-right">
          <Button onClick={() => deleteTransaction(tx.id)}>🗑️</Button>
        </td>
      ) : null}
    </tr>
  );
}
