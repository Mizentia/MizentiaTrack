import React from 'react';
import { SelectDropdown } from '../../../shared/components/SelectDropdown.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { getDb, updateSingleton } from '../../../core/database/dbInterface.js';
import { emit } from '../../../core/events/eventBus.js';
import { EVENT_NAMES } from '../../../core/events/eventNames.js';

export function AutoLockSettings() {
  const { t } = useTranslation();
  const { canWrite } = useAppMode();
  const current = String(getDb().appSettings?.autoLockMinutes || 0);

  function handleChange(val) {
    updateSingleton('appSettings', { autoLockMinutes: Number(val) });
    emit(EVENT_NAMES.SETTINGS_CHANGED, { autoLockMinutes: Number(val) });
  }

  return (
    <SelectDropdown
      label={t('settings.autoLock')}
      value={current}
      disabled={!canWrite}
      onChange={handleChange}
      options={[
        { value: '0', label: 'Off' },
        { value: '2', label: '2 min' },
        { value: '5', label: '5 min' },
        { value: '15', label: '15 min' }
      ]}
    />
  );
}
