import React from 'react';
import { useTheme } from '../../../shared/hooks/useTheme.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { THEMES } from '../../../core/constants/themes.js';
import { setTheme } from './themeStore.js';

export function ThemeToggle() {
  const { theme } = useTheme();
  const { t } = useTranslation();
  return (
    <select
      className="field-select"
      style={{ width: 'auto' }}
      value={theme}
      onChange={(e) => setTheme(e.target.value)}
      aria-label={t('toggles.theme')}
    >
      <option value={THEMES.DARK}>🌙 {t('toggles.themeDark')}</option>
      <option value={THEMES.LIGHT}>☀️ {t('toggles.themeLight')}</option>
      <option value={THEMES.AMOLED}>⬛ {t('toggles.themeAmoled')}</option>
      <option value={THEMES.SYSTEM}>💻 {t('toggles.themeSystem')}</option>
    </select>
  );
}
