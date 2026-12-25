import React from 'react';
import { useAppMode } from '../../shared/hooks/useAppMode.js';
import { useTranslation } from '../../shared/hooks/useTranslation.js';

export function QuickActionFab({ onClick }) {
  const { canWrite } = useAppMode();
  const { t } = useTranslation();
  if (!canWrite) return null;
  return (
    <button type="button" className="quick-fab" onClick={onClick}>
      ＋ {t('personal.addExpense')}
    </button>
  );
}
