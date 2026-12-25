import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { PERSON_RELATIONS } from '../../../core/constants/loanDirections.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { createPerson } from './personRepository.js';

export function PersonFormModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const [name, setName] = useState('');
  const [relation, setRelation] = useState(PERSON_RELATIONS.FAMILY);
  const [phone, setPhone] = useState('');
  const [monthlyTarget, setMonthlyTarget] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      createPerson({
        name,
        relation,
        phone,
        monthlyTarget: monthlyTarget ? toMinorUnits(monthlyTarget) : null
      });
      setName('');
      setPhone('');
      setMonthlyTarget('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('familyFriends.newPerson')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <TextInput label={t('familyFriends.personName')} value={name} onChange={setName} required />
        <SelectDropdown
          label={t('familyFriends.relation')}
          value={relation}
          onChange={setRelation}
          options={Object.values(PERSON_RELATIONS).map((v) => ({ value: v, label: v }))}
        />
        <TextInput label={t('familyFriends.phone')} value={phone} onChange={setPhone} />
        <AmountInput label={t('familyFriends.monthlyTarget')} value={monthlyTarget} onChange={setMonthlyTarget} symbol={symbol} />
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
