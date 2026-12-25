import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { TRANSACTION_SCOPES, TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { sortByDateDesc } from '../../../core/utils/sortHelpers.js';
import { Button } from '../../../shared/components/Button.jsx';
import { StatCard } from '../../../shared/components/StatCard.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { PersonalTabs } from '../components/PersonalTabs.jsx';
import { DepositList } from '../deposit/DepositList.jsx';
import { DepositFormModal } from '../deposit/DepositFormModal.jsx';
import { ExpenseList } from '../expense/ExpenseList.jsx';
import { ExpenseFormModal } from '../expense/ExpenseFormModal.jsx';
import { PersonalTargetBridge } from '../target/PersonalTargetBridge.jsx';
import { BudgetAlertBanner } from '../budget/BudgetAlertBanner.jsx';
import { MonthlyBudgetList } from '../budget/MonthlyBudgetList.jsx';
import { getMonthlyBudgetStatuses } from '../budget/budgetService.js';

export function PersonalPage({ onOpenGoals }) {
  useDbTick();
  const { t } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();
  const [tab, setTab] = useState('deposit');
  const [showDep, setShowDep] = useState(false);
  const [showExp, setShowExp] = useState(false);

  const all = sortByDateDesc(
    listCollection('transactions').filter((tx) => tx.scope === TRANSACTION_SCOPES.PERSONAL)
  );
  const deposits = all.filter((tx) => tx.type === TRANSACTION_TYPES.DEPOSIT);
  const expenses = all.filter((tx) => tx.type === TRANSACTION_TYPES.EXPENSE);
  const totalDep = deposits.reduce((s, x) => s + x.amount, 0);
  const totalExp = expenses.reduce((s, x) => s + x.amount, 0);
  const budgets = getMonthlyBudgetStatuses();

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">💵 {t('personal.title')}</h2>
        {canWrite ? (
          <div className="flex-row">
            <Button variant="success" onClick={() => setShowDep(true)}>{t('personal.addDeposit')}</Button>
            <Button variant="danger" onClick={() => setShowExp(true)}>{t('personal.addExpense')}</Button>
          </div>
        ) : null}
      </div>
      <div className="grid-3">
        <StatCard label={t('personal.totalDeposit')} value={format(totalDep)} tone="success" />
        <StatCard label={t('personal.totalExpense')} value={format(totalExp)} tone="danger" />
        <StatCard label={t('personal.netFlow')} value={format(totalDep - totalExp)} />
      </div>
      <BudgetAlertBanner budgets={budgets} />
      <PersonalTabs activeTab={tab} setActiveTab={setTab} />
      {tab === 'deposit' ? <DepositList items={deposits} /> : null}
      {tab === 'expense' ? <ExpenseList items={expenses} /> : null}
      {tab === 'target' ? <PersonalTargetBridge onOpenGoals={onOpenGoals} /> : null}
      {tab === 'budget' ? <MonthlyBudgetList budgets={budgets} /> : null}
      <DepositFormModal isOpen={showDep} onClose={() => setShowDep(false)} />
      <ExpenseFormModal isOpen={showExp} onClose={() => setShowExp(false)} />
    </div>
  );
}
