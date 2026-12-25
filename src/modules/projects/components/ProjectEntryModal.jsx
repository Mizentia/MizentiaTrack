import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { todayIsoDate } from '../../../core/utils/dateFormatter.js';
import { listAccounts } from '../../accounts/services/accountRepository.js';
import { getTheoryConfig } from '../../theory-100/services/theoryConfigStore.js';
import { enforceTheoryOnExpense } from '../../theory-100/services/enforceTheoryOnExpense.js';
import { TheoryEnforcementModal } from '../../theory-100/components/TheoryEnforcementModal.jsx';
import { addProjectEntry } from '../services/projectEntryService.js';

export function ProjectEntryModal({ project, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const accounts = listAccounts({ includeArchived: false });
  const [type, setType] = useState(TRANSACTION_TYPES.DEPOSIT);
  const [amount, setAmount] = useState('');
  const [accountId, setAccountId] = useState(accounts[0]?.id || '');
  const [date, setDate] = useState(todayIsoDate());
  const [note, setNote] = useState('');
  const [overrideApproved, setOverrideApproved] = useState(false);
  const [overrideReason, setOverrideReason] = useState('');
  const [error, setError] = useState('');

  if (!project) return null;
  const minor = toMinorUnits(amount);
  const isExp = type === TRANSACTION_TYPES.EXPENSE;
  const cfg = getTheoryConfig();
  const check = isExp ? enforceTheoryOnExpense({ amount: minor, date, overrideApproved, overrideReason }) : { allowed: true };

  function handleSubmit(e) {
    e.preventDefault();
    try {
      addProjectEntry({
        projectId: project.id, type, amount: minor, accountId, date, note, overrideApproved, overrideReason
      });
      setAmount('');
      setNote('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={Boolean(project)} title={`${t('project.addEntry')}: ${project.name}`} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <SelectDropdown
          label={t('common.status')}
          value={type}
          onChange={setType}
          options={[
            { value: TRANSACTION_TYPES.DEPOSIT, label: t('project.revenue') },
            { value: TRANSACTION_TYPES.EXPENSE, label: t('project.expense') }
          ]}
        />
        <AmountInput label={t('common.amount')} value={amount} onChange={setAmount} symbol={symbol} required />
        {isExp ? (
          <TheoryEnforcementModal
            evaluation={check.evaluation}
            enforcementMode={cfg.enforcementMode}
            overrideApproved={overrideApproved}
            setOverrideApproved={setOverrideApproved}
            overrideReason={overrideReason}
            setOverrideReason={setOverrideReason}
          />
        ) : null}
        <SelectDropdown label={t('common.account')} value={accountId} onChange={setAccountId} options={accounts.map((a) => ({ value: a.id, label: a.name }))} />
        <DateInput label={t('common.date')} value={date} onChange={setDate} />
        <TextInput label={t('common.note')} value={note} onChange={setNote} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary" disabled={!check.allowed}>{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
