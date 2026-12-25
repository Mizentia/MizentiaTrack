import React from 'react';
import { APP_MODES } from '../../../core/constants/appModes.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { setAppMode } from '../services/modeStore.js';

export function ModeSwitcher() {
  const { mode } = useAppMode();
  const { t } = useTranslation();

  return (
    <select
      className="field-select"
      style={{ width: 'auto' }}
      value={mode}
      onChange={(e) => setAppMode(e.target.value)}
      aria-label={t('modes.label')}
    >
      <option value={APP_MODES.BOTH}>🎛️ {t('modes.both')}</option>
      <option value={APP_MODES.MANUAL_INPUT}>✍️ {t('modes.manualInput')}</option>
      <option value={APP_MODES.VIEW_ONLY}>👁️ {t('modes.viewOnly')}</option>
    </select>
  );
}
