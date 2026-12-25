import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { TRANSACTION_TYPES } from '../../../core/constants/transactionTypes.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { createCategory } from '../services/categoryRepository.js';
import { IconColorPicker } from './IconColorPicker.jsx';

export function CategoryFormModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const [nameBn, setNameBn] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [type, setType] = useState(TRANSACTION_TYPES.EXPENSE);
  const [icon, setIcon] = useState('🏷️');
  const [color, setColor] = useState('#6366f1');
  const [budget, setBudget] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    createCategory({
      nameBn, nameEn, type, icon, color,
      monthlyBudget: budget ? toMinorUnits(budget) : null
    });
    setNameBn('');
    setNameEn('');
    setBudget('');
    onClose();
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('categories.newCategory')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <TextInput label={t('categories.nameBn')} value={nameBn} onChange={setNameBn} required />
        <TextInput label={t('categories.nameEn')} value={nameEn} onChange={setNameEn} required />
        <SelectDropdown
          label={t('categories.type')}
          value={type}
          onChange={setType}
          options={[
            { value: TRANSACTION_TYPES.EXPENSE, label: 'EXPENSE' },
            { value: TRANSACTION_TYPES.DEPOSIT, label: 'DEPOSIT' }
          ]}
        />
        <IconColorPicker icon={icon} setIcon={setIcon} color={color} setColor={setColor} />
        <AmountInput label={t('categories.monthlyBudget')} value={budget} onChange={setBudget} symbol={symbol} />
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
