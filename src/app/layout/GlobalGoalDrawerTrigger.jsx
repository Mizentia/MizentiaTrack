import React from 'react';
import { useTranslation } from '../../shared/hooks/useTranslation.js';

export function GlobalGoalDrawerTrigger({ onOpen }) {
  const { t } = useTranslation();
  return (
    <>
      <button
        type="button"
        className="btn btn-icon btn-reserve mobile-only"
        onClick={onOpen}
        title={t('goals.drawerTitle')}
        aria-label={t('goals.drawerTitle')}
      >
        🎯
      </button>
      <button
        type="button"
        className="btn btn-reserve desktop-only"
        onClick={onOpen}
        title={t('goals.drawerTitle')}
      >
        🎯 {t('goals.drawerTitle')}
      </button>
    </>
  );
}
