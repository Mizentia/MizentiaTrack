import React from 'react';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';

export function BudgetAlertBanner({ budgets = [] }) {
  const { t, lang } = useTranslation();
  const alerted = budgets.filter((b) => b.percent >= 80);
  if (!alerted.length) return null;

  return (
    <div className="theory-alert-box text-sm">
      <strong>⚠ {t('personal.budgetWarning80')}</strong>
      {alerted.map((b) => (
        <div key={b.category.id}>
          {b.category.icon} {lang === 'bn' ? b.category.nameBn : b.category.nameEn}: {b.percent}%
        </div>
      ))}
    </div>
  );
}
