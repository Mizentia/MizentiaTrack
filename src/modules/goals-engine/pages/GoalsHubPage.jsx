import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { getTheoryEligibleBalance } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { findReadyAccounts } from '../calculators/findReadyAccounts.js';
import { GoalCard } from '../components/GoalCard.jsx';
import { GoalFormModal } from '../components/GoalFormModal.jsx';
import { GoalAllocateModal } from '../components/GoalAllocateModal.jsx';
import { GoalFulfillModal } from '../components/GoalFulfillModal.jsx';
import { GoalDetailPage } from './GoalDetailPage.jsx';

export function GoalsHubPage() {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showCreate, setShowCreate] = useState(false);
  const [allocGoal, setAllocGoal] = useState(null);
  const [fulfillTarget, setFulfillTarget] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState(null);

  const goals = listCollection('goals');
  const accounts = listCollection('accounts');
  const transactions = listCollection('transactions');
  const loans = listCollection('loans');
  const loanRepayments = listCollection('loanRepayments');
  const goalAllocations = listCollection('goalAllocations');
  const eligibleBalance = getTheoryEligibleBalance();
  const cfg = getTheoryConfig();

  if (selectedGoal) {
    return <GoalDetailPage goalId={selectedGoal.id} onBack={() => setSelectedGoal(null)} />;
  }

  return (
    <div className="flex-col">
      <div className="flex-between">
        <h2 className="text-xl font-bold">🎯 {t('goals.title')}</h2>
        {canWrite ? <Button variant="primary" onClick={() => setShowCreate(true)}>{t('goals.newGoal')}</Button> : null}
      </div>
      {!goals.length ? <EmptyState icon="🎯" message={t('common.empty')} /> : (
        <div className="grid-2">
          {goals.map((goal) => {
            const readiness = findReadyAccounts({
              goal, accounts, transactions, loans, loanRepayments, goalAllocations,
              eligibleBalance, multiplier: cfg.reserveMultiplier
            });
            return (
              <GoalCard
                key={goal.id}
                goal={goal}
                readiness={readiness}
                onAllocate={setAllocGoal}
                onFulfill={setFulfillTarget}
                onOpenDetail={setSelectedGoal}
              />
            );
          })}
        </div>
      )}
      <GoalFormModal isOpen={showCreate} onClose={() => setShowCreate(false)} />
      <GoalAllocateModal goal={allocGoal} onClose={() => setAllocGoal(null)} />
      <GoalFulfillModal goal={fulfillTarget} onClose={() => setFulfillTarget(null)} />
    </div>
  );
}
