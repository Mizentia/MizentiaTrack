import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { fromMinorUnits, toMinorUnits } from '../../../core/utils/moneyMath.js';
import { setPersonMonthlyTarget } from './personTargetService.js';

export function PersonTargetFormModal({ isOpen, person, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const [val, setVal] = useState(person?.monthlyTarget ? String(fromMinorUnits(person.monthlyTarget)) : '');

  if (!isOpen || !person) return null;

  function handleSubmit(e) {
    e.preventDefault();
    setPersonMonthlyTarget(person.id, val ? toMinorUnits(val) : null);
    onClose();
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('familyFriends.monthlyTarget')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <AmountInput label={t('familyFriends.monthlyTarget')} value={val} onChange={setVal} symbol={symbol} />
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
