import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { fromMinorUnits, toMinorUnits } from '../../../core/utils/moneyMath.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { enforceTheoryOnExpense } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { TheoryEnforcementModal } from '../../theory-100/components/TheoryEnforcementModal.jsx';
import { fulfillGoal } from '../services/fulfillGoalService.js';

export function GoalFulfillModal({ goal, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [amount, setAmount] = useState(goal ? String(fromMinorUnits(goal.targetAmount)) : '');
  const [overrideApproved, setOverrideApproved] = useState(false);
  const [overrideReason, setOverrideReason] = useState('');
  const [error, setError] = useState('');

  if (!goal) return null;
  const minor = toMinorUnits(amount);
  const cfg = getTheoryConfig();
  const check = enforceTheoryOnExpense({ amount: minor, overrideApproved, overrideReason });

  function handleSubmit(e) {
    e.preventDefault();
    try {
      fulfillGoal({
        goalId: goal.id,
        payments: [{ accountId, amount: minor }],
        overrideApproved,
        overrideReason
      });
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={Boolean(goal)} title={`${t('goals.fulfillGoal')}: ${goal.title}`} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <SelectDropdown
          label={t('common.account')}
          value={accountId}
          onChange={setAccountId}
          options={accounts.map((a) => ({ value: a.id, label: `${a.icon} ${a.name}` }))}
        />
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <TheoryEnforcementModal
          evaluation={check.evaluation}
          enforcementMode={cfg.enforcementMode}
          overrideApproved={overrideApproved}
          setOverrideApproved={setOverrideApproved}
          overrideReason={overrideReason}
          setOverrideReason={setOverrideReason}
        />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="success" disabled={!check.allowed}>{t('common.confirm')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
