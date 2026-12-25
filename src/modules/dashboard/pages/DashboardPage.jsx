import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { useDashboardData } from '../hooks/useDashboardData.js';
import { NetWorthCard } from '../components/NetWorthCard.jsx';
import { TheoryLiveMeterCard } from '../components/TheoryLiveMeterCard.jsx';
import { MonthlyFlowCard } from '../components/MonthlyFlowCard.jsx';
import { GoalsReadinessStrip } from '../components/GoalsReadinessStrip.jsx';
import { ProjectSummaryCard } from '../components/ProjectSummaryCard.jsx';
import { DebtSummaryCard } from '../components/DebtSummaryCard.jsx';
import { RecentTransactionsList } from '../components/RecentTransactionsList.jsx';
import { DepositFormModal } from '../../personal/deposit/DepositFormModal.jsx';
import { ExpenseFormModal } from '../../personal/expense/ExpenseFormModal.jsx';
import { TransferFormModal } from '../../accounts/components/TransferFormModal.jsx';

export function DashboardPage({ onOpenGoals }) {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const data = useDashboardData();
  const [modal, setModal] = useState(null);

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">🏠 {t('dashboard.title')}</h2>
        {canWrite ? (
          <div className="quick-actions-grid">
            <Button variant="success" onClick={() => setModal('deposit')}>{t('dashboard.quickDeposit')}</Button>
            <Button variant="danger" onClick={() => setModal('expense')}>{t('dashboard.quickExpense')}</Button>
            <Button onClick={() => setModal('transfer')}>{t('dashboard.quickTransfer')}</Button>
            <Button variant="reserve" onClick={onOpenGoals}>{t('dashboard.quickGoal')}</Button>
          </div>
        ) : null}
      </div>
      <NetWorthCard netWorth={data.netWorth} freeBalance={data.freeBalance} reservedBalance={data.reservedBalance} />
      <div className="grid-2">
        <TheoryLiveMeterCard theory={data.theory} />
        <MonthlyFlowCard
          monthlyDeposit={data.monthlyDeposit}
          monthlyExpense={data.monthlyExpense}
          netSavings={data.netSavings}
          savingsRate={data.savingsRate}
        />
      </div>
      <GoalsReadinessStrip goalPreviews={data.goalPreviews} onOpenGoals={onOpenGoals} />
      <div className="grid-2">
        <ProjectSummaryCard projectCount={data.projectCount} projectNetTotal={data.projectNetTotal} />
        <DebtSummaryCard totalLent={data.totalLent} totalBorrowed={data.totalBorrowed} />
      </div>
      <RecentTransactionsList items={data.recentTransactions} />
      <DepositFormModal isOpen={modal === 'deposit'} onClose={() => setModal(null)} />
      <ExpenseFormModal isOpen={modal === 'expense'} onClose={() => setModal(null)} />
      <TransferFormModal isOpen={modal === 'transfer'} onClose={() => setModal(null)} />
    </div>
  );
}
