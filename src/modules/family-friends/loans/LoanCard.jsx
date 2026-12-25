import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { LOAN_DIRECTIONS, LOAN_STATUSES } from '../../../core/constants/loanDirections.js';
import { formatDisplayDate } from '../../../core/utils/dateFormatter.js';

export function LoanCard({ loan, balance, personName, onRepay }) {
  const { t, numberLocale } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  const isLent = loan.direction === LOAN_DIRECTIONS.LENT;

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <strong>{personName}</strong>
        <StatusBadge tone={isLent ? 'success' : 'danger'}>
          {isLent ? t('familyFriends.lent') : t('familyFriends.borrowed')}
        </StatusBadge>
      </div>
      <div className="flex-between text-sm">
        <span>{t('familyFriends.remaining')}: <strong>{format(balance.remaining)}</strong> / {format(balance.principal)}</span>
        <StatusBadge tone={balance.status === LOAN_STATUSES.SETTLED ? 'success' : 'warning'}>{balance.status}</StatusBadge>
      </div>
      {loan.dueDate ? <div className="text-sm text-muted">{t('familyFriends.dueDate')}: {formatDisplayDate(loan.dueDate, numberLocale)}</div> : null}
      {canWrite && balance.remaining > 0 ? (
        <Button variant="primary" onClick={() => onRepay(loan)}>{t('familyFriends.repay')}</Button>
      ) : null}
    </div>
  );
}
