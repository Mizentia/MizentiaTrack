import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { recordLoanRepayment } from './loanRepository.js';

export function RepaymentModal({ loan, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  if (!loan) return null;

  function handleSubmit(e) {
    e.preventDefault();
    try {
      recordLoanRepayment({ loanId: loan.id, accountId, amount: toMinorUnits(amount), note });
      setAmount('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={Boolean(loan)} title={t('familyFriends.repay')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: a.name }))} />
        <TextInput label={t('common.note')} value={note} onChange={setNote} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="success">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
