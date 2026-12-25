import React from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';

export function AccountLedgerModal({ account, onClose }) {
  const { t, numberLocale } = useTranslation();
  const { format } = useCurrency();
  if (!account) return null;

  const txs = listCollection('transactions').filter(
    (tx) => tx.accountId === account.id || tx.toAccountId === account.id
  );

  return (
    <ModalDialog isOpen={Boolean(account)} title={`${account.icon} ${account.name}`} onClose={onClose}>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t('common.date')}</th>
              <th>{t('common.note')}</th>
              <th className="text-right">{t('common.amount')}</th>
            </tr>
          </thead>
          <tbody>
            {txs.map((tx) => (
              <tr key={tx.id}>
                <td>{formatDisplayDate(tx.date, numberLocale)}</td>
                <td>{tx.note || tx.type}</td>
                <td className="text-right">{format(tx.amount)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ModalDialog>
  );
}
