import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { enforceTheoryOnExpense } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { TheoryEnforcementModal } from '../../theory-100/components/TheoryEnforcementModal.jsx';
import { addPersonExpense } from './personExpenseService.js';

export function PersonExpenseFormModal({ isOpen, onClose, people = [], defaultPersonId = '' }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [personId, setPersonId] = useState(defaultPersonId || people[0]?.id || '');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayIsoDate());
  const [note, setNote] = useState('');
  const [overrideApproved, setOverrideApproved] = useState(false);
  const [overrideReason, setOverrideReason] = useState('');
  const [error, setError] = useState('');

  const minor = toMinorUnits(amount);
  const cfg = getTheoryConfig();
  const check = enforceTheoryOnExpense({ amount: minor, date, overrideApproved, overrideReason });

  function handleSubmit(e) {
    e.preventDefault();
    try {
      addPersonExpense({ personId, accountId, amount: minor, date, note, overrideApproved, overrideReason });
      setAmount('');
      setNote('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('familyFriends.addExpense')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <SelectDropdown label={t('familyFriends.personName')} value={personId} onChange={setPersonId} options={people.map((p) => ({ value: p.id, label: p.name }))} />
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <TheoryEnforcementModal
          evaluation={check.evaluation}
          enforcementMode={cfg.enforcementMode}
          overrideApproved={overrideApproved}
          setOverrideApproved={setOverrideApproved}
          overrideReason={overrideReason}
          setOverrideReason={setOverrideReason}
        />
        <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: a.name }))} />
        <DateInput label={t('common.date')} value={date} onChange={setDate} />
        <TextInput label={t('common.note')} value={note} onChange={setNote} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="danger" disabled={!check.allowed}>{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
