import React, { useState } from 'react';
import { ModalDialog } from '../../../shared/components/ModalDialog.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { DateInput } from '../../../shared/components/DateInput.jsx';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { Button } from '../../../shared/components/Button.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { GOAL_PRIORITY, GOAL_SCOPES, GOAL_TYPES } from '../../../core/constants/goalTypes.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { createGoal } from '../services/goalRepository.js';

export function GoalFormModal({ isOpen, onClose, defaultScope = GOAL_SCOPES.GLOBAL, refId = null }) {
  const { t } = useTranslation();
  const { symbol } = useCurrency();
  const [title, setTitle] = useState('');
  const [goalType, setGoalType] = useState(GOAL_TYPES.WISHLIST_PURCHASE);
  const [amount, setAmount] = useState('');
  const [priority, setPriority] = useState(GOAL_PRIORITY.MEDIUM);
  const [deadline, setDeadline] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    try {
      createGoal({
        title,
        goalType,
        scope: defaultScope,
        refId,
        targetAmount: toMinorUnits(amount),
        priority,
        deadline: deadline || null
      });
      setTitle('');
      setAmount('');
      setError('');
      onClose();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <ModalDialog isOpen={isOpen} title={t('goals.newGoal')} onClose={onClose}>
      <form className="flex-col" onSubmit={handleSubmit}>
        <TextInput label={t('goals.goalTitle')} value={title} onChange={setTitle} required />
        <SelectDropdown
          label={t('goals.goalType')}
          value={goalType}
          onChange={setGoalType}
          options={Object.values(GOAL_TYPES).map((v) => ({ value: v, label: v }))}
        />
        <AmountInput label={t('goals.targetAmount')} value={amount} onChange={setAmount} symbol={symbol} required />
        <div className="grid-2">
          <SelectDropdown
            label={t('goals.priority')}
            value={priority}
            onChange={setPriority}
            options={Object.values(GOAL_PRIORITY).map((v) => ({ value: v, label: v }))}
          />
          <DateInput label={t('goals.deadline')} value={deadline} onChange={setDeadline} />
        </div>
        {error ? <p className="text-danger text-sm">{error}</p> : null}
        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <Button onClick={onClose}>{t('common.cancel')}</Button>
          <Button type="submit" variant="primary">{t('common.save')}</Button>
        </div>
      </form>
    </ModalDialog>
  );
}
