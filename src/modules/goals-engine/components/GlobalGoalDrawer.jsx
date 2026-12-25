import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { SlideDrawer } from '../../../shared/components/SlideDrawer.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { EmptyState } from '../../../shared/components/EmptyState.jsx';
import { useDbTick } from '../../../shared/hooks/useDbTick.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { getTheoryEligibleBalance } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { findReadyAccounts } from '../calculators/findReadyAccounts.js';
import { GoalCard } from './GoalCard.jsx';
import { GoalFormModal } from './GoalFormModal.jsx';
import { GoalAllocateModal } from './GoalAllocateModal.jsx';
import { GoalFulfillModal } from './GoalFulfillModal.jsx';

export function GlobalGoalDrawer({ isOpen, onClose }) {
  useDbTick();
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const [showCreate, setShowCreate] = useState(false);
  const [allocGoal, setAllocGoal] = useState(null);
  const [fulfillTarget, setFulfillTarget] = useState(null);

  const goals = listCollection('goals');
  const accounts = listCollection('accounts');
  const transactions = listCollection('transactions');
  const loans = listCollection('loans');
  const loanRepayments = listCollection('loanRepayments');
  const goalAllocations = listCollection('goalAllocations');
  const eligibleBalance = getTheoryEligibleBalance();
  const cfg = getTheoryConfig();

  return (
    <SlideDrawer isOpen={isOpen} title={`🎯 ${t('goals.drawerTitle')}`} onClose={onClose}>
      {canWrite ? (
        <Button variant="primary" onClick={() => setShowCreate(true)}>
          {t('goals.newGoal')}
        </Button>
      ) : null}
      {!goals.length ? <EmptyState icon="🎯" message={t('common.empty')} /> : null}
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
          />
        );
      })}
      <GoalFormModal isOpen={showCreate} onClose={() => setShowCreate(false)} />
      <GoalAllocateModal goal={allocGoal} onClose={() => setAllocGoal(null)} />
      <GoalFulfillModal goal={fulfillTarget} onClose={() => setFulfillTarget(null)} />
    </SlideDrawer>
  );
}
