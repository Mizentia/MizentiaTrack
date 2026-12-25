import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { listGoals } from '../services/goalRepository.js';
import { reallocateBetweenGoals } from '../services/goalAllocationService.js';

export function GoalReallocateModal({ isOpen, fromGoal, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const goals = listGoals().filter((g) => g.id !== fromGoal?.id);
  const accounts = listAccounts({ includeArchived: false });
  const [toGoalId, setToGoalId] = useState(goals[0]?.id || '');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !fromGoal) return null;

  function handleSubmit(e) {
    e.preventDefault();
    try {
      reallocateBetweenGoals({
        fromGoalId: fromGoal.id,
        toGoalId,
        accountId,
        amount: toMinorUnits(amount)
      });
      setAmount('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('goals.reallocateFunds')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <SelectDropdown
          label={t('personal.targetGoal')}
          value={toGoalId}
          onChange={setToGoalId}
          options={goals.map((g) => ({ value: g.id, label: g.title }))}
        />
        <SelectDropdown
          label={t('common.account')}
          value={accountId}
          onChange={setAccountId}
          options={accounts.map((a) => ({ value: a.id, label: a.name }))}
        />
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.confirm')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
