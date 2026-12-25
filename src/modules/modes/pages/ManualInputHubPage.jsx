import React, { useState } from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { DepositFormModal } from '../../personal/deposit/DepositFormModal.jsx';
import { ExpenseFormModal } from '../../personal/expense/ExpenseFormModal.jsx';
import { TransferFormModal } from '../../accounts/components/TransferFormModal.jsx';
import { GoalFormModal } from '../../goals-engine/components/GoalFormModal.jsx';

export function ManualInputHubPage() {
  const { t } = useTranslation();
  const [modal, setModal] = useState(null);

  return (
    <div className="flex-col">
      <div>
        <h2 className="text-xl font-bold">✍️ {t('modes.manualHubTitle')}</h2>
        <p className="text-muted text-sm">{t('modes.manualHubSubtitle')}</p>
      </div>
      <div className="grid-2">
        <Button variant="success" onClick={() => setModal('deposit')}>💵 {t('personal.addDeposit')}</Button>
        <Button variant="danger" onClick={() => setModal('expense')}>💸 {t('personal.addExpense')}</Button>
        <Button variant="primary" onClick={() => setModal('transfer')}>🔁 {t('accounts.newTransfer')}</Button>
        <Button variant="reserve" onClick={() => setModal('goal')}>🎯 {t('goals.newGoal')}</Button>
      </div>
      <DepositFormModal isOpen={modal === 'deposit'} onClose={() => setModal(null)} />
      <ExpenseFormModal isOpen={modal === 'expense'} onClose={() => setModal(null)} />
      <TransferFormModal isOpen={modal === 'transfer'} onClose={() => setModal(null)} />
      <GoalFormModal isOpen={modal === 'goal'} onClose={() => setModal(null)} />
    </div>
  );
}
