import React from 'react';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { calculateLoanBalance } from './calculateLoanBalance.js';
import { LoanCard } from './LoanCard.jsx';

export function LoanList({ loans = [], repayments = [], peopleMap, onRepay }) {
  const { t } = useTranslation();
  if (!loans.length) return <EmptyState icon="🤝" message={t('common.empty')} />;
  return (
    <div className="grid-2">
      {loans.map((loan) => (
        <LoanCard
          key={loan.id}
          loan={loan}
          balance={calculateLoanBalance(loan, repayments)}
          personName={peopleMap?.get(loan.personId)?.name || loan.personId}
          onRepay={onRepay}
        />
      ))}
    </div>
  );
}
