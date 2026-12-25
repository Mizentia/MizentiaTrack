import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { allocateFundsToGoal } from '../services/goalAllocationService.js';

export function GoalAllocateModal({ goal, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  if (!goal) return null;

  function handleSubmit(e) {
    e.preventDefault();
    try {
      allocateFundsToGoal({ goalId: goal.id, accountId, amount: toMinorUnits(amount) });
      setAmount('');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={Boolean(goal)} title={`${t('goals.allocateFunds')}: ${goal.title}`} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <SelectDropdown
          label={t('common.account')}
          value={accountId}
          onChange={setAccountId}
          options={accounts.map((a) => ({ value: a.id, label: `${a.icon} ${a.name}` }))}
        />
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="reserve">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
