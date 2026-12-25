import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';

export function MonthlyFlowCard({ monthlyDeposit, monthlyExpense, netSavings, savingsRate }) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  return (
    <div className="card flex-col">
      <h3 className="font-bold">📈 {t('dashboard.monthlyFlow')}</h3>
      <div className="grid-2 text-sm">
        <div>{t('dashboard.monthlyDeposit')}: <strong className="text-success">{format(monthlyDeposit)}</strong></div>
        <div>{t('dashboard.monthlyExpense')}: <strong className="text-danger">{format(monthlyExpense)}</strong></div>
        <div>{t('dashboard.netSavings')}: <strong>{format(netSavings)}</strong></div>
        <div>{t('dashboard.savingsRate')}: <strong>{savingsRate}%</strong></div>
      </div>
    </div>
  );
}
