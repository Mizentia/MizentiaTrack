import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { createRecurringRule } from '../services/recurringRepository.js';

export function RecurringFormModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [title, setTitle] = useState('');
  const [type, setType] = useState(TRANSACTION_TYPES.EXPENSE);
  const [amount, setAmount] = useState('');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [frequency, setFrequency] = useState('MONTHLY');
  const [nextRunDate, setNextRunDate] = useState(todayIsoDate());
  const [autoPost, setAutoPost] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    createRecurringRule({
      title, type, amount: toMinorUnits(amount), accountId, frequency, nextRunDate, autoPost
    });
    setTitle('');
    setAmount('');
    onClose();
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('recurring.newRule')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <TextInput label={t('recurring.ruleTitle')} value={title} onChange={setTitle} required />
        <div className="grid-2">
          <SelectDropdown
            label={t('common.status')}
            value={type}
            onChange={setType}
            options={[
              { value: TRANSACTION_TYPES.EXPENSE, label: 'EXPENSE' },
              { value: TRANSACTION_TYPES.DEPOSIT, label: 'DEPOSIT' }
            ]}
          />
          <SelectDropdown
            label={t('recurring.frequency')}
            value={frequency}
            onChange={setFrequency}
            options={[
              { value: 'DAILY', label: t('recurring.daily') },
              { value: 'WEEKLY', label: t('recurring.weekly') },
              { value: 'MONTHLY', label: t('recurring.monthly') },
              { value: 'YEARLY', label: t('recurring.yearly') }
            ]}
          />
        </div>
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: a.name }))} />
        <DateInput label={t('recurring.nextRun')} value={nextRunDate} onChange={setNextRunDate} />
        <label className="flex-row text-sm">
          <input type="checkbox" checked={autoPost} onChange={(e) => setAutoPost(e.target.checked)} />
          <span>{t('recurring.autoPost')}</span>
        </label>
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
