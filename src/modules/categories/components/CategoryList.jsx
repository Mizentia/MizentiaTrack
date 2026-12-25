import React from 'react';
import { Button } from '../../../shared/components/Button.jsx';
import { StatusBadge } from '../../../shared/components/StatusBadge.jsx';
import { useTranslation } from '../../../shared/hooks/useTranslation.js';
import { useCurrency } from '../../../shared/hooks/useCurrency.js';
import { useAppMode } from '../../../shared/hooks/useAppMode.js';
import { deleteCategory } from '../services/categoryRepository.js';

export function CategoryList({ categories = [] }) {
  const { t, lang } = useTranslation();
  const { format } = useCurrency();
  const { canWrite } = useAppMode();

  return (
    <div className="grid-3">
      {categories.map((c) => (
        <div key={c.id} className="card flex-between">
          <div>
            <div className="font-bold">{c.icon} {lang === 'bn' ? c.nameBn : c.nameEn}</div>
            <div className="text-sm text-muted">
              {c.type} {c.monthlyBudget ? `• ${format(c.monthlyBudget)}` : ''}
            </div>
          </div>
          {c.isSystem ? (
            <StatusBadge tone="primary">{t('categories.systemBadge')}</StatusBadge>
          ) : canWrite ? (
            <Button variant="danger" onClick={() => deleteCategory(c.id)}>🗑️</Button>
          ) : null}
        </div>
      ))}
    </div>
  );
}
