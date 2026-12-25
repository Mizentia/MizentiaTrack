import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { LOAN_DIRECTIONS } from '../../../core/constants/loanDirections.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { createLoan } from './loanRepository.js';

export function LoanFormModal({ isOpen, onClose, people = [], defaultPersonId = '' }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [personId, setPersonId] = useState(defaultPersonId || people[0]?.id || '');
  const [direction, setDirection] = useState(LOAN_DIRECTIONS.LENT);
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      createLoan({
        personId, direction, accountId,
        principalAmount: toMinorUnits(amount),
        date: todayIsoDate(),
        dueDate: dueDate || null,
        note
      });
      setAmount('');
      setNote('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('familyFriends.addLoan')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <SelectDropdown label={t('familyFriends.personName')} value={personId} onChange={setPersonId} options={people.map((p) => ({ value: p.id, label: p.name }))} />
        <SelectDropdown
          label={t('common.status')}
          value={direction}
          onChange={setDirection}
          options={[
            { value: LOAN_DIRECTIONS.LENT, label: t('familyFriends.lent') },
            { value: LOAN_DIRECTIONS.BORROWED, label: t('familyFriends.borrowed') }
          ]}
        />
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: a.name }))} />
        <DateInput label={t('familyFriends.dueDate')} value={dueDate} onChange={setDueDate} />
        <TextInput label={t('common.note')} value={note} onChange={setNote} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
