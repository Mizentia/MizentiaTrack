import React from 'react';
import { LanguageToggle } from '../language/LanguageToggle.jsx';
import { ThemeToggle } from '../theme/ThemeToggle.jsx';
import { FontSelector } from '../font/FontSelector.jsx';
import { FontSizeSlider } from '../font/FontSizeSlider.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function ToggleBar() {
  const { t } = useTranslation();
  return (
    <div className="grid-2" style={{ gap: 10 }}>
      <div className="field-group">
        <span className="field-label">{t('toggles.language')} &amp; {t('toggles.digits')}</span>
        <LanguageToggle />
      </div>
      <div className="field-group">
        <span className="field-label">{t('toggles.theme')}</span>
        <ThemeToggle />
      </div>
      <div className="field-group">
        <span className="field-label">{t('toggles.fontFamily')}</span>
        <FontSelector />
      </div>
      <div className="field-group">
        <span className="field-label">{t('toggles.fontScale')}</span>
        <FontSizeSlider />
      </div>
    </div>
  );
}
