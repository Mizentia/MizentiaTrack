import React, { useState } from 'react';
import { listCollection } from '../../../core/database/dbInterface.js';
import { Button } from '../../../shared/components/Button.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { AmountInput } from '../../../shared/components/AmountInput.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { toMinorUnits } from '../../../core/utils/moneyMath.js';
import { addGoalMilestone } from '../services/goalRepository.js';

export function GoalMilestoneList({ goalId, allocatedAmount = 0 }) {
  const { t } = useTranslation();
  const { symbol, format } = useCurrency();
  const { canWrite } = useAppMode();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const milestones = listCollection('goalMilestones').filter((m) => m.goalId === goalId);

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim() || !amount) return;
    addGoalMilestone(goalId, title, toMinorUnits(amount));
    setTitle('');
    setAmount('');
  }

  return (
    <div className="card flex-col">
      <h4 className="font-bold">{t('goals.milestones')}</h4>
      {milestones.map((m) => {
        const reached = allocatedAmount >= m.milestoneAmount;
        return (
          <div key={m.id} className="flex-between text-sm">
            <span>{reached ? '✅' : '⬜'} {m.title}</span>
            <strong>{format(m.milestoneAmount)}</strong>
          </div>
        );
      })}
      {canWrite ? (
        <form className="grid-2" onSubmit={handleAdd}>
          <TextInput value={title} onChange={setTitle} placeholder={t('goals.milestones')} />
          <div className="flex-row">
            <AmountInput value={amount} onChange={setAmount} symbol={symbol} />
            <Button type="submit" variant="primary">+</Button>
          </div>
        </form>
      ) : null}
    </div>
  );
}
