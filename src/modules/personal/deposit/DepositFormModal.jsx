import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { ReceiptUploader } from '../../../shared/components/ReceiptUploader.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { listCategories } from '../../categories/services/categoryRepository.js';
import { listGoals } from '../../goals-engine/services/goalRepository.js';
import { createDeposit } from './depositService.js';
import { AutoGoalSplitToggle } from './AutoGoalSplitToggle.jsx';

export function DepositFormModal({ isOpen, onClose }) {
  const { t, lang } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const categories = listCategories(TRANSACTION_TYPES.DEPOSIT);
  const goals = listGoals();
  const [amount, setAmount] = useState('');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'cat_salary');
  const [date, setDate] = useState(todayIsoDate());
  const [note, setNote] = useState('');
  const [receiptRef, setReceiptRef] = useState(null);
  const [splitOn, setSplitOn] = useState(false);
  const [goalId, setGoalId] = useState(goals[0]?.id || '');
  const [percent, setPercent] = useState('10');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      createDeposit({
        amount: toMinorUnits(amount),
        accountId,
        categoryId,
        date,
        note,
        receiptRef,
        autoGoalId: splitOn ? goalId : null,
        autoGoalPercent: splitOn ? Number(percent) : 0
      });
      setAmount('');
      setNote('');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('personal.addDeposit')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <div className="grid-2">
          <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: `${a.icon} ${a.name}` }))} />
          <SelectDropdown label={t('common.category')} value={categoryId} onChange={setCategoryId} options={categories.map((c) => ({ value: c.id, label: lang === 'bn' ? c.nameBn : c.nameEn }))} />
        </div>
        <DateInput label={t('common.date')} value={date} onChange={setDate} />
        <TextInput label={t('common.note')} value={note} onChange={setNote} />
        <ReceiptUploader label={t('common.receipt')} value={receiptRef} onChange={setReceiptRef} />
        <AutoGoalSplitToggle enabled={splitOn} setEnabled={setSplitOn} goalId={goalId} setGoalId={setGoalId} percent={percent} setPercent={setPercent} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="success">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
