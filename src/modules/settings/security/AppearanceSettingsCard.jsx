import React from 'react';
import { ToggleBar } from '../../toggles/components/ToggleBar.jsx';
import { ModeSwitcher } from '../../modes/components/ModeSwitcher.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function AppearanceSettingsCard() {
  const { t } = useTranslation();
  return (
    <div className="card flex-col">
      <h3 className="font-bold">🎨 {t('toggles.theme')} &amp; {t('toggles.language')}</h3>
      <div className="field-group">
        <span className="field-label">{t('modes.label')}</span>
        <ModeSwitcher />
      </div>
      <ToggleBar />
    </div>
  );
}
