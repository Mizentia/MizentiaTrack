import React from 'react';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { ENFORCEMENT_MODES, EVALUATION_MODES } from '../../../core/constants/theoryConstants.js';
import { updateTheoryConfig } from '../services/theoryConfigStore.js';

export function TheoryConfigPanel({ config }) {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();

  return (
    <div className="card flex-col">
      <h3 className="font-bold">{t('theory100.configTitle')}</h3>
      <div className="grid-2">
        <SelectDropdown
          label={t('theory100.enforcementMode')}
          value={config.enforcementMode}
          disabled={!canWrite}
          onChange={(val) => updateTheoryConfig({ enforcementMode: val })}
          options={[
            { value: ENFORCEMENT_MODES.STRICT_BLOCK, label: t('theory100.modeStrict') },
            { value: ENFORCEMENT_MODES.SOFT_WARN, label: t('theory100.modeSoft') },
            { value: ENFORCEMENT_MODES.ADVISORY_ONLY, label: t('theory100.modeAdvisory') }
          ]}
        />
        <SelectDropdown
          label={t('theory100.evaluationMode')}
          value={config.evaluationMode}
          disabled={!canWrite}
          onChange={(val) => updateTheoryConfig({ evaluationMode: val })}
          options={[
            { value: EVALUATION_MODES.CUMULATIVE_DAILY, label: t('theory100.evalCumulative') },
            { value: EVALUATION_MODES.PER_TRANSACTION, label: t('theory100.evalPerTx') }
          ]}
        />
      </div>
      <label className="flex-row text-sm">
        <input
          type="checkbox"
          disabled={!canWrite}
          checked={Boolean(config.excludeLockedGoalFunds)}
          onChange={(e) => updateTheoryConfig({ excludeLockedGoalFunds: e.target.checked })}
        />
        <span>{t('theory100.excludeLockedGoals')}</span>
      </label>
    </div>
  );
}
