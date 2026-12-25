import React from 'react';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { listGoals } from '../../goals-engine/services/goalRepository.js';

export function AutoGoalSplitToggle({ enabled, setEnabled, goalId, setGoalId, percent, setPercent }) {
  const { t } = useTranslation();
  const goals = listGoals();
  if (!goals.length) return null;

  return (
    <div className="card flex-col" style={{ gap: 8 }}>
      <label className="flex-row text-sm">
        <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
        <span>{t('personal.autoGoalSplit')}</span>
      </label>
      {enabled ? (
        <div className="grid-2">
          <SelectDropdown
            label={t('personal.targetGoal')}
            value={goalId}
            onChange={setGoalId}
            options={goals.map((g) => ({ value: g.id, label: g.title }))}
          />
          <TextInput
            label={t('personal.splitPercent')}
            type="number"
            value={percent}
            onChange={setPercent}
          />
        </div>
      ) : null}
    </div>
  );
}
