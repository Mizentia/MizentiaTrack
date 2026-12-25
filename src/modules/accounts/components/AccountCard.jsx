import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { toggleArchiveAccount } from '../services/accountRepository.js';

export function AccountCard({ item, onViewLedger }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  const { account, actualBalance, allocatedBalance, freeBalance } = item;

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <span className="font-bold">{account.icon} {account.name}</span>
        <StatusBadge tone={account.isArchived ? 'warning' : 'primary'}>
          {account.isArchived ? t('accounts.archivedBadge') : account.type}
        </StatusBadge>
      </div>
      <div className="text-xl font-bold">{format(actualBalance)}</div>
      <div className="flex-between text-sm">
        <span className="text-reserve">{t('accounts.reservedBalance')}: {format(allocatedBalance)}</span>
        <span className="text-success">{t('accounts.freeBalance')}: {format(freeBalance)}</span>
      </div>
      <div className="flex-row">
        <Button onClick={() => onViewLedger(account)}>{t('accounts.viewLedger')}</Button>
        {canWrite ? (
          <Button onClick={() => toggleArchiveAccount(account.id, !account.isArchived)}>
            {account.isArchived ? t('accounts.unarchive') : t('accounts.archive')}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
