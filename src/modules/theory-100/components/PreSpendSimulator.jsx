import React, { useState } from 'react';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { ProgressBar } from '../../../shared/components/ProgressBar.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { evaluatePlannedExpense } from '../calculators/evaluatePlannedExpense.js';

export function PreSpendSimulator({ eligibleBalance, spentToday, config }) {
  const { t } = useTranslation();
  const { symbol, format } = useCurrency();
  const [planned, setPlanned] = useState('100');

  const result = evaluatePlannedExpense({
    eligibleBalance,
    plannedAmount: toMinorUnits(planned),
    spentOnDate: spentToday,
    evaluationMode: config.evaluationMode,
    multiplier: config.reserveMultiplier
  });

  return (
    <div className="card flex-col">
      <div className="flex-between">
        <h3 className="font-bold">{t('theory100.simulatorTitle')}</h3>
        <StatusBadge tone={result.passed ? 'success' : 'danger'}>
          {result.passed ? t('theory100.statusPassed') : t('theory100.statusBreached')}
        </StatusBadge>
      </div>
      <AmountInput label={t('theory100.plannedAmount')} value={planned} onChange={setPlanned} symbol={symbol} />
      <div className="grid-2 text-sm">
        <div>{t('theory100.requiredBalance')}: <strong>{format(result.requiredBalance)}</strong></div>
        <div>{t('theory100.requiredReserve')}: <strong>{format(result.requiredReserve)}</strong></div>
        <div>{t('theory100.shortfall')}: <strong className="text-danger">{format(result.shortfall)}</strong></div>
        <div>{t('theory100.coverage')}: <strong>{Math.round(result.coveragePercent)}%</strong></div>
      </div>
      <ProgressBar percent={result.coveragePercent} tone={result.passed ? 'success' : 'danger'} />
    </div>
  );
}
