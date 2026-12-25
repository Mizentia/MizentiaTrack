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
import { listAccounts } from '../services/accountRepository.js';
import { createTransfer } from '../services/createTransfer.js';

export function TransferFormModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [fromId, setFromId] = useState(accounts[0]?.id || '');
  const [toId, setToId] = useState(accounts[1]?.id || accounts[0]?.id || '');
  const [amount, setAmount] = useState('');
  const [fee, setFee] = useState('0');
  const [date, setDate] = useState(todayIsoDate());
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      createTransfer({
        accountId: fromId,
        toAccountId: toId,
        amount: toMinorUnits(amount),
        fee: toMinorUnits(fee),
        date,
        note
      });
      setAmount('');
      setFee('0');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  const opts = accounts.map((a) => ({ value: a.id, label: `${a.icon} ${a.name}` }));

  return (
    <ModalDialog isOpen={isOpen} title={t('accounts.newTransfer')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <div className="grid-2">
          <SelectDropdown label={t('accounts.fromAccount')} value={fromId} onChange={setFromId} options={opts} />
          <SelectDropdown label={t('accounts.toAccount')} value={toId} onChange={setToId} options={opts} />
        </div>
        <div className="grid-2">
          <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
          <AmountInput label={t('accounts.transferFee')} value={fee} onChange={setFee} symbol={symbol} />
        </div>
        <DateInput label={t('common.date')} value={date} onChange={setDate} />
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
