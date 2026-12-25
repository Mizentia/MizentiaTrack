import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';
import { THEORY_STATUS } from '../../../core/constants/theoryConstants.js';
import { deleteTransaction } from '../deposit/depositService.js';

export function ExpenseItem({ tx }) {
  const { numberLocale } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  const passed = tx.theoryStatus === THEORY_STATUS.PASSED;

  return (
    <tr>
      <td>{formatDisplayDate(tx.date, numberLocale)}</td>
      <td>{tx.note || '-'}</td>
      <td>
        <StatusBadge tone={passed ? 'success' : 'danger'}>
          {tx.theoryStatus}
        </StatusBadge>
      </td>
      <td className="text-right text-danger font-bold">{format(-tx.amount)}</td>
      {canWrite ? (
        <td className="text-right">
          <Button onClick={() => deleteTransaction(tx.id)}>🗑️</Button>
        </td>
      ) : null}
    </tr>
  );
}
