import React from 'react';
import { TextInput } from '../../../shared/components/TextInput.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { ENFORCEMENT_MODES } from '../../../core/constants/theoryConstants.js';

export function TheoryEnforcementModal({
  evaluation,
  enforcementMode,
  overrideApproved,
  setOverrideApproved,
  overrideReason,
  setOverrideReason
}) {
  const { t } = useTranslation();
  const { format } = useCurrency();
  if (!evaluation || evaluation.plannedAmount <= 0) return null;

  if (evaluation.passed) {
    return (
      <div className="theory-pass-box text-sm">
        <strong>✓ {t('theory100.statusPassed')}</strong> — {t('theory100.requiredReserve')}: {format(evaluation.requiredReserve)}
      </div>
    );
  }

  return (
    <div className="theory-alert-box text-sm">
      <strong>⚠ {t('theory100.statusBreached')}</strong>
      <div>
        {t('theory100.requiredBalance')}: <strong>{format(evaluation.requiredBalance)}</strong> |{' '}
        {t('theory100.shortfall')}: <strong>{format(evaluation.shortfall)}</strong>
      </div>
      {enforcementMode === ENFORCEMENT_MODES.STRICT_BLOCK ? (
        <div className="font-bold">{t('theory100.strictBlocked')}</div>
      ) : null}
      {enforcementMode === ENFORCEMENT_MODES.SOFT_WARN ? (
        <div className="flex-col" style={{ gap: 8 }}>
          <label className="flex-row">
            <input
              type="checkbox"
              checked={overrideApproved}
              onChange={(e) => setOverrideApproved(e.target.checked)}
            />
            <span>{t('theory100.overrideCheckbox')}</span>
          </label>
          {overrideApproved ? (
            <TextInput
              label={t('theory100.overrideReason')}
              value={overrideReason}
              onChange={setOverrideReason}
              required
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
