import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { ACCOUNT_TYPES, ACCOUNT_TYPE_LIST } from '../../../core/constants/accountTypes.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { createAccount } from '../services/accountRepository.js';

export function AccountFormModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const [name, setName] = useState('');
  const [type, setType] = useState(ACCOUNT_TYPES.CASH);
  const [opening, setOpening] = useState('0');
  const [includeTheory, setIncludeTheory] = useState(true);
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      createAccount({
        name,
        type,
        openingBalance: toMinorUnits(opening),
        includeInTheory100: includeTheory
      });
      setName('');
      setOpening('0');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('accounts.newAccount')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <TextInput label={t('accounts.accountName')} value={name} onChange={setName} required />
        <SelectDropdown
          label={t('accounts.accountType')}
          value={type}
          onChange={setType}
          options={ACCOUNT_TYPE_LIST.map((v) => ({ value: v, label: v }))}
        />
        <AmountInput label={t('accounts.openingBalance')} value={opening} onChange={setOpening} symbol={symbol} />
        <label className="flex-row text-sm">
          <input type="checkbox" checked={includeTheory} onChange={(e) => setIncludeTheory(e.target.checked)} />
          <span>{t('accounts.includeInTheory')}</span>
        </label>
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
