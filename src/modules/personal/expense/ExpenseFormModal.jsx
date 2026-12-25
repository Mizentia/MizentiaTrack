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
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { enforceTheoryOnExpense } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { TheoryEnforcementModal } from '../../theory-100/components/TheoryEnforcementModal.jsx';
import { createExpense } from './expenseService.js';

export function ExpenseFormModal({ isOpen, onClose }) {
  const { t, lang } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const categories = listCategories(TRANSACTION_TYPES.EXPENSE);
  const [amount, setAmount] = useState('');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'cat_food');
  const [date, setDate] = useState(todayIsoDate());
  const [tagsText, setTagsText] = useState('');
  const [note, setNote] = useState('');
  const [receiptRef, setReceiptRef] = useState(null);
  const [overrideApproved, setOverrideApproved] = useState(false);
  const [overrideReason, setOverrideReason] = useState('');
  const [error, setError] = useState('');

  const minor = toMinorUnits(amount);
  const cfg = getTheoryConfig();
  const theoryCheck = enforceTheoryOnExpense({ amount: minor, date, overrideApproved, overrideReason });

  function handleSubmit(e) {
    e.preventDefault();
    try {
      const tags = tagsText.split(',').map((s) => s.trim()).filter(Boolean);
      createExpense({
        amount: minor, accountId, categoryId, date, tags, note, receiptRef,
        overrideApproved, overrideReason
      });
      setAmount('');
      setNote('');
      setOverrideApproved(false);
      setOverrideReason('');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('personal.addExpense')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <TheoryEnforcementModal
          evaluation={theoryCheck.evaluation}
          enforcementMode={cfg.enforcementMode}
          overrideApproved={overrideApproved}
          setOverrideApproved={setOverrideApproved}
          overrideReason={overrideReason}
          setOverrideReason={setOverrideReason}
        />
        <div className="grid-2">
          <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: `${a.icon} ${a.name}` }))} />
          <SelectDropdown label={t('common.category')} value={categoryId} onChange={setCategoryId} options={categories.map((c) => ({ value: c.id, label: lang === 'bn' ? c.nameBn : c.nameEn }))} />
        </div>
        <div className="grid-2">
          <DateInput label={t('common.date')} value={date} onChange={setDate} />
          <TextInput label={t('common.tags')} value={tagsText} onChange={setTagsText} placeholder="#জরুরি, #অফিস" />
        </div>
        <TextInput label={t('common.note')} value={note} onChange={setNote} />
        <ReceiptUploader label={t('common.receipt')} value={receiptRef} onChange={setReceiptRef} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="danger" disabled={!theoryCheck.allowed}>{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
