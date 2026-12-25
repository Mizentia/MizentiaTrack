import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { toDateOnly } from '../../../core/utils/dateFormatter.js';
import { computeAllAccountsTotal } from '../../accounts/calculators/computeAllAccountsTotal.js';
import { calculateTheoryStreak } from '../../theory-100/calculators/calculateTheoryStreak.js';
import { calculateProjectProfitLoss } from '../../projects/calculators/calculateProjectProfitLoss.js';
import { listCategories } from '../../categories/services/categoryRepository.js';
import { exportTransactionsCsv } from '../../settings/export/buildCsvExport.js';
import { aggregateByPeriod } from '../calculators/aggregateByPeriod.js';
import { aggregateByCategory } from '../calculators/aggregateByCategory.js';
import { forecastNext30Days } from '../calculators/forecastNext30Days.js';
import { triggerPrintSummary } from '../services/buildPrintableSummary.js';
import { DateRangeFilter } from '../components/DateRangeFilter.jsx';
import { IncomeExpenseChart } from '../components/IncomeExpenseChart.jsx';
import { CategoryPieChart } from '../components/CategoryPieChart.jsx';
import { ProjectComparisonChart } from '../components/ProjectComparisonChart.jsx';
import { TheoryComplianceChart } from '../components/TheoryComplianceChart.jsx';
import { CashflowForecastCard } from '../components/CashflowForecastCard.jsx';
import { LedgerSearchTable } from '../components/LedgerSearchTable.jsx';

export function AnalyticsPage() {
  useDbTick();
  const { t } = useTranslation();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const allTx = listCollection('transactions');
  const txs = allTx.filter((tx) => {
    const d = toDateOnly(tx.date);
    if (startDate && d < startDate) return false;
    if (endDate && d > endDate) return false;
    return true;
  });

  const totals = computeAllAccountsTotal({
    accounts: listCollection('accounts'),
    transactions: allTx,
    loans: listCollection('loans'),
    loanRepayments: listCollection('loanRepayments'),
    goalAllocations: listCollection('goalAllocations')
  });
  const forecast = forecastNext30Days({
    currentBalance: totals.totalActual,
    transactions: allTx,
    recurringRules: listCollection('recurringRules')
  });
  const streak = calculateTheoryStreak(allTx, listCollection('theoryViolations'));
  const projRows = listCollection('projects').map((p) => ({
    id: p.id, name: p.name, ...calculateProjectProfitLoss(p.id, txs)
  }));

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">📈 {t('analytics.title')}</h2>
        <div className="flex-row no-print">
          <Button onClick={() => exportTransactionsCsv()}>{t('analytics.exportCsv')}</Button>
          <Button variant="primary" onClick={() => triggerPrintSummary()}>{t('analytics.printSummary')}</Button>
        </div>
      </div>
      <DateRangeFilter startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
      <div className="grid-2">
        <CashflowForecastCard forecast={forecast} />
        <TheoryComplianceChart streak={streak} />
      </div>
      <div className="grid-2">
        <IncomeExpenseChart periods={aggregateByPeriod(txs)} />
        <CategoryPieChart rows={aggregateByCategory(txs, listCategories())} />
      </div>
      <ProjectComparisonChart rows={projRows} />
      <LedgerSearchTable transactions={txs} />
    </div>
  );
}
