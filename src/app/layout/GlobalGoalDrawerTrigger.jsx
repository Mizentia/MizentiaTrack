import React from 'react';
import { useTranslation } from '../../shared/hooks/useTranslation.js';

export function GlobalGoalDrawerTrigger({ onOpen }) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      className="btn btn-reserve"
      onClick={onOpen}
      title={t('goals.drawerTitle')}
      aria-label={t('goals.drawerTitle')}
      style={{ padding: '0 10px', minWidth: 34 }}
    >
      <span>🎯</span>
      <span className="desktop-only">{t('goals.drawerTitle')}</span>
    </button>
  );
}
