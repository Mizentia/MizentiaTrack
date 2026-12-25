import React from 'react';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function ModeIndicatorBanner() {
  const { isViewOnly } = useAppMode();
  const { t } = useTranslation();
  if (!isViewOnly) return null;
  return <div className="mode-banner">🔒 {t('modes.viewOnlyBanner')}</div>;
}
